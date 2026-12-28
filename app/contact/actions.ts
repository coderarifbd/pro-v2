"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";
import { profile } from "@/content/profile";

export interface ContactActionState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    name?: string[];
    email?: string[];
    website?: string[];
    service?: string[];
    message?: string[];
  };
}

// Simple in-memory rate limit: max 5 submissions per 15 minutes per IP
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const submissionLog = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissionLog.get(ip) ?? []).filter(
    (time) => now - time < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    submissionLog.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  submissionLog.set(ip, timestamps);
  return false;
}

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    website: String(formData.get("website") ?? ""),
    service: String(formData.get("service") ?? ""),
    message: String(formData.get("message") ?? ""),
    company: String(formData.get("company") ?? ""),
  };

  // Honeypot field: silently pretend success so bots don't retry
  if (raw.company.trim().length > 0) {
    return { status: "success" };
  }

  const parsed = contactFormSchema.safeParse(raw);
  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    return {
      status: "error",
      message: "Please fix the highlighted fields below.",
      fieldErrors: {
        name: flattened.name,
        email: flattened.email,
        website: flattened.website,
        service: flattened.service,
        message: flattened.message,
      },
    };
  }

  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: `Too many messages sent from this connection. Please wait a few minutes or email ${profile.links.email} directly.`,
    };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      status: "error",
      message: `Email sending is not configured yet. Please email ${profile.links.email} directly.`,
    };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || profile.links.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  const { name, email, website, service, message } = parsed.data;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New project inquiry from ${name} (${service})`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Website: ${website || "Not provided"}`,
        `Service: ${service}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    if (error) {
      return {
        status: "error",
        message: `Could not send your message right now. Please try again or email ${profile.links.email}.`,
      };
    }

    return { status: "success" };
  } catch {
    return {
      status: "error",
      message: `Could not send your message right now. Please try again or email ${profile.links.email}.`,
    };
  }
}

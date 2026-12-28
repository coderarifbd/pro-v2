"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  submitContactForm,
  type ContactActionState,
} from "@/app/contact/actions";
import { contactPageContent } from "@/content/contact";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  serviceOptions: string[];
}

const initialState: ContactActionState = {
  status: "idle",
};

export function ContactForm({ serviceOptions }: ContactFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[22px] bg-mint p-8 space-y-4"
      >
        <div className="flex items-center gap-3 text-green">
          <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
          <h2 className="text-tile-title text-ink">
            {contactPageContent.successTitle}
          </h2>
        </div>
        <p className="text-intro text-ink max-w-[540px]">
          {contactPageContent.successBody}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-6">
      {/* Honeypot field — hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.status === "error" && state.message && (
        <div
          role="alert"
          className="rounded-[16px] bg-page px-5 py-4 text-[16px] font-medium text-ink"
        >
          {state.message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-[16px] font-medium text-ink"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            aria-invalid={Boolean(state.fieldErrors?.name)}
            aria-describedby={
              state.fieldErrors?.name ? "contact-name-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted"
            placeholder="Alex Rivera"
          />
          {state.fieldErrors?.name?.[0] && (
            <p
              id="contact-name-error"
              className="text-[15px] font-medium text-green"
            >
              {state.fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-[16px] font-medium text-ink"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(state.fieldErrors?.email)}
            aria-describedby={
              state.fieldErrors?.email ? "contact-email-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted"
            placeholder="alex@example.com"
          />
          {state.fieldErrors?.email?.[0] && (
            <p
              id="contact-email-error"
              className="text-[15px] font-medium text-green"
            >
              {state.fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label
            htmlFor="contact-website"
            className="block text-[16px] font-medium text-ink"
          >
            Current website (optional)
          </label>
          <input
            id="contact-website"
            name="website"
            type="url"
            autoComplete="url"
            aria-invalid={Boolean(state.fieldErrors?.website)}
            aria-describedby={
              state.fieldErrors?.website ? "contact-website-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted"
            placeholder="https://yoursite.com"
          />
          {state.fieldErrors?.website?.[0] && (
            <p
              id="contact-website-error"
              className="text-[15px] font-medium text-green"
            >
              {state.fieldErrors.website[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-service"
            className="block text-[16px] font-medium text-ink"
          >
            What do you need?
          </label>
          <select
            id="contact-service"
            name="service"
            defaultValue={serviceOptions[0]}
            aria-invalid={Boolean(state.fieldErrors?.service)}
            aria-describedby={
              state.fieldErrors?.service ? "contact-service-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {state.fieldErrors?.service?.[0] && (
            <p
              id="contact-service-error"
              className="text-[15px] font-medium text-green"
            >
              {state.fieldErrors.service[0]}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-[16px] font-medium text-ink"
        >
          Tell me about your project
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "contact-message-error" : undefined
          }
          className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted resize-y"
          placeholder="Share what you want to build, move or fix."
        />
        {state.fieldErrors?.message?.[0] && (
          <p
            id="contact-message-error"
            className="text-[15px] font-medium text-green"
          >
            {state.fieldErrors.message[0]}
          </p>
        )}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            <span>{contactPageContent.submittingLabel}</span>
          </>
        ) : (
          <span>{contactPageContent.submitLabel}</span>
        )}
      </Button>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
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
            defaultValue={state.values?.name}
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
              className="flex items-start gap-1.5 text-[15px] font-medium text-green"
            >
              <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
              <span>{state.fieldErrors.name[0]}</span>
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
            defaultValue={state.values?.email}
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
              className="flex items-start gap-1.5 text-[15px] font-medium text-green"
            >
              <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
              <span>{state.fieldErrors.email[0]}</span>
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
            type="text"
            inputMode="url"
            defaultValue={state.values?.website}
            autoComplete="url"
            aria-invalid={Boolean(state.fieldErrors?.website)}
            aria-describedby={
              state.fieldErrors?.website ? "contact-website-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted"
            placeholder="yoursite.com"
          />
          {state.fieldErrors?.website?.[0] && (
            <p
              id="contact-website-error"
              className="flex items-start gap-1.5 text-[15px] font-medium text-green"
            >
              <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
              <span>{state.fieldErrors.website[0]}</span>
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
          <div className="relative">
          <select
            id="contact-service"
            name="service"
            key={state.values?.service ?? ""}
            required
            defaultValue={state.values?.service ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.service)}
            aria-describedby={
              state.fieldErrors?.service ? "contact-service-error" : undefined
            }
            className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] leading-[1.5] text-ink appearance-none pr-12 cursor-pointer"
          >
            <option value="" disabled>
              Choose one
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            className="w-5 h-5 text-muted absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          </div>
          {state.fieldErrors?.service?.[0] && (
            <p
              id="contact-service-error"
              className="flex items-start gap-1.5 text-[15px] font-medium text-green"
            >
              <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
              <span>{state.fieldErrors.service[0]}</span>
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
          defaultValue={state.values?.message}
          required
          aria-invalid={Boolean(state.fieldErrors?.message)}
          aria-describedby={
            state.fieldErrors?.message ? "contact-message-error" : undefined
          }
          className="w-full px-4 py-3.5 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted resize-y"
          placeholder="What would you like to build, move or fix?"
        />
        {state.fieldErrors?.message?.[0] && (
          <p
            id="contact-message-error"
            className="flex items-start gap-1.5 text-[15px] font-medium text-green"
          >
            <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
            <span>{state.fieldErrors.message[0]}</span>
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

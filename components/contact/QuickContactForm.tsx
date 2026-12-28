"use client";

import { useActionState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import {
  submitContactForm,
  type ContactActionState,
} from "@/app/contact/actions";
import { contactPageContent } from "@/content/contact";
import { Button } from "@/components/ui/Button";

const initialState: ContactActionState = { status: "idle" };

const fieldClasses =
  "w-full px-4 py-3 rounded-[14px] bg-page text-[17px] text-ink placeholder:text-muted";
const labelClasses = "block text-[16px] font-medium text-ink";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p
      id={id}
      className="flex items-start gap-1.5 text-[15px] font-medium text-green"
    >
      <AlertCircle className="w-4 h-4 mt-[3px] shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

/** Short form in the closing tile. It uses the same action as /contact. */
export function QuickContactForm() {
  const pathname = usePathname();
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );
  const { quickForm } = contactPageContent;
  const errors = state.fieldErrors;

  if (state.status === "success") {
    return (
      <div role="status" className="bg-tile text-ink rounded-[20px] p-6 sm:p-8 space-y-3">
        <CheckCircle2 className="w-7 h-7 text-green" aria-hidden="true" />
        <p className="text-tile-title">{contactPageContent.successTitle}</p>
        <p className="text-body text-muted">{contactPageContent.successBody}</p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      aria-label={quickForm.ariaLabel}
      className="bg-tile text-ink rounded-[20px] p-6 sm:p-8 space-y-4"
    >
      {/* Tells you in the email subject which page the message came from */}
      <input type="hidden" name="service" value={`Short form on ${pathname}`} />

      {/* Honeypot field, hidden from humans */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="quick-company">Company</label>
        <input
          id="quick-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {state.status === "error" && state.message && (
        <p
          role="alert"
          className="rounded-[14px] bg-mint px-4 py-3 text-[16px] font-medium text-ink"
        >
          {state.message}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="quick-name" className={labelClasses}>
            Your name
          </label>
          <input
            id="quick-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            defaultValue={state.values?.name}
            aria-invalid={Boolean(errors?.name)}
            aria-describedby={errors?.name ? "quick-name-error" : undefined}
            className={fieldClasses}
          />
          <FieldError id="quick-name-error" message={errors?.name?.[0]} />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="quick-email" className={labelClasses}>
            Email address
          </label>
          <input
            id="quick-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={state.values?.email}
            aria-invalid={Boolean(errors?.email)}
            aria-describedby={errors?.email ? "quick-email-error" : undefined}
            className={fieldClasses}
          />
          <FieldError id="quick-email-error" message={errors?.email?.[0]} />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="quick-message" className={labelClasses}>
          {quickForm.messageLabel}
        </label>
        <textarea
          id="quick-message"
          name="message"
          rows={4}
          required
          defaultValue={state.values?.message}
          placeholder={quickForm.messagePlaceholder}
          aria-invalid={Boolean(errors?.message)}
          aria-describedby={errors?.message ? "quick-message-error" : undefined}
          className={`${fieldClasses} resize-y`}
        />
        <FieldError id="quick-message-error" message={errors?.message?.[0]} />
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <Button type="submit" variant="primary" disabled={isPending}>
          {isPending && (
            <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
          )}
          <span>
            {isPending
              ? contactPageContent.submittingLabel
              : contactPageContent.submitLabel}
          </span>
        </Button>
        <Link
          href="/contact"
          className="text-[16px] font-medium text-green underline underline-offset-4 hover:text-ink interactive-color"
        >
          {quickForm.fullFormLabel}
        </Link>
      </div>
    </form>
  );
}

"use client";

import { useActionState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

import { submitContact } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input, Label, NativeSelect, Textarea } from "@/components/ui/form-controls";
import { budgets, projectTypes, type ContactFormState } from "@/lib/contact-schema";

const initialState: ContactFormState = { status: "idle" };

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const errors = state.fieldErrors ?? {};

  if (state.status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-success/30 bg-success/[0.06] px-8 py-16 text-center">
        <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
        <h3 className="text-2xl font-semibold tracking-tight">Message received</h3>
        <p role="status" className="max-w-md text-muted-foreground">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot field, hidden from users and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field id="name" label="Full name" error={errors.name} required>
        <Input id="name" name="name" autoComplete="name" placeholder="Jane Smith" required aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
      </Field>

      <Field id="email" label="Work email" error={errors.email} required>
        <Input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" required aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
      </Field>

      <Field id="company" label="Company" error={errors.company}>
        <Input id="company" name="company" autoComplete="organization" placeholder="Company name" />
      </Field>

      <Field id="country" label="Country" error={errors.country}>
        <Input id="country" name="country" autoComplete="country-name" placeholder="e.g. United Kingdom" />
      </Field>

      <Field id="projectType" label="What can we help with?" error={errors.projectType} required>
        <NativeSelect id="projectType" name="projectType" defaultValue="" required aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? "projectType-error" : undefined}>
          <option value="" disabled>
            Select a service
          </option>
          {projectTypes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <Field id="budget" label="Estimated budget (USD)" error={errors.budget}>
        <NativeSelect id="budget" name="budget" defaultValue="">
          <option value="">Prefer not to say</option>
          {budgets.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </NativeSelect>
      </Field>

      <Field id="message" label="Project details" error={errors.message} required className="sm:col-span-2">
        <Textarea id="message" name="message" placeholder="Tell us about your product, goals, timeline and any technical context." required aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
      </Field>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted-foreground">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={!!errors.consent}
            className="mt-0.5 size-4 shrink-0 rounded border-input accent-[oklch(0.65_0.19_262)]"
          />
          <span>
            I agree that Terviq Technologies may use the details I provide to respond to my
            enquiry, as described in our{" "}
            <Link href="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && <p className="mt-2 text-sm text-destructive">{errors.consent}</p>}
      </div>

      {state.status === "error" && state.message && (
        <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:col-span-2">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">We typically respond within one business day.</p>
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? (
            <>
              <Loader2 className="animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="ml-0.5 text-primary">*</span>}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

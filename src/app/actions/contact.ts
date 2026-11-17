"use server";

import { contactSchema, type ContactFormState } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site";

/**
 * Handles contact form submissions.
 *
 * Delivery: if RESEND_API_KEY is set, the enquiry is emailed via the Resend API
 * to CONTACT_TO_EMAIL (falling back to the public contact email). Without a key,
 * submissions are logged to the server console in development only.
 */
export async function submitContact(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real users never fill this hidden field.
  if (formData.get("website")) {
    return { status: "success", message: "Thanks, your message has been received." };
  }

  const parsed = contactSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    const fieldErrors: ContactFormState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactFormState["fieldErrors"]>;
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors };
  }

  const data = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] RESEND_API_KEY not set. Enquiry received:", data);
      return { status: "success", message: "Thanks, we'll be in touch within one business day." };
    }
    console.error("[contact] RESEND_API_KEY is not configured in production.");
    return {
      status: "error",
      message: `We couldn't send your message right now. Please email us directly at ${siteConfig.email}.`,
    };
  }

  const text = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company || "-"}`,
    `Country: ${data.country || "-"}`,
    `Project type: ${data.projectType}`,
    `Budget: ${data.budget || "-"}`,
    "",
    data.message,
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        // Resend's shared sender works without a verified domain (delivers to your Resend account email).
        from: process.env.CONTACT_FROM_EMAIL ?? "Terviq Website <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO_EMAIL ?? siteConfig.email],
        reply_to: data.email,
        subject: `New project enquiry: ${data.projectType} (${data.name})`,
        text,
      }),
    });

    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text());
      throw new Error("Email provider rejected the request");
    }

    return { status: "success", message: "Thanks, we'll be in touch within one business day." };
  } catch (error) {
    console.error("[contact] Failed to send enquiry", error);
    return {
      status: "error",
      message: `Something went wrong. Please try again or email us at ${siteConfig.email}.`,
    };
  }
}

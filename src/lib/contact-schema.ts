import { z } from "zod";

export const projectTypes = [
  "SaaS product development",
  "AI integration & automation",
  "Custom software",
  "Backend engineering",
  "Full-stack web application",
  "Payment integration",
  "API & integrations",
  "Maintenance & support",
  "Something else",
] as const;

export const budgets = [
  "Under $10k",
  "$10k – $25k",
  "$25k – $50k",
  "$50k – $100k",
  "$100k+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.email("Please enter a valid email address.").max(200),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  projectType: z.enum(projectTypes, { error: "Please choose a project type." }),
  budget: z.enum(budgets).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(20, "Please share a little more detail (at least 20 characters).")
    .max(5000),
  consent: z.literal("on", { error: "Please agree so we can respond to your enquiry." }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<keyof ContactFormValues, string>>;
};

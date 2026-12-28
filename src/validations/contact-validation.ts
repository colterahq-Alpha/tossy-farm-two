import { z } from "zod";

// Enquiry types come from the write-up: "product enquiries, farm visits, training programmes, partnerships and investment opportunities"
export const ENQUIRY_TYPES = [
  "Product enquiry",
  "Farm visit",
  "Training programme",
  "Partnership",
  "Investment",
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

const optionalText = z.string().optional();

// TODO: align required fields with the API once the enquiry endpoint exists
export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z.email("Enter a valid email"),
  phone: optionalText,
  enquiryType: z.enum(ENQUIRY_TYPES, "Choose what your enquiry is about"),
  message: z.string().trim().min(1, "Message is required"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

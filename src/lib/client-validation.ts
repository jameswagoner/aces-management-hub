import { z } from "zod";
import { validatePhone } from "./phone-utils";

export const clientFormSchema = z.object({
  organizationName: z
    .string()
    .min(1, "Please enter the organization name")
    .max(255, "Organization name must be less than 255 characters"),
  status: z.enum(["Active", "Trial", "Inactive"], {
    required_error: "Please select a client status",
  }),
  contractStartDate: z.string().nullable(),
  notes: z.string().optional().default(""),
  primaryContactName: z
    .string()
    .max(255, "Contact name must be less than 255 characters")
    .optional()
    .default(""),
  primaryContactEmail: z
    .string()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters")
    .optional()
    .or(z.literal("")),
  primaryContactPhone: z
    .string()
    .optional()
    .default("")
    .refine((val) => !val || validatePhone(val), {
      message: "Please enter a valid phone number",
    }),
});

export type ClientFormSchema = z.infer<typeof clientFormSchema>;

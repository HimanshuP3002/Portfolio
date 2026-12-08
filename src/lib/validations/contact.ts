import { z } from "zod";

import { opportunityOptions } from "@/config/contact";

export const contactSchema = z.object({
    name: z.string().trim().min(1, "Enter your full name.").max(80),
    email: z.string().trim().max(254).pipe(z.email("Enter a valid email address.")),
    opportunity: z.enum(opportunityOptions.map(({ value }) => value)),
    subject: z.string().trim().min(1, "Enter a subject.").max(120),
    message: z.string().trim().min(1, "Enter a message.").max(2000),
    website: z.literal("").optional(),
    recaptchaToken: z
        .string()
        .trim()
        .min(1, "Please complete the CAPTCHA verification.")
        .max(4096),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

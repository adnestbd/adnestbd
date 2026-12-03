
import { z } from "zod";

export const contactEmail = "tanvirkabirmoon2@gamil.com";
export const contactWhatsApp = "8801306247135";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(100, "Name is too long."),

  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(255, "Email address is too long."),

  message: z
    .string()
    .trim()
    .min(10, "Please enter at least 10 characters.")
    .max(1000, "Message is too long."),
});

export function createContactLink(
  data: {
    name: string;
    email: string;
    message: string;
  },
  channel: "email" | "whatsapp"
) {
  const message = `Hello AdNest BD!

Name: ${data.name}
Email: ${data.email}

Message:
${data.message}`;

  if (channel === "whatsapp") {
    return `https://wa.me/${contactWhatsApp}?text=${encodeURIComponent(message)}`;
  }

  return `mailto:${contactEmail}?subject=${encodeURIComponent(
    `New Project Inquiry from ${data.name}`
  )}&body=${encodeURIComponent(message)}`;
}

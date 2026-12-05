
import { createFileRoute } from "@tanstack/react-router";
import { Resend } from "resend";

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const apiKey = process.env.RESEND_API_KEY;

          if (!apiKey) {
            return Response.json(
              { success: false, message: "Email service is not configured." },
              { status: 500 },
            );
          }

          const data = await request.json();

          const firstName = String(data.firstName ?? "").trim();
          const lastName = String(data.lastName ?? "").trim();
          const email = String(data.email ?? "").trim();
          const message = String(data.message ?? "").trim();

          if (
            !firstName ||
            !lastName ||
            !email ||
            !message ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
          ) {
            return Response.json(
              { success: false, message: "Please provide valid contact details." },
              { status: 400 },
            );
          }

          if (
            firstName.length > 100 ||
            lastName.length > 100 ||
            email.length > 254 ||
            message.length > 5000
          ) {
            return Response.json(
              { success: false, message: "Your message is too long." },
              { status: 400 },
            );
          }

          const resend = new Resend(apiKey);

          const { error } = await resend.emails.send({
            from: "AdNest Website <website@mail.adnestbd.com>",
            to: ["hello@adnestbd.com"],
            replyTo: email,
            subject: `New Contact Form Message — ${firstName} ${lastName}`,
            text: `Name: ${firstName} ${lastName}\nEmail: ${email}\n\nMessage:\n${message}`,
          });

          if (error) {
            console.error("Resend error:", error);
            return Response.json(
              { success: false, message: "Unable to send your message." },
              { status: 500 },
            );
          }

          return Response.json({ success: true });
        } catch (error) {
          console.error("Contact form error:", error);

          return Response.json(
            { success: false, message: "Something went wrong. Please try again." },
            { status: 500 },
          );
        }
      },
    },
  },
});

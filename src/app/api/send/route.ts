import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";

const Email = z.object({
  fullName: z.string().trim().min(2, "Enter at least 2 characters for your name."),
  email: z.string().trim().email({ message: "Email is invalid!" }),
  message: z.string().trim().min(10, "Enter at least 10 characters for your message."),
});
export async function POST(req: Request) {
  try {
    const parsed = Email.safeParse(await req.json().catch(() => null));
    if (!parsed.success) {
      return Response.json({ error: parsed.error.issues[0].message }, { status: 400 });
    }

    const key = process.env.RESEND_API_KEY?.trim();
    if (!key) {
      return Response.json({ error: "Email delivery is unavailable." }, { status: 503 });
    }

    const resend = new Resend(key);
    const { fullName, email, message } = parsed.data;
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
      to: [config.email],
      replyTo: email,
      subject: `Portfolio contact from ${fullName}`,
      react: EmailTemplate({ fullName, email, message }),
    });

    if (error || !data?.id) {
      console.error("Contact email rejected", error?.name);
      return Response.json({ error: "Email delivery failed." }, { status: 502 });
    }

    return Response.json({ id: data.id });
  } catch {
    return Response.json({ error: "Email delivery failed." }, { status: 500 });
  }
}

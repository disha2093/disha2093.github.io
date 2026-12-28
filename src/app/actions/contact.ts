"use server";

export type ContactState = { status: "idle" | "success" | "error"; message: string };

export async function sendContactMessage(_previous: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim().slice(0, 100);
  const email = String(formData.get("email") ?? "").trim().slice(0, 254);
  const message = String(formData.get("message") ?? "").trim().slice(0, 4000);
  const company = String(formData.get("company") ?? "").trim();
  if (company) return { status: "success", message: "Thanks. Your message has been sent." };
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10) {
    return { status: "error", message: "Please add your name, a valid email, and a message of at least 10 characters." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!apiKey || !from) {
    return { status: "error", message: "The form is not configured yet. Please email Disha directly using the link below." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: ["dishadhingra2003@gmail.com"],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });
    if (!response.ok) return { status: "error", message: "We couldn’t send that message. Please email Disha directly." };
    return { status: "success", message: "Thanks. Your message has been sent." };
  } catch {
    return { status: "error", message: "We couldn’t send that message. Please email Disha directly." };
  }
}

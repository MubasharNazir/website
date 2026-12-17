import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, reason, message } = body as {
      name?: string;
      email?: string;
      reason?: string;
      message?: string;
    };

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------
    // PLACEHOLDER: this route currently just logs the submission.
    // To actually receive these messages, wire this up to an email
    // service or CRM, for example:
    //
    //   - Resend (resend.com) — a few lines with their SDK
    //   - SendGrid
    //   - Forwarding into a Google Sheet / Airtable via their API
    //
    // Example with Resend (after `npm install resend` and setting
    // RESEND_API_KEY in your environment):
    //
    //   import { Resend } from "resend";
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "Website <no-reply@yourdomain.com>",
    //     to: "iqra@yourdomain.com", // <-- add real inbox
    //     subject: `New enquiry: ${reason}`,
    //     text: `${name} (${email}) wrote:\n\n${message}`,
    //   });
    // -----------------------------------------------------------------
    console.log("New contact form submission:", { name, email, reason, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to process the request." },
      { status: 500 }
    );
  }
}

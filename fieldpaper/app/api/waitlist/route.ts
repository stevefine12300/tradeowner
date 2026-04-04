export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email || typeof email !== "string") {
      return Response.json({ error: "Valid email required" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json({ error: "Invalid email address" }, { status: 400 });
    }

    // Log to console so we capture leads immediately without needing any external service
    // Swap this for Resend / Supabase once credentials are configured
    console.log(`[waitlist] New signup: ${email} at ${new Date().toISOString()}`);

    // --- Resend integration (uncomment when RESEND_API_KEY is set) ---
    // const resendKey = process.env.RESEND_API_KEY;
    // if (resendKey) {
    //   await fetch("https://api.resend.com/emails", {
    //     method: "POST",
    //     headers: {
    //       Authorization: `Bearer ${resendKey}`,
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       from: "FieldPaper <hello@fieldpaper.io>",
    //       to: [email],
    //       subject: "You're on the FieldPaper waitlist!",
    //       html: `<p>Thanks for signing up! We'll reach out when early access opens.</p>`,
    //     }),
    //   });
    // }

    return Response.json({ success: true });
  } catch {
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

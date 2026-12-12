// Contact form handler. Delivers submissions by email through Resend.
//
// Required environment variables (set in Vercel / your host, never commit them):
//   RESEND_API_KEY      API key from https://resend.com
//   CONTACT_TO_EMAIL    where leads should be delivered (your inbox)
// Optional:
//   CONTACT_FROM_EMAIL  verified sender, e.g. "ByteOps <hello@bytesops.com>"
//                       (defaults to Resend's onboarding sender, fine for testing)

const MAX_LEN = { name: 120, email: 200, company: 160, website: 300, service: 80, details: 4000 };

// Best-effort in-memory rate limit (per server instance).
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_HITS;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field. Pretend success for bots.
  if (typeof body.nickname === "string" && body.nickname.length > 0) {
    return Response.json({ ok: true });
  }

  const name = clean(body.name, MAX_LEN.name);
  const email = clean(body.email, MAX_LEN.email);
  const company = clean(body.company, MAX_LEN.company);
  const website = clean(body.website, MAX_LEN.website);
  const service = clean(body.service, MAX_LEN.service);
  const details = clean(body.details, MAX_LEN.details);

  if (!name || !email || !company || !details) {
    return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_EMAIL is not configured.");
    return Response.json(
      { error: "The form is temporarily unavailable. Please reach us on WhatsApp." },
      { status: 503 }
    );
  }

  const html = `
    <h2>New ByteOps enquiry</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Company:</strong> ${escapeHtml(company)}</p>
    <p><strong>Website:</strong> ${escapeHtml(website || "-")}</p>
    <p><strong>Interested in:</strong> ${escapeHtml(service || "-")}</p>
    <p><strong>Details:</strong></p>
    <p style="white-space:pre-wrap">${escapeHtml(details)}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "ByteOps Website <onboarding@resend.dev>",
        to: [to],
        reply_to: email,
        subject: `New enquiry from ${name} (${company})`,
        html,
      }),
    });

    if (!res.ok) {
      console.error("Contact form: Resend error", res.status, await res.text());
      return Response.json({ error: "Could not send your message. Please try WhatsApp." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact form: send failed", err);
    return Response.json({ error: "Could not send your message. Please try WhatsApp." }, { status: 502 });
  }
}

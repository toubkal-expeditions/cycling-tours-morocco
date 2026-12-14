let minute = 0;
let count = 0;

export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });

  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json")
    return fail(415);

  if (!req.body) return fail(400);

  const reader = req.body.getReader();
  const bytes = new Uint8Array(16000);
  let n = 0;
  let d;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      if (n + value.length > bytes.length) {
        void reader.cancel().catch(() => {});
        return fail(413);
      }

      bytes.set(value, n);
      n += value.length;
    }

    d = JSON.parse(
      new TextDecoder().decode(bytes.subarray(0, n))
    );

    if (typeof d?.Email === "string")
      d.Email = d.Email.trim();

  } catch {
    return fail(400);
  }

  if (
    !d ||
    d.Website ||
    typeof d.Name !== "string" ||
    !d.Name.trim() ||
    typeof d.Email !== "string" ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(d.Email)
  ) {
    return fail(400);
  }

  const key = process.env.RESEND_API_KEY?.trim();

  if (!key) return fail(503);

  const now = Math.floor(Date.now() / 60000);

  if (now !== minute) {
    minute = now;
    count = 0;
  }

  if (++count > 20) return fail(429);

  const text = Object.entries(d)
    .filter(([, v]) => v)
    .map(([k, v]) => k + ": " + v)
    .join("\n");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(12000),

      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        from:
          process.env.BOOKING_EMAIL_FROM ||
          "Cycling Tours Morocco <website@cycling-tours-morocco.com>",

        to: ["info@cycling-tours-morocco.com"],

        reply_to: d.Email,

        ...enquiryMail(d),

        text,
      }),
    });

    if (r.ok && (await r.json()).id) {
      return Response.json({ ok: true });
    }
  } catch {}

  return fail(502);
}
function enquiryMail(input: Record<string, unknown>) {
  const get = (key: string) => {
    const v = input[key];
    return typeof v === "string" ? v.trim() : "";
  };
  const esc = (s: string) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  const date = get("Start date");
  const dt = new Date(date + "T00:00:00Z");
  const start =
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !isNaN(+dt) &&
    dt.toISOString().slice(0, 10) === date
      ? dt.toLocaleDateString("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC",
        })
      : date;
  const name = get("Name") || get("Full name"),
    email = get("Email"),
    phone = get("Phone") || get("Phone (optional)");
  const destination = get("Tour") || get("Destination"),
    style = get("Cycling style"),
    msg = get("Message") || get("Notes");
  const topic = get("Enquiry") || "Cycling enquiry";
  const units = (k: string, u: string) =>
    get(k) ? get(k) + " " + u + (get(k) === "1" ? "" : "s") : "";
  const summary = [start, units("Days", "day"), units("Riders", "rider")]
    .filter(Boolean)
    .join("  ·  ");
  const subject = [topic, destination || style, name]
    .filter(Boolean)
    .join(" | ")
    .replace(/[\u0000-\u001f\u007f-\u009f]+/g, " ")
    .slice(0, 155);
  const tel = phone.replace(/[\s().-]/g, "");
  const mailto = "mailto:" + encodeURIComponent(email).replace("%40", "@");
  const row = (label: string, v: string, href = "") =>
    v
      ? `<tr><td width="38%" style="border-bottom:1px solid #e7e7dd;padding:11px 6px 11px 0;color:#52665d;font-size:14px;vertical-align:top">${label}</td><td style="border-bottom:1px solid #e7e7dd;padding:11px 0;color:#143b31;font-weight:bold;word-break:break-word">${href ? '<a style="color:#11614a" href="' + esc(href) + '">' + esc(v) + "</a>" : esc(v)}</td></tr>`
      : "";
  const block = (label: string, rows: string) =>
    rows
      ? `<div style="margin:25px 0 3px;font-size:12px;font-weight:bold;letter-spacing:2px;color:#90621c">${label}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font:16px/1.45 Arial,sans-serif;table-layout:fixed">${rows}</table>`
      : "";
  const html = `<!doctype html><html lang="en"><body style="margin:0;background:#f3f1e9">
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#f3f1e9"><tr><td align="center" style="padding:24px 10px">
 <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:600px;font:16px/1.5 Arial,sans-serif;color:#12382e;border-radius:14px;overflow:hidden">
 <tr><td bgcolor="#10392e" style="padding:30px 6%;border-top:5px solid #e6ad42;color:white">
 <div style="color:#f6ca73;font-size:12px;letter-spacing:2.5px;font-weight:bold">CYCLING TOURS MOROCCO</div>
 <h1 style="margin:20px 0 8px;font:normal 34px/1.15 Georgia,serif;overflow-wrap:anywhere">${esc(destination || topic)}</h1>
 ${summary ? '<div style="color:#e6eee9;font-size:16px">' + esc(summary) + "</div>" : ""}</td></tr>
 <tr><td style="padding:26px 6% 30px;word-break:break-word">
 <div style="font:normal 27px/1.3 Georgia,serif">${esc(name)}</div>
 <div style="color:#52665d;margin:4px 0 18px">${esc([destination ? topic : "", get("Country")].filter(Boolean).join(" · "))}</div>
 ${msg ? `<div style="padding:18px 20px;background:#faf6eb;border-left:3px solid #d79b36;line-height:1.6"><div style="font-size:11px;letter-spacing:2px;font-weight:bold;color:#87601c;margin-bottom:8px">RIDER MESSAGE</div>${esc(msg).replace(/\r?\n/g, "<br>")}</div>` : ""}
 ${block("RIDE DETAILS", row("Cycling style", style) + row("Riding level", get("Riding level")) + row("Bike rental", get("Bike rental") || get("Bike")))}
 ${block("CONTACT", row("Email", email, mailto) + row("Phone", phone, /^\+?\d{6,15}$/.test(tel) ? "tel:" + tel : ""))}
 <div style="margin-top:26px"><a href="${esc(mailto)}" style="display:inline-block;background:#123c30;color:white;border-radius:7px;text-decoration:none;padding:13px 23px;font-weight:bold">Reply to rider</a></div>
 </td></tr><tr><td bgcolor="#e6eee8" style="padding:17px 6%;color:#3d594d;font-size:13px">Cycling Tours Morocco &nbsp;·&nbsp; Imlil, Morocco</td></tr>
 </table></td></tr></table></body></html>`;
  return { subject, html };
}

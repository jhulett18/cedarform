import { Resend } from "resend";
import { NextRequest } from "next/server";

const LABEL_MAP: Record<string, Record<string, string>> = {
  planningFor: {
    myself: "Myself",
    loved_one: "A loved one",
    both: "Both myself and a loved one",
    not_sure: "Not sure yet",
  },
  serviceType: {
    burial: "Traditional burial",
    cremation: "Cremation",
    green: "Green / natural burial",
    not_sure: "Haven't decided yet",
  },
  timeline: {
    soon: "Within the next few months",
    year: "Within the next year",
    exploring: "Just starting to explore",
    no_rush: "No particular timeline",
  },
  priority: {
    family: "Protecting my family from difficult decisions",
    wishes: "Ensuring my wishes are honored",
    pricing: "Locking in today's pricing",
    peace: "Peace of mind for myself",
  },
};

function label(field: string, value: string): string {
  return LABEL_MAP[field]?.[value] ?? value;
}

function directorEmailHtml(data: Record<string, string>): string {
  const rows = [
    ["Planning for", label("planningFor", data.planningFor)],
    ["Service preference", label("serviceType", data.serviceType)],
    ["Timeline", label("timeline", data.timeline)],
    ["What matters most", label("priority", data.priority)],
    ["Phone", data.phone],
    ["Email", data.email],
    ...(data.notes ? [["Additional notes", data.notes]] : []),
  ];

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>New Preneed Inquiry</title></head>
<body style="margin:0;padding:0;background:#F0F8F3;font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#FAF7F2;border-radius:12px;overflow:hidden;border:1px solid #B4D4BF;">
        <tr>
          <td style="background:#2D4A38;padding:24px 32px;">
            <table cellpadding="0" cellspacing="0"><tr>
              <td style="padding-right:12px;">
                <svg width="32" height="32" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2 C14 2 6 8 6 16 C6 20.4 9.6 24 14 24 C18.4 24 22 20.4 22 16 C22 8 14 2 14 2Z" fill="#8AB89A"/>
                  <path d="M14 24 L14 28" stroke="#8AB89A" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </td>
              <td>
                <div style="color:#fff;font-size:20px;font-weight:600;font-family:Georgia,serif;">New Preneed Inquiry</div>
                <div style="color:#8AB89A;font-size:13px;margin-top:2px;">${data.homeName}</div>
              </td>
            </tr></table>
          </td>
        </tr>
        <tr>
          <td style="padding:24px 32px 0;">
            <div style="font-size:26px;font-weight:600;color:#1C2B22;font-family:Georgia,serif;">${data.name}</div>
            <div style="font-size:13px;color:#6B7280;margin-top:4px;">Submitted via CedarForm</div>
          </td>
        </tr>
        <tr><td style="padding:16px 32px 0;"><div style="height:1px;background:#DCF0E4;"></div></td></tr>
        <tr>
          <td style="padding:20px 32px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              ${rows.map(([k, v]) => `
              <tr>
                <td style="padding:8px 0;width:200px;vertical-align:top;">
                  <span style="font-size:12px;font-weight:600;color:#2D4A38;text-transform:uppercase;letter-spacing:0.5px;">${k}</span>
                </td>
                <td style="padding:8px 0;vertical-align:top;">
                  <span style="font-size:14px;color:#2C2926;">${v}</span>
                </td>
              </tr>`).join("")}
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 32px;">
            <div style="background:#F0F8F3;border-radius:8px;padding:16px;border:1px solid #B4D4BF;">
              <div style="font-size:13px;color:#2D4A38;font-weight:600;margin-bottom:6px;">Recommended next step</div>
              <div style="font-size:13px;color:#3A5F48;line-height:1.6;">
                Reach out to ${data.name} at <strong>${data.phone}</strong> within one business day.
              </div>
            </div>
          </td>
        </tr>
        <tr>
          <td style="background:#243629;padding:16px 32px;text-align:center;">
            <div style="font-size:11px;color:#6A9E7A;">Powered by CedarForm · cedarform.vercel.app</div>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function confirmationEmailHtml(firstName: string, homeName: string): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><title>Your Inquiry Has Been Received</title></head>
<body style="margin:0;padding:0;background:#F0F8F3;font-family:Georgia,serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="background:#FAF7F2;border-radius:12px;overflow:hidden;border:1px solid #B4D4BF;">
        <tr>
          <td style="background:#2D4A38;padding:24px 32px;text-align:center;">
            <svg width="40" height="40" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
              <path d="M14 2 C14 2 6 8 6 16 C6 20.4 9.6 24 14 24 C18.4 24 22 20.4 22 16 C22 8 14 2 14 2Z" fill="#8AB89A"/>
              <path d="M14 24 L14 28" stroke="#8AB89A" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </td>
        </tr>
        <tr>
          <td style="padding:32px 40px;text-align:center;">
            <div style="font-size:28px;font-weight:600;color:#1C2B22;margin-bottom:16px;font-family:Georgia,serif;">Thank you, ${firstName}.</div>
            <div style="font-size:16px;color:#2D4A38;line-height:1.8;margin-bottom:20px;font-family:Georgia,serif;">
              Your preneed planning inquiry has been received by<br/><strong>${homeName}</strong>.
            </div>
            <div style="font-size:14px;color:#4A7A5A;line-height:1.7;max-width:400px;margin:0 auto 24px;">
              A preneed counselor will reach out to you personally within one business day.
            </div>
            <div style="height:1px;background:#DCF0E4;margin:24px 0;"></div>
            <div style="font-size:13px;color:#6B7280;line-height:1.6;font-style:italic;">
              Planning ahead is a profound act of love. Thank you for taking this step.
            </div>
          </td>
        </tr>
        <tr>
          <td style="background:#243629;padding:16px 32px;text-align:center;">
            <div style="font-size:11px;color:#6A9E7A;">Powered by CedarForm</div>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

export async function POST(request: NextRequest) {
  // Lazy-initialize Resend so missing key doesn't crash at module load
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return Response.json(
      { error: "Email service not configured" },
      { status: 503 }
    );
  }

  const resend = new Resend(apiKey);

  try {
    const body = await request.json();
    const {
      name,
      phone,
      email,
      planningFor,
      serviceType,
      timeline,
      priority,
      notes,
      homeName,
      directorEmail,
      isDemo,
    } = body;

    if (!name || !phone || !email) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    const fromAddress = "CedarForm <onboarding@resend.dev>";
    const firstName = name.split(" ")[0];

    const targetEmail =
      isDemo || !directorEmail
        ? (process.env.DEMO_LEAD_EMAIL ?? "hello@automationbyjt.com")
        : directorEmail;

    const emailData = {
      name,
      phone,
      email,
      planningFor,
      serviceType,
      timeline,
      priority,
      notes: notes ?? "",
      homeName: homeName ?? "Our Funeral Home",
    };

    const results = await Promise.allSettled([
      resend.emails.send({
        from: fromAddress,
        to: [targetEmail],
        subject: `New Preneed Inquiry — ${name}`,
        html: directorEmailHtml(emailData),
      }),
      resend.emails.send({
        from: fromAddress,
        to: [email],
        subject: `Your preneed planning inquiry has been received`,
        html: confirmationEmailHtml(firstName, emailData.homeName),
      }),
    ]);

    const failures = results.filter((r) => r.status === "rejected");
    if (failures.length === 2) {
      console.error("Both emails failed");
      return Response.json({ error: "Email delivery failed" }, { status: 500 });
    }

    return Response.json({ success: true });
  } catch (err) {
    console.error("Submit error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}

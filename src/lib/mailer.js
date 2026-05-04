import nodemailer from "nodemailer";

function getTransporter() {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });
}

/**
 * Send an email alert for newly found jobs.
 * @param {Array<{id: string, title: string, city: string, published: string, url: string}>} newJobs
 */
export async function sendJobAlert(newJobs) {
  if (newJobs.length === 0) return;

  const jobRows = newJobs
    .map(
      (j) => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;">
          <a href="${j.url}" style="color:#2563eb;font-weight:600;text-decoration:none;">${j.title}</a>
        </td>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#555;">${j.city}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;color:#555;">${new Date(j.published).toLocaleDateString()}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #eee;">
          <a href="${j.url}" style="background:#2563eb;color:#fff;padding:6px 14px;border-radius:6px;text-decoration:none;font-size:13px;">Apply Now</a>
        </td>
      </tr>`
    )
    .join("");

  const html = `
    <div style="font-family:sans-serif;max-width:620px;margin:0 auto;">
      <h2 style="color:#1e293b;">🚀 ${newJobs.length} New Job${newJobs.length > 1 ? "s" : ""} at Devsinc!</h2>
      <p style="color:#475569;">New <strong>Associate Software Engineer</strong> position${newJobs.length > 1 ? "s" : ""} in <strong>Lahore</strong> just posted — apply fast!</p>
      <table style="width:100%;border-collapse:collapse;margin-top:16px;">
        <thead>
          <tr style="background:#f1f5f9;">
            <th style="padding:10px 12px;text-align:left;font-size:13px;color:#64748b;">Title</th>
            <th style="padding:10px 12px;text-align:left;font-size:13px;color:#64748b;">City</th>
            <th style="padding:10px 12px;text-align:left;font-size:13px;color:#64748b;">Posted</th>
            <th style="padding:10px 12px;text-align:left;font-size:13px;color:#64748b;"></th>
          </tr>
        </thead>
        <tbody>${jobRows}</tbody>
      </table>
      <p style="color:#94a3b8;font-size:12px;margin-top:24px;">
        Sent by your Devsinc Job Monitor · <a href="https://apply.workable.com/devsinc-17/" style="color:#94a3b8;">View all openings</a>
      </p>
    </div>
  `;

  await getTransporter().sendMail({
    from: `"Devsinc Job Monitor" <${process.env.GMAIL_USER}>`,
    to: process.env.ALERT_EMAIL,
    subject: `🚀 ${newJobs.length} New ASE Job${newJobs.length > 1 ? "s" : ""} at Devsinc!`,
    html,
  });
}

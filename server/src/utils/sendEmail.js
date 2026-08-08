const nodemailer = require('nodemailer');
const https = require('https');

/**
 * Send an OTP or Notification Email using MailSlurp API, Nodemailer SMTP, or Dev Log
 * @param {Object} options - { email, subject, otp, message, type }
 */
const sendEmail = async ({ email, subject, otp, message, type = 'verification' }) => {
  // MailSlurp API key (preferred) — falls back to legacy Resend key
  const mailslurpApiKey = process.env.MAILSLURP_API_KEY;
  const legacyApiKey    = process.env.EMAIL_API_KEY || process.env.RESEND_API_KEY;
  const isSmtpConfigured = Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS);

  const title =
    type === 'reset'
      ? 'Password Reset Request'
      : type === 'verification'
      ? 'Email Verification Code'
      : 'RentalHub Notification';

  const badge =
    type === 'reset'
      ? '🔐 Password Reset'
      : type === 'verification'
      ? '✉️ Email Verification'
      : '🏡 RentalHub';

  const bodyText = message ||
    (type === 'reset'
      ? 'You requested a password reset. Use the 6-digit code below to set a new password. This code is valid for <strong>10 minutes</strong>.'
      : 'Please use the 6-digit code below to verify your email address and activate your RentalHub account. This code is valid for <strong>10 minutes</strong>.');

  // ── HTML Template (MailSlurp-inspired card design) ───────────────────────
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - RentalHub</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background: #f3f6fb;
      color: #142033;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }
    .shell {
      width: 100%;
      padding: 32px 12px;
      box-sizing: border-box;
    }
    .card {
      max-width: 620px;
      margin: 0 auto;
      background: #ffffff;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 24px 60px rgba(17,24,39,0.12);
    }
    .hero {
      padding: 36px 36px 28px;
      background-image: linear-gradient(135deg, #081225 0%, #0d3b66 54%, #1c7ed6 100%);
      color: #ffffff;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background-color: rgba(255,255,255,0.15);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .hero h1 {
      margin: 18px 0 10px;
      font-size: 30px;
      line-height: 1.15;
      letter-spacing: -0.03em;
      color: #ffffff;
    }
    .hero p {
      margin: 0;
      font-size: 15px;
      line-height: 1.7;
      color: rgba(255,255,255,0.88);
    }
    .content {
      padding: 30px 36px 36px;
    }
    .panel {
      margin: 24px 0;
      padding: 22px 24px;
      border-radius: 16px;
      background: #eef5ff;
      border: 1px solid #d0e4ff;
    }
    .panel-label {
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #4a7cbf;
      margin: 0 0 10px 0;
    }
    .otp-row {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      margin: 8px 0 4px;
    }
    .otp-digit {
      display: inline-block;
      width: 46px;
      height: 56px;
      line-height: 56px;
      text-align: center;
      font-size: 28px;
      font-weight: 900;
      font-family: "Courier New", Courier, monospace;
      background: #ffffff;
      border: 2px solid #a8c8f0;
      border-radius: 12px;
      color: #0d3b66;
      box-shadow: 0 2px 8px rgba(13,59,102,0.10);
    }
    .otp-note {
      text-align: center;
      font-size: 12px;
      color: #5a7a9a;
      margin: 12px 0 0;
    }
    .content p {
      font-size: 15px;
      line-height: 1.7;
      color: #334155;
      margin: 0 0 14px 0;
    }
    .divider {
      border: none;
      border-top: 1px solid #e8edf5;
      margin: 24px 0;
    }
    .footer {
      padding: 20px 36px;
      background: #f3f6fb;
      border-top: 1px solid #e2eaf5;
      text-align: center;
      font-size: 12px;
      color: #8fa3bf;
    }
    @media only screen and (max-width: 640px) {
      .shell { padding: 16px 8px; }
      .hero, .content, .footer { padding-left: 20px; padding-right: 20px; }
      .hero h1 { font-size: 24px; }
      .otp-digit { width: 36px; height: 46px; line-height: 46px; font-size: 22px; border-radius: 9px; }
    }
  </style>
</head>
<body>
  <div class="shell">
    <div class="card">

      <!-- Hero Header -->
      <div class="hero">
        <span class="badge">${badge}</span>
        <h1>🏡 RentalHub</h1>
        <p>Modern Rental Home Management — your trusted platform for listing and discovering homes.</p>
      </div>

      <!-- Body -->
      <div class="content">
        <p>${bodyText}</p>

        ${otp ? `
        <!-- OTP Panel -->
        <div class="panel">
          <p class="panel-label">Your Verification Code</p>
          <div class="otp-row">
            ${otp.split('').map(d => `<span class="otp-digit">${d}</span>`).join('')}
          </div>
          <p class="otp-note">&#9203; Expires in 10 minutes &nbsp;&middot;&nbsp; Never share this code with anyone</p>
        </div>
        ` : ''}

        <hr class="divider">
        <p style="font-size:13px; color:#8fa3bf; margin:0;">
          If you did not request this, you can safely ignore this email. Your account remains secure.
        </p>
      </div>

      <!-- Footer -->
      <div class="footer">
        <p style="margin:0 0 4px;">&copy; ${new Date().getFullYear()} RentalHub Inc. All rights reserved.</p>
        <p style="margin:0;">This is an automated message &mdash; please do not reply.</p>
      </div>

    </div>
  </div>
</body>
</html>`;

  // ── 1. MailSlurp API ───────────────────────────────────────────────────────
  if (mailslurpApiKey) {
    try {
      const transporter = nodemailer.createTransport({
        host: 'mailslurp.mx',
        port: 2525,
        secure: false,
        auth: {
          user: mailslurpApiKey,
          pass: mailslurpApiKey,
        },
      });

      const info = await transporter.sendMail({
        from: `"${process.env.FROM_NAME || 'RentalHub'}" <${process.env.FROM_EMAIL || 'noreply@rentalhub.app'}>`,
        to: email,
        subject: subject || `${title} - RentalHub`,
        html: htmlContent,
      });

      console.log(`[MailSlurp SMTP] Email sent to ${email} (MessageID: ${info.messageId})`);
      return { success: true, messageId: info.messageId };
    } catch (mailslurpErr) {
      console.warn(`[MailSlurp Warning] ${mailslurpErr.message}`);
      if (otp) console.log(`[OTP Fallback] Code for ${email}: [ ${otp} ]`);
    }
  }

  // ── 2. Legacy Resend / Email API ──────────────────────────────────────────
  if (legacyApiKey) {
    try {
      const payload = JSON.stringify({
        from: `${process.env.FROM_NAME || 'RentalHub'} <${process.env.FROM_EMAIL || 'onboarding@resend.dev'}>`,
        to: [email],
        subject: subject || `${title} - RentalHub`,
        html: htmlContent,
      });

      const options = {
        hostname: 'api.resend.com',
        path: '/emails',
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${legacyApiKey}`,
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      };

      const apiResult = await new Promise((resolve, reject) => {
        const req = https.request(options, (res) => {
          let data = '';
          res.on('data', (chunk) => { data += chunk; });
          res.on('end', () => {
            if (res.statusCode >= 200 && res.statusCode < 300) {
              resolve({ success: true, data });
            } else {
              reject(new Error(`API Error [${res.statusCode}]: ${data}`));
            }
          });
        });
        req.on('error', (err) => reject(err));
        req.write(payload);
        req.end();
      });

      console.log(`[Resend API] Email sent to ${email}`);
      return { success: true, apiResult };
    } catch (apiErr) {
      console.warn(`[Resend API Notice] ${apiErr.message}`);
      if (otp) console.log(`[OTP Fallback] Code for ${email}: [ ${otp} ]`);
    }
  }

  // ── 3. Nodemailer SMTP (Gmail / custom) ───────────────────────────────────
  if (isSmtpConfigured) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.gmail.com',
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_PORT === '465',
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      const info = await transporter.sendMail({
        from: `"${process.env.FROM_NAME || 'RentalHub'}" <${process.env.FROM_EMAIL || process.env.EMAIL_USER}>`,
        to: email,
        subject: subject || `${title} - RentalHub`,
        html: htmlContent,
      });

      console.log(`[Nodemailer SMTP] Email sent to ${email} (MessageID: ${info.messageId})`);
      return { success: true, messageId: info.messageId };
    } catch (smtpErr) {
      console.warn(`[SMTP Warning] ${smtpErr.message}`);
    }
  }

  // ── 4. Development Console Log (no email service configured) ─────────────
  console.log(`\n${'='.repeat(54)}`);
  console.log(`📧 [EMAIL SERVICE — DEV MODE]`);
  console.log(`   To      : ${email}`);
  console.log(`   Subject : ${subject || title}`);
  if (otp) {
    console.log(`   🔑 OTP  : [ ${otp} ]  (Valid 10 min)`);
  }
  console.log(`${'='.repeat(54)}\n`);

  return { success: true, otp, devMode: true };
};

module.exports = sendEmail;

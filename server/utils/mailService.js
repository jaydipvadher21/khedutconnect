import nodemailer from "nodemailer";

const isEmailConfigured =
  process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS;

let transporter = null;

if (isEmailConfigured) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export const sendEmailOtp = async (email, code) => {
  const subject = "KhedutConnect - Email Verification OTP";
  const text = `Your verification code is: ${code}\nValid for 10 minutes.`;

  if (transporter) {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: email,
      subject,
      text,
      html: `<p>Your KhedutConnect verification code is:</p><h2>${code}</h2><p>Valid for 10 minutes.</p>`,
    });
    return { sent: true, mode: "email" };
  }

  console.log(`[DEV EMAIL OTP] To: ${email} | Code: ${code}`);
  return { sent: true, mode: "console" };
};

export { isEmailConfigured };

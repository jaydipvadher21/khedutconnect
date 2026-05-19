export const sendSmsOtp = async (phone, code) => {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;

  if (accountSid && authToken && from) {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
    const body = new URLSearchParams({
      To: phone.startsWith("+") ? phone : `+91${phone.replace(/\D/g, "")}`,
      From: from,
      Body: `KhedutConnect OTP: ${code}. Valid 10 min.`,
    });
    const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
    });
    if (!res.ok) {
      const err = await res.text();
      throw new Error(`SMS failed: ${err}`);
    }
    return { sent: true, mode: "twilio" };
  }

  console.log(`[DEV SMS OTP] To: ${phone} | Code: ${code}`);
  return { sent: true, mode: "console" };
};

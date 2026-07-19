import axios from "axios";

export const sendTelegramMessage = async (lead) => {
  try {
    // Read env values at call time
    const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
      console.log("BOT:", BOT_TOKEN);
      console.log("CHAT:", CHAT_ID);
      throw new Error("Telegram environment variables are missing.");
    }

    const now = new Date();

    const formattedDate = now.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      hour12: true,
    });

    const message = `
<b>🔥 New Quote Request</b>

<b>👤 Full Name</b>
${lead.fullName}

<b>📧 Email</b>
${lead.email}

<b>📱 WhatsApp</b>
${lead.phone}

<b>👥 Team Size</b>
${lead.teamSize || "Not Provided"}

<b>🕒 Submitted</b>
${formattedDate}
`;

    const response = await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: message,
        parse_mode: "HTML",
      },
      {
        timeout: 10000,
      }
    );

    console.log("✅ Telegram Sent:", response.data);
  } catch (error) {
    console.error(
      "❌ Telegram Error:",
      error.response?.data || error.message
    );
  }
};
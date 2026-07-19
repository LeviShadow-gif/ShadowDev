import Lead from "../models/Lead.js";
import { sendTelegramMessage } from "../services/telegramService.js";

export const createLead = async (req, res) => {
  try {
    let {
      fullName,
      email,
      phone,
      teamSize,
    } = req.body;

    // Sanitize Input
    fullName = fullName?.trim();
    email = email?.trim().toLowerCase();
    phone = phone?.trim();
    teamSize = teamSize?.trim() || "Not Provided";

    // Required Validation
    if (!fullName || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please fill all required fields."
      });
    }

    // Full Name Validation
    if (fullName.length < 2 || fullName.length > 60) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid full name."
      });
    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address."
      });
    }

    // Phone Validation
    const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

    if (!phoneRegex.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid phone number."
      });
    }

    // Save Lead
    const lead = await Lead.create({
      fullName,
      email,
      phone,
      teamSize,
    });

    // Telegram Notification
    await sendTelegramMessage(lead);

    return res.status(201).json({
      success: true,
      message: "Quote request submitted successfully.",
      leadId: lead._id,
    });

  } catch (error) {
    console.error("Lead Submission Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
import { generateVerificationOtpEmailTemplate } from "./emailTemplates.js";
import { sendEmail } from "./sendEmail.js";

export async function sendVerificationCode(verificationCode, email, res) {
  try {
    const message = generateVerificationOtpEmailTemplate(verificationCode);

    // ✅ Await the sendEmail call to ensure completion
    await sendEmail({
      email: email,
      subject: "Verification Code (DigiLibrary)",
      message,
    });

    // ✅ Send a clear, proper response
    return res.status(200).json({
      success: true,
      message: `Verification code sent to ${email} successfully`,
    });
  } catch (error) {
    console.error("Error sending verification code:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to send verification code. Please try again later.",
    });
  }
}


const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

const sendResetEmail = async (email, resetLink) => {
  await transporter.sendMail({
    from: `"FinTrack" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "FinTrack Password Reset",
    html: `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>FinTrack Password Reset</h2>
        <p>We received a request to reset your password.</p>
        <p>Click the button below to create a new password:</p>
        <a href="${resetLink}"
           style="background: #7655d9; color: white;
           padding: 12px 20px; text-decoration: none;
           border-radius: 5px;">
          Reset Password
        </a>
        <p>This link expires in 15 minutes.</p>
        <p>If you did not request this, please ignore this email.</p>
      </div>
    `
  });
};

module.exports = sendResetEmail;

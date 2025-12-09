import nodemailer from "nodemailer";
import { env } from "../../config/env.js";

// Create reusable transporter
let transporter;

function getTransporter() {
    if (!transporter) {
        // For development, use Ethereal (fake SMTP)
        // For production, use real SMTP service (Gmail, SendGrid, etc.)
        if (env.nodeEnv === "development") {
            // Using Gmail for development (you can also use Ethereal)
            transporter = nodemailer.createTransport({
                service: "gmail",
                auth: {
                    user: process.env.EMAIL_USER || "your-email@gmail.com",
                    pass: process.env.EMAIL_PASSWORD || "your-app-password",
                },
            });
        } else {
            // Production SMTP settings
            transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST,
                port: process.env.SMTP_PORT || 587,
                secure: process.env.SMTP_SECURE === "true",
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASSWORD,
                },
            });
        }
    }
    return transporter;
}

export async function sendPasswordResetEmail(email, resetToken, userName) {
    const resetUrl = `${process.env.FRONTEND_URL || "http://localhost:5175"}/reset-password?token=${resetToken}`;

    const mailOptions = {
        from: process.env.EMAIL_FROM || '"Zedny CRM" <noreply@zedny.com>',
        to: email,
        subject: "Password Reset Request - Zedny CRM",
        html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
          .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px; }
          .warning { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 12px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Zedny CRM</h1>
            <p>Password Reset Request</p>
          </div>
          <div class="content">
            <p>Hi ${userName},</p>
            <p>We received a request to reset your password for your Zedny CRM account.</p>
            <p>Click the button below to reset your password:</p>
            <a href="${resetUrl}" class="button">Reset Password</a>
            <p>Or copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #2563eb;">${resetUrl}</p>
            <div class="warning">
              <strong>⚠️ Security Notice:</strong>
              <ul>
                <li>This link will expire in 1 hour</li>
                <li>If you didn't request this reset, please ignore this email</li>
                <li>Never share this link with anyone</li>
              </ul>
            </div>
          </div>
          <div class="footer">
            <p>© ${new Date().getFullYear()} Zedny CRM. All rights reserved.</p>
            <p>This is an automated email, please do not reply.</p>
          </div>
        </div>
      </body>
      </html>
    `,
        text: `
      Hi ${userName},

      We received a request to reset your password for your Zedny CRM account.

      Click the link below to reset your password:
      ${resetUrl}

      This link will expire in 1 hour.

      If you didn't request this reset, please ignore this email.

      © ${new Date().getFullYear()} Zedny CRM
    `,
    };

    try {
        const info = await getTransporter().sendMail(mailOptions);
        console.log("✅ Password reset email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("❌ Error sending email:", error);
        throw error;
    }
}

export async function sendWelcomeEmail(email, userName) {
    const mailOptions = {
        from: process.env.EMAIL_FROM || '"Zedny CRM" <noreply@zedny.com>',
        to: email,
        subject: "Welcome to Zedny CRM!",
        html: `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #2563eb 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
          .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
          .button { display: inline-block; padding: 12px 30px; background: #2563eb; color: white; text-decoration: none; border-radius: 6px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to Zedny CRM!</h1>
          </div>
          <div class="content">
            <p>Hi ${userName},</p>
            <p>Your account has been successfully created!</p>
            <p>You can now login and start managing your business.</p>
            <a href="${process.env.FRONTEND_URL || "http://localhost:5175"}/login" class="button">Go to Login</a>
          </div>
        </div>
      </body>
      </html>
    `,
    };

    try {
        const info = await getTransporter().sendMail(mailOptions);
        console.log("✅ Welcome email sent:", info.messageId);
        return info;
    } catch (error) {
        console.error("❌ Error sending welcome email:", error);
        // Don't throw error for welcome email, it's not critical
    }
}

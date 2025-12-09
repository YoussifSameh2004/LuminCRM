import { pool } from "../../db/index.js";
import { generateResetToken, getResetTokenExpiry } from "../../common/utils/token.js";
import { sendPasswordResetEmail } from "../../common/utils/email.js";
import { hashPassword } from "../../common/utils/crypto.js";
import { findUserByEmail } from "../users/user.repository.js";
import { ApiError } from "../../common/errors/ApiError.js";

export async function requestPasswordResetService(email) {
    // Find user by email
    const user = await findUserByEmail(email);

    if (!user) {
        // Don't reveal if email exists or not (security best practice)
        return { success: true, message: "If the email exists, a reset link has been sent" };
    }

    // Check if user is active
    if (!user.is_active) {
        throw new ApiError(403, "Account is deactivated");
    }

    // Generate reset token
    const resetToken = generateResetToken();
    const expiresAt = getResetTokenExpiry();

    // Save token to database
    await pool.query(
        `INSERT INTO password_reset_tokens (user_id, token, expires_at)
     VALUES ($1, $2, $3)`,
        [user.id, resetToken, expiresAt]
    );

    // Send email
    try {
        await sendPasswordResetEmail(user.email, resetToken, user.full_name);
    } catch (emailError) {
        console.error("Failed to send reset email:", emailError);
        // Don't throw error, token is still valid
    }

    return { success: true, message: "If the email exists, a reset link has been sent" };
}

export async function resetPasswordService(token, newPassword) {
    // Find valid token
    const result = await pool.query(
        `SELECT prt.*, u.id as user_id, u.email, u.is_active
     FROM password_reset_tokens prt
     JOIN users u ON prt.user_id = u.id
     WHERE prt.token = $1 AND prt.used = false AND prt.expires_at > NOW()`,
        [token]
    );

    if (result.rows.length === 0) {
        throw new ApiError(400, "Invalid or expired reset token");
    }

    const tokenData = result.rows[0];

    // Check if user is active
    if (!tokenData.is_active) {
        throw new ApiError(403, "Account is deactivated");
    }

    // Hash new password
    const passwordHash = await hashPassword(newPassword);

    // Update password
    await pool.query(
        `UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2`,
        [passwordHash, tokenData.user_id]
    );

    // Mark token as used
    await pool.query(
        `UPDATE password_reset_tokens SET used = true WHERE id = $1`,
        [tokenData.id]
    );

    return { success: true, message: "Password reset successfully" };
}

export async function cleanupExpiredTokens() {
    // Delete expired tokens (run this periodically)
    await pool.query(
        `DELETE FROM password_reset_tokens WHERE expires_at < NOW()`
    );
}

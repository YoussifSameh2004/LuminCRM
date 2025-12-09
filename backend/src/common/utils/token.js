import crypto from "crypto";

export function generateResetToken() {
    return crypto.randomBytes(32).toString("hex");
}

export function getResetTokenExpiry() {
    // Token expires in 1 hour
    const expiry = new Date();
    expiry.setHours(expiry.getHours() + 1);
    return expiry;
}

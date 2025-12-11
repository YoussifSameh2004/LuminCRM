
// Mock Email Service
// In a real application, you would use a library like nodemailer here.

export async function sendInvitationEmail(email, link) {
    console.log("========================================");
    console.log(`[MOCK EMAIL] Sending Invitation to: ${email}`);
    console.log(`[MOCK EMAIL] Link: ${link}`);
    console.log("========================================");

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    return true;
}

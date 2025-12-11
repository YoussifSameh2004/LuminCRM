import * as userRepo from "./user.repository.js";
import { ApiError } from "../../common/errors/ApiError.js";
import { hashPassword } from "../../common/utils/crypto.js";
import crypto from "crypto";
import { sendInvitationEmail } from "../../services/email.service.js";

export async function updateUserRoleService(userId, roleId, requestingUserId) {
    // Verify the role exists
    const role = await userRepo.findRoleById(roleId);
    if (!role) {
        throw new ApiError(400, "Invalid role ID");
    }

    // Verify the user exists
    const user = await userRepo.findUserById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Prevent users from changing their own role
    if (userId === requestingUserId) {
        throw new ApiError(403, "You cannot change your own role");
    }

    // Update the role
    const updatedUser = await userRepo.updateUserRole(userId, roleId);

    return {
        id: updatedUser.id,
        fullName: updatedUser.full_name,
        email: updatedUser.email,
        roleId: updatedUser.role_id,
        isActive: updatedUser.is_active,
        createdAt: updatedUser.created_at,
        updatedAt: updatedUser.updated_at
    };
}

export async function updateUserStatusService(userId, isActive, requestingUserId) {
    // Verify the user exists
    const user = await userRepo.findUserById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // Prevent users from deactivating themselves
    if (userId === requestingUserId) {
        throw new ApiError(403, "You cannot deactivate your own account");
    }

    // Update the status
    const updatedUser = await userRepo.updateUserStatus(userId, isActive);

    return {
        id: updatedUser.id,
        fullName: updatedUser.full_name,
        email: updatedUser.email,
        roleId: updatedUser.role_id,
        isActive: updatedUser.is_active,
        createdAt: updatedUser.created_at,
        updatedAt: updatedUser.updated_at
    };
}

export async function updateUserProfileService(userId, updates, requestingUserId, isAdmin) {
    // Non-admin users can only update their own profile
    if (!isAdmin && userId !== requestingUserId) {
        throw new ApiError(403, "You can only update your own profile");
    }

    // Verify the user exists
    const user = await userRepo.findUserById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    // If email is being updated, check it's not already taken
    if (updates.email && updates.email !== user.email) {
        const existingUser = await userRepo.findUserByEmail(updates.email);
        if (existingUser) {
            throw new ApiError(400, "Email already in use");
        }
    }

    // Update the profile
    const updatedUser = await userRepo.updateUserProfile(userId, updates);

    return {
        id: updatedUser.id,
        fullName: updatedUser.full_name,
        email: updatedUser.email,
        roleId: updatedUser.role_id,
        isActive: updatedUser.is_active,
        createdAt: updatedUser.created_at,
        updatedAt: updatedUser.updated_at
    };
}

export async function inviteUserService({ email, roleId, companyId }) {
    // Check if user exists
    const existingUser = await userRepo.findUserByEmail(email);
    if (existingUser) {
        // In a real app, we might invite them to join another company (multi-company user)
        // For this single-company implementation, we'll error if they already exist
        throw new ApiError(400, "User with this email already exists");
    }

    // Check if invitation exists
    // We could check if there is a pending invitation for this email
    // For simplicity, we just create a new one (or could update existing)

    const token = crypto.randomBytes(32).toString("hex");

    const invitation = await userRepo.createInvitation({
        email,
        companyId,
        roleId,
        token
    });

    const invitationLink = `http://localhost:5173/invitations/${token}`;
    await sendInvitationEmail(email, invitationLink);

    return {
        message: "Invitation sent successfully",
        invitationLink, // Returning for debug/dev convenience
        token
    };
}

export async function getInvitationService(token) {
    const invitation = await userRepo.findInvitationByToken(token);
    if (!invitation) {
        throw new ApiError(404, "Invalid or expired invitation token");
    }
    if (invitation.status !== 'PENDING') {
        throw new ApiError(400, "Invitation has already been responded to");
    }
    return invitation;
}

export async function acceptInvitationService(token, { fullName, password }) {
    const invitation = await userRepo.findInvitationByToken(token);
    if (!invitation || invitation.status !== 'PENDING') {
        throw new ApiError(400, "Invalid or expired invitation");
    }

    // Create the user
    const passwordHash = await hashPassword(password);
    const newUser = await userRepo.createUser({
        fullName,
        email: invitation.email,
        passwordHash,
        roleId: invitation.role_id,
        companyId: invitation.company_id
    });

    // Mark invitation as accepted
    await userRepo.updateInvitationStatus(invitation.id, 'ACCEPTED');

    return newUser;
}

export async function rejectInvitationService(token) {
    const invitation = await userRepo.findInvitationByToken(token);
    if (!invitation || invitation.status !== 'PENDING') {
        throw new ApiError(400, "Invalid or expired invitation");
    }

    // Mark invitation as rejected
    await userRepo.updateInvitationStatus(invitation.id, 'REJECTED');

    return { message: "Invitation rejected" };
}

export async function assignUserToCompanyService(userId, companyId, roleId) {
    const user = await userRepo.findUserById(userId);
    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const updatedUser = await userRepo.updateUserCompany(userId, companyId, roleId);

    return {
        id: updatedUser.id,
        fullName: updatedUser.full_name,
        email: updatedUser.email,
        roleId: updatedUser.role_id,
        companyId: updatedUser.company_id,
        updatedAt: updatedUser.updated_at
    };
}


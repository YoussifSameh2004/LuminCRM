import * as userRepo from "./user.repository.js";
import { ApiError } from "../../common/errors/ApiError.js";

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

import { findAllUsers } from "./user.repository.js";
import * as userService from "./user.service.js";

export async function getMe(req, res) {
  res.json({
    success: true,
    user: {
      id: req.user.userId,
      role: req.user.role,
    },
  });
}

export async function getAllUsers(req, res, next) {
  try {
    const users = await findAllUsers();
    res.json({
      success: true,
      users,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateUserRole(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const { roleId } = req.body;
    const requestingUserId = req.user.userId;

    const updatedUser = await userService.updateUserRoleService(
      userId,
      roleId,
      requestingUserId
    );

    res.json({
      success: true,
      message: "User role updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateUserStatus(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const { isActive } = req.body;
    const requestingUserId = req.user.userId;

    const updatedUser = await userService.updateUserStatusService(
      userId,
      isActive,
      requestingUserId
    );

    res.json({
      success: true,
      message: `User ${isActive ? 'activated' : 'deactivated'} successfully`,
      user: updatedUser,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateUserProfile(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const updates = req.body;
    const requestingUserId = req.user.userId;
    const isAdmin = req.user.role === 'ADMIN';

    const updatedUser = await userService.updateUserProfileService(
      userId,
      updates,
      requestingUserId,
      isAdmin
    );

    res.json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    next(err);
  }
}

import { findAllUsers } from "./user.repository.js";
import * as userService from "./user.service.js";
import { pool } from "../../db/index.js";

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

export async function getLoginLogs(req, res, next) {
  try {
    const result = await pool.query(`
      SELECT 
        ll.id,
        ll.created_at,
        ll.success,
        ll.ip_address,
        ll.user_agent,
        u.full_name,
        u.email
      FROM login_logs ll
      LEFT JOIN users u ON ll.user_id = u.id
      ORDER BY ll.created_at DESC
      LIMIT 100
    `);
    res.json({
      success: true,
      logs: result.rows,
    });
  } catch (err) {
    next(err);
  }
}
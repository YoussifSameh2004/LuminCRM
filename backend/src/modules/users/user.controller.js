import { findAllUsers, findUserById } from "./user.repository.js";
import * as userService from "./user.service.js";
import { pool } from "../../db/index.js";

export async function getMe(req, res, next) {
  try {
    const user = await findUserById(req.user.userId);
    if (!user) {
      // Token valid but user gone?
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Sanitize
    delete user.password_hash;

    res.json({
      success: true,
      user: {
        id: user.id,
        role: user.role_name, // repository returns role_name
        full_name: user.full_name,
        email: user.email,
        is_active: user.is_active, // Use consistent casing from schema (is_active) or map to isActive? Schema is is_active.
        createdAt: user.created_at,
        lastLogin: user.last_login
      },
    });
  } catch (err) {
    next(err);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const isSuperAdmin = req.user.role === 'SUPER_ADMIN';
    // If Super Admin, allow filtering by query param, otherwise show all (if companyId is null)
    // If Tenant User, force their companyId

    let targetCompanyId = req.user.companyId;

    if (isSuperAdmin) {
      // If query param provided, filter by it. Else show all.
      // Note: req.user.companyId for Super Admin is likely null.
      if (req.query.companyId) {
        targetCompanyId = parseInt(req.query.companyId);
      } else {
        targetCompanyId = null; // Show all
      }
    }

    const users = await findAllUsers(targetCompanyId);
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
    const { userId } = req.query;

    let query = `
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
    `;

    const params = [];
    if (userId) {
      query += ` WHERE ll.user_id = $1`;
      params.push(userId);
    }

    query += ` ORDER BY ll.created_at DESC LIMIT 100`;

    const result = await pool.query(query, params);

    res.json({
      success: true,
      logs: result.rows,
    });
  } catch (err) {
    next(err);
  }
}


export async function inviteUser(req, res, next) {
  try {
    const { email, roleId } = req.body; // Full name not needed for invite
    const requesterCompanyId = req.user.companyId;
    const isSuperAdmin = req.user.role === 'SUPER_ADMIN';

    let targetCompanyId = requesterCompanyId;
    if (isSuperAdmin && req.body.companyId) {
      targetCompanyId = req.body.companyId;
    }

    if (!targetCompanyId) {
      return res.status(400).json({ message: "Company Context required" });
    }

    const result = await userService.inviteUserService({
      email,
      roleId,
      companyId: targetCompanyId
    });

    res.status(201).json({
      success: true,
      ...result
    });
  } catch (err) {
    next(err);
  }
}

export async function getInvitation(req, res, next) {
  try {
    const { token } = req.params;
    const invitation = await userService.getInvitationService(token);
    res.json({ success: true, invitation });
  } catch (err) {
    next(err);
  }
}

export async function respondToInvitation(req, res, next) {
  try {
    const { token } = req.params;
    const { action, fullName, password } = req.body; // action: 'accept' | 'reject'

    if (action === 'accept') {
      if (!fullName || !password) {
        return res.status(400).json({ message: "Full Name and Password required to accept" });
      }
      const newUser = await userService.acceptInvitationService(token, { fullName, password });
      return res.json({ success: true, message: "Invitation accepted", user: newUser });
    } else if (action === 'reject') {
      await userService.rejectInvitationService(token);
      return res.json({ success: true, message: "Invitation rejected" });
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }
  } catch (err) {
    next(err);
  }
}

export async function assignUserToCompany(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const { companyId, roleId } = req.body;

    // Super Admin check is handled by route middleware, but double check
    if (req.user.role !== 'SUPER_ADMIN') {
      return res.status(403).json({ message: "Only Super Admin can reassign companies" });
    }

    const updatedUser = await userService.assignUserToCompanyService(userId, companyId, roleId);

    res.json({
      success: true,
      message: "User assigned to company successfully",
      user: updatedUser
    });
  } catch (err) {
    next(err);
  }
}
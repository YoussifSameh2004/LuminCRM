import { Router } from "express";
import {
  getMe,
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  updateUserProfile,
  getLoginLogs
} from "./user.controller.js";
import { authMiddleware, requireRoles } from "../../common/middlewares/auth.js";
import { ROLES } from "../../common/constants/roles.js";
import { validate } from "../../common/middlewares/validate.js";
import {
  updateRoleSchema,
  updateStatusSchema,
  updateProfileSchema
} from "./user.validators.js";

const router = Router();

// current logged-in user
router.get("/me", authMiddleware, getMe);

// list all users (ADMIN only)
router.get(
  "/",
  authMiddleware,
  requireRoles(ROLES.ADMIN),
  getAllUsers
);

// update user role (ADMIN only)
router.patch(
  "/:id/role",
  authMiddleware,
  requireRoles(ROLES.ADMIN),
  validate(updateRoleSchema),
  updateUserRole
);

// update user status (ADMIN only)
router.patch(
  "/:id/status",
  authMiddleware,
  requireRoles(ROLES.ADMIN),
  validate(updateStatusSchema),
  updateUserStatus
);

// update user profile (user can update own, ADMIN can update any)
router.patch(
  "/:id/profile",
  authMiddleware,
  validate(updateProfileSchema),
  updateUserProfile
);

router.get(
  "/login-logs",
  authMiddleware,
  requireRoles(ROLES.ADMIN),
  getLoginLogs
);

export default router;

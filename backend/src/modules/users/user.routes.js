import { Router } from "express";
import {
  getMe,
  getAllUsers,
  updateUserRole,
  updateUserStatus,
  updateUserProfile,
  getLoginLogs,
  inviteUser,
  assignUserToCompany,
  getInvitation,
  respondToInvitation
} from "./user.controller.js";
import { authMiddleware, requireRoles } from "../../common/middlewares/auth.js";
import { checkCompanyStatus } from "../../common/middlewares/checkCompanyStatus.js";
import { ROLES } from "../../common/constants/roles.js";
import { validate } from "../../common/middlewares/validate.js";
import {
  updateRoleSchema,
  updateStatusSchema,
  updateProfileSchema,
  inviteUserSchema
} from "./user.validators.js";

const router = Router();


// current logged-in user
router.get("/me", authMiddleware, checkCompanyStatus, getMe);

// list all users (ADMIN only)
router.get(
  "/",
  authMiddleware,
  checkCompanyStatus,
  requireRoles(ROLES.ADMIN),
  getAllUsers
);

// update user role (ADMIN only)
router.patch(
  "/:id/role",
  authMiddleware,
  checkCompanyStatus,
  requireRoles(ROLES.ADMIN),
  validate(updateRoleSchema),
  updateUserRole
);

// update user status (ADMIN only)
router.patch(
  "/:id/status",
  authMiddleware,
  checkCompanyStatus,
  requireRoles(ROLES.ADMIN),
  validate(updateStatusSchema),
  updateUserStatus
);

// update user profile (user can update own, ADMIN can update any)
router.patch(
  "/:id/profile",
  authMiddleware,
  checkCompanyStatus,
  validate(updateProfileSchema),
  updateUserProfile
);

router.get(
  "/login-logs",
  authMiddleware,
  checkCompanyStatus,
  requireRoles(ROLES.ADMIN),
  getLoginLogs
);

// Invite user (Any Admin can invite to their company)
router.post(
  "/invite",
  authMiddleware,
  checkCompanyStatus,
  requireRoles(ROLES.ADMIN, ROLES.SUPER_ADMIN),
  validate(inviteUserSchema),
  inviteUser
);

// Assign company (SUPER_ADMIN only)
router.put(
  "/:id/assign-company",
  authMiddleware,
  requireRoles(ROLES.SUPER_ADMIN),
  assignUserToCompany
);

// Public routes for accepting/rejecting invitations
router.get("/invitations/:token", getInvitation);
router.post("/invitations/:token/respond", respondToInvitation);

export default router;

import { Router } from "express";
import { registerController, loginController, requestPasswordResetController, resetPasswordController, refreshAccessTokenController } from "./auth.controller.js";
import { validate } from "../../common/middlewares/validate.js";
import { requestPasswordResetSchema, resetPasswordSchema } from "./auth.validators.js";

const router = Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.post("/request-password-reset", validate(requestPasswordResetSchema), requestPasswordResetController);
router.post("/reset-password", validate(resetPasswordSchema), resetPasswordController);
router.post("/refresh", refreshAccessTokenController);

export default router;

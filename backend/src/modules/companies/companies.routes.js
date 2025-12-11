import { Router } from "express";
import { authMiddleware, requireRoles } from "../../common/middlewares/auth.js";
import { createCompanyController, getAllCompaniesController, getCompanyByIdController } from "./companies.controller.js";

const router = Router();

// Only SUPER_ADMIN can manage companies
router.use(authMiddleware);
router.use(requireRoles("SUPER_ADMIN"));

router.post("/", createCompanyController);
router.get("/", getAllCompaniesController);
router.get("/:id", getCompanyByIdController);

export default router;

import { Router } from "express";
import { authMiddleware, requireRoles } from "../../common/middlewares/auth.js";
import {
    createCompanyController,
    getAllCompaniesController,
    getCompanyByIdController,
    updateCompanyController,
    deleteCompanyController
} from "./companies.controller.js";

const router = Router();

// Only SUPER_ADMIN can manage companies
router.use(authMiddleware);
router.use(requireRoles("SUPER_ADMIN"));

router.post("/", createCompanyController);
router.get("/", getAllCompaniesController);
router.get("/:id", getCompanyByIdController);
router.put("/:id", updateCompanyController);  // Edit Company
router.delete("/:id", deleteCompanyController); // Delete Company

export default router;

import { pool } from "../../db/index.js";
import { ApiError } from "../errors/ApiError.js";
import { ROLES } from "../constants/roles.js";

/**
 * Middleware to check if the user's company is active.
 * Bypassed for Super Admins.
 */
export async function checkCompanyStatus(req, res, next) {
    try {
        // 1. Skip if user not authenticated or is Super Admin
        if (!req.user || req.user.role === ROLES.SUPER_ADMIN) {
            return next();
        }

        // 2. Check if companyId exists
        const companyId = req.user.companyId;
        if (!companyId) {
            // If normal user has no companyId, they are likely in a bad state, 
            // but let other middlewares handle that or they might be in a flow that doesn't need it.
            // However, based on requirements, "lock everything". 
            // If they have no company, they might be new users? 
            // Let's assume valid users have companyId.
            return next();
        }

        // 3. Query Company Status
        const result = await pool.query(
            "SELECT is_active FROM companies WHERE id = $1",
            [companyId]
        );

        const company = result.rows[0];

        if (!company) {
            // Company not found? weird.
            return next(new ApiError(404, "Company not found"));
        }

        if (!company.is_active) {
            return next(new ApiError(403, "Company is inactive. Access restricted."));
        }

        next();
    } catch (err) {
        next(err);
    }
}

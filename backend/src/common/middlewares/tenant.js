import { ROLES } from "../../common/constants/roles.js";

/**
 * Middleware to enforce tenant context.
 * Ensures that req.user has a companyId (unless Super Admin operating globally).
 */
export function requireTenant(req, res, next) {
    // 1. If user is not authenticated yet (authMiddleware missed it?)
    if (!req.user) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    // 2. Super Admin bypass?
    // By default, we might want Super Admin to masquerade as a tenant or see all.
    // For now, if Super Admin has NO companyId in token (or wants global access), we skip.
    if (req.user.role === ROLES.SUPER_ADMIN) {
        // If specific logic is needed, add here.
        return next();
    }

    // 3. Normal users MUST have companyId
    if (!req.user.companyId) {
        return res.status(403).json({ message: "No tenant context found in token" });
    }

    next();
}

/**
 * Helper to build tenant-scoped query.
 * Usage: const query = buildTenantQuery('SELECT * FROM users', req.user);
 * 
 * @param {string} baseQuery - SQL query string
 * @param {object} user - req.user object
 * @returns {object} - { text: string, values: array } OR modifies your params
 */
// Actually, simpler to just export a helper function that returns the WHERE clause
export function getTenantWhereClause(user, alias = "") {
    if (user.role === ROLES.SUPER_ADMIN) {
        return "1=1"; // No filter
    }
    const prefix = alias ? `${alias}.` : "";
    return `${prefix}company_id = ${user.companyId}`;
}

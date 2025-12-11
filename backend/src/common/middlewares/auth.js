import { verifyAccessToken } from "../utils/crypto.js";

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    // decoded contains: { userId, role, companyId, iat, exp }
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

// roles is array of allowed roles: ["ADMIN", "MANAGER"]
export function requireRoles(...roles) {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      return res.status(403).json({ message: "Forbidden" });
    }

    // Allow SUPER_ADMIN to access everything?
    // Or just check specific roles. 
    // Usually SUPER_ADMIN should have access to most things, but let's be explicit.
    if (req.user.role === "SUPER_ADMIN") {
      return next();
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Insufficient role" });
    }

    next();
  };
}

export function requireTenant(req, res, next) {
  // If SUPER_ADMIN, they might not have a fixed companyId in token, or they might ignoring it.
  // Ideally, for tenant-scoped operations, SUPER_ADMIN should either specify a tenant 
  // or operate in a context where tenant is irrelevant.

  // However, for typical queries "list my users", if SUPER_ADMIN calls it, 
  // they might want to see ALL users or users of a specific company.

  // For now, simple check:
  if (req.user.role === "SUPER_ADMIN") {
    return next();
  }

  if (!req.user.companyId) {
    return res.status(403).json({ message: "No tenant context found" });
  }

  next();
}

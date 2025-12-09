import { verifyAccessToken } from "../utils/crypto.js";

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    // decoded contains: { userId, role, iat, exp }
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

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Insufficient role" });
    }

    next();
  };
}

import {
  findUserByEmail,
  createUser,
  findRoleByName,
  logLogin,
  findUserById,
} from "../users/user.repository.js";
import {
  hashPassword,
  comparePassword,
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken
} from "../../common/utils/crypto.js";
import { ROLES } from "../../common/constants/roles.js";

export async function registerUser({ fullName, email, password }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    const err = new Error("Email already registered");
    err.status = 400;
    throw err;
  }

  // const role = await findRoleByName(ROLES.SALES); // Default role removed
  const passwordHash = await hashPassword(password);

  // Default to company 1 for public registration for now
  // In a real multi-tenant app, you might create a company or require an invite code
  // const defaultCompanyId = 1; 

  const user = await createUser({
    fullName,
    email,
    passwordHash,
    roleId: null, // explicit null for new users
    companyId: null, // explicit null (Pending Assignment)
  });

  const payload = { userId: user.id, role: null, companyId: null };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  return { user, accessToken, refreshToken };
}

export async function loginUser({ email, password, ip, userAgent }) {
  const user = await findUserByEmail(email);
  if (!user) {
    await logLogin({ userId: null, ip, userAgent, success: false });
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  if (user.is_active === false) {
    await logLogin({ userId: user.id, ip, userAgent, success: false });
    const err = new Error("Account is inactive. Please contact support.");
    err.status = 403;
    throw err;
  }

  const valid = await comparePassword(password, user.password_hash);
  if (!valid) {
    await logLogin({ userId: user.id, ip, userAgent, success: false });
    const err = new Error("Invalid credentials");
    err.status = 401;
    throw err;
  }

  await logLogin({ userId: user.id, ip, userAgent, success: true });

  const payload = {
    userId: user.id,
    role: user.role_name || ROLES.SALES,
    companyId: user.company_id, // Added companyId to token
  };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role_name || ROLES.SALES,
      companyId: user.company_id,
      companyName: user.company_name,
      companyIsActive: user.company_is_active,
    },
    accessToken,
    refreshToken,
  };
}

export async function refreshAccessTokenService(refreshToken) {
  if (!refreshToken) {
    const err = new Error("No refresh token provided");
    err.status = 401;
    throw err;
  }

  let payload;
  try {
    payload = verifyRefreshToken(refreshToken);
  } catch (err) {
    const error = new Error("Invalid or expired refresh token");
    error.status = 401;
    throw error;
  }

  const user = await findUserById(payload.userId);
  if (!user || !user.is_active) {
    const err = new Error("User not found or inactive");
    err.status = 403;
    throw err;
  }

  const newPayload = {
    userId: user.id,
    role: user.role_name,
    companyId: user.company_id,
  };

  const newAccessToken = signAccessToken(newPayload);
  // Ideally, valid refresh tokens stay valid until expiry, or we rotate them.
  // For simplicity here, we return a new access token and keep the old refresh token (or issue a new one).
  // Let's issue a new one to keep expiration moving forward (Rotation).
  const newRefreshToken = signRefreshToken(newPayload);

  return { accessToken: newAccessToken, refreshToken: newRefreshToken, user };
}

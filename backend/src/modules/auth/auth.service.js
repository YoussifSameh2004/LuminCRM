import {
  findUserByEmail,
  createUser,
  findRoleByName,
  logLogin,
} from "../users/user.repository.js";
import {
  hashPassword,
  comparePassword,
  signAccessToken,
  signRefreshToken,
} from "../../common/utils/crypto.js";
import { ROLES } from "../../common/constants/roles.js";

export async function registerUser({ fullName, email, password }) {
  const existing = await findUserByEmail(email);
  if (existing) {
    const err = new Error("Email already registered");
    err.status = 400;
    throw err;
  }

  const role = await findRoleByName(ROLES.SALES); // default role
  const passwordHash = await hashPassword(password);

  const user = await createUser({
    fullName,
    email,
    passwordHash,
    roleId: role?.id || null,
  });

  const payload = { userId: user.id, role: ROLES.SALES };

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
  };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  return {
    user: {
      id: user.id,
      full_name: user.full_name,
      email: user.email,
      role: user.role_name || ROLES.SALES,
    },
    accessToken,
    refreshToken,
  };
}

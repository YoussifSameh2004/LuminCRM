import { registerUser, loginUser, refreshAccessTokenService as refreshAccessToken } from "./auth.service.js";
import { requestPasswordResetService, resetPasswordService } from "./passwordReset.service.js";

export async function registerController(req, res, next) {
  try {
    const { fullName, email, password } = req.body;
    const result = await registerUser({ fullName, email, password });

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).json({
      success: true,
      user: result.user,
      accessToken: result.accessToken,
    });
  } catch (err) {
    next(err);
  }
}

export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;

    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.get("user-agent") || "";

    const result = await loginUser({
      email,
      password,
      ip,
      userAgent,
    });

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      user: result.user,
      accessToken: result.accessToken,
    });
  } catch (err) {
    next(err);
  }
}

export async function requestPasswordResetController(req, res, next) {
  try {
    const { email } = req.body;
    const result = await requestPasswordResetService(email);

    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function resetPasswordController(req, res, next) {
  try {
    const { token, newPassword } = req.body;
    const result = await resetPasswordService(token, newPassword);

    res.json(result);
  } catch (err) {
    next(err);
  }
}


export async function refreshAccessTokenController(req, res, next) {
  try {
    // Try cookie first, then body
    const refreshToken = req.cookies.refreshToken || req.body.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({ message: "Refresh Token Required" });
    }

    const result = await refreshAccessToken(refreshToken);

    // Set new refresh token cookie
    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      accessToken: result.accessToken,
      refreshToken: result.refreshToken, // verify if client needs to update localStorage
      user: result.user
    });
  } catch (err) {
    next(err);
  }
}

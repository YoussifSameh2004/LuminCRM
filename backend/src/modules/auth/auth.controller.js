import { registerUser, loginUser } from "./auth.service.js";

export async function registerController(req, res, next) {
  try {
    const { fullName, email, password } = req.body;

    const { user, accessToken, refreshToken } = await registerUser({
      fullName,
      email,
      password,
    });

    res
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false, // change to true in production with HTTPS
      })
      .status(201)
      .json({
        success: true,
        user,
        accessToken,
      });
  } catch (err) {
    next(err);
  }
}

export async function loginController(req, res, next) {
  try {
    const { email, password } = req.body;

    const ip = req.ip;
    const userAgent = req.get("user-agent");

    const { user, accessToken, refreshToken } = await loginUser({
      email,
      password,
      ip,
      userAgent,
    });

    res
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      })
      .json({
        success: true,
        user,
        accessToken,
      });
  } catch (err) {
    next(err);
  }
}

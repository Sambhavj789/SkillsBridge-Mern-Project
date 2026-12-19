import jwt from "jsonwebtoken";

function refreshToken(jwtPayload, res) {
  const token = jwt.sign(jwtPayload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRY,
  });

  // Send token in cookies
  const isProduction = process.env.MODE == "production";
  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
}

export default refreshToken;

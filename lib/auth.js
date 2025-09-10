// lib/auth.js
import jwt from "jsonwebtoken";

export function verifyToken(req) {
  const { hotel_token } = req.cookies;
  if (!hotel_token) return null;

  try {
    return jwt.verify(hotel_token, process.env.JWT_SECRET);
  } catch (err) {
    return null;
  }
}

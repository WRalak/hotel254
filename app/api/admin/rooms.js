import { verifyToken } from "../../../lib/auth";

export default async function handler(req, res) {
  const user = verifyToken(req);
  if (!user || user.role !== "admin") {
    return res.status(403).json({ error: "Not authorized" });
  }

  // admin-only logic here
}

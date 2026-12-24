import { Router } from "express";
import bcrypt from "bcryptjs";
import { rateLimit } from "express-rate-limit";
import { db } from "../db.js";
import { signToken, requireAuth } from "../auth.js";

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 });

router.post("/signup", limiter, async (req, res) => {
  const name = String(req.body?.name ?? "").trim();
  const email = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password ?? "");

  if (
    !name ||
    name.length > 80 ||
    email.length > 190 ||
    !/^\S+@\S+\.\S+$/.test(email)
  ) {
    return res
      .status(400)
      .json({ message: "Enter your name and a valid email." });
  }
  // bcrypt only reads the first 72 bytes
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    return res
      .status(400)
      .json({ message: "Password must be 8 to 72 characters." });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      "INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)",
      [name, email, hash],
    );
    const user = { id: result.insertId, name, email };
    res.status(201).json({ token: signToken(user.id), user });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res
        .status(409)
        .json({ message: "That email is already registered." });
    }
    throw error;
  }
});

router.post("/login", limiter, async (req, res) => {
  const email = String(req.body?.email ?? "")
    .trim()
    .toLowerCase();
  const password = String(req.body?.password ?? "");

  const [[row]] = await db.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  if (!row || !(await bcrypt.compare(password, row.password_hash))) {
    return res.status(401).json({ message: "Wrong email or password." });
  }
  res.json({
    token: signToken(row.id),
    user: { id: row.id, name: row.name, email: row.email },
  });
});

router.get("/me", requireAuth, async (req, res) => {
  const [[user]] = await db.execute(
    "SELECT id, name, email FROM users WHERE id = ?",
    [req.userId],
  );
  if (!user) return res.status(401).json({ message: "Account not found." });
  res.json({ user });
});

export default router;

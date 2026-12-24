import { Router } from "express";
import { db } from "../db.js";
import { requireAuth } from "../auth.js";

const router = Router();
router.use(requireAuth);

const validKey = (id, type) =>
  Number.isInteger(id) && id > 0 && ["movie", "tv"].includes(type);

router.get("/", async (req, res) => {
  const [likes] = await db.execute(
    "SELECT tmdb_id, media_type, title FROM liked_movies WHERE user_id = ?",
    [req.userId],
  );
  res.json({ likes });
});

router.post("/", async (req, res) => {
  const { tmdbId, mediaType, title, posterPath } = req.body ?? {};
  if (
    !validKey(tmdbId, mediaType) ||
    typeof title !== "string" ||
    !title.trim()
  ) {
    return res.status(400).json({ message: "Invalid movie." });
  }
  await db.execute(
    "INSERT IGNORE INTO liked_movies (user_id, tmdb_id, media_type, title, poster_path) VALUES (?, ?, ?, ?, ?)",
    [req.userId, tmdbId, mediaType, title.slice(0, 255), posterPath ?? null],
  );
  res.status(201).json({ ok: true });
});

router.delete("/:mediaType/:tmdbId", async (req, res) => {
  const id = Number(req.params.tmdbId);
  if (!validKey(id, req.params.mediaType)) {
    return res.status(400).json({ message: "Invalid movie." });
  }
  await db.execute(
    "DELETE FROM liked_movies WHERE user_id = ? AND tmdb_id = ? AND media_type = ?",
    [req.userId, id, req.params.mediaType],
  );
  res.json({ ok: true });
});

export default router;

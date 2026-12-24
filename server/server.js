import "dotenv/config";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import likeRoutes from "./routes/likes.js";
import recommendationRoutes from "./routes/recommendations.js";
import searchRoutes from "./routes/search.js";

if (!process.env.JWT_SECRET) throw new Error("Set JWT_SECRET in server/.env");

const app = express();

// app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(
  cors({
    origin: "https://cinematch.selamkebu.com",
  }),
);
app.set("json spaces", 2);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.json({ limit: "20kb" }));
app.set("etag", false);
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store, private");
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/likes", likeRoutes);
app.use("/api/recommendations", recommendationRoutes);
app.use("/api/search", searchRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: "Something went wrong." });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API running on http://localhost:${port}`));

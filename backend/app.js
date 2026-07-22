import express from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import cookieParser from "cookie-parser";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import matchRoutes from "./routes/matchRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import playerRoutes from "./routes/playerRoutes.js";
import standingsRoutes from "./routes/standingsRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import transferRoutes from "./routes/transferRoutes.js";

const app = express();

app.use(helmet());
app.use(cors({
  origin: true,
  credentials: true
}));
app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// API Endpoint Mounts
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/players", playerRoutes);
app.use("/api/standings", standingsRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/transfers", transferRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "⚽ FootVision Football Analytics Backend Active",
        endpoints: [
            "/api/auth",
            "/api/matches",
            "/api/teams",
            "/api/players",
            "/api/standings",
            "/api/analytics",
            "/api/ai",
            "/api/transfers"
        ]
    });
});

export default app;
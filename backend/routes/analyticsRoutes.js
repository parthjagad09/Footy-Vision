import express from "express";
import { getShotMap, getLeagueTrends } from "../controllers/analyticsController.js";

const router = express.Router();

router.get("/shotmap", getShotMap);
router.get("/trends", getLeagueTrends);

export default router;

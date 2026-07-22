import express from "express";
import { askFootyAI } from "../controllers/aiController.js";

const router = express.Router();

router.post("/ask", askFootyAI);

export default router;

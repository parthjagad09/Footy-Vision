import express from "express";
import { getTeams, compareTeams } from "../controllers/teamController.js";

const router = express.Router();

router.get("/", getTeams);
router.get("/compare", compareTeams);

export default router;

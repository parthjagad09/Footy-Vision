import express from "express";
import {
  getTransfers,
  getTransferStats,
  getClubNetSpend,
  getTransferRumours,
  simulateTransfer
} from "../controllers/transferController.js";

const router = express.Router();

router.get("/", getTransfers);
router.get("/stats", getTransferStats);
router.get("/net-spend", getClubNetSpend);
router.get("/rumours", getTransferRumours);
router.post("/simulate", simulateTransfer);

export default router;

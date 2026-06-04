import express from "express";
import * as analyticsController from "./analytics.controller.js";

const router = express.Router();

router.post("/log", analyticsController.log);
router.get("/summary", analyticsController.getSummary);
router.get("/logs", analyticsController.getLogs);
router.delete("/clear", analyticsController.clear);

export default router;

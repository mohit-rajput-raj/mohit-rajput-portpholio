import express from "express";
import * as messageController from "./message.controller.js";

const router = express.Router();

router.post("/", messageController.create);
router.get("/", messageController.getAll);
router.get("/:id", messageController.getById);
router.patch("/:id/read", messageController.markAsRead);
router.delete("/:id", messageController.remove);

export default router;

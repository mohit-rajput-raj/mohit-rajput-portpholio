import express from "express";
import * as eduController from "./edu.controller.js";

const router = express.Router();

router.post("/", eduController.create);
router.get("/", eduController.getAll);
router.get("/:id", eduController.getById);
router.put("/:id", eduController.update);
router.delete("/:id", eduController.remove);

export default router;

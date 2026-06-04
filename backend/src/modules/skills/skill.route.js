import express from "express";
import * as skillController from "./skill.controller.js";

const router = express.Router();

router.post("/", skillController.create);
router.get("/", skillController.getAll);
router.get("/:id", skillController.getById);
router.put("/:id", skillController.update);
router.delete("/:id", skillController.remove);

export default router;

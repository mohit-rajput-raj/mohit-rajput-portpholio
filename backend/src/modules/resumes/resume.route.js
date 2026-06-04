import express from "express";
import * as resumeController from "./resume.controller.js";

const router = express.Router();

router.post("/", resumeController.create);
router.get("/", resumeController.getAll);
router.get("/active", resumeController.getActive);
router.get("/:id", resumeController.getById);
router.put("/:id", resumeController.update);
router.delete("/:id", resumeController.remove);

export default router;

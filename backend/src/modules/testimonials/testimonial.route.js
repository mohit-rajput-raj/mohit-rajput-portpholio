import express from "express";
import * as testimonialController from "./testimonial.controller.js";

const router = express.Router();

router.post("/", testimonialController.create);
router.get("/", testimonialController.getAll);
router.get("/:id", testimonialController.getById);
router.put("/:id", testimonialController.update);
router.delete("/:id", testimonialController.remove);

export default router;

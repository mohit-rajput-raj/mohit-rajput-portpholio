import express from "express";
import * as blogController from "./blog.controller.js";

const router = express.Router();

router.post("/", blogController.create);
router.get("/", blogController.getAll);
router.get("/slug/:slug", blogController.getBySlug);
router.get("/:id", blogController.getById);
router.put("/:id", blogController.update);
router.delete("/:id", blogController.remove);

export default router;

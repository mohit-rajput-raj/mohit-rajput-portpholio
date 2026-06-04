import express from "express";
import * as certificateController from "./certificate.controller.js";

const router = express.Router();

router.post("/", certificateController.create);
router.get("/", certificateController.getAll);
router.get("/:id", certificateController.getById);
router.put("/:id", certificateController.update);
router.delete("/:id", certificateController.remove);

export default router;

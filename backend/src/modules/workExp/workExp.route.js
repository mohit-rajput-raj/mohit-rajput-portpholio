import express from "express";
import * as workExpController from "./workExp.controller.js";

const router = express.Router();

router.post("/", workExpController.create);
router.get("/", workExpController.getAll);
router.get("/:id", workExpController.getById);
router.put("/:id", workExpController.update);
router.delete("/:id", workExpController.remove);

export default router;

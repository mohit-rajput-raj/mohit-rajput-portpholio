import express from "express";
import * as socialLinkController from "./socialLink.controller.js";

const router = express.Router();

router.post("/", socialLinkController.create);
router.get("/", socialLinkController.getAll);
router.get("/:id", socialLinkController.getById);
router.put("/:id", socialLinkController.update);
router.delete("/:id", socialLinkController.remove);

export default router;

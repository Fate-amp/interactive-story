import { Router } from "express";
import {
  getScene,
  updateScene,
  deleteScene,
} from "../controllers/sceneController.js";

const router = Router();

router.get("/:id", getScene);
router.patch("/:id", updateScene);
router.delete("/:id", deleteScene);

export default router;

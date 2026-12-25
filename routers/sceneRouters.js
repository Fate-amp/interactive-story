import { Router } from "express";
import {
  getScene,
  updateScene,
  deleteScene,
  createChoice,
  getChoices
} from "../controllers/sceneController.js";

const router = Router();

router.get("/:id", getScene);
router.patch("/:id", updateScene);
router.delete("/:id", deleteScene);

router.get("/:id/choices",getChoices)
router.post("/:id/choices",createChoice)

export default router;

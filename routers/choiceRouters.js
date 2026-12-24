import { Router } from "express";
import {
  getChoice,
  updateChoice,
  deleteChoice,
} from "../controllers/choiceController.js";

const router = Router();

router.get("/:id", getChoice);
router.patch("/:id", updateChoice);
router.delete("/:id", deleteChoice);

export default router;

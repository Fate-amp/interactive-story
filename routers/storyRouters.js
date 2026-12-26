// The file handles the routes starting with
// /api/stories
import { Router } from "express";
import {
  getStories,
  createStory,
  getStory,
  updateStory,
  deleteStory,
  getStoryScenes,
  createStoryScene,
  createPlaythrough,
  publishStory
} from "../controllers/storyController.js";

const router = Router();

router.get("/", getStories);
router.get("/:id", getStory);
router.post("/", createStory);
router.patch("/:id", updateStory);
router.delete("/:id", deleteStory);

router.post("/:id/publish",publishStory)
// scene related routes
router.get("/:id/scenes",getStoryScenes)
router.post("/:id/scenes",createStoryScene)

// playthrough related routes
router.post("/:id/playthroughs",createPlaythrough)
export default router;

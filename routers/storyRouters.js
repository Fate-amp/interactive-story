// The file handles the routes starting with
// /api/stories 
import {Router} from "express"
import {getStories,createStory,getStory} from "../controllers/storyController.js"

const router = Router()

router.get("/", getStories)
router.get("/:id",getStory)
router.post("/",createStory)

export default router
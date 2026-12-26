import {Router} from "express"
import { getPlaythrough,createChoice } from "../controllers/playThroughController.js"

const router=Router()

router.get("/:id",getPlaythrough)
router.post("/:id/choices",createChoice)

export default router
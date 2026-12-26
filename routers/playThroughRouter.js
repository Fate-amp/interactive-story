import {Router} from "express"
import { getPlaythrough } from "../controllers/playThroughController.js"

const router=Router()

router.get("/:id",getPlaythrough)

export default router
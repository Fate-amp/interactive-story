import {Router} from "express"
import { getChoice,updateChoice } from "../controllers/choiceController.js"

const router=Router()

router.get("/:id",getChoice)
router.patch("/:id",updateChoice)

export default router
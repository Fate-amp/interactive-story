import {Router} from "express"
import { getScene } from "../controllers/sceneController.js"

const router= Router()

router.get("/:id",getScene)

export default router
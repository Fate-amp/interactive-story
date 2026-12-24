import {Router} from "express"
import { getScene, updateScene } from "../controllers/sceneController.js"

const router= Router()

router.get("/:id",getScene)
router.patch("/:id",updateScene)

export default router
import { findSceneById } from "../services/sceneService.js";
import throwAppError from "../utils/appError.js";

export async function getScene(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const scene=await findSceneById(id)
  if(!scene){
    throwAppError(404,"Scene doesn't exist")
  }
  res.status(200).json(scene)
}

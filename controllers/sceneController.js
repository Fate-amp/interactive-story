import {
  findSceneById,
  updateSceneInDatabase,
  deleteSceneFromDatabase
} from "../services/sceneService.js";
import throwAppError from "../utils/appError.js";

export async function getScene(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const scene = await findSceneById(id);
  if (!scene) {
    throwAppError(404, "Scene doesn't exist");
  }
  res.status(200).json(scene);
}

export async function updateScene(req, res) {
  const { title, content, isEnding } = req.body;
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const scene = await findSceneById(id);
  if (!scene) {
    throwAppError(404, "Scene doesn't exist");
  }
  if (
    typeof title !== "undefined" &&
    (typeof title !== "string" || title.trim().length < 1)
  ) {
    throwAppError(400, "Title should be a non-empty string");
  }
  if (
    typeof content !== "undefined" &&
    (typeof content !== "string" || content.trim().length < 1)
  ) {
    throwAppError(400, "Content should be a non-empty string");
  }
  if (typeof isEnding !== "undefined" && typeof isEnding !== "boolean") {
    throwAppError(400, "isEnding must be a boolean");
  }
  const newScene = await updateSceneInDatabase(id, {
    title: title,
    content: content,
    isEnding,
  });
  res.status(200).json(newScene);
}

export async function deleteScene(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const scene = await findSceneById(id);
  if (!scene) {
    throwAppError(404, "Scene doesn't exist");
  }
  await deleteSceneFromDatabase(id)
  res.status(204).end()
}

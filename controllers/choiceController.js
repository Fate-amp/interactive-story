import {
  deleteChoiceFromDatabase,
  findChoiceById,
  updateChoiceInDatabase,
} from "../services/choiceService.js";
import { findSceneById } from "../services/sceneService.js";
import throwAppError from "../utils/appError.js";

export async function getChoice(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const choice = await findChoiceById(id);
  if (!choice) {
    throwAppError(404, "Choice doesn't exist");
  }
  res.status(200).json(choice);
}

export async function updateChoice(req, res) {
  const { text, toSceneId } = req.body;
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const choice = await findChoiceById(id);
  if (!choice) {
    throwAppError(404, "Choice doesn't exist");
  }
  if (
    typeof text !== "undefined" &&
    (typeof text !== "string" || text.trim().length < 1)
  ) {
    throwAppError(400, "Text should be a non-empty string");
  }
  if (
    !Number.isInteger(Number(toSceneId))
  ) {
    throwAppError(400, "toSceneId must be an integer");
  }
  const toScene = await findSceneById(Number(toSceneId));
  if (!toScene) {
    throwAppError(404, "The destination scene does not exist");
  }
//   TODO: check if the choice is not connecting scenes from different stories
const scene = await findSceneById(choice.fromSceneId);
  if (scene.storyId !== toScene.storyId) {
    throwAppError(
      400,
      "The scenes belong to different stories",
    );
  }

  const newChoice = await updateChoiceInDatabase(id, {
    text: text,
    toSceneId,
  });
  res.status(200).json(newChoice);
}

export async function deleteChoice(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const choice = await findChoiceById(id);
  if (!choice) {
    throwAppError(404, "Choice doesn't exist");
  }
  await deleteChoiceFromDatabase(id);
  res.status(204).end();
}

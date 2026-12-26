import {
  findPlaythroughById,
  updatePlaythroughScene,
} from "../services/playThroughService.js";
import { findChoiceById } from "../services/choiceService.js";
import throwAppError from "../utils/appError.js";

export async function getPlaythrough(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const playthrough = await findPlaythroughById(id);
  if (!playthrough) {
    throwAppError(404, "Playthrough doesn't exist");
  }
  res.status(200).json(playthrough);
}

export async function createChoice(req, res) {
  const id = Number(req.params.id);
  const choiceId = Number(req.body.choiceId);

  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid playthrough ID");
  }

  if (!Number.isInteger(choiceId) || choiceId < 1) {
    throwAppError(400, "Invalid choice ID");
  }

  const playthrough = await findPlaythroughById(id);

  if (!playthrough) {
    throwAppError(404, "Playthrough doesn't exist");
  }

  const choice = await findChoiceById(choiceId);

  if (!choice) {
    throwAppError(404, "Choice doesn't exist");
  }

  if (choice.fromSceneId !== playthrough.sceneId) {
    throwAppError(409, "The choice does not belong to the current scene");
  }

  if (choice.toScene.storyId !== playthrough.storyId) {
    throwAppError(409, "The destination scene does not belong to this story");
  }

  const updatedPlaythrough = await updatePlaythroughScene(
    id,
    choice.toScene.id,
  );

  res.status(200).json(updatedPlaythrough);
}

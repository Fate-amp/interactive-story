import {
  findAllStories,
  createStoryInDatabase,
  findStoryById,
  updateStoryInDatabase,
  deleteStoryFromDatabase,
  findStoryScenes,
  createStorySceneInDatabase,
  createPlaythroughInDatabase,
  publishStoryInDatabase,
} from "../services/storyService.js";
import throwAppError from "../utils/appError.js";
import { findSceneById } from "../services/sceneService.js";
import { validateStoryGraph } from "../utils/validateStoryGraph.js";

export async function getStories(req, res) {
  const stories = await findAllStories();
  res.status(200).json(stories);
}

export async function getStory(req, res) {
  // NOTE for later:
  // 1. access the id by req.params.id
  // 2. That id is an integer. CONVERT to number first!
  //   3. why I used Number.isInteger: because if someone enters id=hello
  // Number will turn it into Nan which is still a number so
  // I had to explicitely check whether it's an integer
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Bad request: id must be a positive integer");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story doesn't exist");
  }
  res.status(200).json(story);
}

export async function createStory(req, res) {
  const { title, summary } = req.body;

  // input validation
  // 1. checking if title is a string and not empty
  if (typeof title !== "string" || title.trim().length < 1) {
    throwAppError(400, "Title should be a non-empty string");
  }
  // 2. If summary is not undefined then it must be a string
  if (summary !== undefined && typeof summary !== "string") {
    throwAppError(400, "Summary must be a string");
  }
  // if the input is valid, call the service
  const story = await createStoryInDatabase({
    title: title.trim(),
    summary,
  });
  res.status(201).json(story);
}

export async function updateStory(req, res) {
  const { title, summary, startSceneId } = req.body;
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story doesn't exist");
  }
  // if title exists in the body, it cannot be empty
  if (
    typeof title !== "undefined" &&
    (typeof title !== "string" || title.trim().length < 1)
  ) {
    throwAppError(400, "Title should be a non-empty string");
  }
  if (
    typeof summary !== "undefined" &&
    (typeof summary !== "string" || summary.trim().length < 1)
  ) {
    throwAppError(400, "Summary should be a non-empty string");
  }
  if (startSceneId !== undefined && startSceneId !== null) {
    if (!Number.isInteger(Number(startSceneId)) || Number(startSceneId) < 1) {
      throwAppError(400, "Invalid starting scene ID");
    }

    const scene = await findSceneById(Number(startSceneId));

    if (!scene) {
      throwAppError(404, "Starting scene doesn't exist");
    }

    if (scene.storyId !== id) {
      throwAppError(400, "Starting scene must belong to this story");
    }
  }
  const updatedStory = await updateStoryInDatabase(id, {
    title,
    summary,
    startSceneId:
      startSceneId === undefined
        ? undefined
        : startSceneId === null
          ? null
          : Number(startSceneId),
  });
  res.status(200).json(updatedStory);
}

export async function deleteStory(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story doesn't exist");
  }
  await deleteStoryFromDatabase(id);
  res.status(204).end();
}

export async function getStoryScenes(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story doesn't exist");
  }
  const scenes = await findStoryScenes(id);
  res.status(200).json(scenes);
}

export async function createStoryScene(req, res) {
  const { title, content, isEnding } = req.body;
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story doesn't exist");
  }
  if (typeof isEnding !== "boolean") {
    throwAppError(400, "isEnding must be a boolean");
  }
  if (typeof title !== "string" || title.trim().length < 1) {
    throwAppError(400, "Title should be a non-empty string");
  }
  if (typeof content !== "string" || content.trim().length < 1) {
    throwAppError(400, "Content should be a non-empty string");
  }
  const scene = await createStorySceneInDatabase(id, {
    title: title.trim(),
    content: content.trim(),
    isEnding,
  });
  res.status(201).json(scene);
}

export async function createPlaythrough(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story not found");
  }
  if (!story.published) {
    throwAppError(409, "Story hasn't been published yet");
  }
  if (!story.startScene) {
    throwAppError(409, "The story doesn't have a start scene");
  }
  const playthrough = await createPlaythroughInDatabase({
    id: story.id,
    sceneId: story.startScene.id,
  });
  res.status(201).json(playthrough);
}

export async function publishStory(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throwAppError(400, "Invalid story id");
  }
  const story = await findStoryById(id);
  if (!story) {
    throwAppError(404, "Story not found");
  }
  if (!story.startScene) {
    throwAppError(409, "You can't publish a story without a starting scene");
  }
  const { unreachable, deadEnds } = await validateStoryGraph(id);
  const validationMessages = [];

  if (unreachable.length > 0) {
    validationMessages.push(
      `Unreachable scenes: ${unreachable.map((scene) => scene.title).join(", ")}`,
    );
  }

  if (deadEnds.length > 0) {
    validationMessages.push(
      `Dead-end scenes: ${deadEnds.map((scene) => scene.title).join(", ")}`,
    );
  }

  if (validationMessages.length > 0) {
    throwAppError(409, validationMessages.join("; "));
  }
  const publishedStory = await publishStoryInDatabase(id);
  res.status(200).json(publishedStory);
}

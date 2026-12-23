import {
  findAllStories,
  createStoryInDatabase,
} from "../services/storyService.js";

export async function getStories(req, res) {
  const stories = await findAllStories();
  res.status(200).json(stories);
}

export async function createStory(req, res) {
  const { title, summary } = req.body;

  // input validation
  // 1. checking if title is a string and not empty
  if (typeof title !== "string" || title.trim().length < 1) {
    const error = new Error("Title should be a non-empty string");
    error.statusCode = 400;
    throw error;
  }
  // 2. If summary is not undefined then it must be a string
  if (summary !== undefined && typeof summary !== "string") {
    const error = new Error("Summary must be a string");
    error.statusCode = 400;
    throw error;
  }
  // if the input is valid, call the service
  const story = await createStoryInDatabase({
    title: title.trim(),
    summary,
  });
  res.status(201).json(story);
}

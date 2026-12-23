import {
  findAllStories,
  createStoryInDatabase,
  findStoryById,
} from "../services/storyService.js";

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
    const error = new Error("Bad request: id must be a positive integer");
    error.statusCode = 400;
    throw error;
  }
  const story = await findStoryById(id);
  if (!story) {
    const error = new Error("Story doesn't exist");
    error.statusCode = 404;
    throw error;
  }
  res.status(200).json(story);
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

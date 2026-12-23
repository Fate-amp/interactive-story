import { prisma } from "../db.js";

export async function findAllStories() {
  return await prisma.story.findMany();
}
export async function findStoryById(id) {
  return await prisma.story.findUnique({
    where: {
      id: id,
    },
  });
}
export async function createStoryInDatabase(body) {
  const story = await prisma.story.create({
    data: body,
  });
  return story;
}

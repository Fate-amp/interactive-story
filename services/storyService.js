import { prisma } from "../db.js";

export async function findAllStories() {
  return await prisma.story.findMany();
}
export async function findStoryById(id) {
  return prisma.story.findUnique({
    where: {
      id: id,
    },
  });
}
export async function createStoryInDatabase(body) {
  return prisma.story.create({
    data: body,
  });
}
export async function updateStoryInDatabase(id, body) {
  return prisma.story.update({
    where: {
      id: id,
    },
    data: body,
  });
}

export async function deleteStoryFromDatabase(id) {
  return prisma.story.delete({
    where: {
      id: id,
    },
  });
}

export async function findStoryScenes(id) {
  return prisma.scene.findMany({
    where: { storyId: id },
  });
}

export async function createStorySceneInDatabase(id, body) {
  return prisma.scene.create({
    data: {
      ...body,
      storyId: id,
    },
  });
}

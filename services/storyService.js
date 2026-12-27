import { prisma } from "../db.js";

export async function findAllStories() {
  return await prisma.story.findMany();
}
export async function findStoryById(id) {
  return prisma.story.findUnique({
    where: {
      id: id,
    },
    include:{
      scenes:{
        include:{
          outgoingChoices:true
        }
      },
      startScene:{
        include:{
          outgoingChoices:{
            include:{
              toScene:true
            }
          }
        }
      }
    }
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
    include: { outgoingChoices: true },
  });
}

// Note for later: storyId has to be passed but not from the user
// so I used spread to copy the user's data and added the storyId
export async function createStorySceneInDatabase(id, body) {
  return prisma.scene.create({
    data: {
      ...body,
      storyId: id,
    },
  });
}

export function createPlaythroughInDatabase({id,sceneId}){
  return prisma.playThrough.create({
    data:{
      storyId:id,
      sceneId:sceneId
    },
    include: {
      scene: {
        include: {
          outgoingChoices: {
            include: {
              toScene: true
            }
          }
        }
      }
    }
  })
}

export function publishStoryInDatabase(id) {
  return prisma.story.update({
    where: { id },
    data: {
      published: true
    }
  });
}
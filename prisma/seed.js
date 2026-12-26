import "dotenv/config";
import { prisma } from "../db.js";

const stories = [
  {
    title: "The Clockwork Lighthouse",
    summary: "Explore a storm-battered lighthouse and uncover its keeper's secret.",
    scenes: [
      {
        title: "The Harbor",
        content: "A storm drives your boat into a quiet harbor beneath a dark lighthouse.",
      },
      {
        title: "The Keeper's Workshop",
        content: "Gears and brass instruments cover the workshop. A lantern mechanism lies open on the bench.",
      },
      {
        title: "The Tide Caves",
        content: "Below the lighthouse, the tide reveals a narrow cave marked with strange symbols.",
      },
      {
        title: "The Lantern Room",
        content: "The great lamp is cold. A small gear is missing from its turning mechanism.",
      },
      {
        title: "The Flooded Stairs",
        content: "Water swirls around the lower steps. Something glints beneath the surface.",
      },
      {
        title: "The Keeper's Journal",
        content: "The journal describes a bell that can guide ships through even the thickest fog.",
      },
      {
        title: "The Cliff Path",
        content: "A steep path winds around the cliff, with the harbor far below.",
      },
      {
        title: "The Bell Chamber",
        content: "A bronze bell hangs in the chamber, its rope disappearing into the darkness above.",
        isEnding: true,
      },
    ],
    choices: [
      [[1, "Ask about the lighthouse"], [2, "Explore the caves"]],
      [[3, "Repair the lantern"], [4, "Descend the flooded stairs"]],
      [[4, "Follow the water"], [5, "Read the cave markings"]],
      [[6, "Take the cliff path"], [7, "Search the bell chamber"]],
      [[6, "Climb to the path"], [7, "Look for the bell rope"]],
      [[3, "Return to the lantern room"], [6, "Leave by the cliff path"]],
      [[0, "Return to the harbor"], [7, "Enter the bell chamber"]],
      [[1, "Go back to the workshop"], [0, "Follow the shore to the harbor"]],
    ],
  },
  {
    title: "The Moonlit Archive",
    summary: "Find a way through a hidden archive that rearranges itself at night.",
    scenes: [
      {
        title: "The Empty Station",
        content: "The last train has gone. A silver invitation points toward a building on the hill.",
      },
      {
        title: "The Archive Gate",
        content: "A locked iron gate stands open just enough for the invitation to slip through.",
      },
      {
        title: "The Night Plaza",
        content: "Moonlight falls across a dry fountain. A narrow street leads toward a clock tower.",
      },
      {
        title: "The Hall of Maps",
        content: "Maps of places that do not exist cover the walls, and one shows your current location.",
      },
      {
        title: "The Moving Stacks",
        content: "Tall shelves shift quietly whenever you look away. A blue ribbon marks one aisle.",
      },
      {
        title: "The Reading Room",
        content: "An open book describes a door that appears only when the archive clock strikes midnight.",
      },
      {
        title: "The Clock Tower",
        content: "The clock has stopped one minute before midnight. Its winding key is missing.",
      },
      {
        title: "The Hidden Door",
        content: "A door appears in the wall, its keyhole shaped like a crescent moon.",
        isEnding: true,
      },
    ],
    choices: [
      [[1, "Follow the invitation"], [2, "Walk into the plaza"]],
      [[3, "Enter the Hall of Maps"], [4, "Follow the blue ribbon"]],
      [[4, "Look for the archive"], [5, "Enter the Reading Room"]],
      [[6, "Climb to the clock"], [7, "Search for the hidden door"]],
      [[6, "Follow the ticking sound"], [7, "Follow the shelves"]],
      [[3, "Compare the book with the maps"], [7, "Wait for midnight"]],
      [[0, "Return to the station"], [5, "Look for the winding key"]],
      [[0, "Leave through the station"], [2, "Step back into the plaza"]],
    ],
  },
];

try {
  for (const seed of stories) {
    const existingStory = await prisma.story.findFirst({
      where: { title: seed.title },
      select: { id: true },
    });

    if (existingStory) {
      await prisma.$transaction(async (tx) => {
        for (const sceneData of seed.scenes) {
          if (typeof sceneData.isEnding !== "boolean") continue;

          const result = await tx.scene.updateMany({
            where: {
              storyId: existingStory.id,
              title: sceneData.title,
            },
            data: {
              isEnding: sceneData.isEnding,
            },
          });

          if (result.count !== 1) {
            throw new Error(
              `Expected one scene named "${sceneData.title}" in "${seed.title}", found ${result.count}.`,
            );
          }
        }
      });

      console.log(`Updated seeded scenes: ${seed.title}`);
      continue;
    }

    await prisma.$transaction(async (tx) => {
      const story = await tx.story.create({
        data: {
          title: seed.title,
          summary: seed.summary,
        },
      });

      const scenes = [];
      for (const sceneData of seed.scenes) {
        const scene = await tx.scene.create({
          data: {
            ...sceneData,
            storyId: story.id,
          },
        });
        scenes.push(scene);
      }

      for (let fromIndex = 0; fromIndex < seed.choices.length; fromIndex++) {
        for (const [toIndex, text] of seed.choices[fromIndex]) {
          await tx.choice.create({
            data: {
              text,
              fromSceneId: scenes[fromIndex].id,
              toSceneId: scenes[toIndex].id,
            },
          });
        }
      }

      await tx.story.update({
        where: { id: story.id },
        data: { startSceneId: scenes[0].id },
      });
    });

    console.log(`Created story: ${seed.title}`);
  }
} finally {
  await prisma.$disconnect();
}

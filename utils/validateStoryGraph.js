import { findStoryById } from "../services/storyService.js";

export async function validateStoryGraph(id) {
  const visited = new Set();
  const { scenes, startScene } = await findStoryById(id);
  const stack = [startScene];
  const unreachable = [];
  const deadEnds = [];

  while (stack.length !== 0) {
    const currentScene = stack.shift();

    if (visited.has(currentScene.id)) continue;

    visited.add(currentScene.id);

    if (!currentScene.isEnding && currentScene.outgoingChoices.length === 0) {
      deadEnds.push({ id: currentScene.id, title: currentScene.title });
    }

    currentScene.outgoingChoices.forEach((choice) => {
      if (!visited.has(choice.toSceneId)) {
        const destination = scenes.find(
          (scene) => scene.id === choice.toSceneId
        );

        if (destination) {
          stack.push(destination);
        }
      }
    });
  }

  scenes.forEach((scene) => {
    if (!visited.has(scene.id)) {
      unreachable.push({ id: scene.id, title: scene.title });
    }
  });

  return {
    unreachable,
    deadEnds,
  };
}
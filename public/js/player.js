import { request } from "./api.js";

const params = new URLSearchParams(window.location.search);

let storyId = params.get("storyId");
let playthroughId = params.get("playthroughId");

const status = document.getElementById("status");
const sceneTitle = document.getElementById("scene-title");
const sceneContent = document.getElementById("scene-content");
const choicesContainer = document.getElementById("choices-container");

async function startPlayer() {
  status.textContent = playthroughId
    ? "Loading your playthrough..."
    : "Starting a new playthrough...";

  try {
    let playthrough;

    if (playthroughId) {
      playthrough = await request(`/api/playthroughs/${playthroughId}`);
    } else if (storyId) {
      playthrough = await request(`/api/stories/${storyId}/playthroughs`, {
        method: "POST",
      });

      playthroughId = playthrough.id;

      window.history.replaceState(
        {},
        "",
        `player.html?storyId=${storyId}&playthroughId=${playthroughId}`,
      );
    } else {
      throw new Error("Missing story or playthrough ID.");
    }

    displayScene(playthrough);
  } catch (error) {
    status.textContent = error.message;
  }
}

function displayScene(playthrough) {
  const scene = playthrough.scene;

  sceneTitle.textContent = scene.title;
  sceneContent.textContent = scene.content;

  choicesContainer.replaceChildren();

  if (scene.isEnding) {
    status.textContent = "The End.";
    return;
  }

  status.textContent =
    scene.outgoingChoices.length > 0
      ? "Choose a path to continue."
      : "This scene has no available choices.";

  scene.outgoingChoices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice.text;

    button.addEventListener("click", () => selectChoice(choice.id));

    choicesContainer.append(button);
  });
}

async function selectChoice(choiceId) {
  status.textContent = "Moving to next scene...";

  try {
    const playthrough = await request(
      `/api/playthroughs/${playthroughId}/choices`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ choiceId }),
      },
    );

    displayScene(playthrough);
  } catch (error) {
    status.textContent = error.message;
  }
}

startPlayer();
import { request } from "./api.js";

const params = new URLSearchParams(window.location.search);
const sceneId = params.get("id");
const storyId = params.get("storyId");

const form = document.getElementById("scene-form");
form.addEventListener("submit", handleSceneFormSubmit);
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const status = document.getElementById("status");
const pageTitle = document.getElementById("page-title");
const choicesContainer = document.getElementById("choices-container");
const addChoiceLink = document.getElementById("add-choice-link");

if (sceneId) {
  pageTitle.textContent = "Edit scene";
} else {
  pageTitle.textContent = "Create a scene";
}

async function loadChoices() {
  const choices = await request(`/api/scenes/${sceneId}/choices`);

  choicesContainer.replaceChildren();

  if (choices.length === 0) {
    choicesContainer.textContent = "No choices yet.";
    return;
  }

  choices.forEach((choice) => {
    const choiceCard = document.createElement("div");
    choiceCard.classList.add("choice-card");

    const choiceText = document.createElement("p");
    choiceText.textContent = choice.text;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    choiceCard.append(choiceText, editButton, deleteButton);
    choicesContainer.append(choiceCard);
  });
}

async function loadScenesEditor() {
  status.textContent = "Loading scene...";

  try {
    if (sceneId) {
      const scene = await request(`/api/scenes/${sceneId}`);

      titleInput.value = scene.title;
      contentInput.value = scene.content;
      document.getElementById("isEnding").checked = scene.isEnding;

      await loadChoices();

      status.textContent = "Scene loaded successfully.";
    } else {
      status.textContent = "Ready to create a scene.";
    }
  } catch (error) {
    status.textContent = error.message;
  }
}

async function handleSceneFormSubmit(event) {}

loadScenesEditor();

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
const choiceForm = document.getElementById("choice-form");
const choiceTextInput = document.getElementById("choice-text");
const destinationSelect = document.getElementById("destination");
const addChoiceButton = document.getElementById("add-choice-btn");
const cancelChoiceButton = document.getElementById("cancel-choice");
const deleteSceneButton = document.getElementById("delete-scene-btn");
// Since we don't have a choice edit page, we control whether
// we are creating or editing the choice using this variable
let editingChoiceId = null;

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

    const destination = document.createElement("p");
    destination.textContent = `Destination: Scene ${choice.toSceneId}`;

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.addEventListener("click", () => editChoice(choice));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => deleteChoice(choice.id));

    choiceCard.append(choiceText, destination, editButton, deleteButton);
    choicesContainer.append(choiceCard);
  });
}

async function deleteChoice(choiceId) {
  status.textContent = "Deleting choice...";

  try {
    await request(`/api/choices/${choiceId}`, {
      method: "DELETE",
    });

    await loadChoices();
    status.textContent = "Choice deleted successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}

async function loadScenesEditor() {
  status.textContent = sceneId
    ? "Loading scene..."
    : "Preparing to create a scene...";

  try {
    if (sceneId) {
      const scene = await request(`/api/scenes/${sceneId}`);

      titleInput.value = scene.title;
      contentInput.value = scene.content;
      document.getElementById("isEnding").checked = scene.isEnding;

      await loadDestinationScenes();
      await loadChoices();

      addChoiceButton.hidden = false;
      deleteSceneButton.hidden = false;
      status.textContent = "Scene loaded successfully.";
    } else {
      status.textContent = "Ready to create a scene.";
    }
  } catch (error) {
    status.textContent = error.message;
  }
}

async function handleSceneFormSubmit(event) {
  event.preventDefault();

  const sceneData = {
    title: titleInput.value,
    content: contentInput.value,
    isEnding: document.getElementById("isEnding").checked,
  };

  status.textContent = sceneId ? "Saving scene changes..." : "Creating scene...";

  try {
    if (sceneId) {
      await request(`/api/scenes/${sceneId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sceneData),
      });

      status.textContent = "Scene updated successfully.";
    } else {
      await request(`/api/stories/${storyId}/scenes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(sceneData),
      });

      window.location.href = `story-editor.html?id=${storyId}`;
      return;
    }
  } catch (error) {
    status.textContent = error.message;
  }
}
async function loadDestinationScenes() {
  const scenes = await request(`/api/stories/${storyId}/scenes`);

  destinationSelect.replaceChildren();

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a destination";
  placeholder.disabled = true;
  placeholder.selected = true;

  destinationSelect.append(placeholder);

  scenes.forEach((scene) => {
    const option = document.createElement("option");
    option.value = scene.id;
    option.textContent = scene.title;

    destinationSelect.append(option);
  });
}
function editChoice(choice) {
  editingChoiceId = choice.id;

  choiceTextInput.value = choice.text;
  destinationSelect.value = choice.toSceneId;

  choiceForm.hidden = false;
}
async function handleChoiceFormSubmit(event) {
  event.preventDefault();

  const choiceData = {
    text: choiceTextInput.value,
    toSceneId: Number(destinationSelect.value),
  };

  status.textContent = editingChoiceId
    ? "Updating choice..."
    : "Creating choice...";

  try {
    if (editingChoiceId) {
      await request(`/api/choices/${editingChoiceId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(choiceData),
      });
    } else {
      await request(`/api/scenes/${sceneId}/choices`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(choiceData),
      });
    }

    choiceForm.reset();
    choiceForm.hidden = true;
    editingChoiceId = null;

    await loadChoices();

    status.textContent = "Choice saved successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}
async function deleteScene() {
  const confirmed = window.confirm(
    "Are you sure you want to delete this scene?"
  );

  if (!confirmed) return;

  status.textContent = "Deleting scene...";

  try {
    await request(`/api/scenes/${sceneId}`, {
      method: "DELETE",
    });

    window.location.href = `story-editor.html?id=${storyId}`;
  } catch (error) {
    status.textContent = error.message;
  }
}
// If add choice is clicked, set edit to false
// and start from default values
addChoiceButton.addEventListener("click", () => {
  editingChoiceId = null;
  choiceForm.reset();
  choiceForm.hidden = false;
});
// If cancel is clicked, reset the form and make it hidden
cancelChoiceButton.addEventListener("click", () => {
  choiceForm.reset();
  choiceForm.hidden = true;
  editingChoiceId = null;
});
choiceForm.addEventListener("submit", handleChoiceFormSubmit);
deleteSceneButton.addEventListener("click", deleteScene);
loadScenesEditor();

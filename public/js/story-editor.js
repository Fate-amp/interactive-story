import { request } from "./api.js";

const params = new URLSearchParams(window.location.search);
const storyId = params.get("id");

const form = document.getElementById("story-form");
form.addEventListener("submit", handleFormSubmit);
const titleInput = document.getElementById("title");
const summaryInput = document.getElementById("summary");
const status = document.getElementById("status");
const pageTitle = document.getElementById("page-title");
const scenesContainer = document.getElementById("scenes-container");
if (storyId) {
  pageTitle.textContent = "Edit story";
} else {
  pageTitle.textContent = "Create a story";
}

async function loadStoryEditor() {
  status.textContent = "Story Editor Loading...";

  try {
    if (storyId) {
      const story = await request(`/api/stories/${storyId}`);

      titleInput.value = story.title;
      summaryInput.value = story.summary ?? "";

      const scenes = await request(`/api/stories/${storyId}/scenes`);

      scenesContainer.replaceChildren();

      scenes.forEach((scene) => {
        const sceneCard = document.createElement("div");
        sceneCard.classList.add("list-scene-card");

        const titleElement = document.createElement("p");
        titleElement.textContent = scene.title;

        const contentElement = document.createElement("p");
        contentElement.textContent = scene.content;

        const editLink = document.createElement("a");
        editLink.textContent = "Edit scene";
        editLink.href = `scene-editor.html?id=${scene.id}`;

        sceneCard.append(titleElement, contentElement, editLink);
        scenesContainer.append(sceneCard);
      });
    }

    status.textContent = "Story loaded";
  } catch (error) {
    status.textContent = error.message;
  }
}
// Handles creation AND update
async function handleFormSubmit(event) {
  event.preventDefault();

  const storyData = {
    title: titleInput.value,
    summary: summaryInput.value,
  };

  status.textContent = "Saving...";

  try {
    if (storyId) {
      await request(`/api/stories/${storyId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(storyData),
      });
    } else {
      await request("/api/stories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(storyData),
      });
    }

    status.textContent = "Story saved successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}
loadStoryEditor();

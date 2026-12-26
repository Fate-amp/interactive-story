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
const addSceneLink = document.getElementById("add-scene-link");
const deleteStoryButton = document.getElementById("delete-story-btn");
const startSceneSelect = document.getElementById("start-scene");
const publishButton = document.getElementById("publish-btn");

if (storyId) {
  pageTitle.textContent = "Edit story";
  deleteStoryButton.hidden = false;
  publishButton.hidden = false;
} else {
  pageTitle.textContent = "Create a story";
}

async function loadStoryEditor() {
  status.textContent = "Story Editor Loading...";

  try {
    if (storyId) {
      const story = await request(`/api/stories/${storyId}`);
      if (story.published) {
        publishButton.textContent = "Published";
        publishButton.disabled = true;
      } else {
        publishButton.textContent = "Publish story";
        publishButton.disabled = false;
      }
      addSceneLink.href = `scene-editor.html?storyId=${storyId}`;
      addSceneLink.hidden = false;
      titleInput.value = story.title;
      summaryInput.value = story.summary ?? "";

      const scenes = await request(`/api/stories/${storyId}/scenes`);
      startSceneSelect.replaceChildren();

      const defaultOption = document.createElement("option");
      defaultOption.value = "";
      defaultOption.textContent = "Select a starting scene";
      startSceneSelect.append(defaultOption);

      if(scenes.length===0){
        status.textContent="The story has no scenes"
        return
      }
      scenes.forEach((scene) => {
        const option = document.createElement("option");
        option.value = scene.id;
        option.textContent = scene.title;
        startSceneSelect.append(option);
      });

      startSceneSelect.disabled = scenes.length === 0;
      startSceneSelect.value = story.startSceneId ?? "";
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
        editLink.href = `scene-editor.html?id=${scene.id}&storyId=${storyId}`;

        sceneCard.append(titleElement, contentElement, editLink);
        scenesContainer.append(sceneCard);
      });
    }

    status.textContent = storyId
      ? "Story loaded successfully."
      : "Ready to create a story.";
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
  if (storyId) {
    storyData.startSceneId = startSceneSelect.value
      ? Number(startSceneSelect.value)
      : null;
  }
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
      window.location.href = `index.html`;
      return;
    }

    status.textContent = "Story saved successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}
async function deleteStory() {
  const confirmed = window.confirm(
    "Are you sure you want to delete this story?",
  );

  if (!confirmed) return;

  status.textContent = "Deleting story...";

  try {
    await request(`/api/stories/${storyId}`, {
      method: "DELETE",
    });

    window.location.href = "index.html";
  } catch (error) {
    status.textContent = error.message;
  }
}
deleteStoryButton.addEventListener("click", deleteStory);

async function publishStory() {
  const confirmed = window.confirm(
    "Are you sure you want to publish this story?",
  );

  if (!confirmed) return;

  status.textContent = "Publishing story...";

  try {
    await request(`/api/stories/${storyId}/publish`, {
      method: "POST",
    });

    status.textContent = "Story published successfully.";
    publishButton.disabled = true;
    publishButton.textContent = "Published";
  } catch (error) {
    status.textContent = error.message;
  }
}
publishButton.addEventListener("click", publishStory);

loadStoryEditor();

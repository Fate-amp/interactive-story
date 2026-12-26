import { request } from "./api.js";

const cardColors = ["olive", "blue", "rose", "parchment"];
const status = document.getElementById("status");
const storiesContainer = document.getElementById("stories-container");
async function loadStories() {
  status.textContent = "Loading Stories...";
  try {
    const stories = await request("/api/stories");
    storiesContainer.replaceChildren();
    if (stories.length === 0) {
      storiesContainer.textContent = "No stories yet.";
    } else {
      stories.forEach((story, index) => {
        const cardElement = document.createElement("div");
        cardElement.classList.add(
          "story-card",
          `story-card--${cardColors[index % 4]}`,
        );
        const titleElement = document.createElement("p");
        titleElement.textContent = story.title;
        titleElement.classList.add("story-title");

        const summaryElement = document.createElement("p");
        summaryElement.classList.add("story-summary");
        summaryElement.textContent = story.summary ?? "";
        const buttonContainer = document.createElement("div");
        buttonContainer.classList.add("button-container");
        // Read button only on published
        if(story.published){
          const readButton = document.createElement("button");
          readButton.classList.add("edit-read-button");
  
          const readLink = document.createElement("a");
          readLink.textContent = "Read story";
          readLink.href = `player.html?storyId=${story.id}`;
          readButton.append(readLink);
          buttonContainer.append(readButton);
        }

        // Edit button
        const editButton = document.createElement("button");
        editButton.classList.add("edit-read-button");

        const editLink = document.createElement("a");
        editLink.textContent = "Edit story";
        editLink.href = `story-editor.html?id=${story.id}`;
        editButton.append(editLink);
        buttonContainer.append(editButton);

        // Add everything to the card
        cardElement.append(titleElement, summaryElement, buttonContainer);

        storiesContainer.append(cardElement);
      });
    }
    status.textContent = "Stories loaded successfully.";
  } catch (error) {
    status.textContent = error.message;
  }
}

loadStories();

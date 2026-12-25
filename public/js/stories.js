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
        titleElement.classList.add("story-title")
        const summaryElement = document.createElement("p");
        summaryElement.classList.add("story-summary")
        summaryElement.textContent = story.summary;
        const button=document.createElement("button")
        button.classList.add("read-button")
        const link=document.createElement("a")
        link.textContent="Read story"
        link.href = `player.html?id=${story.id}`;
        button.append(link)
        cardElement.append(titleElement);
        cardElement.append(summaryElement)
        cardElement.append(button)
        storiesContainer.append(cardElement);
      });
    }
    status.textContent = "Stories loaded";
  } catch (error) {
    status.textContent = error.message;
  }
}

loadStories();

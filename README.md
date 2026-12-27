**Note for the professor**: There are two parts to this readme. First is the project setup and the second is my thoughts and choices.

**Link to the video presentation:** https://youtu.be/Mg4ec7RTjyo

# Interactive Fiction

A branching-story project built with Node.js, Express, Prisma, and SQLite.

## Setup

1. Install dependencies:

   ```powershell
   npm install
   ```

2. Create your local environment file from the example:

   ```powershell
   Copy-Item .env.example .env
   ```

3. Generate Prisma Client and apply database migrations:

   ```powershell
   npm run setup
   ```

4. (Optional) Add two example stories to the database:

   ```powershell
   npm run seed
   ```

   Running the seed again skips stories with the same titles.

5. Start the server:

   ```powershell
   npm start
   ```

6. Open [http://localhost:3000](http://localhost:3000).

To inspect the database in a browser, run `npx prisma studio`.

`.env.example` contains local development settings only. Keep private credentials in your local `.env` or your deployment provider's private environment settings.


## My thoughts and decisions

1. **About the starting scene:** I chose to store startSceneId on story and not as a boolean on the scene because it's prone to mistake if a programmer mistakenly sets isStartScene to true on 2 different scenes that would create confusion

2. **Separation of concerns:** Backend concerns are separated since I suspected that if I don't separate them, server.js would get too big and messy to handle bugs. Here's the flow: server.js -> router -> controller -> service.

3. **Handling Errors and NotFound:** 
There are 2 middlewares to handle errors and notFound states. A separate handler for notFound was added because express doesn't throw an error on notFound.It has to be handled separately  :

4. **extracting API logic to api.js:** 
I decided to extract and reuse the fetch functionality because it didn't only involve fetch but backend errors had to be caught and handled each time, which could get verbose on the frontend.

5. **PlayThrough Schema design:**
PlayThrough needs both sceneId and storyId so that validation of the rules can happen on the backend. Also, I removed cascade deletion for story and scene because I didn't want the user's progress to vanish in the middle of a story. I changed it to Restrict instead.

6. **PlayThrough backend logic:**
PlayThrough shouldn't be created when 1. the story is not there 2.the story hasn't been published and 3. there is no startingScene. Also, 3 routes seemed necessary: creating a playthrough(in storyRouter, storyController and service), fetching the latest state and connecting a choice to the playthrough(through POST)

7. **Publish a story:**
Before, I was checking the deadEnds and the starting scene (requirements to publish a story) manually. Then decided to extract the logic to validateStoryGraph in utils, since publishStory in the storyController was getting large. The function returns 2 arrays: unreachable and deadEnds. **Things like not having a starting scene should return 409 and not 400** because they're not a bad request(they're valid by themselves), but a conflict to project rules

8. **About onDelete in relations**
Since scenes and choices must be deleted whenever a story gets deleted, the onDelete should be a cascade here, but not when a playthrough is in process. In that case, delete should be restricted.

9. **Unpublished stories can't be played!**
According to the publish rule, a story without a start scene and with deadends shouldn't be allowed to publish. And playthroughs could only be created for published stories.
So I decided not to show the play button for unpublished stories, keeping the rules intact


## What hasn't been implemented
1. **Stories page has no filtering or pagination**
2. **Tests exist, but they don't cover the 3 rules**
3. **Editing a story doesn't unpublish it**
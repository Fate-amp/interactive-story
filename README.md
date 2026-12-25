**Note for the professor**: There are two parts to this readme. First is the project setup and the second is my thoughts and choices.

# Interactive Fiction

A branching-story project built with Node.js, Express, Prisma, and SQLite.

## Setup

Requires Node.js and npm.

1. Install dependencies: `npm install`
2. Create a `.env` file in the project root containing:

   ```env
   DATABASE_URL="file:./dev.db"
   ```

3. Generate Prisma Client and apply migrations: `npm run setup`
4. Start the server: `npm start`
5. Open [http://localhost:3000](http://localhost:3000).


## My thoughts

1. **About the starting scene:** I chose to store startSceneId on story and not as a boolean on the scene because it's prone to mistake if a programmer mistakenly sets isStartScene to true on 2 different scenes that would create confusion

2. **Separation of concerns:** Backend concerns are separated since I suspected that if I don't separate them, server.js would get too big and messy to handle bugs. Here's the flow: server.js -> router -> controller -> service.

3. **Handling Errors and NotFound:** 
There are 2 middlewares to handle errors and notFound states. A separate handler for notFound was added because express doesn't throw an error on notFound.It has to be handled separately  :

4. **extracting API logic to api.js**: I decided to extract and reuse the fetch functionality because it didn't only involve fetch but backend errors had to be caught and handled each time, which could get verbose on the frontend.
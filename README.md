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

1. About the starting scene: I chose to store startSceneId on story and not as a boolean on the scene because it's prone to mistake if a programmer mistakenly sets isStartScene to true on 2 different scenes that would create confusion

2. Backend concerns are separated since I suspected that if I don't separate them, server.js would get really big and messy to handle bugs. Here's the flow: server.js -> router -> controller -> service.
There is a custom error handler to make the error hanlding uniform throughout the application
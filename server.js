import "dotenv/config"
import express from "express"
import storyRouters from "./routers/storyRouters.js"
import sceneRouters from "./routers/sceneRouters.js"
import choiceRouters from "./routers/choiceRouters.js"
import playThroughRouters from "./routers/playThroughRouter.js"
import { errorHandler } from "./middleware/errorHandler.js"
import { notFoundHandler } from "./middleware/notFound.js"

const app=express()

app.use(express.json())
 
// Static Files
app.use(express.static("public"))

// Routes
app.use("/api/stories",storyRouters)
app.use("/api/scenes",sceneRouters)
app.use("/api/choices",choiceRouters)
app.use("/api/playthroughs",playThroughRouters)
// 404 Layer
app.use(notFoundHandler)
// Central Error Hnadler
app.use(errorHandler)

const PORT=process.env.PORT

app.listen(PORT,()=>console.log(`App running on port ${PORT}`))
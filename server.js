import "dotenv/config"
import express from "express"
import storyRouters from "./routers/storyRouters.js"

const app=express()

app.use(express.json())

app.use(express.static("public"))

// app.get("/",(req,res)=>{
//     res.send("Server is running")
// })

app.use("/api/stories",storyRouters)

const PORT=process.env.PORT

app.listen(PORT,()=>console.log(`App running on port ${PORT}`))
import express from "express"

const app=express()

app.use(express.json())

app.use(express.static("public"))

app.get("/",(req,res)=>{
    res.send("Server is running")
})

const PORT=process.env.PORT

app.listen(PORT,()=>console.log(`App running on port ${PORT}`))
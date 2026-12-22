import { findAllStories } from "../services/storyService.js"

export async function getStories(req,res){
const stories=await findAllStories()
res.status(200).json(stories)
}
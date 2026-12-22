import {prisma} from "../db.js"

export async function findAllStories(){
    return await prisma.story.findMany()
}

export async function createStoryInDatabase(body){
const story=await prisma.story.create({
    data:body
})
return story
}
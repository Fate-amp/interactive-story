import {prisma} from "../db.js"

export async function findAllStories(){
    return await prisma.story.findMany()
}
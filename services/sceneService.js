import {prisma} from "../db.js"

export async function findSceneById(id){
    return prisma.scene.findUnique(
        {
            where:{
                id:id
            }
        }
    )
}

export function updateSceneInDatabase(id,body){
return prisma.scene.update(
    {
        where:{
            id:id
        },
        data:body
    }
)
}

export function deleteSceneFromDatabase(id){
    return prisma.scene.delete(
        {
            where:{
                id:id
            }
        }
    )
}

export function createChoiceInDatabase(id,body){
    return prisma.choice.create({
        data:{
            ...body,
            fromSceneId:id
        }
    })
}

export function findChoices(id){
    return prisma.choice.findMany({
        where:{fromSceneId:id}
    })
}
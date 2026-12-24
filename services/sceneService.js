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
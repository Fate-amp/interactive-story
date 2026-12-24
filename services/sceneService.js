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
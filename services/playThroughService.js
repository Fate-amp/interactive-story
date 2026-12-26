import { prisma } from "../db.js";

export function findPlaythroughById(id) {
  return prisma.playThrough.findUnique({
    where: { id: id },
    include:{
        scene:{
            include:{
                outgoingChoices:{
                    include:{
                        toScene:true
                    }
                }
            }
        }
    }
  });
}

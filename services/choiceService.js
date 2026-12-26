import { prisma } from "../db.js";

export function findChoiceById(id) {
  return prisma.choice.findUnique({
    where: { id },
    include: {
      toScene: true
    }
  });
}

export function updateChoiceInDatabase(id, data) {
  return prisma.choice.update({
    where: { id },
    data,
  });
}

export function deleteChoiceFromDatabase(id) {
  return prisma.choice.delete({
    where: { id: id },
  });
}

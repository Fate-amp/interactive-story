import { findPlaythroughById } from "../services/playThroughService.js";
import throwAppError from "../utils/appError.js";


export async function getPlaythrough(req,res){
      const id = Number(req.params.id);
    
      if (!Number.isInteger(id) || id < 1) {
        throwAppError(400, "Bad request: id must be a positive integer");
      }
      const playthrough=await findPlaythroughById(id)
      if(!playthrough){
        throwAppError(404,"Playthrough doesn't exist")
      }
      res.status(200).json(playthrough)
}
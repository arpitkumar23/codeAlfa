import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.js";
import { followUser } from "../controllers/follow.js";


const followRouter = Router();

followRouter.route("/follow/:userId").post(verifyJwt ,followUser)

export default followRouter;
import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.js";
import { comments, getAllComment } from "../controllers/comment.js";


const commentRouter = Router();

commentRouter.route("/:postId").post(verifyJwt , comments)
commentRouter.route("/:postId").get(getAllComment)



export default commentRouter;
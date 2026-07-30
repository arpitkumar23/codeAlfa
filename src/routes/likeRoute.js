import express, { Router } from "express";
import { verifyJwt } from "../middlewares/auth.js";
import { likeUser } from "../controllers/like.js";


const Likerouter = Router();

Likerouter.route("/like/:postId").post(verifyJwt , likeUser)

export default Likerouter;
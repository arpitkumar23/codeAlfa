import { Router } from "express";
import { getAllUser, getOneUser, loginUser, logoutUser, registerUser } from "../controllers/user.js";
const router = Router()

import { upload } from "../middlewares/multer.js";
import { verifyJwt } from "../middlewares/auth.js";

router.route("/register").post(
    upload.fields(
        [
 
            {
                name:"avatar",
                maxCount:1
            }
        ]
    ),

    registerUser
)

router.route("/login").post(loginUser)
router.route("/Logout").post(verifyJwt , logoutUser)
router.route("/getAllUser").get(getAllUser)
router.route("/profile/:id").get( verifyJwt ,getOneUser)


export default router
import { Router } from "express";
import router from "./user.route.js";
import { upload } from "../middlewares/multer.js";
import { deletePost, getAllPost, post } from "../controllers/post.js";
import { verifyJwt } from "../middlewares/auth.js";


const postrouter = Router();



postrouter.route("/post").post(
     verifyJwt, 
    upload.fields(
        [
 
            {
                name:"image",
                maxCount:1
            },
              {
      name: "video",
      maxCount: 1
    }
        ]
    ),
   post
)


postrouter.route("/getAllPost").get(getAllPost)
postrouter.route("/post/:id").delete(verifyJwt ,deletePost)
export default postrouter;
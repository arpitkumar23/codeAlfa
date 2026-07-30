import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();

import cors from "cors";

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://socail-media-app-ji3l.vercel.app",
    ],
    credentials: true,
  })
);


app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(express.static("public"))
app.use(cookieParser())

import userRoutes from "./routes/user.route.js"
import postRoutes from './routes/post.route.js'
import commentRoutes from "./routes/comment.route.js"
import likeRoutes from "./routes/likeRoute.js"
import followRoutes from './routes/followRoute.js'

app.use("/api/user" ,userRoutes)
app.use("/api/user" , postRoutes)
app.use("/api/user",commentRoutes)
app.use("/api/user",likeRoutes)
app.use("/api/user",followRoutes)



export default app;

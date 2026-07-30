import Post from "../models/postSchema.js";
import asyncHandler from "../utils/asyncHandler.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";

const post = asyncHandler(async (req, res) => {

    const { caption } = req.body;

    const imagePath = req.files?.image?.[0]?.path;
    const videoPath = req.files?.video?.[0]?.path;

    console.log("Image Path:", imagePath);
    console.log("Video Path:", videoPath);


    let image = null;
    let video = null;

    if (imagePath) {
        image = await uploadOnCloudinary(imagePath);
    }

    if (videoPath) {
        video = await uploadOnCloudinary(videoPath);
    }


    const newPost = await Post.create({

        caption,

        author: req.user._id,

        image: image?.secure_url || "",

        video: video?.secure_url || "",

    });


    console.log("Post Saved:", newPost);


    return res.status(201).json({

        success: true,

        message: "Post Created Successfully",

        post: newPost

    });

});
const getAllPost = asyncHandler(async (req, res) => {
    const posts = await Post.find({})
        .populate("author", "name username avatar")
        .populate({
            path: "comments",
            populate: {
                path: "userId",
                select: "name username avatar",
            },
        })
        .sort({ createdAt: -1 });

    return res.status(200).json({
        success: true,
        count: posts.length,
        posts,
    });
});

const deletePost = asyncHandler(async (req, res) => {

    const { id } = req.params;


    const post = await Post.findById(id);

    console.log(post);



    if (!post) {
        return res.status(404).json({
            success: false,
            message: "Post not found"
        });
    }


    if (post.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            success: false,
            message: "You can delete only your post"
        });
    }


    await Post.findByIdAndDelete(id);


    return res.status(200).json({
        success: true,
        message: "Post deleted successfully"
    });

});

export {
    post,
    getAllPost
    ,
    deletePost

};
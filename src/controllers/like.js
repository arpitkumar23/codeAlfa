import Like from "../models/likeSchema.js";
import Post from "../models/postSchema.js";
import asyncHandler from "../utils/asyncHandler.js";

const likeUser = asyncHandler(async (req, res) => {

    const { postId } = req.params;

    const existingLike = await Like.findOne({
        user: req.user._id,
        post: postId
    });

    if (existingLike) {

        await Like.findByIdAndDelete(existingLike._id);

        await Post.findByIdAndUpdate(postId, {
            $pull: {
                likes: req.user._id
            }
        });

        return res.status(200).json({
            success: true,
            message: "Post Unliked"
        });
    }

    await Like.create({
        user: req.user._id,
        post: postId
    });

    await Post.findByIdAndUpdate(postId, {
        $addToSet: {
            likes: req.user._id
        }
    });

    res.status(200).json({
        success: true,
        message: "Post Liked"
    });

});

export { likeUser };
import Comments from "../models/commentSchema.js";
import asyncHandler from "../utils/asyncHandler.js";

const comments = asyncHandler(async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Comment is required",
    });
  }

  const comment = await Comments.create({
    text,
    author: req.user._id,
    post: req.params.postId,
  });

  return res.status(201).json({
    success: true,
    message: "Comment added successfully",
    comment,
  });
});

const getAllComment = asyncHandler(async (req, res) => {
  const comments = await Comments.find({
    post: req.params.postId,
  })
    .populate("author", "name username avatar")
    .sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    totalComments: comments.length,
    comments,
  });
});

export {
  comments,
  getAllComment,
};
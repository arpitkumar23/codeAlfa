import { User } from "../models/userSchema.js";
import asyncHandler from "../utils/asyncHandler.js";

const followUser = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (userId === req.user._id.toString()) {
    return res.status(400).json({
      success: false,
      message: "You cannot follow yourself",
    });
  }

  const user = await User.findById(userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  const alreadyFollowing = user.followers.includes(req.user._id);

  if (alreadyFollowing) {
    // Unfollow
    await User.findByIdAndUpdate(userId, {
      $pull: {
        followers: req.user._id,
      },
    });

    await User.findByIdAndUpdate(req.user._id, {
      $pull: {
        following: userId,
      },
    });

    return res.status(200).json({
      success: true,
      following: false,
      message: "Unfollowed",
    });
  }

  await User.findByIdAndUpdate(userId, {
    $addToSet: {
      followers: req.user._id,
    },
  });

  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: {
      following: userId,
    },
  });

  res.status(200).json({
    success: true,
    following: true,
    message: "Followed",
  });
});

export { followUser };
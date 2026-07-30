import asyncHandler from "../utils/asyncHandler.js"
import { User } from "../models/userSchema.js";
import { uploadOnCloudinary } from "../utils/Cloudinary.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"
import Post from "../models/postSchema.js";



const genrateRefreshTokenAndaccessToken = async (userId) => {
    try {
        const user = await User.findById(userId);

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();
        user.refreshToken = refreshToken

        console.log(userId);

        await user.save({ validateBeforeSave: false })

        return { accessToken, refreshToken }


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: " something went wrong!!!"
        })

    }
}


const registerUser = asyncHandler(async (req, res) => {
    const { name, username, password, email } = req.body
    console.log(password);


    if ([name, username, email, password].some(field => !field?.trim())) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }



    const existingUser = await User.findOne({
        $or: [
            { email },
            { username }
        ]
    });

    if (existingUser) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    const avatarLocalPath = req.files?.avatar?.[0]?.path;

    if (!avatarLocalPath) {
        return res.status(400).json({
            success: false,
            message: "Avatar is required"
        });
    }


    const avatar = await uploadOnCloudinary(avatarLocalPath);

    console.log(avatar);


    if (!avatar) {
        return res.status(500).json({
            success: false,
            message: "Failed to upload avatar"
        });
    }

    const user = await User.create({
        name,
        username,
        email,
        password,
        avatar: avatar.url
    });

    console.log(user);



    const createdUser = await User.findById(user._id)
        .select("-password -refreshToken");



    if (!createdUser) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong while creating user"
        });
    }

    return res.status(201).json({
        success: true,
        message: "User created successfully",
        user: createdUser
    });

})

const getAllUser = asyncHandler(async (req, res) => {

    const users = await User.find({})
        .select("-password -refreshToken");


    if (!users) {
        return res.status(404).json({
            success: false,
            message: "No users found"
        });
    }


    return res.status(200).json({

        success: true,

        message: "All users fetched successfully",

        users

    });

});

const loginUser = asyncHandler(async (req, res) => {
    const { username, email, password } = req.body;

    if (!username && !email) {
        return res.status(400).json({
            success: false,
            message: "Username or email is required",
        });
    }

    const user = await User.findOne({
        $or: [{ username }, { email }],
    });

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid password",
        });
    }

    const { accessToken, refreshToken } =
        await genrateRefreshTokenAndaccessToken(user._id);

    const loggedUser = await User.findById(user._id)
        .select("-password -refreshToken");

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "None" : "Lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    };

    return res
        .status(200)
        .cookie("accessToken", accessToken, cookieOptions)
        .cookie("refreshToken", refreshToken, cookieOptions)
        .json({
            success: true,
            message: "User login successfully",
            user: loggedUser,
            token: accessToken,
            refreshToken,
        });
});
const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: undefined
            }
        }
        ,
        {
            new: true
        }
    )

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json({
            success: true,
            message: "User logout successfully"
        });

})

const getOneUser = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const user = await User.findById(id)
        .select("-password -refreshToken");

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
        });
    }

    const posts = await Post.find({ author: id }).sort({ createdAt: -1 });

    const imagePosts = posts.filter((post) => post.image);

    const videoPosts = posts.filter((post) => post.video);

    return res.status(200).json({
        success: true,
        user,
        posts: imagePosts,
        videos: videoPosts,
    });
});

export {
    registerUser,
    loginUser,
    logoutUser,
    genrateRefreshTokenAndaccessToken,
    getAllUser,
    getOneUser
}
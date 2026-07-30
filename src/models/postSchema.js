import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  caption: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500,
  },

  image: {
    type: String,
    default: "",
  },
  video: {
    type: String,
    default: ""
  },


  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],

  comments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },
  ],

  isEdited: {
    type: Boolean,
    default: false,
  },


  isDeleted: {
    type: Boolean,
    default: false,
  },
},
  {
    timestamps: true,

  })

const Post = mongoose.model("Post", postSchema);

export default Post;
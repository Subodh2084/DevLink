import mongoose from "mongoose";
import codeSchema from "./code.model";
import tagsSchema from "./tag.model";
import commentModel from "./comment.model";

const postSchema = new mongoose.Schema({
  name: {
    type: String,
  },

  title: {
    type: String,
  },

  body: {
    type: String,
  },

  status: {
    type: String,
    default: "active",
  },

  elastic_id:{
    type: String,
  },

  imageUrl:{
    type:String,
    
  },
  type:{
    type:String,
    enum:['code','photo','normal']
  },

  isDeleted: {
    type: Boolean,
    default: false,
  },

  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
  },

  commentBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Comment",
    },
  ],

  likedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
  ],

  disLikedBy: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
    },
  ],

  tags: [tagsSchema],

  code: codeSchema,
});

const postModel = mongoose.model("Posts", postSchema);

export default postModel;

import mongoose from "mongoose";
import { string } from "zod";

const commentSchema = new mongoose.Schema({
  comment: {
    type: String,
  },

  commentScore: {
    type: Number,
  },

  commentPositive: {
    type: [String],
  },

  commentNegative: {
    type: [String],
  },

  commentBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
  },

  commentAt: {
    type: Date,
    default: new Date(),
  },
});

const commentModel = mongoose.model("Comment", commentSchema);

export default commentModel;

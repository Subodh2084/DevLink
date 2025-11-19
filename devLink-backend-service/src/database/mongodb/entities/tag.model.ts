import mongoose from "mongoose";

const tagsSchema = new mongoose.Schema({
  tagName: {
    type: [String],
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
  },

  tagsCreatedAt: {
    type: Date,
    default: new Date(),
  },

  tagsUpdatedAt: {
    type: Date,
    default: new Date(),
  },
});

export default tagsSchema;

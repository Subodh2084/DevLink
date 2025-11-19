import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema({
  token: {
    type: String,
  },

  name: {
    type: String,
  },

  createdAt: {
    type: Date,
    default: new Date(),
  },

  updatedAt: {
    type: Date,
    default: new Date(),
  },
});

const tokenModel = mongoose.model("Token", tokenSchema);

export default tokenModel;

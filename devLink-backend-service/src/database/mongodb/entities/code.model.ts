import mongoose from "mongoose";

const codeSchema = new mongoose.Schema({
  sample: {
    type: String,
  },

  language: {
    type: String,
  },
});

export default codeSchema;

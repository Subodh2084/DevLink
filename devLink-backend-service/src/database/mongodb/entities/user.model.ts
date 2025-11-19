import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, `Username is Missing in the Create Operation`],
  },

  email: {
    type: String,
    required: [true, "Email is Missing in the Create Operation "],
  },

  password: {
    type: String,
    required: [true, "Password is Missing During the Create Operation"],
  },

  passHashKey: {
    type: String,
    required: [
      true,
      "Password Hash Key is Missing During the Create Operation",
    ],
  },

  passIv: {
    type: String,
    required: [true, "PassIv is Missing During the Create Operation"],
  },

  createdAt: {
    type: Date,
    default: new Date(),
  },

  updatedAt: {
    type: Date,
    default: new Date(),
  },
  
  userProfileId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "UserProfile",
    required: false,
  },
});

const userModel = mongoose.model("Users", userSchema);

export default userModel;

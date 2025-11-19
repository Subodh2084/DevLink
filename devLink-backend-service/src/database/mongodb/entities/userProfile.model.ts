import mongoose from "mongoose";

const userProfileSchema = new mongoose.Schema({
  name: {
    type: String,
  },

  active: {
    type: Boolean,
    default: true,
  },

  primaryEmail: {
    type: String,
    default: "",
  },

  secondaryEmail: {
    type: String,
  },

  phoneNumber: {
    type: String,
    default: "",
  },

  isDeveloper: {
    type: Boolean,
    default: true,
  },

  role: {
    type: String,
    default: "user",
  },

  isEmailActivated: {
    type: Boolean,
    default: true,
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Users",
  },
});

const userProfileModel = mongoose.model("UserProfile", userProfileSchema);

export default userProfileModel;

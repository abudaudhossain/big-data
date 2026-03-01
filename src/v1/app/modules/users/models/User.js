import mongoose from "mongoose";

const field = {
  name: {
    type: String,
    default: null,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    default: null,
  },
  password: {
    type: String,
    required: true,
  },
  avatar: {
    type: String,
    default: null,
  },
  age: {
    type: Number,
    default: 1,
  },
  isRegisterUser: {
    type: Boolean,
    default: true,
  },
  role: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role"
  },
  isActivated: {
    type: Boolean,
    default: true,
  },
  status: {
    type: Boolean,
    default: true,
  },
  existence: {
    type: Boolean,
    default: true,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
};

const appUserSchema = mongoose.Schema(field, { timestamps: true });

appUserSchema.index({ name: 1});

const User = mongoose.model("User", appUserSchema);

export default User;

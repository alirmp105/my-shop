// models/User.js

import mongoose , { type InferSchemaType , type Model} from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    isActive: {
      type: Boolean,
      default: true,
    },

  },
  {
    timestamps: true,
  }
);
type UserDoc = InferSchemaType<typeof userSchema>;

userSchema.methods.comparePassword = async function (candidatePassword:any) {
  return bcrypt.compare(candidatePassword, this.password);
};


export default (mongoose.models.User as Model<UserDoc>) || mongoose.model<UserDoc>("User", userSchema);
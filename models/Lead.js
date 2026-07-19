import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
      minlength: 2,
      maxlength: 60,
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      index: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please enter a valid email address",
      ],
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      index: true,
      match: [
        /^[0-9+\-\s()]{7,20}$/,
        "Please enter a valid phone number",
      ],
    },

    teamSize: {
      type: String,
      trim: true,
      default: "Not Provided",
      enum: [
        "Just Me (Solo)",
        "2–5 People",
        "6–10 People",
        "11–25 People",
        "26–50 People",
        "50+ People",
        "Not Provided",
      ],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// Indexes
leadSchema.index({ createdAt: -1 });

const Lead = mongoose.model("Lead", leadSchema);

export default Lead;
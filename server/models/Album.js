import mongoose from "mongoose";

const albumSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120
    },

    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
      index: true
    },

    description: {
      type: String,
      trim: true,
      maxlength: 600
    },

    category: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 60,
      index: true
    },

    eventDate: {
      type: Date,
      index: true
    },

    isPublic: {
      type: Boolean,
      default: true,
      index: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Album", albumSchema);

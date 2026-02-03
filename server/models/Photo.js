import mongoose from "mongoose";

const photoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500
    },
    imageUrl: {
      type: String,
      required: true
    },
    storageKey: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: "general"
    },
    tags: [
      {
        type: String,
        lowercase: true,
        trim: true
      }
    ],
    isPublic: {
      type: Boolean,
      default: true
    },
    featured: {
      type: Boolean,
      default: false
    },
    takenAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

const Photo = mongoose.model("Photo", photoSchema);

export default Photo;

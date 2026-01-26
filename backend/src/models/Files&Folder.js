import { Schema, model, Types } from "mongoose";

const FileItemSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    type: {
      type: String,
      enum: ["file", "folder"],
      required: true,
    },

    owner: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    parent: {
      type: Types.ObjectId,
      ref: "FileItem",
      default: null,
    },

    /* ===== FILE DATA ===== */
    size: Number,
    mimeType: String,
    fileUrl: String,

    /* ===== STARRED ===== */
    starredBy: [
      {
        type: Types.ObjectId,
        ref: "User",
      },
    ],

     /* ===== SHARED ===== */
    sharedWith: [
      {
        type: Types.ObjectId,
        ref: "User",
      },
    ],

    /* ===== SOFT DELETE ===== */
    isDeleted: {
      type: Boolean,
      default: false,
    },

    deletedAt: Date,
  },
  { timestamps: true },
);

FileItemSchema.index({ owner: 1, parent: 1 });
FileItemSchema.index({ starredBy: 1 });

export const FileItem = model("FileItem", FileItemSchema);

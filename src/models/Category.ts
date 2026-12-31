
import mongoose, { Schema } from "mongoose";

const categorySchema = new Schema(
  {
    _id: { type: String, required: true },

    storeId: {
      type: String,
      required: true,
      index: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    iconKey: {
      type: String,
      enum: [
        "milk",
        "croissant",
        "wheat",
        "apple",
        "egg",
        "package",
        "cup-soda"
      ],
      required: true
    },

    sortOrder: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

categorySchema.index({ storeId: 1, name: 1 }, { unique: true });

const Category = mongoose.model("Category", categorySchema);

export default Category;

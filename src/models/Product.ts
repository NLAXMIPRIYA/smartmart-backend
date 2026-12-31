
import mongoose, { Schema } from "mongoose";

const productSchema = new Schema(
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

    brand: {
      type: String,
      required: true
    },

    description: String,

    price: {
      type: Number,
      required: true,
      min: 0
    },

    categoryId: {
      type: String,
      required: true
    },

    imageUrl: String,
    barcode: String,

    sku: {
      type: String,
      required: true
    },

    aisleId: {
      type: String,
      required: true
    },

    shelfNumber: {
      type: Number,
      required: true,
      min: 1
    },

    availability: {
      type: String,
      enum: [
        "in_stock",
        "low_stock",
        "out_of_stock",
        "inactive"
      ],
      default: "in_stock"
    }
  },
  { timestamps: true }
);

productSchema.index({ storeId: 1, sku: 1 }, { unique: true });

const Product = mongoose.model("Product", productSchema);

export default Product;

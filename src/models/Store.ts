
import mongoose, { Schema } from "mongoose";

const pointSchema = new Schema(
  {
    x: { type: Number, required: true },
    y: { type: Number, required: true }
  },
  { _id: false }
);

const aisleSchema = new Schema(
  {
    id: { type: String, required: true },
    code: { type: String, required: true },
    name: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    width: { type: Number, required: true },
    depth: { type: Number, required: true },
    accessPoint: { type: pointSchema, required: true },
    shelfCount: { type: Number, required: true }
  },
  { _id: false }
);

const storeSchema = new Schema(
  {
    _id: { type: String, required: true },

    name: {
      type: String,
      required: true
    },

    tagline: String,
    logoUrl: String,

    currency: {
      type: String,
      default: "INR"
    },

    currencyLocale: {
      type: String,
      default: "en-IN"
    },

    defaultWalkingSpeedMps: {
      type: Number,
      default: 0.9
    },

    settings: {
      allowCameraVerification: { type: Boolean, default: true },
      enableMapView: { type: Boolean, default: true },
      showEstimatedTime: { type: Boolean, default: true }
    },

    layout: {
      widthMeters: { type: Number, required: true },
      depthMeters: { type: Number, required: true },
      entrance: { type: pointSchema, required: true },
      checkoutPoint: { type: pointSchema, required: true },
      aisles: { type: [aisleSchema], default: [] }
    }
  },
  { timestamps: true }
);

const Store = mongoose.model("Store", storeSchema);

export default Store;

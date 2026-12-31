
import { Request, Response } from "express";
import Store from "../models/Store";

export const getStore = async (req: Request, res: Response) => {
  try {
    const store = await Store.findById(String(req.params.storeId)).lean();

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        id: store._id,
        name: store.name,
        tagline: store.tagline,
        logoUrl: store.logoUrl,
        currency: store.currency,
        currencyLocale: store.currencyLocale,
        defaultWalkingSpeedMps: store.defaultWalkingSpeedMps,
        settings: store.settings
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve store"
    });
  }
};


export const getStoreLayout = async (req: Request, res: Response) => {
  try {
    const store = await Store.findById(String(req.params.storeId)).lean();

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    if (!store.layout) {
      return res.status(404).json({
        success: false,
        message: "Store layout not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        storeId: store._id,
        widthMeters: store.layout.widthMeters,
        depthMeters: store.layout.depthMeters,
        entrance: store.layout.entrance,
        checkoutPoint: store.layout.checkoutPoint,
        aisles: store.layout.aisles
      }
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve store layout"
    });
  }
};



import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    role: "customer" | "store_owner";
    storeId: string | null;
  };
}

export const authenticateToken = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Authentication token required"
      });
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return res.status(500).json({
        success: false,
        message: "Authentication configuration error"
      });
    }

    const decoded = jwt.verify(token, secret) as AuthRequest["user"];

    if (
      !decoded ||
      typeof decoded !== "object" ||
      !decoded.userId ||
      !["customer", "store_owner"].includes(decoded.role)
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid authentication token"
      });
    }

    req.user = decoded;
    next();

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
};

export const authorizeStoreOwner = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.user || req.user.role !== "store_owner") {
    return res.status(403).json({
      success: false,
      message: "Store owner access required"
    });
  }

  if (req.user.storeId !== String(req.params.storeId)) {
    return res.status(403).json({
      success: false,
      message: "You cannot access another store"
    });
  }

  next();
};

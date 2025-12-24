import { Request, Response, NextFunction } from "express";
import { AuthService, AuthPayload } from "../services/AuthService";

declare module "express-serve-static-core" {
  interface Request {
    user?: AuthPayload;
  }
}

const authService = new AuthService(process.env.JWT_SECRET || "dev-secret");

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid Authorization header" });
    return;
  }

  const token = authHeader.substring("Bearer ".length);
  try {
    const payload = authService.verifyToken(token);
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

export { authService };




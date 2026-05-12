import { Router, Response } from "express";
import authMiddleware, { AuthRequest } from "../middleware/auth";
import User from "../models/User";

const router = Router();

router.get(
  "/me",
  authMiddleware,
  async (req: AuthRequest, res: Response) => {
    const user = await User.findById(req.user!.id).select("-password");
    res.json(user);
  }
);

export default router;

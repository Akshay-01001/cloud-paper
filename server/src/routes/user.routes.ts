import { Router } from "express";
import { getUser, updateUser } from "../controllers/user.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

export const userRouter = Router();

userRouter.use(requireAuth);
userRouter.get("/", getUser);
userRouter.patch("/", updateUser);

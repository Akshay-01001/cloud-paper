import { Router } from "express";
import {
    credentialLogin,
    credentialRegister,
} from "../controllers/auth.controller.js";

export const authRouter = Router();

authRouter.post("/register", credentialRegister);
authRouter.post("/login", credentialLogin);

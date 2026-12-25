import cors from "cors";
import express from "express";
import { authRouter } from "./routes/auth.routes.js";
import { userRouter } from "./routes/user.routes.js";

export function createApp() {
    const app = express();

    app.use(
        cors({
            origin: process.env.CLIENT_URL ?? "http://localhost:5173",
            credentials: true,
        }),
    );
    app.use(express.json());

    app.use("/api/auth", authRouter);
    app.use("/api/user", userRouter);

    return app;
}

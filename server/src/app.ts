import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { errorHandler } from "./middlewares/error.middleware.js";
import { authRouter } from "./routes/auth.routes.js";
import { documentRouter } from "./routes/document.routes.js";
import { userRouter } from "./routes/user.routes.js";

/**
 * Builds the Express app with its middleware and routes.
 * @returns The configured Express app.
 */
export function createApp() {
    const app = express();

    app.use(
        cors({
            origin: process.env.CLIENT_URL ?? "http://localhost:5173",
            credentials: true,
        }),
    );
    app.use(express.json());
    app.use(cookieParser());

    app.use("/api/auth", authRouter);
    app.use("/api/user", userRouter);
    app.use("/api/docs", documentRouter);
    app.use(errorHandler);

    return app;
}

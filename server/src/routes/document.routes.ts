import { Router } from "express";
import {
    createDocument,
    getDocuments,
} from "../controllers/document.controller.js";
import {
    createPage,
    deletePage,
    getPages,
} from "../controllers/page.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";

export const documentRouter = Router();

documentRouter.use(requireAuth);
documentRouter.post("/", createDocument);
documentRouter.get("/", getDocuments);
documentRouter.get("/:docId/pages", getPages);
documentRouter.post("/:docId/pages", createPage);
documentRouter.delete("/:docId/pages/:pageId", deletePage);

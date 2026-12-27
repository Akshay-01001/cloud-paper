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
import { requireDocAccess } from "../middlewares/document.middleware.js";

export const documentRouter = Router();

documentRouter.use(requireAuth);
documentRouter.post("/", createDocument);
documentRouter.get("/", getDocuments);
documentRouter.get("/:docId/pages", requireDocAccess("read"), getPages);
documentRouter.post("/:docId/pages", requireDocAccess("edit"), createPage);
documentRouter.delete(
    "/:docId/pages/:pageId",
    requireDocAccess("edit"),
    deletePage,
);

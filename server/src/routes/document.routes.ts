import { Router } from "express";
import {
    createDocument,
    deleteDocument,
    getDocument,
    getDocuments,
    setDocumentLock,
    updateDocument,
} from "../controllers/document.controller.js";
import {
    createPage,
    deletePage,
    getPages,
    reorderPages,
    updatePage,
} from "../controllers/page.controller.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { requireDocAccess } from "../middlewares/document.middleware.js";

export const documentRouter = Router();

documentRouter.use(requireAuth);
documentRouter.post("/", createDocument);
documentRouter.get("/", getDocuments);
documentRouter.get("/:docId", requireDocAccess("read"), getDocument);
documentRouter.patch("/:docId", requireDocAccess("edit"), updateDocument);
documentRouter.delete("/:docId", requireDocAccess("owner"), deleteDocument);
documentRouter.patch(
    "/:docId/lock",
    requireDocAccess("owner"),
    setDocumentLock(true),
);
documentRouter.patch(
    "/:docId/unlock",
    requireDocAccess("owner"),
    setDocumentLock(false),
);
documentRouter.get("/:docId/pages", requireDocAccess("read"), getPages);
documentRouter.post("/:docId/pages", requireDocAccess("edit"), createPage);
documentRouter.patch(
    "/:docId/pages/reorder",
    requireDocAccess("edit"),
    reorderPages,
);
documentRouter.patch(
    "/:docId/pages/:pageId",
    requireDocAccess("edit"),
    updatePage,
);
documentRouter.delete(
    "/:docId/pages/:pageId",
    requireDocAccess("edit"),
    deletePage,
);

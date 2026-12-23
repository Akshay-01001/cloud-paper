import {
    bigint,
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";
import { documentsTable } from "./document.js";
import { documentPagesTable } from "./documentPage.js";
import { usersTable } from "./user.js";

export const documentMediaTable = pgTable("document_media", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    pageId: uuid("page_id")
        .notNull()
        .references(() => documentPagesTable.id, { onDelete: "cascade" }),
    uploadedBy: uuid("uploaded_by")
        .notNull()
        .references(() => usersTable.id),
    fileName: varchar("file_name", { length: 255 }).notNull(),
    fileType: varchar("file_type", { length: 120 }).notNull(),
    fileSize: bigint("file_size", { mode: "number" }).notNull(),
    storageKey: text("storage_key").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type DocumentMedia = typeof documentMediaTable.$inferSelect;
export type NewDocumentMedia = typeof documentMediaTable.$inferInsert;

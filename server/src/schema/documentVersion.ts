import {
    boolean,
    jsonb,
    pgTable,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";
import { bytea } from "./customTypes.js";
import { documentsTable } from "./document.js";
import { usersTable } from "./user.js";

export const documentVersionsTable = pgTable("document_versions", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    versionName: varchar("version_name", { length: 255 }).notNull(),
    yjsState: bytea("yjs_state").notNull(),
    editorState: jsonb("editor_state")
        .$type<Record<string, unknown>>()
        .notNull(),
    createdBy: uuid("created_by")
        .notNull()
        .references(() => usersTable.id),
    isDeleted: boolean("is_deleted").notNull().default(false),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    isRestored: boolean("is_restored").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
});

export type DocumentVersion = typeof documentVersionsTable.$inferSelect;
export type NewDocumentVersion = typeof documentVersionsTable.$inferInsert;

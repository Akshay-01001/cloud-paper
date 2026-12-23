import {
    type AnyPgColumn,
    boolean,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { documentsTable } from "./document.js";
import { usersTable } from "./user.js";

export const documentCommentsTable = pgTable("document_comments", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    parentCommentId: uuid("parent_comment_id").references(
        (): AnyPgColumn => documentCommentsTable.id,
        { onDelete: "cascade" },
    ),
    text: text("text").notNull(),
    createdBy: uuid("created_by")
        .notNull()
        .references(() => usersTable.id),
    isResolved: boolean("is_resolved").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type DocumentComment = typeof documentCommentsTable.$inferSelect;
export type NewDocumentComment = typeof documentCommentsTable.$inferInsert;

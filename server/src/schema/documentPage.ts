import {
    type AnyPgColumn,
    boolean,
    integer,
    pgTable,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";
import { documentsTable } from "./document.js";
import { usersTable } from "./user.js";

export const documentPagesTable = pgTable("document_pages", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    title: varchar("title", { length: 255 }).notNull(),
    pageNumber: integer("page_number").notNull(),
    parentPageId: uuid("parent_page_id").references(
        (): AnyPgColumn => documentPagesTable.id,
        { onDelete: "cascade" },
    ),
    pageType: varchar("page_type", { length: 50 }).notNull().default("page"),
    createdBy: uuid("created_by")
        .notNull()
        .references(() => usersTable.id),
    isDeleted: boolean("is_deleted").notNull().default(false),
    deletedBy: uuid("deleted_by").references(() => usersTable.id, {
        onDelete: "set null",
    }),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type DocumentPage = typeof documentPagesTable.$inferSelect;
export type NewDocumentPage = typeof documentPagesTable.$inferInsert;

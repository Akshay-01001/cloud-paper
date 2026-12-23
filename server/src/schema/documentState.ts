import { pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { bytea } from "./customTypes.js";
import { documentsTable } from "./document.js";
import { documentPagesTable } from "./documentPage.js";

export const documentStatesTable = pgTable("document_states", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    pageId: uuid("page_id")
        .notNull()
        .references(() => documentPagesTable.id, { onDelete: "cascade" }),
    state: bytea("state").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type DocumentState = typeof documentStatesTable.$inferSelect;
export type NewDocumentState = typeof documentStatesTable.$inferInsert;

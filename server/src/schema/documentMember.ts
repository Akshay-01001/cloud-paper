import { pgEnum, pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { documentsTable } from "./document.js";
import { usersTable } from "./user.js";

export const DocumentPermission = {
    read: "read",
    edit: "edit",
} as const;

export type DocumentPermission =
    (typeof DocumentPermission)[keyof typeof DocumentPermission];

export const documentPermissionEnum = pgEnum("document_permission", [
    DocumentPermission.read,
    DocumentPermission.edit,
]);

export const documentMembersTable = pgTable("document_members", {
    id: uuid("id").defaultRandom().primaryKey(),
    docId: uuid("doc_id")
        .notNull()
        .references(() => documentsTable.id, { onDelete: "cascade" }),
    userId: uuid("user_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
    permission: documentPermissionEnum("permission")
        .notNull()
        .default(DocumentPermission.read),
    invitedBy: uuid("invited_by")
        .notNull()
        .references(() => usersTable.id),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type DocumentMember = typeof documentMembersTable.$inferSelect;
export type NewDocumentMember = typeof documentMembersTable.$inferInsert;

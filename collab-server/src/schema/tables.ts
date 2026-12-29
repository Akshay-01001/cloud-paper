import {
    boolean,
    pgEnum,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";

export const sessionsTable = pgTable("sessions", {
    userId: uuid("user_id").notNull(),
    tokenHash: text("token_hash").notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export const documentsTable = pgTable("documents", {
    id: uuid("id").primaryKey(),
    ownerId: uuid("owner_id").notNull(),
    isLocked: boolean("is_locked").notNull(),
    isDeleted: boolean("is_deleted").notNull(),
});

export const documentPagesTable = pgTable("document_pages", {
    id: uuid("id").primaryKey(),
    docId: uuid("doc_id").notNull(),
    isDeleted: boolean("is_deleted").notNull(),
});

export const documentPermissionEnum = pgEnum("document_permission", [
    "read",
    "edit",
]);

export const documentMembersTable = pgTable("document_members", {
    docId: uuid("doc_id").notNull(),
    userId: uuid("user_id").notNull(),
    permission: documentPermissionEnum("permission").notNull(),
});

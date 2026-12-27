import {
    boolean,
    integer,
    pgTable,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";
import { usersTable } from "./user.js";

export const documentsTable = pgTable("documents", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: varchar("title", { length: 255 }).notNull(),
    totalPages: integer("total_pages").notNull().default(0),
    ownerId: uuid("owner_id")
        .notNull()
        .references(() => usersTable.id, { onDelete: "cascade" }),
    isPrivate: boolean("is_private").notNull().default(true),
    isLocked: boolean("is_locked").notNull().default(false),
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

export type Document = typeof documentsTable.$inferSelect;
export type NewDocument = typeof documentsTable.$inferInsert;

import {
    boolean,
    pgEnum,
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
} from "drizzle-orm/pg-core";

export const AuthProvider = {
    email: "email",
    google: "google",
} as const;

export type AuthProvider = (typeof AuthProvider)[keyof typeof AuthProvider];

export const authProviderEnum = pgEnum("auth_provider", [
    AuthProvider.email,
    AuthProvider.google,
]);

export const usersTable = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    name: varchar("name", { length: 50 }).notNull(),
    email: varchar("email", { length: 255 }).notNull().unique(),
    password: text("password"),
    provider: authProviderEnum("provider")
        .notNull()
        .default(AuthProvider.email),
    providerId: varchar("provider_id", { length: 255 }),
    avatar: text("avatar").notNull().default(""),
    isVerified: boolean("is_verified").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
});

export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;

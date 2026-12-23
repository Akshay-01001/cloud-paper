import { customType } from "drizzle-orm/pg-core";

/**
 * Custom PostgreSQL BYTEA column type for storing binary Yjs/CRDT state.
 */
export const bytea = customType<{ data: Buffer; driverData: Buffer }>({
    dataType() {
        return "bytea";
    },
});

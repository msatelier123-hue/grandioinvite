import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Submissions from the homepage contact form ("Începem povestea?" / "Shall we
// begin?"). Every request a visitor sends is stored here so it is never lost
// — previously the form only faked success in the browser and discarded
// everything. See app/api/contact/route.ts for the write path.
export const contactRequests = sqliteTable("contact_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
  locale: text("locale").notNull().default("ro"),
  packageKey: text("package_key").notNull(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  message: text("message").notNull().default(""),
});

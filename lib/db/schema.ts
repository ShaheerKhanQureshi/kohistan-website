import { boolean, integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core"

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull().unique(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  destination: text("destination"),
  travelDate: text("travel_date"),
  returnDate: text("return_date"),
  passengers: integer("passengers"),
  vehicle: text("vehicle"),
  driver: boolean("driver"),
  budget: text("budget"),
  message: text("message"),
  locale: text("locale"),
  sourcePage: text("source_page"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
})

export type Enquiry = typeof enquiries.$inferSelect
export type NewEnquiry = typeof enquiries.$inferInsert

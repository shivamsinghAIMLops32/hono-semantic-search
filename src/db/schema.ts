import { pgTable, text, timestamp, vector } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";


export const products = pgTable("products", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()), 
  name: text("name").notNull(),
  description: text("description").notNull(),

 
  embedding: vector("embedding", { dimensions: 768 }),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

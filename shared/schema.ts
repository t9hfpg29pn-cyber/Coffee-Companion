import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const roasteries = pgTable("roasteries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
});

export const coffees = pgTable("coffees", {
  id: serial("id").primaryKey(),
  roasteryId: integer("roastery_id").notNull(),
  name: text("name").notNull(),
  userRating: integer("user_rating"), // 0-10
  wifeRating: integer("wife_rating"), // 0-10
  grindDegree: integer("grind_degree"), // 1-5 (fein bis grob)
  aromaProfile: integer("aroma_profile"), // 1-5 (bitter bis fruchtig)
  aromaDescription: text("aroma_description"),
  otherNotes: text("other_notes"),
  pricePerKg: text("price_per_kg"),
});

export const roasteriesRelations = relations(roasteries, ({ many }) => ({
  coffees: many(coffees),
}));

export const coffeesRelations = relations(coffees, ({ one }) => ({
  roastery: one(roasteries, {
    fields: [coffees.roasteryId],
    references: [roasteries.id],
  }),
}));

export const insertRoasterySchema = createInsertSchema(roasteries).omit({ id: true });
export const insertCoffeeSchema = createInsertSchema(coffees).omit({ id: true });

export type Roastery = typeof roasteries.$inferSelect;
export type InsertRoastery = z.infer<typeof insertRoasterySchema>;
export type Coffee = typeof coffees.$inferSelect;
export type InsertCoffee = z.infer<typeof insertCoffeeSchema>;

export type CreateRoasteryRequest = InsertRoastery;
export type UpdateRoasteryRequest = Partial<InsertRoastery>;
export type RoasteryResponse = Roastery;
export type RoasteriesListResponse = Roastery[];

export type CreateCoffeeRequest = InsertCoffee;
export type UpdateCoffeeRequest = Partial<InsertCoffee>;
export type CoffeeResponse = Coffee;
export type CoffeesListResponse = Coffee[];
import { db } from "./db";
import {
  roasteries, coffees,
  type Roastery, type InsertRoastery, type UpdateRoasteryRequest,
  type Coffee, type InsertCoffee, type UpdateCoffeeRequest
} from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getRoasteries(): Promise<Roastery[]>;
  getRoastery(id: number): Promise<Roastery | undefined>;
  createRoastery(roastery: InsertRoastery): Promise<Roastery>;
  updateRoastery(id: number, updates: UpdateRoasteryRequest): Promise<Roastery>;
  deleteRoastery(id: number): Promise<void>;

  getCoffees(roasteryId: number): Promise<Coffee[]>;
  getCoffee(id: number): Promise<Coffee | undefined>;
  createCoffee(coffee: InsertCoffee): Promise<Coffee>;
  updateCoffee(id: number, updates: UpdateCoffeeRequest): Promise<Coffee>;
  deleteCoffee(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getRoasteries(): Promise<Roastery[]> {
    return await db.select().from(roasteries);
  }

  async getRoastery(id: number): Promise<Roastery | undefined> {
    const [roastery] = await db.select().from(roasteries).where(eq(roasteries.id, id));
    return roastery;
  }

  async createRoastery(roastery: InsertRoastery): Promise<Roastery> {
    const [newRoastery] = await db.insert(roasteries).values(roastery).returning();
    return newRoastery;
  }

  async updateRoastery(id: number, updates: UpdateRoasteryRequest): Promise<Roastery> {
    const [updated] = await db.update(roasteries)
      .set(updates)
      .where(eq(roasteries.id, id))
      .returning();
    return updated;
  }

  async deleteRoastery(id: number): Promise<void> {
    await db.delete(roasteries).where(eq(roasteries.id, id));
  }

  async getCoffees(roasteryId: number): Promise<Coffee[]> {
    return await db.select().from(coffees).where(eq(coffees.roasteryId, roasteryId));
  }

  async getCoffee(id: number): Promise<Coffee | undefined> {
    const [coffee] = await db.select().from(coffees).where(eq(coffees.id, id));
    return coffee;
  }

  async createCoffee(coffee: InsertCoffee): Promise<Coffee> {
    const [newCoffee] = await db.insert(coffees).values(coffee).returning();
    return newCoffee;
  }

  async updateCoffee(id: number, updates: UpdateCoffeeRequest): Promise<Coffee> {
    const [updated] = await db.update(coffees)
      .set(updates)
      .where(eq(coffees.id, id))
      .returning();
    return updated;
  }

  async deleteCoffee(id: number): Promise<void> {
    await db.delete(coffees).where(eq(coffees.id, id));
  }
}

export const storage = new DatabaseStorage();

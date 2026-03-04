import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

async function seedDatabase() {
  const existingRoasteries = await storage.getRoasteries();
  if (existingRoasteries.length === 0) {
    const r1 = await storage.createRoastery({ name: "Kaffeemacher" });
    const r2 = await storage.createRoastery({ name: "Flying Roasters" });

    await storage.createCoffee({
      roasteryId: r1.id,
      name: "Espresso Blend No. 1",
      userRating: 8,
      wifeRating: 9,
      grindDegree: 2,
      aromaProfile: 3,
      aromaDescription: "Schokoladig und nussig",
      otherNotes: "Sehr gut für Cappuccino",
      pricePerKg: "32.00"
    });

    await storage.createCoffee({
      roasteryId: r2.id,
      name: "Peru Filter",
      userRating: 7,
      wifeRating: 6,
      grindDegree: 4,
      aromaProfile: 5,
      aromaDescription: "Sehr fruchtig, leicht floral",
      otherNotes: "Besser für V60 als für Aeropress",
      pricePerKg: "35.50"
    });
  }
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Seed initial data
  seedDatabase().catch(console.error);

  // Roasteries
  app.get(api.roasteries.list.path, async (req, res) => {
    const roasteriesList = await storage.getRoasteries();
    res.json(roasteriesList);
  });

  app.get(api.roasteries.get.path, async (req, res) => {
    const roastery = await storage.getRoastery(Number(req.params.id));
    if (!roastery) {
      return res.status(404).json({ message: 'Roastery not found' });
    }
    res.json(roastery);
  });

  app.post(api.roasteries.create.path, async (req, res) => {
    try {
      const input = api.roasteries.create.input.parse(req.body);
      const roastery = await storage.createRoastery(input);
      res.status(201).json(roastery);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.roasteries.update.path, async (req, res) => {
    try {
      const input = api.roasteries.update.input.parse(req.body);
      const id = Number(req.params.id);
      
      const existing = await storage.getRoastery(id);
      if (!existing) {
        return res.status(404).json({ message: 'Roastery not found' });
      }

      const updated = await storage.updateRoastery(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.roasteries.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    const existing = await storage.getRoastery(id);
    if (!existing) {
      return res.status(404).json({ message: 'Roastery not found' });
    }
    
    const coffees = await storage.getCoffees(id);
    for (const c of coffees) {
        await storage.deleteCoffee(c.id);
    }
    
    await storage.deleteRoastery(id);
    res.status(204).end();
  });


  // Coffees
  app.get(api.coffees.list.path, async (req, res) => {
    const roasteryId = Number(req.params.roasteryId);
    const coffeesList = await storage.getCoffees(roasteryId);
    res.json(coffeesList);
  });

  app.get(api.coffees.get.path, async (req, res) => {
    const coffee = await storage.getCoffee(Number(req.params.id));
    if (!coffee) {
      return res.status(404).json({ message: 'Coffee not found' });
    }
    res.json(coffee);
  });

  app.post(api.coffees.create.path, async (req, res) => {
    try {
      const roasteryId = Number(req.params.roasteryId);
      const input = api.coffees.create.input.parse({ ...req.body, roasteryId });
      const coffee = await storage.createCoffee(input);
      res.status(201).json(coffee);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.put(api.coffees.update.path, async (req, res) => {
    try {
      const input = api.coffees.update.input.parse(req.body);
      const id = Number(req.params.id);
      
      const existing = await storage.getCoffee(id);
      if (!existing) {
        return res.status(404).json({ message: 'Coffee not found' });
      }

      const updated = await storage.updateCoffee(id, input);
      res.json(updated);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  app.delete(api.coffees.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    const existing = await storage.getCoffee(id);
    if (!existing) {
      return res.status(404).json({ message: 'Coffee not found' });
    }
    await storage.deleteCoffee(id);
    res.status(204).end();
  });

  return httpServer;
}

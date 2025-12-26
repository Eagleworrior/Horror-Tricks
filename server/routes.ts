import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.subscribers.create.path, async (req, res) => {
    try {
      const input = api.subscribers.create.input.parse(req.body);
      const existing = await storage.getSubscriberByEmail(input.email);
      if (existing) {
        return res.status(409).json({ message: "Email already subscribed" });
      }
      const subscriber = await storage.createSubscriber(input);
      res.status(201).json(subscriber);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.game.start.path, async (req, res) => {
    const session = await storage.createGameSession({
      status: "in_progress",
      health: 100,
      location: "abandoned_house",
      inventory: [],
      isGameOver: false,
      lastClue: "You wake up in an old abandoned house. It's quiet, except for the cawing of crows outside. Horror bones and dead bodies lie scattered across the floor.",
      horrorTriggered: false,
      visualEffect: "fog",
    });
    res.status(201).json(session);
  });

  app.post(api.game.action.path, async (req, res) => {
    try {
      const input = api.game.action.input.parse(req.body);
      const session = await storage.getGameSession(input.sessionId);
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }

      if (session.isGameOver) {
        return res.json({ session, message: "Game Over. You must start again.", horrorTriggered: false });
      }

      let message = "";
      let horrorTriggered = false;
      let updates: Partial<typeof session> = {};

      switch (input.type) {
        case 'explore':
          message = "You find an old rusty knife and some canned food among the skeletal remains.";
          updates.inventory = [...session.inventory, "rusty knife", "canned food"];
          updates.lastClue = message;
          break;
        case 'pick_up':
          message = "You picked up a heavy piece of wood. You could craft a weapon with this.";
          updates.inventory = [...session.inventory, "heavy wood"];
          updates.lastClue = message;
          break;
        case 'hide':
          message = "You hide under the bed, your heart pounding. You hear a girl's high-pitched giggling and dragging footsteps...";
          horrorTriggered = true;
          updates.horrorTriggered = true;
          updates.lastClue = message;
          break;
        case 'run':
          if (Math.random() > 0.6) {
            message = "The creature caught you! It tears you apart in a spray of blood. GAME OVER.";
            updates.isGameOver = true;
            updates.health = 0;
            updates.status = "game_over";
            updates.visualEffect = "blood";
            updates.lastClue = message;
          } else {
            message = "You burst through the door and run into the dark forest! You managed to escape the house... for now.";
            updates.location = "forest";
            updates.lastClue = message;
            updates.visualEffect = "fog";
          }
          break;
      }

      const updatedSession = await storage.updateGameSession(session.id, updates);
      res.json({ session: updatedSession, message, horrorTriggered });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  return httpServer;
}

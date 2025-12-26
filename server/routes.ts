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
      health: 100,
      location: "abandoned_house",
      inventory: [],
      isGameOver: false,
      lastClue: "You are in the entrance of an abandoned house. It smells of rot.",
      posX: 0,
      posY: 0,
      facing: "north"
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

      let event = "";
      let horrorTriggered = false;
      let updates: Partial<typeof session> = {};

      if (input.type === 'move') {
        let { posX, posY } = session;
        switch (input.direction) {
          case 'forward': posY += 1; event = "You step forward into the darkness."; break;
          case 'backward': posY -= 1; event = "You retreat cautiously."; break;
          case 'left': posX -= 1; event = "You move to the left, floorboards creaking."; break;
          case 'right': posX += 1; event = "You move to the right, feeling the wall."; break;
        }
        updates.posX = posX;
        updates.posY = posY;
        
        // Random encounter check
        if (Math.random() > 0.85) {
          horrorTriggered = true;
          event += " A cold breeze passes through you. Something is here.";
        }
      } else {
        switch (input.type) {
          case 'explore':
            event = "You find an old rusty knife and some canned food among the bones.";
            updates.inventory = [...session.inventory, "rusty knife", "canned food"];
            break;
          case 'pick':
            event = "You picked up some wood for crafting.";
            updates.inventory = [...session.inventory, "wood"];
            break;
          case 'hide':
            event = "You hide in a dark corner. You hear heavy breathing...";
            horrorTriggered = true;
            break;
          case 'run':
            if (Math.random() > 0.6) {
              event = "The creature caught you! It tears you apart...";
              updates.isGameOver = true;
              updates.health = 0;
            } else {
              event = "You managed to escape to another room!";
              updates.posX = Math.floor(Math.random() * 5);
              updates.posY = Math.floor(Math.random() * 5);
            }
            break;
        }
      }

      const updatedSession = await storage.updateGameSession(session.id, updates);
      res.json({ session: updatedSession, event, horrorTriggered });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ message: err.errors[0].message });
      }
      throw err;
    }
  });

  return httpServer;
}

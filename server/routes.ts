import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

const LORE_SESSIONS = {
  ancient_giants: {
    start: "824 AD. The Great Northern Famine. You find yourself at the foot of the Jötunn's Rib, a mountain range whispered to be the skeleton of a giant slain by a forgotten god. The wind howls with the voices of 1200 years of suffering.",
    events: [
      "The ground shakes. Not an earthquake, but a footfall. A shadow taller than the clouds passes over.",
      "You find a massive stone axe embedded in a tree. The handle is made of an unknown, cold bone.",
      "A rhythmic thumping echoes from the earth. The giants are waking.",
      "You see a footprint the size of a cottage. It is fresh. Steam rises from the mud."
    ]
  },
  forgotten_ritual: {
    start: "824 AD. The Siege of the Silent Abbey. You wake up in the catacombs beneath the ruins. The air is thick with the smell of old incense and dried blood.",
    events: [
      "The whispers in the walls aren't Latin. They are something much older.",
      "A monk's ghost points a boney finger towards a locked iron door.",
      "The candles flicker green. A shadow detaches itself from the wall.",
      "You find a manuscript detailing the sacrifice of the twelve elders."
    ]
  }
};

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
    const storyKeys = Object.keys(LORE_SESSIONS);
    const selectedStory = storyKeys[Math.floor(Math.random() * storyKeys.length)] as keyof typeof LORE_SESSIONS;
    const storyData = LORE_SESSIONS[selectedStory];
    
    const session = await storage.createGameSession({
      health: 100,
      location: "entrance",
      inventory: [],
      isGameOver: false,
      lastClue: storyData.start,
      posX: 0,
      posY: 0,
      facing: "north",
      storyType: selectedStory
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

      const storyData = LORE_SESSIONS[session.storyType as keyof typeof LORE_SESSIONS] || LORE_SESSIONS.ancient_giants;
      let event = "";
      let horrorTriggered = false;
      let updates: Partial<typeof session> = {};

      if (input.type === 'move') {
        let { posX, posY } = session;
        switch (input.direction) {
          case 'forward': posY += 1; break;
          case 'backward': posY -= 1; break;
          case 'left': posX -= 1; break;
          case 'right': posX += 1; break;
        }
        updates.posX = posX;
        updates.posY = posY;
        
        event = storyData.events[Math.floor(Math.random() * storyData.events.length)];
        
        if (Math.random() > 0.8) {
          horrorTriggered = true;
          event = "A giant's roar echoes across the valley! " + event;
        }
      } else {
        switch (input.type) {
          case 'explore':
            event = "You search the area and find an ancient relic from the 9th century.";
            updates.inventory = [...session.inventory, "Ancient Relic"];
            break;
          case 'pick':
            event = "You salvage some obsidian shards.";
            updates.inventory = [...session.inventory, "Obsidian Shard"];
            break;
          case 'hide':
            event = "You crouch in the tall grass. A giant foot crushes a nearby tree. You hold your breath.";
            horrorTriggered = true;
            break;
          case 'run':
            if (Math.random() > 0.5) {
              event = "A giant's hand reaches down from the fog and crushes you instantly.";
              updates.isGameOver = true;
              updates.health = 0;
            } else {
              event = "You dash through the giant's legs into a narrow cave.";
              updates.location = "cavern";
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

import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const subscribers = pgTable("subscribers", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSubscriberSchema = createInsertSchema(subscribers).pick({
  email: true,
});

export type Subscriber = typeof subscribers.$inferSelect;
export type InsertSubscriber = z.infer<typeof insertSubscriberSchema>;

// Game Schema
export const gameSessions = pgTable("game_sessions", {
  id: serial("id").primaryKey(),
  status: text("status").notNull().default("in_progress"), // in_progress, game_over, escaped
  health: integer("health").notNull().default(100),
  location: text("location").notNull().default("gate_of_echoes"),
  inventory: text("inventory").array().notNull().default([]),
  isGameOver: boolean("is_game_over").notNull().default(false),
  lastClue: text("last_clue").notNull().default(""),
  storyType: text("story_type").notNull().default("ancient_giants"),
  // Movement tracking
  posX: integer("pos_x").notNull().default(0),
  posY: integer("pos_y").notNull().default(0),
  facing: text("facing").notNull().default("north"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGameSessionSchema = createInsertSchema(gameSessions).omit({
  id: true,
  createdAt: true,
});

export type GameSession = typeof gameSessions.$inferSelect;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;

export type GameActionRequest = {
  sessionId: number;
  type: "explore" | "hide" | "pick" | "run" | "move";
  direction?: "forward" | "backward" | "left" | "right";
  target?: string;
};

export type GameStateResponse = {
  session: GameSession;
  event: string;
  horrorTriggered: boolean;
};

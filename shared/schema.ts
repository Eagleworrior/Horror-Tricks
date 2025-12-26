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

// Game state and progression
export const gameSessions = pgTable("game_sessions", {
  id: serial("id").primaryKey(),
  health: integer("health").notNull().default(100),
  location: text("location").notNull().default("abandoned_house"),
  inventory: text("inventory").array().notNull().default([]),
  isGameOver: boolean("is_game_over").notNull().default(false),
  lastClue: text("last_clue"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertGameSessionSchema = createInsertSchema(gameSessions).omit({
  id: true,
  createdAt: true,
});

export type GameSession = typeof gameSessions.$inferSelect;
export type InsertGameSession = z.infer<typeof insertGameSessionSchema>;

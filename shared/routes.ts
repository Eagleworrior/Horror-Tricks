import { z } from 'zod';
import { insertSubscriberSchema, subscribers, insertGameSessionSchema, gameSessions } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  conflict: z.object({
    message: z.string(),
  }),
};

export const api = {
  subscribers: {
    create: {
      method: 'POST' as const,
      path: '/api/subscribers',
      input: insertSubscriberSchema,
      responses: {
        201: z.custom<typeof subscribers.$inferSelect>(),
        400: errorSchemas.validation,
        409: errorSchemas.conflict,
      },
    },
  },
  game: {
    start: {
      method: 'POST' as const,
      path: '/api/game/start',
      responses: {
        201: z.custom<typeof gameSessions.$inferSelect>(),
      },
    },
    action: {
      method: 'POST' as const,
      path: '/api/game/action',
      input: z.object({
        sessionId: z.number(),
        type: z.enum(["explore", "hide", "pick", "run", "move"]),
        direction: z.enum(["forward", "backward", "left", "right"]).optional(),
        target: z.string().optional(),
      }),
      responses: {
        200: z.object({
          session: z.custom<typeof gameSessions.$inferSelect>(),
          event: z.string(),
          horrorTriggered: z.boolean(),
        }),
        404: errorSchemas.notFound,
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}

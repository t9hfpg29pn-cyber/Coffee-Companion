import { z } from 'zod';
import { insertRoasterySchema, insertCoffeeSchema, roasteries, coffees } from './schema';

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
};

export const api = {
  roasteries: {
    list: {
      method: 'GET' as const,
      path: '/api/roasteries' as const,
      responses: {
        200: z.array(z.custom<typeof roasteries.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/roasteries/:id' as const,
      responses: {
        200: z.custom<typeof roasteries.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/roasteries' as const,
      input: insertRoasterySchema,
      responses: {
        201: z.custom<typeof roasteries.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/roasteries/:id' as const,
      input: insertRoasterySchema.partial(),
      responses: {
        200: z.custom<typeof roasteries.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/roasteries/:id' as const,
      responses: {
        204: z.void(),
        404: errorSchemas.notFound,
      },
    },
  },
  coffees: {
    list: {
      method: 'GET' as const,
      path: '/api/roasteries/:roasteryId/coffees' as const,
      responses: {
        200: z.array(z.custom<typeof coffees.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/coffees/:id' as const,
      responses: {
        200: z.custom<typeof coffees.$inferSelect>(),
        404: errorSchemas.notFound,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/roasteries/:roasteryId/coffees' as const,
      input: insertCoffeeSchema,
      responses: {
        201: z.custom<typeof coffees.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/coffees/:id' as const,
      input: insertCoffeeSchema.partial(),
      responses: {
        200: z.custom<typeof coffees.$inferSelect>(),
        400: errorSchemas.validation,
        404: errorSchemas.notFound,
      },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/coffees/:id' as const,
      responses: {
        204: z.void(),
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

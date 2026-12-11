import fastifySwagger from '@fastify/swagger';
import fastifySwaggerUI from '@fastify/swagger-ui';
import type { FastifyInstance } from 'fastify';
import { jsonSchemaTransform } from 'fastify-type-provider-zod';
import pkg from '../package.json';

export const registerSwagger = (app: FastifyInstance) => {
  app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Aktive',
        description: pkg.description,
        contact: {
          name: 'Kerollos Magdy',
          url: 'https://aktive.kerolloz.dev',
          email: 'kerolloz@yahoo.com',
        },
        version: pkg.version,
      },
    },
    transform: jsonSchemaTransform,
  });

  app.register(fastifySwaggerUI, { routePrefix: '/swagger' });
};

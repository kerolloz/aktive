import { makeBadge } from 'badge-maker';
import fastify from 'fastify';
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { getOrdinalRank } from './rank';
import { registerSwagger } from './swagger';
import { aktiveRequestSchema, rankResponse } from './types';

const app = fastify();

// Setup validation and serialization
app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

// Register Swagger documentation
registerSwagger(app);

// Redirect root to repository
app.get('/', async (_, reply) =>
  reply.redirect('https://github.com/kerolloz/aktive'),
);

app.after(() => {
  const provider = app.withTypeProvider<ZodTypeProvider>();

  /**
   * Route: GET /rank/:country/:username
   * Returns the rank as a JSON object.
   */
  provider.get('/rank/:country/:username', {
    schema: {
      params: aktiveRequestSchema.params,
      response: { 200: rankResponse, 400: rankResponse },
      summary: 'Get the rank of a user in a country (JSON format).',
      tags: ['json'],
    },
    handler: async (request, reply) => {
      const { country, username } = request.params;
      const rank = await getOrdinalRank(username, country);
      return rank ? { rank } : reply.status(400).send({ rank });
    },
  });

  /**
   * Route: GET /:country/:username
   * Returns the rank as a shields.io badge.
   */
  provider.get('/:country/:username', {
    schema: {
      ...aktiveRequestSchema,
      summary: 'Get the rank of a user in a country (badge format).',
      tags: ['badge'],
    },
    handler: async (request, reply) => {
      const { username, country } = request.params;
      const { style, label, labelColor, color, rnkPrefix, rnkSuffix } =
        request.query;

      const userRank = await getOrdinalRank(username, country);
      // Not found is still a badge, so a README shows it instead of a broken image. It is cached
      // for less time, so it updates soon after the user appears on committers.top.
      const badge = makeBadge({
        style,
        label,
        labelColor,
        ...(userRank
          ? { color, message: `${rnkPrefix}${userRank}${rnkSuffix}` }
          : { color: 'lightgrey', message: 'user not found' }),
      });

      return reply
        .headers({
          'Content-Type': 'image/svg+xml',
          'Cache-Control': `public, max-age=${userRank ? 86400 : 3600}`,
        })
        .send(badge);
    },
  });
});

// Start the server
const port = Number(process.env.PORT ?? 3000);
app.listen({ port, host: '::' }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});

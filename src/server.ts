import Fastify from "fastify";
import { join } from "node:path";
import autoload from "@fastify/autoload";

const fastify = Fastify({ logger: true });

const buildServer = async () => {
  // plugins
  await fastify.register(autoload, {
    dir: join(__dirname, "plugins"),
    encapsulate: false,
  });

  // decorators
  await fastify.register(autoload, {
    dir: join(__dirname, "decorators"),
    encapsulate: false,
  });

  // modules
  fastify.register(autoload, {
    dir: join(__dirname, "modules"),
    indexPattern: /^.*route.ts/,
    ignorePattern: /^.*controller.ts|^.*service.ts|^.*model.ts/,
    options: { prefix: "/api" },
  });

  return fastify;
};

export default buildServer;

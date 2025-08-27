import fastifyFormbody from "@fastify/formbody";
import fastifySensible from "@fastify/sensible";
import { FastifyInstance } from "fastify";

export default async function (app: FastifyInstance) {
  await app.register(fastifySensible, {
    sharedSchemaId: "HttpError",
  });

  await app.register(fastifyFormbody);
}

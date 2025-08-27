import { FastifyInstance } from "fastify";

const healthCheckRoute = async (app: FastifyInstance) => {
  app.get("", async (req, rep) => rep.code(200).send({ ok: true }));
};

export default healthCheckRoute;

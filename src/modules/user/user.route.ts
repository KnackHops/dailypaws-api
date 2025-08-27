import { FastifyInstance } from "fastify";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

const userRoute: FastifyPluginAsyncZod = async (app: FastifyInstance) => {
  app.get("/", {
    preHandler: [app.authenticate],
    handler: async (req, rep) => rep.code(200).send("Hello User"),
  });
};

export default userRoute;

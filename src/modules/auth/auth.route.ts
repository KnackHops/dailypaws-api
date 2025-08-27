import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { LoginSchema, loginSchema } from "./auth.model";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import { loginHandler } from "./auth.controller";
import z, { string } from "zod";

const authRoute: FastifyPluginAsyncZod = async (app: FastifyInstance) => {
  app.post("/login", {
    handler: (req: FastifyRequest<{ Body: LoginSchema }>, rep: FastifyReply) => {
      return loginHandler(req, rep, app);
    },
    schema: {
      body: loginSchema,
      200: z.object({ token: string() }),
    },
  });
};

export default authRoute;

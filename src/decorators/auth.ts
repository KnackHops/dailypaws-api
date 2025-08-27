import fastifyJwt from "@fastify/jwt";
import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET as string;

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (req: FastifyRequest, rep: FastifyReply) => Promise<void>;
  }
}

const authDecorators = async (app: FastifyInstance) => {
  await app.register(fastifyJwt, {
    secret: JWT_SECRET,
  });

  app.decorate("authenticate", async (req: FastifyRequest, rep: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch (e) {
      console.log(e);
      rep.unauthorized();
    }
  });
};

export default authDecorators;

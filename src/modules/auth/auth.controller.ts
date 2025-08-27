import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { LoginSchema, Payload } from "./auth.model";
import { login } from "./auth.service";

const loginHandler = async (req: FastifyRequest<{ Body: LoginSchema }>, rep: FastifyReply, app: FastifyInstance) => {
  const resp = await login(req.body.username, req.body.password);

  if (typeof resp === "object") {
    const payload: Payload = {
      id: resp.id,
      email: resp.email,
    };

    const token = await app.jwt.sign(payload);
    rep.code(200).send({ token });
  } else rep.unauthorized(resp);
};

export { loginHandler };

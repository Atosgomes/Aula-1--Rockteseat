// const fastify = require("fastify");
// const crypto = require("crypto");

import fastify from "fastify";
import crypto from "node:crypto";

const server = fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss Z",
        ignore: "pid,hostname",
      },
    },
  },
});

const coursers = [
  { id: "1", name: "Curso de Node.js" },
  { id: "2", name: "Curso de React" },
  { id: "3", name: "Curso de React Native" },
];

server.get("/coursers", () => {
  return { coursers };
});

server.post("/coursers", (request, reply) => {
  type Body = {
    title: string;
  };

  const courserID = crypto.randomUUID();
  const body = request.body as Body;

  const courseTitle = body.title;
  if (!courseTitle) {
    return reply
      .status(400)
      .send({ message: "O título do curso é obrigatório." });
  }

  coursers.push({
    id: courserID,
    name: courseTitle,
  });
  return reply.status(201).send({ courserID });
});

server.get("/coursers/:id", (request, reply) => {
  type Params = { id: string };

  const params = request.params as Params;
  const courserID = params.id;

  const course = coursers.find((courser) => courser.id === courserID);
  if (course) {
    return { course };
  }
  return reply.status(404).send({ message: "Curso não encontrado!" });
});

server.listen({ port: 3000 }).then(() => {
  console.log("Server is running on http://localhost:3000");
});

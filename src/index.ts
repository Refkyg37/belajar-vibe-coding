import { Elysia } from "elysia";
import "./db";
import { usersRoute } from "./routes/users-route";

const port = Number(process.env.PORT ?? 3000);

const app = new Elysia()
  .use(usersRoute)
  .get("/", () => ({
    message: "ElysiaJS + Drizzle + MySQL server is running",
  }))
  .get("/health", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }))
  .listen(port);

console.log(
  `Elysia server is running at http://${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;

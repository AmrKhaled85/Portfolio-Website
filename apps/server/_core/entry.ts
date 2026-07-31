import { serve } from "@hono/node-server";
import app from "./create-app";
import { env } from "./env";

serve(
  {
    fetch: app.fetch,
    port: env.PORT
  },
  (info) => {
    console.log(`Server listening on port ${info.port}`);
  }
);

export default app;

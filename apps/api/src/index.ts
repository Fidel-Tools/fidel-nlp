import { serve } from "@hono/node-server";
import { app } from "./app.js";
import { initDb } from "./db.js";

// Initialize DB schema & default developer API keys
initDb().catch((err) => {
  console.error("Database initialization failed on startup:", err);
});

// Start serve instance
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
console.log(`Server listening on port ${port}`);
serve({
  fetch: app.fetch,
  port,
});

export default app;

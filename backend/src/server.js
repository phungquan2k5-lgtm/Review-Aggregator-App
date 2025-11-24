// src/server.js
import dotenv from 'dotenv';
import app from './index.js';
import { bootstrapDatabase } from './database/bootstrap.js';

dotenv.config();

const PORT = process.env.PORT || 4000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

async function startServer() {
  try {
    await bootstrapDatabase();
  } catch (error) {
    console.error('⚠️  Failed to bootstrap database schema:', error);
  }

  app.listen(PORT, () => {
    console.log(`✅ Backend server listening on http://localhost:${PORT}`);
    console.log("ℹ️ Logs: HTTP requests will be logged in 'dev' format");
    console.log(`🌐 CORS enabled for: ${FRONTEND_ORIGIN}`);
  });
}

startServer();

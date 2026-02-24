import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { backupRouter } from "./routes/backup";
import { resticService } from "./services/restic";

export async function registerRoutes(app: Express): Promise<Server> {
  // Initialize Restic repository on startup
  try {
    const initResult = await resticService.initRepository();
    console.log('Restic repository initialization:', initResult.message);
  } catch (error) {
    console.error('Failed to initialize Restic repository:', error);
  }

  // API Routes
  app.use('/api/backup', backupRouter);

  // Health check endpoint
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}

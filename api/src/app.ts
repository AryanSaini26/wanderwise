// API routes shared by the development server and integration tests.

import express, { type Request, type Response } from "express";

export const app = express();

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  console.log("Health check hit");
  res.status(200).json({
    status: "UP",
    message: "Server is healthy",
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/version', (req, res) => {
    const payload = {
      name: "wanderwise-api",
      version: '1.0.0',
      lastUpdated: new Date().toISOString()
    };
    // Respond with JSON data
    res.status(200).json(payload);
  });


import express, { Application, Request, Response } from "express";
import { AppRouter } from "./app/router";

const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Import the AppRouter from the router module
app.use("/api/v1", AppRouter);

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello, TypeScript + Express!');
});

export default app;
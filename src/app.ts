import express, { Application, Request, Response } from "express";
import { AppRouter } from "./app/router";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import cookieParser from "cookie-parser"

const app: Application = express();

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());

// Enable cookie parsing
app.use(cookieParser());

// Import the AppRouter from the router module
app.use("/api/v1", AppRouter);

// Basic route
app.get("/", (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express!");
});

//global error handler
app.use(globalErrorHandler);

// Handle 404 errors for undefined routes
app.use(notFound);

export default app;

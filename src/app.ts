import express, { Application, Request, Response } from "express";
import { AppRouter } from "./app/router";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import cookieParser from "cookie-parser"
import { toNodeHandler } from "better-auth/node";
import { auth } from "./app/lib/auth";
import path from "path";
import cors from "cors";
import { envConfig } from "./app/config/envConfig"; 
import qs from "qs";

const app: Application = express();
app.set("query parser", (str: string) => qs.parse(str))

// Enable CORS
app.use(cors({
  origin: [envConfig.FRONTEND_URL, envConfig.BETTER_AUTH_URL, "http://localhost:3000"],
  credentials: true, // Allow cookies to be sent
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.set("view engine", "ejs");
app.set("views", path.resolve(process.cwd(), "src/app/templates"));

// Use the auth middleware for authentication routes
app.use("/api/auth", toNodeHandler(auth));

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

import { NextFunction, Request, Response } from "express";
import { envConfig } from "../config/envConfig";

const globalErrorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (envConfig.NODE_ENV === "development") {
    console.error(`Error from global error handler: ${err}`);
  }

  let statusCode = 500;
  let message = "Internal Server Error";

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default globalErrorHandler;

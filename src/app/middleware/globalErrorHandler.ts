import { NextFunction, Request, Response } from "express";
import { envConfig } from "../config/envConfig";
import { TErrorSouces } from "../interface/error.interface";
import * as z from "zod";
import { StatusCodes } from "http-status-codes";
import AppError from "../errorHelpers/AppError";
import { deleteFileFromCloudinary } from "../config/cloudinary.config";
import { deleteUploadedFilesFromGlobalErrorHandler } from "../utils/deleteUploadedFilesFromGlobalErrorHandler";

const globalErrorHandler = async (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {

  await deleteUploadedFilesFromGlobalErrorHandler(req);

  let errorSources: TErrorSouces[] = [];
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let message = "Internal Server Error";
  let stack: string | undefined = undefined;

  if (err instanceof z.ZodError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = "Zod validation error";
    err.issues.forEach((issue) => {
      errorSources.push({
        path: issue.path.join("."),
        message: issue.message,
      });
    });
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    stack = err.stack;
    errorSources = [
      {
        path: "",
        message: err.message,
      },
    ];
  } else {
    statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
    message = "Internal Server Error";
    stack = err.stack;
    errorSources = [
      {
        path: "",
        message: err.message,
      },
    ];
  }

  res.status(statusCode).json({
    success: false,
    message,
    errorSources,
    error: envConfig.NODE_ENV == "development" ? err.message : undefined,
  });
};

export default globalErrorHandler;

import { NextFunction, Request, Response } from "express";
import { Role, UserStatus } from "../../generated/prisma/enums";
import { cookieUtils } from "../utils/cookie";
import AppError from "../errorHelpers/AppError";
import { StatusCodes } from "http-status-codes";
import { prisma } from "../lib/prisma";
import { jwtUtils } from "../utils/jwt";
import { envConfig } from "../config/envConfig";

const checkAuth = (...authRoles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const session = cookieUtils.getCookie(req, "better-auth.session_token");

      if (!session) {
        throw new AppError(StatusCodes.UNAUTHORIZED, "Unauthorized - No session token found");
      }

      if (session) {
        const sessionExists = await prisma.session.findFirst({
          where: {
            token: session,
            expiresAt: {
              gt: new Date(),
            },
          },
          include: {
            user: true,
          },
        });

        if (sessionExists && sessionExists.user) {
          const user = sessionExists.user;

          const now = new Date();
          const expiresAt = new Date(sessionExists.expiresAt);
          const createdAt = new Date(sessionExists.createdAt);

          const sessionLifetime = expiresAt.getTime() - createdAt.getTime();
          const timeRemaining = expiresAt.getTime() - now.getTime();
          const percentRemainig = (timeRemaining / sessionLifetime) * 100;

          if (percentRemainig < 20) {
            res.setHeader("X-Session-Refresh", "true");
            res.setHeader("X-Session-Expires-At", expiresAt.toISOString());
            res.setHeader("X-Time-Remaining", timeRemaining.toString());

            console.log("Session Expring Soon!");
          }

          if (
            user.status === UserStatus.BLOCKED ||
            user.status === UserStatus.DELETED
          ) {
            throw new AppError(StatusCodes.UNAUTHORIZED, "Unauthorized - User is blocked or deleted");
          }

          if (user.isDeleted) {
            throw new AppError(StatusCodes.UNAUTHORIZED, "Unauthorized - User is deleted");
          }

          if (authRoles.length && !authRoles.includes(user.role)) {
            throw new AppError(StatusCodes.FORBIDDEN, "Forbidden - User does not have the required role");
          }

          req.user = {
            userId: user.id,
            role: user.role,
            email: user.email,
          }
        }
      }


    //   Access Token Validation
      const accessToken = cookieUtils.getCookie(req, "accessToken");

      if (!accessToken) {
        throw new AppError(StatusCodes.UNAUTHORIZED, "Unauthorized  - No access token found");
      }

      const verifiedToken = jwtUtils.verifyToken(accessToken, envConfig.ACCESS_TOKEN_SECRET);

      if(!verifiedToken.success) {
        throw new AppError(StatusCodes.UNAUTHORIZED, "Unauthorized - Invalid access token");
      }

      if(authRoles.length && !authRoles.includes(verifiedToken.data!.role)) {
        throw new AppError(StatusCodes.FORBIDDEN, "Forbidden - User does not have the required role");
      }

        next();
    } catch (error: any) {
      next(error);
    }
  };
};


export default checkAuth;
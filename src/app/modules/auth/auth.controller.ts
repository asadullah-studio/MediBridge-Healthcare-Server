import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { tokenUtils } from "../../utils/token";
import { IRequestUser } from "../../interface/requestUser.interface";
import AppError from "../../errorHelpers/AppError";

const register = catchAsync(
    async (req: Request, res: Response) => {
        const result = await AuthService.register(req.body)
        const { accessToken, refreshToken, token, ...rest} = result

        tokenUtils.setAccessTokenCookie(res, accessToken)
        tokenUtils.setRefreshTokenCookie(res, refreshToken)
        tokenUtils.setBetterAuthSessionCookie(res, token as string)

        sendRes(res, {
            httpCode: StatusCodes.CREATED,
            success: true,
            message: "User created successfully",
            data: result
        })
    }
)

const login = catchAsync(
    async (req: Request, res: Response) => {
        const result = await AuthService.login(req.body)
        const { accessToken, refreshToken, token, ...rest} = result

        tokenUtils.setAccessTokenCookie(res, accessToken)
        tokenUtils.setRefreshTokenCookie(res, refreshToken)
        tokenUtils.setBetterAuthSessionCookie(res, token)

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "User logged in successfully",
            data: {
                token,
                accessToken,
                refreshToken,
                ...rest
            }
        })
    }
)

const getMe = catchAsync(
    async (req: Request, res: Response) => {
        const user = req.user
        const result = await AuthService.getMe(user as IRequestUser)

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "User fetched successfully",
            data: result
        })
    }
)

const getNewToken = catchAsync(
    async (req: Request, res: Response) => {
        const refreshToken = req.cookies.refreshToken;
        const betterAuthSessionToken = req.cookies["better-auth.session_token"];

        if(!refreshToken) {
            throw new AppError(StatusCodes.UNAUTHORIZED, "Refresh token is missing");
        }

        const result = await AuthService.getNewToken(refreshToken, betterAuthSessionToken);

        const { accessToken, refreshToken: newRefreshToken, sessionToken: newSessionToken } = result;

        tokenUtils.setAccessTokenCookie(res, accessToken);
        tokenUtils.setRefreshTokenCookie(res, newRefreshToken);
        tokenUtils.setBetterAuthSessionCookie(res, newSessionToken);

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "New token generated successfully",
            data: {
                accessToken,
                refreshToken: newRefreshToken,
                sessionToken: newSessionToken,
            }
        })
    }
)

export const AuthController = {
    register,
    login,
    getMe,
    getNewToken,
}
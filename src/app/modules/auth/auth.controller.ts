import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { AuthService } from "./auth.service";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";

const register = catchAsync(
    async (req: Request, res: Response) => {
        const result = await AuthService.register(req.body)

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

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "User logged in successfully",
            data: result
        })
    }
)

export const AuthController = {
    register,
    login
}
import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { userService } from "./user.service";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";

const createDoctor = catchAsync(
    async (req: Request, res: Response) => {
        const payload = req.body;
        const result = await userService.createDoctor(payload);

        sendRes(res, {
            httpCode: StatusCodes.CREATED,
            success: true,
            message: "Doctor created successfully",
            data: result
        })

    }
)

export const userController = {
    createDoctor
}
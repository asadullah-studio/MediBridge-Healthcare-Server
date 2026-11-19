import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { doctorService } from "./doctor.service";

const getAllDoctors = catchAsync(
    async (req: Request, res: Response) => {
        const result = await doctorService.getAllDoctors();

        sendRes(res, {
            httpCode: StatusCodes.CREATED,
            success: true,
            message: "Doctor created successfully",
            data: result
        })
    }
)

export const doctorController = {
    getAllDoctors
}
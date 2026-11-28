import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { doctorService } from "./doctor.service";
import { IQueryParams } from "../../interface/query.interface";

const getAllDoctors = catchAsync(
    async (req: Request, res: Response) => {
        const { query } = req;
        const result = await doctorService.getAllDoctors(query as IQueryParams);

        sendRes(res, {
            httpCode: StatusCodes.CREATED,
            success: true,
            message: "Doctor created successfully",
            data: result
        })
    }
)

const getDoctorById = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const result = await doctorService.getDoctorById(id as string);

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Doctor fetched successfully",
            data: result
        })
    }
)

const updateDoctor = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const payload = req.body;

        const updateDoctor =  await doctorService.updateDoctor(id as string, payload);

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Doctor updated successfully",
            data: updateDoctor
        })
    }
)

const deleteDoctor = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;

        const result = await doctorService.deleteDoctor(id as string);

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Doctor deleted successfully",
            data: result,
        })
    }
)

export const doctorController = {
    getAllDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
}
import { Request, Response } from "express";
import { SpecialtyService } from "./specialty.service";
import catchAsync from "../../shared/catchAsync";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";

const createSpecialty = catchAsync(
    async (req: Request, res: Response) => {
        const payload = req.body;
        throw new Error("Test error");
        const result = await SpecialtyService.createSpecialty({
            ...payload,
            icon: req.file?.path
        });

        sendRes(res, {
            httpCode: StatusCodes.CREATED,
            success: true,
            message: "Specialty created successfully",
            data: result
        })
    }
)

const getAllSpecialties = catchAsync(
    async (req: Request, res: Response) => {
        const result = await SpecialtyService.getAllSpecialties();

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Specialties retrieved successfully",
            data: result
        })
    }
)

const getSpecialtyById = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const result = await SpecialtyService.getSpecialtyById(id as string);

        if (!result) {
            sendRes(res, {
                httpCode: StatusCodes.NOT_FOUND,
                success: false,
                message: "Specialty not found",
                data: null
            })
            return;
        }

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Specialty retrieved successfully",
            data: result
        })
    }
)

const deleteSpecialtyById = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const result = await SpecialtyService.deleteSpecialtyById(id as string);

        if (!result) {
            sendRes(res, {
                httpCode: StatusCodes.NOT_FOUND,
                success: false,
                message: "Specialty not found",
                data: null
            })
            return;
        }

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Specialty deleted successfully",
            data: result
        })
    }
)

const updateSpecialtyById = catchAsync(
    async (req: Request, res: Response) => {
        const { id } = req.params;
        const payload = req.body;
        const result = await SpecialtyService.updateSpecialtyById(id as string, payload);

        if (!result) {
            sendRes(res, {
                httpCode: StatusCodes.NOT_FOUND,
                success: false,
                message: "Specialty not found",
                data: null
            })
            return;
        }

        sendRes(res, {
            httpCode: StatusCodes.OK,
            success: true,
            message: "Specialty updated successfully",
            data: result
        })
    }
)


export const SpecialtyController = {
    createSpecialty,
    getAllSpecialties,
    getSpecialtyById,
    deleteSpecialtyById,
    updateSpecialtyById
}
import { Request, Response } from 'express';
import catchAsync from '../../shared/catchAsync';
import { prescriptionService } from './prescription.service';
import sendRes from '../../shared/sendRes';
import { StatusCodes } from 'http-status-codes';
import { IRequestUser } from '../../interface/requestUser.interface';


const givePrescription = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const result = await prescriptionService.givePrescription(user as IRequestUser, payload);
    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Prescription created successfully',
        data: result,
    });
});

const myPrescriptions = catchAsync(async (req: Request, res: Response) => {
    const user = req.user;
    const result = await prescriptionService.myPrescriptions(user as IRequestUser);
    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Prescription fetched successfully',
        data: result
    });
});

const getAllPrescriptions = catchAsync(async (req: Request, res: Response) => {
    const result = await prescriptionService.getAllPrescriptions();
    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Prescriptions retrieval successfully',
        data: result
    });
});

const updatePrescription = catchAsync(async (req: Request, res: Response) => {
    const user = req.user;
    const prescriptionId = req.params.id;
    const payload = req.body;
    const result = await prescriptionService.updatePrescription(user as IRequestUser, prescriptionId as string, payload);

    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Prescription updated successfully',
        data: result
    });
});

const deletePrescription = catchAsync(async (req: Request, res: Response) => {
    const user = req.user;
    const prescriptionId = req.params.id;
    await prescriptionService.deletePrescription(user as IRequestUser, prescriptionId as string);

    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Prescription deleted successfully',
    });
});

export const PrescriptionController = {
    givePrescription,
    myPrescriptions,
    getAllPrescriptions,
    updatePrescription,
    deletePrescription
};

import { Request, Response } from "express";
import { AppointmentService } from "./appointment.service";
import catchAsync from "../../shared/catchAsync";
import { IRequestUser } from "../../interface/requestUser.interface";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";

const bookAppointment = catchAsync( async (req : Request, res : Response) => {
    const payload = req.body;
    const user = req.user;
    const appointment = await AppointmentService.bookAppointment(payload, user as IRequestUser);
    sendRes(res, {
        success: true,
        httpCode: StatusCodes.CREATED, 
        message: 'Appointment booked successfully',
        data: appointment
    });
});

const getMyAppointments = catchAsync(async (req: Request, res: Response) => {
    const user = req.user;
    const appointments = await AppointmentService.getMyAppointments(user as IRequestUser);
    sendRes(res, {
        success: true,
        httpCode: StatusCodes.OK,
        message: 'Appointments retrieved successfully',
        data: appointments
    });
});

const changeAppointmentStatus = catchAsync(async (req: Request, res: Response) => {
    const appointmentId = req.params.id;
    const payload = req.body;
    const user = req.user;

    const updatedAppointment = await AppointmentService.changeAppointmentStatus(appointmentId as string, payload, user as IRequestUser);
    sendRes(res, {
        success: true,
        httpCode: StatusCodes.OK,
        message: 'Appointment status updated successfully',
        data: updatedAppointment
    });
});

const getMySingleAppointment = catchAsync(async (req: Request, res: Response) => {
    const appointmentId = req.params.id;
    const user = req.user;

    const appointment = await AppointmentService.getMySingleAppointment(appointmentId as string, user as IRequestUser);
    sendRes(res, {
        success: true,
        httpCode: StatusCodes.OK,
        message: 'Appointment retrieved successfully',
        data: appointment
    });
});

const getAllAppointments = catchAsync(async (req: Request, res: Response) => {
    const appointments = await AppointmentService.getAllAppointments();
    sendRes(res, {
        success: true,
        httpCode: StatusCodes.OK,
        message: 'All appointments retrieved successfully',
        data: appointments
    });
});

const bookAppointmentWithPayLater = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body;
    const user = req.user;
    const appointment = await AppointmentService.bookAppointmentWithPayLater(payload, user as IRequestUser);
    sendRes(res, {
        success: true,  
        httpCode: StatusCodes.CREATED,
        message: 'Appointment booked successfully with Pay Later option',
        data: appointment
    });
});


const initiatePayment = catchAsync(async (req: Request, res: Response) => {
    const appointmentId = req.params.id;
    const user = req.user;

    const paymentInfo = await AppointmentService.initiatePayment(appointmentId as string, user as IRequestUser);

    sendRes(res, {
        httpCode: StatusCodes.OK,
        success: true,
        message: 'Payment initiated successfully',
        data: paymentInfo
    })
})

export const AppointmentController = {
    bookAppointment,
    getMyAppointments,
    changeAppointmentStatus,
    getMySingleAppointment,
    getAllAppointments,
    bookAppointmentWithPayLater,
    initiatePayment,
}
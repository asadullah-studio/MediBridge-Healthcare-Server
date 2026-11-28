import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { PatientService } from "./patient.service";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { IRequestUser } from "../../interface/requestUser.interface";

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
  const user = req.user;
  const payload = req.body;
  // throw new Error("Intentional error for testing global error handler");

  const result = await PatientService.updateProfile(
    user as IRequestUser,
    payload,
  );

  sendRes(res, {
    httpCode: StatusCodes.OK,
    success: true,
    message: "Profile updated successfully",
    data: result,
  });
});

export const PatientController = {
  updateMyProfile,
};

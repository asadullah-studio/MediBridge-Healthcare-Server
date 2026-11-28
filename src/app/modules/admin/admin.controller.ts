import { Request, Response } from "express";
import { AdminService } from "./admin.service";
import catchAsync from "../../shared/catchAsync";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { IRequestUser } from "../../interface/requestUser.interface";

const getAllAdmins = catchAsync(async (req: Request, res: Response) => {
  const result = await AdminService.getAllAdmins();

  sendRes(res, {
    httpCode: StatusCodes.OK,
    success: true,
    message: "Admins fetched successfully",
    data: result,
  });
});

const getAdminById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const admin = await AdminService.getAdminById(id as string);

  sendRes(res, {
    httpCode: StatusCodes.OK,
    success: true,
    message: "Admin fetched successfully",
    data: admin,
  });
});

const updateAdmin = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = req.body;

  const updatedAdmin = await AdminService.updateAdmin(id as string, payload);

  sendRes(res, {
    httpCode: StatusCodes.OK,
    success: true,
    message: "Admin updated successfully",
    data: updatedAdmin,
  });
});

const deleteAdmin = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user;

  const result = await AdminService.deleteAdmin(id as string, user as IRequestUser);

  sendRes(res, {
    httpCode: StatusCodes.OK,
    success: true,
    message: "Admin deleted successfully",
    data: result,
  });
});

export const AdminController = {
  getAllAdmins,
  updateAdmin,
  deleteAdmin,
  getAdminById,
};

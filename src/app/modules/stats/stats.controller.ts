import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { StatsService } from "./stats.service";
import sendRes from "../../shared/sendRes";
import { StatusCodes } from "http-status-codes";
import { IRequestUser } from "../../interface/requestUser.interface";

const getDashboardStatsData = catchAsync(
  async (req: Request, res: Response) => {
    const user = req.user;
    const result = await StatsService.getDashboardStatsData(user as IRequestUser);

    sendRes(res, {
      httpCode: StatusCodes.OK,
      success: true,
      message: "Dashboard stats data fetched successfully",
      data: result,
    });
  },
);


export const StatusController = {
    getDashboardStatsData,
}
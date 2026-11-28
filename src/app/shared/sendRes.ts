import { Response } from "express";

interface IResponse<T> {
    httpCode: number;
    success: boolean;
    message: string;
    data?: T;
    meta ?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }
}

const sendRes = <T>(res: Response, payload: IResponse<T>): void => {
    const { httpCode, success, message, data, meta } = payload;
    res.status(httpCode).json({
        success,
        message,
        data,
        meta
    });
}

export default sendRes;
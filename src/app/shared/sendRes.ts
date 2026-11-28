import { Response } from "express";

interface IResponse<T> {
    httpCode: number;
    success: boolean;
    message: string;
    data?: T;
}

const sendRes = <T>(res: Response, payload: IResponse<T>): void => {
    const { httpCode, success, message, data } = payload;
    res.status(httpCode).json({
        success,
        message,
        data
    });
}

export default sendRes;
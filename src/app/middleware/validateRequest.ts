import { NextFunction, Request, Response } from "express";
import * as z from "zod";

const validateRequest = (zodSchema: z.ZodObject) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const parsedData = zodSchema.safeParse(req.body);

        if(!parsedData.success) {
            next(parsedData.error);
        }

        //snitizing the data
        req.body = parsedData.data;

        next();
    }
}

export default validateRequest;
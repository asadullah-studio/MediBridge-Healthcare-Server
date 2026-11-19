import dotenv from "dotenv";
import AppError from "../errorHelpers/AppError";
import { StatusCodes } from "http-status-codes";

dotenv.config();

interface EnvConfig {
    NODE_ENV: string;
    PORT: number;
    DATABASE_URL: string;
    BETTER_AUTH_SECRET: string;
    BETTER_AUTH_URL: string;
}

const envVars = (): EnvConfig => {

    const envVars = [
        "NODE_ENV",
        "PORT",
        "DATABASE_URL",
        "BETTER_AUTH_SECRET",
        "BETTER_AUTH_URL"
    ]

    envVars.forEach(envVar => {
        if(!process.env[envVar]) {
            throw new AppError(StatusCodes.NOT_FOUND, `Missing environment variable: ${envVar} in .env file. Please add it to the .env file`);
        }
    })

    return {
        NODE_ENV: process.env.NODE_ENV as string,
        PORT: Number(process.env.PORT) as number,
        DATABASE_URL: process.env.DATABASE_URL as string,
        BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET as string,
        BETTER_AUTH_URL: process.env.BETTER_AUTH_URL as string,
    }
}

export const envConfig = envVars();
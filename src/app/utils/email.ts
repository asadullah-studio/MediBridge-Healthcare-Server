import nodemailer from "nodemailer";
import { envConfig } from "../config/envConfig";
import AppError from "../errorHelpers/AppError";
import { StatusCodes } from "http-status-codes";
import path from "path";
import ejs from "ejs";

const transport = nodemailer.createTransport({
  host: envConfig.EMAIL_SENDER.SMTP_HOST,
  secure: true,
  auth: {
    user: envConfig.EMAIL_SENDER.SMTP_USER,
    pass: envConfig.EMAIL_SENDER.SMTP_PASSWORD,
  },
  port: envConfig.EMAIL_SENDER.SMTP_PORT,
});

interface SendEmailOptions {
  to: string;
  subject: string;
  templateName: string;
  templateData: Record<string, any>;
  attachments?: {
    filename: string;
    path?: string;
    contentType?: string;
    content: Buffer | string;
  }[];
}


export const sendEmail = async ({subject, templateName, templateData, to, attachments}: SendEmailOptions) => {
    try {
        const templatePath = path.resolve(process.cwd(), `src/app/templates/${templateName}.ejs`);
        const html = await ejs.renderFile(templatePath, templateData);

        const info = await transport.sendMail({
            from: envConfig.EMAIL_SENDER.SMTP_FROM,
            to,
            subject,
            html,
            attachments: attachments?.map((attachment) => ({
                filename: attachment.filename,
                contentType: attachment.contentType,
                content: attachment.content,
            })),
        })

        console.log(info)
    } catch (error: any) {
        console.log("Email Sending Error: ", error.message)
        throw new AppError(StatusCodes.INTERNAL_SERVER_ERROR, "Failed to send email", error.message);
    }
}
import { CloudinaryStorage } from "multer-storage-cloudinary";
import { cloudinaryUpload } from "./cloudinary.config";
import { Request } from "express";
import multer from "multer";

const storage = new CloudinaryStorage({
    cloudinary: cloudinaryUpload,
    params: async (req: Request, file: Express.Multer.File) => {
        const originalName = file.originalname;
        const extension = originalName.split('.').pop();

        const fileNameWitoutExtension = originalName
            .split('.')
            .slice(0, -1)
            .join('.')
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '');

        const uniqueName = 
            Math.random().toString(36).substring(2) +
            '-' +
            Date.now() + 
            '-' +
            fileNameWitoutExtension;

        const folder = extension === 'pdf' ? 'pdfs' : 'images';

        return {
            folder: `MediBridge/${folder}`,
            public_id: uniqueName,
            resource_type: "auto"
        }
    }
})

export const multerUpload = multer({storage})
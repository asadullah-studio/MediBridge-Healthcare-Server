import { v2 as cloudinary, UploadApiResponse } from "cloudinary";
import { envConfig } from "./envConfig";
import AppError from "../errorHelpers/AppError";
import { StatusCodes } from "http-status-codes";

cloudinary.config({
  cloud_name: envConfig.CLOUDINARY.CLOUD_NAME,
  api_key: envConfig.CLOUDINARY.API_KEY,
  api_secret: envConfig.CLOUDINARY.API_SECRET,
});

export const uploadFileCloudinary = async (
  buffer: Buffer,
  filename: string,
): Promise<UploadApiResponse> => {
  try {
    const extension = filename.split(".").pop();

    const fileNameWitoutExtension = filename
      .split(".")
      .slice(0, -1)
      .join(".")
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

    const uniqueName =
      Math.random().toString(36).substring(2) +
      "-" +
      Date.now() +
      "-" +
      fileNameWitoutExtension;

    const folder = extension === "pdf" ? "pdfs" : "images";

    return new Promise((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          {
            resource_type: "auto",
            folder: `MediBridge/${folder}`,
            public_id: `MediBridge/${folder}/${uniqueName}`,
          },
          (error, result) => {
            if (error) {
              return reject(
                new AppError(
                  StatusCodes.INTERNAL_SERVER_ERROR,
                  "Error uploading file to cloudinary",
                ),
              );
            }
            resolve(result as UploadApiResponse);
          },
        )
        .end(buffer);
    });
  } catch (error) {
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Error uploading file to cloudinary",
    );
  }
};

export const deleteFileFromCloudinary = async (url: string) => {
  try {
    const regex = /\/v\d+\/(.+?)(?:\.[a-zA-Z0-9]+)+$/;
    const match = url.match(regex);

    if (match && match[1]) {
      const publicId = match[1];

      await cloudinary.uploader.destroy(publicId, { resource_type: "image" });

      console.log(`File ${publicId} deleted from cloudinary!`);
    }
  } catch (error) {
    console.error("Error deleting file from cloudinary:", error);
    throw new AppError(
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Error deleting file from cloudinary",
    );
  }
};

export const cloudinaryUpload = cloudinary;

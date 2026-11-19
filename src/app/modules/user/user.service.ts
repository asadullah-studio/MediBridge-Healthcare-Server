import { StatusCodes } from "http-status-codes";
import { Role, Specialty } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";
import { prisma } from "../../lib/prisma";
import { ICreateDoctorPayload } from "./user.interface";
import AppError from "../../../errorHelpers/AppError";

const createDoctor = async (payload: ICreateDoctorPayload) => {
    const specialties: Specialty[] = []

    for(const specialtyId of payload.specialties) {
        const specialty = await prisma.specialty.findUnique({
            where: {
                id: specialtyId
            }
        })

        if(!specialty) {
            throw new AppError(StatusCodes.NOT_FOUND, `Specialty with id ${specialtyId} not found`);
        }

        specialties.push(specialty);
    }

    const userExists = await prisma.user.findUnique({
        where: {
            email: payload.doctor.email
        }
    })

    if(userExists) {
        throw new AppError(StatusCodes.CONFLICT, `User with email ${payload.doctor.email} already exists`);
    }

    const userData = await auth.api.signUpEmail({
        body: {
            email: payload.doctor.email,
            password: payload.password,
            name: payload.doctor.name,
            role: Role.DOCTOR,
            needPasswordChange: true
        }
    })

    try {
        const result = await prisma.$transaction(async (tx) => {
            const doctorData = await tx.doctor.create({
                data: {
                    userId: userData.user.id,
                    ...payload.doctor
                }
            })

            const doctorSpecialties = specialties.map(specialty => {
                return {
                    doctorId: doctorData.id,
                    specialtyId: specialty.id
                }
            })

            await tx.doctorSpecialty.createMany({
                data: doctorSpecialties
            })


            const doctor = await tx.doctor.findUnique({
                where: {
                    id: doctorData.id
                },
                include: {
                    user: true,
                    specialties: {
                        include: {
                            specialty: true
                        }
                    }
                }
            })

            return doctor;
        })

        return result;
    } catch (error) {
        console.log("Transaction error : ", error);
        await prisma.user.delete({
            where: {
                id: userData.user.id
            }
        })
        throw error;
    }
}

export const userService = {
    createDoctor
}
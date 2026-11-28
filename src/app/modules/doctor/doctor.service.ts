import { StatusCodes } from "http-status-codes";
import AppError from "../../errorHelpers/AppError";
import { prisma } from "../../lib/prisma";
import { IUpdateDoctorPayload } from "./doctor.interface";
import { UserStatus } from "../../../generated/prisma/enums";
import { QueryBuilder } from "../../utils/queryBuilder";
import { Doctor, Prisma } from "../../../generated/prisma/client";
import { IQueryParams } from "../../interface/query.interface";
import { doctorFilterableFields, doctorIncludeConfig, doctorSearchableFields } from "./doctor.constant";

const getAllDoctors = async (query: IQueryParams) => {
    // const doctors = await prisma.doctor.findMany({
    //     include: {
    //         user: true,
    //         specialties: {
    //             select: {
    //                 specialty: true
    //             }
    //         }
    //     }
    // })

    // return doctors;

    const queryBuilder = new QueryBuilder<Doctor, Prisma.DoctorWhereInput, Prisma.DoctorInclude>(
        prisma.doctor,
        query,
        {
            searchableFields: doctorSearchableFields,
            filterableFields: doctorFilterableFields
        }
    )

    const result = await queryBuilder
        .search()
        .filter()
        .where({
            isDeleted: false
        })
        .include({
            user: true,
            specialties: {
                include: {
                    specialty: true
                }
            }
        })
        .dynamicInclude(doctorIncludeConfig)
        .paginate()
        .sort()
        .fields()
        .execute()

    return result;
}

const getDoctorById = async (id: string) => {
    const doctor = await prisma.doctor.findUnique({
        where: {
            id,
            isDeleted: false
        },
        include: {
            user: true,
            specialties: {
                include: {
                    specialty: true
                }
            },
            appointments: {
                include: {
                    patient: true,
                    schedule: true,
                    prescription: true
                }
            },
            doctorSchedules: {
                include: {
                    schedule: true
                }
            },
            reviews: true
        }
    })

    return doctor;
}

const updateDoctor = async (id: string, payload: IUpdateDoctorPayload) => {
    const isDoctorExist = await prisma.doctor.findUnique({
        where: {
            id
        }
    })

    if(!isDoctorExist) {
        throw new AppError(StatusCodes.NOT_FOUND, "Doctor not found");
    }

    const { doctor: doctorData, specialties} = payload;

    await prisma.$transaction(async (tx) => {
        if(doctorData) {
            await tx.doctor.update({
                where: {
                    id
                },
                data: {
                    ...doctorData
                }
            })
        }

        if(specialties && specialties.length > 0) {
            for(const specialty of specialties) {
                if(specialty.shouldDelete) {
                    await tx.doctorSpecialty.deleteMany({
                        where: {
                            doctorId: id,
                            specialtyId: specialty.specialtyId
                        }
                    })
                }else {
                    await tx.doctorSpecialty.upsert({
                        where: {
                            doctorId_specialtyId: {
                                doctorId: id,
                                specialtyId: specialty.specialtyId
                            }
                        },
                        create: {
                            doctorId: id,
                            specialtyId: specialty.specialtyId
                        },
                        update: {}
                    })
                }
            }
        }
    })

    const doctor = await getDoctorById(id);

    return doctor;
}

const deleteDoctor = async (id: string) => {
    const isDoctorExist = await prisma.doctor.findUnique({
        where: {
            id
        },
        include: {
            user: true
        }
    })

    if(!isDoctorExist) {
        throw new AppError(StatusCodes.NOT_FOUND, "Doctor not found");
    }

    await prisma.$transaction(async (tx) => {
        await tx.doctor.update({
            where: {id},
            data: {
                isDeleted: true,
                deletedAt: new Date()
            }
        })

        await tx.user.update({
            where: {id: isDoctorExist.userId},
            data: {
                isDeleted: true,
                deletedAt: new Date(),
                status: UserStatus.DELETED
            }
        })

        await tx.session.deleteMany({
            where: {userId: isDoctorExist.userId}
        })

        await tx.doctorSpecialty.deleteMany({
            where: {doctorId: id}
        })
    })

    return {
        message: "Doctor deleted successfully"
    }
}

export const doctorService = {
    getAllDoctors,
    getDoctorById,
    updateDoctor,
    deleteDoctor
}
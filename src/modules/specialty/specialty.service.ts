import { Specialty } from "../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSpecialty = async (payload: Specialty): Promise<Specialty> => {
    const result = await prisma.specialty.create({
        data: payload
    })


    return result;
}

const getAllSpecialties = async (): Promise<Specialty[]> => {
    const result = await prisma.specialty.findMany();

    return result;
}

const getSpecialtyById = async (id: string): Promise<Specialty | null> => {
    const result = await prisma.specialty.findUnique({
        where: {
            id
        }
    })

    return result;
}

const deleteSpecialtyById = async (id: string): Promise<Specialty | null> => {
    const result = await prisma.specialty.delete({
        where: {
            id
        }
    })

    return result;
}

const updateSpecialtyById = async (id: string, payload: Partial<Specialty>): Promise<Specialty | null> => {
    const result = await prisma.specialty.update({
        where: {
            id
        },
        data: payload
    })

    return result;
}

export const SpecialtyService = {
    createSpecialty,
    getAllSpecialties,
    getSpecialtyById,
    deleteSpecialtyById,
    updateSpecialtyById
}
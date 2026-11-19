import { prisma } from "../../lib/prisma";

const getAllDoctors = async () => {
    const doctors = await prisma.doctor.findMany({
        include: {
            user: true,
            specialties: {
                select: {
                    specialty: true
                }
            }
        }
    })

    return doctors;
}

export const doctorService = {
    getAllDoctors
}
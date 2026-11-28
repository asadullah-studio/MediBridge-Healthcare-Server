import { Role } from "../../generated/prisma/enums";
import { envConfig } from "../config/envConfig";
import { auth } from "../lib/auth";
import { prisma } from "../lib/prisma";

export const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExists = await prisma.user.findFirst({
      where: {
        role: Role.SUPER_ADMIN,
      },
    });

    if (isSuperAdminExists) {
      console.log("Super Admin already exists. Skipping seeding.");
      return;
    }

    const superAdminUser = await auth.api.signUpEmail({
      body: {
        email: envConfig.SUPER_ADMIN_EMAIL,
        password: envConfig.SUPER_ADMIN_PASSWORD,
        name: "Super Admin",
        role: Role.SUPER_ADMIN,
        needPasswordChange: false,
        rememberMe: false,
      },
    });

    await prisma.$transaction(async (tx) => {
      await tx.user.update({
        where: {
          id: superAdminUser.user.id,
        },
        data: {
          emailVerified: true,
        },
      });

      await tx.admin.create({
        data: {
          userId: superAdminUser.user.id,
          name: "Super Admin",
          email: envConfig.SUPER_ADMIN_EMAIL,
        },
      });
    });

    const superAdmin = await prisma.admin.findFirst({
      where: {
        email: envConfig.SUPER_ADMIN_EMAIL,
      },
      include: {
        user: true,
      },
    });

    console.log("Super Admin seeded successfully:", superAdmin);
  } catch (error: any) {
    console.error("Error seeding Super Admin:", error.message);
    await prisma.user.delete({
      where: {
        email: envConfig.SUPER_ADMIN_EMAIL,
      },
    });
  }
};

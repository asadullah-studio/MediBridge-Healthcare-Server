import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { Role, UserStatus } from "../../generated/prisma/enums";
import { envConfig } from "../config/envConfig";
import { bearer } from "better-auth/plugins";

export const auth = betterAuth({
  baseURL: envConfig.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  emailAndPassword: {
    enabled: true,
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: Role.PATIENT,
        required: true,
      },
      status: {
        type: "string",
        defaultValue: UserStatus.ACTIVE,
        required: true,
      },
      needPasswordChange: {
        type: "boolean",
        defaultValue: false,
        required: true,
      },
      isDeleted: {
        type: "boolean",
        defaultValue: false,
        required: true,
      },
      deletedAt: {
        type: "date",
        defaultValue: null,
        required: false,
      },
    },
  },

  session: {
    expiresIn: 24 * 60 * 60, // 1 day in seconds
    updateAge: 24 * 60 * 60, // 1 day in seconds
    cookieCache: {
      enabled: true,
      maxAge: 24 * 60 * 60, // 1 day in seconds
    },
  },

  plugins: [
    bearer()
  ]
});

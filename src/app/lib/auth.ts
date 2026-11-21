import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { Role, UserStatus } from "../../generated/prisma/enums";
import { envConfig } from "../config/envConfig";
import { bearer, emailOTP } from "better-auth/plugins";
import { sendEmail } from "../utils/email";

export const auth = betterAuth({
  baseURL: envConfig.BETTER_AUTH_URL,
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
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
    bearer(),
    emailOTP({
      overrideDefaultEmailVerification: true,
      async sendVerificationOTP({ email, otp, type }) {
        if(type === "email-verification") {
          const user = await prisma.user.findUnique({
            where: { email },
          })

          if(user && !user.emailVerified){
            sendEmail({
              to: email,
              subject: "Email Verification OTP",
              templateName: "otp",
              templateData: {
                name: user.name,
                otp,
              }
            })
          }
        }else if(type === "forget-password") {
          const user = await prisma.user.findUnique({
            where: { email },
          })

          if(user) {
            sendEmail({
              to: email,
              subject: "Password Reset OTP",
              templateName: "forgotOtp",
              templateData: {
                name: user.name,
                otp,
              }
            })
          }
        }
      },
      
      expiresIn: 2 *60, // 2 minute in seconds
      otpLength: 6, // 6 digits
    })
  ]
});

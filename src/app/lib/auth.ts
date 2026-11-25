import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { Role, UserStatus } from "../../generated/prisma/enums";
import { envConfig } from "../config/envConfig";
import { bearer, emailOTP } from "better-auth/plugins";
import { sendEmail } from "../utils/email";

export const auth = betterAuth({
  baseURL: envConfig.BETTER_AUTH_URL,
  secret: envConfig.BETTER_AUTH_SECRET,
  database: prismaAdapter(prisma, {
    provider: "postgresql", // or "mysql", "sqlite", ...etc
  }),

  trustedOrigins: [
    envConfig.FRONTEND_URL,
    envConfig.BETTER_AUTH_URL
  ],

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  socialProviders: {
    google: {
      clientId: envConfig.GOOGLE_CLIENT_ID,
      clientSecret: envConfig.GOOGLE_CLIENT_SECRET,

      mapProfileToUser: (profile) => {
        return {
          role: Role.PATIENT,
          status: UserStatus.ACTIVE,
          needPasswordChange: false,
          emailVerified: true,
          isDeleted: false,
          deletedAt: null,
        };
      },
    },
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
        if (type === "email-verification") {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if(user && user.role === Role.SUPER_ADMIN) {
            console.log(`User with this email ${email} is a super admin. Skipping sending verification OTP`);
            return;
          }

          if (user && !user.emailVerified) {
            sendEmail({
              to: email,
              subject: "Email Verification OTP",
              templateName: "otp",
              templateData: {
                name: user.name,
                otp,
              },
            });
          }
        } else if (type === "forget-password") {
          const user = await prisma.user.findUnique({
            where: { email },
          });

          if (user) {
            sendEmail({
              to: email,
              subject: "Password Reset OTP",
              templateName: "forgotOtp",
              templateData: {
                name: user.name,
                otp,
              },
            });
          }
        }
      },

      expiresIn: 2 * 60, // 2 minute in seconds
      otpLength: 6, // 6 digits
    }),
  ],

  // redirectURLs: {
  //   signIn:
  // }

  advanced: {
    useSecureCookies: false, // Set to true in production
    cookies: {
      state: {
        attributes: {
          sameSite: "none", // Set to "none" in production
          secure: true, // Set to true in production
          httpOnly: true,
          path: "/",
        },
      },

      sessionToken: {
        attributes: {
          sameSite: "none", // Set to "none" in production
          secure: true, // Set to true in production
          httpOnly: true,
          path: "/",
        },
      },
    },
  },
});

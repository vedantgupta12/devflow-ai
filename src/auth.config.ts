import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/validations/loginSchema";
import Google from "next-auth/providers/google";
export const authConfig = {
  providers: [
  Google({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  }),

  Credentials({
    credentials: {
      email: {},
      password: {},
    },

    async authorize(credentials) {
      console.log("Credentials:", credentials);

      const validation = loginSchema.safeParse(credentials);

      if (!validation.success) {
        console.log("Validation failed");
        return null;
      }

      const { email, password } = validation.data;

      console.log("Email:", email);

      const user = await prisma.user.findUnique({
        where: {
          email,
        },
      });

      console.log("User:", user);

      if (!user) {
        console.log("User not found");
        return null;
      }

      if (!user.password) {
        console.log("Google account detected");
        return null;
      }

      const isVerified = await bcrypt.compare(
        password,
        user.password
      );

      console.log("Password matched:", isVerified);

      if (!isVerified) {
        return null;
      }

      return user;
    },
  }),
],
} satisfies NextAuthConfig;

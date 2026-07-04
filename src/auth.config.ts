import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { loginSchema } from "@/validations/loginSchema";

export const authConfig = {
  providers: [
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
        const isVerified = await bcrypt.compare(password, user.password!);
         console.log("Password matched:", isVerified);
        if (!isVerified) {
          return null;
        }

        return user;
      },
    }),
  ],
} satisfies NextAuthConfig;

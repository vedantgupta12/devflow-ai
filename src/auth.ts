import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import { authConfig } from "./auth.config";

export const {
  handlers,
  auth,
  signIn,
  signOut,
} = NextAuth({
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  ...authConfig,
  callbacks:{
    async jwt({token,user})
    {
if (user) {
      token.id = user.id;
      token.username = user.username;
    }

      return token;
    },
    async session({session,token})
    {
  if (session.user) {
      session.user.id = token.id as string;
      session.user.username = token.username as string;
    }

    return session;
    }
  }
});

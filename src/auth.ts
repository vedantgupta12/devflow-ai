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
      token.name = user.name;
    }

      return token;
    },
    async session({session,token})
    {
  if (session.user) {
      session.user.id = token.id as string;
      session.user.name = token.name as string;
    }

    return session;
    }
  }
});

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import prisma from "@/lib/prisma";

// Extend the Session and JWT types to include accesstoken
declare module "next-auth" {
  interface User {
    id?: string;
    onboarded?: boolean;
  }
  interface Session {
    accesstoken?: string;
    urn?: string; // Add id to the JWT type
    id?: string;
    onboarded?: boolean; // <-- ADD
    user: {
      id?: string; // <-- add here
      onboarded?: boolean; // <-- add here
      name?: string | null;
      email?: string | null;
      image?: string | null;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accesstoken?: string;
    id?: string; // Add id to the JWT type
    onboarded?: boolean; // <-- ADD
  }
}

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: { params: { scope: "openid email profile" } },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email) return false;

      let dbUser = await prisma.users.findFirst({
        where: { email: user.email },
      });
      if (!dbUser) {
        const newUser = await prisma.users.create({
          data: {
            email: user.email,
            username: user.name || "",
            login_method: account?.provider,
          },
        });
        (user as any).dbId = newUser.id;
      } else {
        (user as any).dbId = dbUser.id;
      }
      return true;
    },

    async jwt({ token, account, user }) {
      if (account) {
        token.accesstoken = account.access_token;
        token.id = (user as any).dbId;
      }
      if (token.id) {
        const dbUser = await prisma.users.findUnique({
          where: { id: Number(token.id) },
          select: { onboarded: true },
        });
        token.onboarded = dbUser?.onboarded ?? false;
      }
      return token;
    },

    async session({ session, token }) {
      return {
        ...session,
        id: token.id,
        onboarded: token.onboarded,
        accesstoken: token.accesstoken,
        user: {
          ...session.user,
          id: token.id,
          onboarded: token.onboarded,
        },
      };
    },
  },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };

import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
// import { User } from "@/app/lib/database/models/User";
// import { getDataSource } from "@/app/lib/config/data-source";
import prisma from "@/lib/prisma";

// Extend the Session and JWT types to include accesstoken
declare module "next-auth" {
  interface Session {
    accesstoken?: string;
    urn?: string; // Add id to the JWT type
    id?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    accesstoken?: string;
    id?: string; // Add id to the JWT type
  }
}

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      wellKnown: "https://accounts.google.com/.well-known/openid-configuration",
      authorization: { params: { scope: "openid email profile" } },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      const userEmail = user.email;
      if (!userEmail) {
        return false;
      }

      try {
        // Search database if existing already
        //let dbUser = await userRepository.findOneBy({ email: userEmail });

        let dbUser = await prisma.users.findFirst({
          where: { email: userEmail },
        });

        // Insert into database if not existing yet
        if (!dbUser) {
          const newUser = await prisma.users.create({
            data: {
              email: userEmail,
              username: user.name || "",
              login_method: account?.provider,
            },
          });

          (user as any).dbId = newUser.id;
          return true;
        }

        (user as any).dbId = dbUser.id;
        console.log("dbid: ", dbUser.id);
        return true;
      } catch (e) {
        console.log("Error: ", e);
        return false;
      }
    },

    async jwt({ token, account, user }) {
      if (account) {
        token.accesstoken = account.access_token;
        token.user = user;
        token.id = (user as any).dbId;
        console.log("jwt id: ", token.id);
      }
      return token;
    },

    async session({ session, token }) {
      session.accesstoken = token.accesstoken;
      session.id = token.id;
      console.log("session id: ", session.id);
      return session;
    },
  },
});

export { handler as GET, handler as POST };

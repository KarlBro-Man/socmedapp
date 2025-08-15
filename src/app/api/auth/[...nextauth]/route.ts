import { profile } from "console";
import NextAuth, { DefaultSession, DefaultUser } from "next-auth";
import LinkedInProvider from "next-auth/providers/linkedin";
import GoogleProvider from "next-auth/providers/google";
import axios from "axios";
import { userRepository } from "@/app/lib/repositories/user.repository";
import { User } from "@/app/lib/database/models/User";
import { getDataSource } from "@/app/lib/config/data-source";
import { LoginMethod } from "@/app/lib/enums/LoginMethod";

// Extend the Session and JWT types to include accesstoken
declare module "next-auth" {
  interface Session {
    accesstoken?: string;
    urn?: string; // Add id to the JWT type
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
        const dbUser = await userRepository.findOneBy({ email: userEmail });

        // Insert into database if not existing yet
        if (!dbUser) {
          console.log("inserting new user to database");
          console.log("===============================");
          const newUser = new User();
          newUser.email = userEmail;
          newUser.username = user.name || "";
          newUser.login_method = account?.provider;

          const dataSource = await getDataSource();
          const response = await dataSource.manager.save(newUser);
          console.log("===============================");
          console.log("response: ", response);
          return true;
        } else {
          console.log("===============================");
          console.log("Already in database");
          return true;
        }
      } catch (e) {
        console.log("Error: e");
        return false;
      }
    },

    async jwt({ token, account, user }) {
      if (account) {
        token.accesstoken = account.access_token;
        token.user = user;
      }
      return token;
    },

    async session({ session, token }) {
      session.accesstoken = token.accesstoken;
      return session;
    },
  },
});

export { handler as GET, handler as POST };

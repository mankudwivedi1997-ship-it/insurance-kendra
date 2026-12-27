import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const fallbackAdminEmail = "admin@insurancekendra.in";
const fallbackAdminPassword = "Manku@123";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET || "insurance-kendra-local-dev-secret",
  session: {
    strategy: "jwt"
  },
  pages: {
    signIn: "/login"
  },
  providers: [
    CredentialsProvider({
      name: "Admin Login",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const email = credentials?.email?.trim().toLowerCase();
        const password = credentials?.password || "";
        const adminEmail = (process.env.ADMIN_EMAIL || fallbackAdminEmail).toLowerCase();
        const adminPassword = process.env.ADMIN_PASSWORD || fallbackAdminPassword;

        if (email === adminEmail && password === adminPassword) {
          return {
            id: "admin",
            name: "Insurance Kendra Admin",
            email: adminEmail,
            role: "ADMIN"
          };
        }

        return null;
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = "ADMIN";
      }

      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub || "admin";
        session.user.role = String(token.role || "ADMIN");
      }

      return session;
    }
  }
};

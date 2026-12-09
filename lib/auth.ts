import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

// Read the Atlas connection string from .env (the old hardcoded localhost
// URI never connected to anything on this machine).
const MONGODB_URL =
  process.env.MONGODB_URL || "mongodb://localhost:27017/database";

const BASE_URL = process.env.BETTER_AUTH_URL || "http://localhost:3000";

// Reuse one client across dev HMR reloads so we don't leak connections.
const globalWithMongo = globalThis as unknown as { _mongoClient?: MongoClient };
const client = globalWithMongo._mongoClient ?? new MongoClient(MONGODB_URL);
if (process.env.NODE_ENV !== "production") {
  globalWithMongo._mongoClient = client;
}

const db = client.db("hireloopDB");

export const auth = betterAuth({
  baseURL: BASE_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client }),
  trustedOrigins: [BASE_URL],

  // Email + password sign-in / sign-up
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
});

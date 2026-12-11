import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import type { StandardSchemaV1 } from "@standard-schema/spec";
import { SIGN_UP_ROLES } from "./roles";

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

/**
 * Role picker for sign-up. Only `job-seeker` / `recruiter` can be sent by a
 * client — `admin` is rejected here so nobody can self-promote by posting
 * `{ role: "admin" }` to `/sign-up/email`. Admin accounts must be created
 * directly in MongoDB (or promoted later with `input: false`-style flows).
 */
const signUpRoleValidator: StandardSchemaV1 = {
  "~standard": {
    version: 1,
    vendor: "hireloop",
    validate: (value: unknown): StandardSchemaV1.Result<unknown> => {
      if (typeof value === "string" && (SIGN_UP_ROLES as readonly string[]).includes(value)) {
        return { value };
      }
      return {
        issues: [
          {
            message: `role must be one of: ${SIGN_UP_ROLES.join(", ")}`,
            path: ["role"],
          },
        ],
      };
    },
  },
};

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

  // Role-based accounts: every user gets a `role` column on the `user` model.
  // `input: true` lets the sign-up form send it; social sign-ups (Google /
  // GitHub) don't send one, so they fall back to `defaultValue`.
  user: {
    additionalFields: {
      role: {
        type: ["job-seeker", "recruiter", "admin"],
        required: true,
        input: true,
        defaultValue: "job-seeker",
        validator: { input: signUpRoleValidator },
      },
    },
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

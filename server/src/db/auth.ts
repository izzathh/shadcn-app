import {
    betterAuth
} from "better-auth";
import {
    createPool
} from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const pool = createPool({
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? "root",
    password: process.env.DB_PASS ?? "",
    database: process.env.DB_NAME ?? "authdb",
});

const IS_PROD = process.env.NODE_ENV === "production";
const CLIENT_URL = process.env.CLIENT_URL ?? "http://localhost:5173";

export const auth = betterAuth({
    database: pool,
    secret: process.env.BETTER_AUTH_SECRET ?? "<dev-secret>",
    trustedOrigins: [CLIENT_URL],
    session: {
        cookie: {
            secure: IS_PROD,
            httpOnly: true,
            sameSite: IS_PROD ? "none" : "lax",
            maxAge: 60 * 60 * 24 * 7,
        },
        expiresIn: 60 * 60 * 24 * 7,
        updateAge: 60 * 60 * 24,
    },
    emailAndPassword: {
        enabled: true
    },
});
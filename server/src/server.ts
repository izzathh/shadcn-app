import express from "express";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { toNodeHandler, fromNodeHeaders } from "better-auth/node";
import { auth } from "./db/auth.ts";

dotenv.config();
const app = express();
app.set("trust proxy", 1);

const CLIENT_URL = process.env.CLIENT_URL ?? "http://localhost:5173";

const corsOptions: cors.CorsOptions = {
    origin: CLIENT_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    exposedHeaders: ["Set-Cookie"],
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.use(
    "/api/auth",
    rateLimit({
        windowMs: 60_000,
        max: 20,
        standardHeaders: true,
        legacyHeaders: false,
    })
);

app.use("/api/auth", toNodeHandler(auth));

app.get("/api/me", async (req, res) => {
    try {
        const headers = fromNodeHeaders(req.headers);
        const session = await auth.api.getSession({ headers });
        if (!session) return res.status(401).json({ error: "unauthenticated" });
        return res.json({ user: session.user });
    } catch (err) {
        console.error("Error getting session:", err);
        res.status(500).json({ error: "internal_error" });
    }
});

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
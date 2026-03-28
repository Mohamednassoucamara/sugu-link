"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.pool = void 0;
// config/database.ts
const pg_1 = require("pg");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const pool = new pg_1.Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432"),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || undefined, // pas de mot de passe
    database: process.env.DB_NAME,
});
exports.pool = pool;
// Fonction pour vérifier la connexion
const connectDB = async () => {
    try {
        await pool.connect();
        console.log("✅ PostgreSQL connected");
        return pool;
    }
    catch (err) {
        console.error("❌ Database connection failed:", err);
        process.exit(1);
    }
};
exports.connectDB = connectDB;

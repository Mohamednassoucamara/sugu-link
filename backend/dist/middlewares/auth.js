"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticateJWT = void 0;
// middleware/auth.ts
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const JWT_SECRET = process.env.JWT_SECRET || "defaultsecret";
const authenticateJWT = (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res.status(401).json({ message: "Token manquant" });
    }
    const token = authHeader.split(" ")[1];
    console.log("🔑 Token reçu:", token);
    try {
        // Vérifier si c'est notre token simple "admin_ok"
        if (token === "admin_ok") {
            console.log("✅ Token admin simple accepté");
            req.user = {
                id: 9999,
                email: "admin@sugu-link.com",
                user_type: "admin"
            };
            return next();
        }
        // Sinon, essayer de le vérifier comme JWT normal
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (err) {
        console.error("❌ Token invalide:", err);
        return res.status(403).json({ message: "Token invalide" });
    }
};
exports.authenticateJWT = authenticateJWT;

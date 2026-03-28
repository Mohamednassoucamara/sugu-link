"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyJWT = exports.generateJWT = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SECRET = process.env.JWT_SECRET || 'YourSecretKey123';
// Générer un token JWT
const generateJWT = (payload, expiresIn = '1h') => {
    const options = { expiresIn };
    return jsonwebtoken_1.default.sign(payload, SECRET, options);
};
exports.generateJWT = generateJWT;
// Vérifier un token JWT
const verifyJWT = (token) => {
    try {
        const decoded = jsonwebtoken_1.default.verify(token, SECRET);
        return typeof decoded === 'object' ? decoded : null;
    }
    catch {
        return null;
    }
};
exports.verifyJWT = verifyJWT;

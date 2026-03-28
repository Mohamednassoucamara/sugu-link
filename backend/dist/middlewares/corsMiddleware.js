"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyCors = exports.corsMiddleware = void 0;
const cors_1 = __importDefault(require("cors"));
// Options CORS
const corsOptions = {
    origin: ['http://localhost:5173'], // frontend dev
    credentials: true,
};
// Middleware principal
exports.corsMiddleware = (0, cors_1.default)(corsOptions);
// Middleware wrapper pour Express
const applyCors = (req, res, next) => {
    (0, exports.corsMiddleware)(req, res, (err) => {
        if (err)
            return res.status(500).json({ error: 'CORS error' });
        next();
    });
};
exports.applyCors = applyCors;

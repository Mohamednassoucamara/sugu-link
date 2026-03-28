"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (err, _req, res, _next) => {
    const message = err instanceof Error ? err.message : 'Internal Server Error';
    console.error('❌ Error:', message);
    res.status(500).json({ error: message });
};
exports.errorHandler = errorHandler;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logError = exports.logInfo = void 0;
const logInfo = (message) => {
    console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
};
exports.logInfo = logInfo;
const logError = (message) => {
    const msg = message instanceof Error ? message.message : message;
    console.error(`[ERROR] ${new Date().toISOString()} - ${msg}`);
};
exports.logError = logError;

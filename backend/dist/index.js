"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const database_1 = require("./config/database");
const errorMiddleware_1 = require("./middlewares/errorMiddleware");
// Import ROUTES (pas controllers !)
const users_1 = __importDefault(require("./routes/users"));
const companies_1 = __importDefault(require("./routes/companies"));
const jobs_1 = __importDefault(require("./routes/jobs"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
// Middlewares globaux
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Route test
app.get('/', (_req, res) => {
    res.send('✅ Sugu-Link Backend is running!');
});
// Routes principales (préfixées par /api pour correspondre au frontend)
app.use('/api/users', users_1.default);
app.use('/api/companies', companies_1.default);
app.use('/api/jobs', jobs_1.default);
// Middleware erreur
app.use(errorMiddleware_1.errorHandler);
// Démarrage serveur
const startServer = async () => {
    try {
        await database_1.pool.connect();
        console.log('✅ PostgreSQL connected');
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    }
    catch (err) {
        console.error('❌ Failed to start server:', err);
    }
};
startServer();

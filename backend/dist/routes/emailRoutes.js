"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// backend/src/routes/emailRoutes.ts
const express_1 = __importDefault(require("express"));
const emailService_1 = require("../services/emailService");
const auth_1 = require("../middlewares/auth");
const router = express_1.default.Router();
// Envoyer un email de bienvenue
router.post('/welcome', auth_1.authenticateJWT, async (req, res) => {
    try {
        const { email, name } = req.body;
        await (0, emailService_1.sendEmail)({
            to: email,
            ...emailService_1.emailTemplates.welcomeProfessional(name)
        });
        res.json({ success: true, message: 'Email de bienvenue envoyé' });
    }
    catch (error) {
        res.status(500).json({ error: "Erreur lors de l'envoi" });
    }
});
// Alerte nouvelle offre
router.post('/job-alert', auth_1.authenticateJWT, async (req, res) => {
    try {
        const { emails, jobTitle, company } = req.body;
        // Envoyer à tous les professionnels concernés
        for (const email of emails) {
            await (0, emailService_1.sendEmail)({
                to: email,
                ...emailService_1.emailTemplates.newJobAlert(jobTitle, company)
            });
        }
        res.json({ success: true, message: 'Alertes envoyées' });
    }
    catch (error) {
        res.status(500).json({ error: "Erreur lors de l'envoi" });
    }
});
exports.default = router;

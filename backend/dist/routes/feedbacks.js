"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = require("../config/database");
const router = (0, express_1.Router)();
// GET all feedbacks
router.get('/', async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT * FROM feedbacks ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// POST create feedback
router.post('/', async (req, res) => {
    const { user_id, message } = req.body;
    try {
        const result = await database_1.pool.query('INSERT INTO feedbacks (user_id, message) VALUES ($1, $2) RETURNING *', [user_id, message]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
exports.default = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = require("../config/database");
const router = (0, express_1.Router)();
// GET all settings
router.get('/', async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT * FROM settings ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// PUT update setting
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { key, value } = req.body;
    try {
        const result = await database_1.pool.query('UPDATE settings SET key=$1, value=$2 WHERE id=$3 RETURNING *', [key, value, id]);
        if (result.rows.length === 0)
            return res.status(404).send('Setting non trouvé');
        res.json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
exports.default = router;

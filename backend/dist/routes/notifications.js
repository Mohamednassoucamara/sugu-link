"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = require("../config/database");
const router = (0, express_1.Router)();
// GET all notifications
router.get('/', async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT * FROM notifications ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// POST create notification
router.post('/', async (req, res) => {
    const { user_id, message, read } = req.body;
    try {
        const result = await database_1.pool.query('INSERT INTO notifications (user_id, message, read) VALUES ($1, $2, $3) RETURNING *', [user_id, message, read]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// PUT update notification (mark read)
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { read } = req.body;
    try {
        const result = await database_1.pool.query('UPDATE notifications SET read=$1 WHERE id=$2 RETURNING *', [read, id]);
        if (result.rows.length === 0)
            return res.status(404).send('Notification non trouvée');
        res.json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// DELETE notification
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await database_1.pool.query('DELETE FROM notifications WHERE id=$1', [id]);
        res.sendStatus(204);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
exports.default = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = require("../config/database");
const router = (0, express_1.Router)();
// GET all roles
router.get('/', async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT * FROM roles ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// GET role by ID
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        const result = await database_1.pool.query('SELECT * FROM roles WHERE id=$1', [id]);
        if (result.rows.length === 0)
            return res.status(404).send('Role non trouvé');
        res.json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// POST create role
router.post('/', async (req, res) => {
    const { name, description } = req.body;
    try {
        const result = await database_1.pool.query('INSERT INTO roles (name, description) VALUES ($1, $2) RETURNING *', [name, description]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// PUT update role
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    try {
        const result = await database_1.pool.query('UPDATE roles SET name=$1, description=$2 WHERE id=$3 RETURNING *', [name, description, id]);
        if (result.rows.length === 0)
            return res.status(404).send('Role non trouvé');
        res.json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
// DELETE role
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await database_1.pool.query('DELETE FROM roles WHERE id=$1', [id]);
        res.sendStatus(204);
    }
    catch (err) {
        console.error(err);
        res.status(500).send('Erreur serveur');
    }
});
exports.default = router;

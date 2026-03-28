"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJob = exports.getJobById = exports.getAllJobs = void 0;
const database_1 = require("../config/database");
// GET all jobs with optional keyword search & pagination
const getAllJobs = async (req, res) => {
    try {
        const keyword = req.query.keyword || '';
        const page = parseInt(req.query.page || '1');
        const pageSize = parseInt(req.query.pageSize || '10');
        const offset = (page - 1) * pageSize;
        let query = 'SELECT * FROM job_listings';
        const params = [];
        if (keyword) {
            query += ' WHERE title ILIKE $1 OR description ILIKE $2';
            params.push(`%${keyword}%`, `%${keyword}%`);
        }
        query += ` ORDER BY id ASC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
        params.push(pageSize, offset);
        const result = await database_1.pool.query(query, params);
        res.json(result.rows);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};
exports.getAllJobs = getAllJobs;
// GET job by ID
const getJobById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await database_1.pool.query('SELECT * FROM job_listings WHERE id=$1', [id]);
        res.json(result.rows[0] || null);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
};
exports.getJobById = getJobById;
// POST create job
const createJob = async (req, res) => {
    const { company_id, title, description, location, salary } = req.body;
    try {
        const result = await database_1.pool.query(`INSERT INTO job_listings (company_id, title, description, location, salary)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`, [company_id, title, description, location, salary]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        console.error(err);
        res.status(400).json({ error: err.message });
    }
};
exports.createJob = createJob;

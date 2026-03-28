"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createJob = exports.getJobById = exports.searchJobs = void 0;
const database_1 = require("../config/database");
// Rechercher tous les jobs avec pagination et mot-clé
const searchJobs = async (keyword = '', page = 1, pageSize = 10) => {
    const offset = (page - 1) * pageSize;
    const params = [];
    let query = 'SELECT * FROM job_listings';
    if (keyword) {
        query += ' WHERE title ILIKE $1 OR description ILIKE $2';
        params.push(`%${keyword}%`, `%${keyword}%`);
    }
    query += ` ORDER BY id ASC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(pageSize, offset);
    const result = await database_1.pool.query(query, params);
    return result.rows;
};
exports.searchJobs = searchJobs;
// Récupérer un job par ID
const getJobById = async (jobId) => {
    const result = await database_1.pool.query('SELECT * FROM job_listings WHERE id=$1', [jobId]);
    return result.rows[0] ?? null;
};
exports.getJobById = getJobById;
// Créer un nouveau job
const createJob = async (job) => {
    const { company_id, title, description, location, salary } = job;
    const result = await database_1.pool.query(`INSERT INTO job_listings (company_id, title, description, location, salary)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`, [company_id, title, description, location, salary]);
    return result.rows[0];
};
exports.createJob = createJob;

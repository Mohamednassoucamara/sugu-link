"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCompany = exports.getCompanyById = exports.getAllCompanies = void 0;
const database_1 = require("../config/database");
// GET all companies
const getAllCompanies = async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT * FROM companies ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.getAllCompanies = getAllCompanies;
// GET company by ID
const getCompanyById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await database_1.pool.query('SELECT * FROM companies WHERE id=$1', [id]);
        res.json(result.rows[0] || null);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
exports.getCompanyById = getCompanyById;
// POST create company
const createCompany = async (req, res) => {
    const { name, email, phone_number, website, industry } = req.body;
    try {
        const result = await database_1.pool.query(`INSERT INTO companies (name, email, phone_number, website, industry) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`, [name, email, phone_number, website, industry]);
        res.status(201).json(result.rows[0]);
    }
    catch (err) {
        res.status(400).json({ error: err.message });
    }
};
exports.createCompany = createCompany;

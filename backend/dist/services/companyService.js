"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCompany = exports.getCompanyById = exports.getAllCompanies = void 0;
const database_1 = require("../config/database");
// Récupérer toutes les entreprises
const getAllCompanies = async () => {
    const result = await database_1.pool.query('SELECT * FROM companies ORDER BY id ASC');
    return result.rows;
};
exports.getAllCompanies = getAllCompanies;
// Récupérer une entreprise par ID
const getCompanyById = async (companyId) => {
    const result = await database_1.pool.query('SELECT * FROM companies WHERE id=$1', [companyId]);
    return result.rows[0] ?? null;
};
exports.getCompanyById = getCompanyById;
// Créer une nouvelle entreprise
const createCompany = async (company) => {
    const { name, email, phone_number, website, industry } = company;
    const result = await database_1.pool.query(`INSERT INTO companies (name, email, phone_number, website, industry)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`, [name, email, phone_number, website, industry]);
    return result.rows[0];
};
exports.createCompany = createCompany;

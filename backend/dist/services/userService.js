"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = exports.getUserById = exports.getAllUsers = void 0;
const database_1 = require("../config/database");
const bcrypt_1 = __importDefault(require("bcrypt"));
// Récupérer tous les utilisateurs
const getAllUsers = async () => {
    const result = await database_1.pool.query('SELECT id, first_name, last_name, email, created_at FROM users ORDER BY id ASC');
    return result.rows;
};
exports.getAllUsers = getAllUsers;
// Récupérer un utilisateur par ID
const getUserById = async (userId) => {
    const result = await database_1.pool.query('SELECT id, first_name, last_name, email, created_at FROM users WHERE id=$1', [userId]);
    return result.rows[0] ?? null;
};
exports.getUserById = getUserById;
// Créer un nouvel utilisateur
const createUser = async (user) => {
    const hashedPassword = await bcrypt_1.default.hash(user.password, 10);
    const result = await database_1.pool.query(`INSERT INTO users (first_name, last_name, email, password)
     VALUES ($1, $2, $3, $4) RETURNING id, first_name, last_name, email, created_at`, [user.first_name, user.last_name, user.email, hashedPassword]);
    return result.rows[0];
};
exports.createUser = createUser;

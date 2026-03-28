"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.createUser = exports.getUserById = exports.getUsers = exports.login = exports.register = void 0;
const database_1 = require("../config/database");
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const SECRET = process.env.JWT_SECRET || 'YourSecretKey123';
// ========== AUTHENTIFICATION ==========
// INSCRIPTION (Register)
const register = async (req, res) => {
    const { first_name, last_name, email, password } = req.body;
    try {
        // Vérifier si l'utilisateur existe déjà
        const existingUser = await database_1.pool.query('SELECT id FROM users WHERE email = $1', [email]);
        if (existingUser.rows.length > 0) {
            return res.status(400).json({ message: "Cet email est déjà utilisé" });
        }
        // Hasher le mot de passe
        const hashedPassword = await bcrypt_1.default.hash(password, 10);
        // Insérer l'utilisateur
        const result = await database_1.pool.query(`INSERT INTO users (first_name, last_name, email, password)
       VALUES ($1, $2, $3, $4) RETURNING id, first_name, last_name, email, created_at`, [first_name, last_name, email, hashedPassword]);
        const user = result.rows[0];
        // Générer le token JWT
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name
        }, SECRET, { expiresIn: '1d' });
        res.status(201).json({
            message: "Inscription réussie",
            token,
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email
            }
        });
    }
    catch (err) {
        console.error("Erreur register:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.register = register;
// CONNEXION (Login)
const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // Vérifier si l'utilisateur existe
        const result = await database_1.pool.query('SELECT id, first_name, last_name, email, password FROM users WHERE email = $1', [email]);
        if (result.rows.length === 0) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }
        const user = result.rows[0];
        // Vérifier le mot de passe
        const validPassword = await bcrypt_1.default.compare(password, user.password);
        if (!validPassword) {
            return res.status(401).json({ message: "Email ou mot de passe incorrect" });
        }
        // Générer le token
        const token = jsonwebtoken_1.default.sign({
            id: user.id,
            email: user.email,
            first_name: user.first_name,
            last_name: user.last_name
        }, SECRET, { expiresIn: '1d' });
        res.json({
            message: "Connexion réussie",
            token,
            user: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email
            }
        });
    }
    catch (err) {
        console.error("Erreur login:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.login = login;
// ========== GESTION DES UTILISATEURS ==========
// GET all users
const getUsers = async (req, res) => {
    try {
        const result = await database_1.pool.query('SELECT id, first_name, last_name, email, created_at FROM users ORDER BY id ASC');
        res.json(result.rows);
    }
    catch (err) {
        console.error("Erreur getAllUsers:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.getUsers = getUsers;
// GET user by ID
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await database_1.pool.query('SELECT id, first_name, last_name, email, created_at FROM users WHERE id = $1', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Utilisateur non trouvé" });
        }
        res.json(result.rows[0]);
    }
    catch (err) {
        console.error("Erreur getUserById:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.getUserById = getUserById;
// CREATE user (alias pour register)
const createUser = async (req, res) => {
    return (0, exports.register)(req, res);
};
exports.createUser = createUser;
// UPDATE user
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { first_name, last_name, email, password } = req.body;
    try {
        // Vérifier si l'utilisateur existe
        const checkUser = await database_1.pool.query('SELECT id FROM users WHERE id = $1', [id]);
        if (checkUser.rows.length === 0) {
            return res.status(404).json({ message: "Utilisateur non trouvé" });
        }
        // Construire la requête dynamiquement
        let query = 'UPDATE users SET ';
        const values = [];
        let paramCount = 1;
        if (first_name) {
            query += `first_name = $${paramCount}, `;
            values.push(first_name);
            paramCount++;
        }
        if (last_name) {
            query += `last_name = $${paramCount}, `;
            values.push(last_name);
            paramCount++;
        }
        if (email) {
            query += `email = $${paramCount}, `;
            values.push(email);
            paramCount++;
        }
        if (password) {
            const hashedPassword = await bcrypt_1.default.hash(password, 10);
            query += `password = $${paramCount}, `;
            values.push(hashedPassword);
            paramCount++;
        }
        // Enlever la dernière virgule
        query = query.slice(0, -2);
        query += ` WHERE id = $${paramCount} RETURNING id, first_name, last_name, email`;
        values.push(id);
        const result = await database_1.pool.query(query, values);
        res.json({
            message: "Utilisateur mis à jour avec succès",
            user: result.rows[0]
        });
    }
    catch (err) {
        console.error("Erreur updateUser:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.updateUser = updateUser;
// DELETE user
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        const result = await database_1.pool.query('DELETE FROM users WHERE id = $1 RETURNING id', [id]);
        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Utilisateur non trouvé" });
        }
        res.json({ message: "Utilisateur supprimé avec succès" });
    }
    catch (err) {
        console.error("Erreur deleteUser:", err);
        res.status(500).json({ error: err.message });
    }
};
exports.deleteUser = deleteUser;

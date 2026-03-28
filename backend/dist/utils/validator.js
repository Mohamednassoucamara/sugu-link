"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isNotEmpty = exports.isPhoneNumber = exports.isEmail = void 0;
// Vérifie si une chaîne est un email valide
const isEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};
exports.isEmail = isEmail;
// Vérifie si une chaîne est un numéro de téléphone valide (8 à 15 chiffres)
const isPhoneNumber = (phone) => {
    const regex = /^[0-9]{8,15}$/;
    return regex.test(phone);
};
exports.isPhoneNumber = isPhoneNumber;
// Vérifie si une chaîne n'est pas vide
const isNotEmpty = (value) => {
    return value != null && value.trim() !== '';
};
exports.isNotEmpty = isNotEmpty;

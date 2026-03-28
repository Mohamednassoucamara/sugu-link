"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jobsController_1 = require("../controllers/jobsController");
const auth_1 = require("../config/auth");
const router = (0, express_1.Router)();
router.get('/', jobsController_1.getAllJobs); // Recherche ouverte
router.get('/:id', jobsController_1.getJobById);
router.post('/', auth_1.authenticateJWT, jobsController_1.createJob);
exports.default = router;

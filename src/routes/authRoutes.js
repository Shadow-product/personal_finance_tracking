// src/routes/authRoutes
import { Router } from "express";

import {
    register,
    login,
    getCurrentUser 
} from "../controllers/authController.js";

import { requireAuth } from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validate.js";

import {
    validateUser
} from "../validators/userValidator.js";

const router = Router();

router.post(
    "/register",
    validate(validateUser),
    register
);

router.post(
    "/login",
    login
);

router.get(
    "/me",
    requireAuth,
    getCurrentUser
)

export default router;
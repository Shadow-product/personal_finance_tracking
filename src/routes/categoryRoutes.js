// src/routes/categoryRoutes.js
import { Router } from "express";

import * as controller from "../controllers/categoryController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validate.js";

import {
    validateCategoryId,
    validateCategory,
    validateCategoryUpdate,
} from "../validators/categoryValidator.js";

const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getCategories
);

router.get(
    "/:id",
    requireAuth,
    validate(validateCategoryId, "params"),
    controller.getCategoryById
);

router.post(
    "/",
    requireAuth,
    validate(validateCategory, "body"),
    controller.createCategory
);

router.patch(
    "/:id",
    requireAuth,
    validate(validateCategoryId, "params"),
    validate(validateCategoryUpdate, "body"),
    controller.updateCategoryById
);

router.delete(
    "/:id",
    requireAuth,
    validate(validateCategoryId, "params"),
    controller.deleteCategoryById
);

export default router;
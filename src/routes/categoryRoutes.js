// src/routes/categoryRoutes.js
import { Router } from "express";

import * as controller from "../controllers/categoryController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";

const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getCategories
);

router.get(
    "/:id",
    requireAuth,
    controller.getCategoryById
);

router.post(
    "/",
    requireAuth,
    controller.createCategory
);

router.patch(
    "/:id",
    requireAuth,
    controller.updateCategoryById
);

router.delete(
    "/:id",
    requireAuth,
    controller.deleteCategoryById
);

export default router;
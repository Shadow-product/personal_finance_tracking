// src/routes/transactionRoutes.js
import { Router } from "express";

import * as controller from "../controllers/transactionController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";

const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getTransactions
);

router.get(
    "/:id",
    requireAuth,
    controller.getTransactionById
);

router.post(
    "/",
    requireAuth,
    controller.createTransaction
);

router.patch(
    "/:id",
    requireAuth,
    controller.updateTransactionById
);

router.delete(
    "/:id",
    requireAuth,
    controller.deleteTransactionById
);

export default router;
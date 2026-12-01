// src/routes/transactionRoutes.js
import { Router } from "express";

import * as controller from "../controllers/transactionController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validate.js";

import {
    validateTransactionId,
    validateTransaction,
    validateTransactionUpdate,
} from "../validators/transactionValidator.js";

const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getTransactions
);

router.get(
    "/:id",
    requireAuth,
    validate(validateTransactionId, "params"),
    controller.getTransactionById
);

router.post(
    "/",
    requireAuth,
    validate(validateTransaction, "body"),
    controller.createTransaction
);

router.patch(
    "/:id",
    requireAuth,
    validate(validateTransactionId, "params"),
    validate(validateTransactionUpdate, "body"),
    controller.updateTransactionById
);

router.delete(
    "/:id",
    requireAuth,
    validate(validateTransactionId, "params"),
    controller.deleteTransactionById
);

export default router;
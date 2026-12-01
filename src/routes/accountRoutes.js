// src/routes/accountRoutes.js
import { Router } from "express";

import * as controller from "../controllers/accountController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";

import { validate } from "../middleware/validate.js";

import {
    validateAccountId,
    validateAccount,
    validateAccountUpdate
} from "../validators/accountValidator.js";
 
const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getAccounts
);

router.get(
    "/:id",
    requireAuth,
    validate(validateAccountId, "params"),
    controller.getAccountById
);

router.post(
    "/",
    requireAuth,
    validate(validateAccount, "body"),
    controller.createAccount
);

router.patch(
    "/:id",
    requireAuth,
    validate(validateAccountId, "params"),
    validate(validateAccountUpdate, "body"),
    controller.updateAccountById
);

router.delete(
    "/:id",
    requireAuth,
    validate(validateAccountId, "params"),
    controller.deleteAccountById
);

export default router;
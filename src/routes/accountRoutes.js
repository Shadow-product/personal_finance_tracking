// src/routes/accountRoutes.js
import { Router } from "express";

import * as controller from "../controllers/accountController.js"

import {
    requireAuth
} from "../middleware/authMiddleware.js";
 
const router = Router();

router.get(
    "/",
    requireAuth,
    controller.getAccounts
);

router.get(
    "/:id",
    requireAuth,
    controller.getAccountById
);

router.post(
    "/",
    requireAuth,
    controller.createAccount
);

router.patch(
    "/:id",
    requireAuth,
    controller.updateAccountById
);

router.delete(
    "/:id",
    requireAuth,
    controller.deleteAccountById
);

export default router;
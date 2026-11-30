// src/controlllers/accountController.js
import * as service from "../services/accountService.js";

// GET /api/accounts
export async function getAccounts(req, res) {
    const accounts = await service.getAllAccounts(
        req.user.id
    );

    res.json(accounts);
}   

// GET /api/accounts/:id
export async function getAccountById(req, res) {
    const account =  await service.getAccountById(
        Number(req.params.id),
        req.user.id
    );

    if (!account) {
        return res.status(404).json({

        });
    }

    res.json(account);
}

// POST /api/accounts
export async function createAccount(req, res) {
    try {
        const account =
            await service.createAccount({
                ...req.body,
                userId: req.user.id
        });

        res.status(201).json(account);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
}

// PATCH /api/accounts/:id
export async function updateAccountById(req, res) {
    const account = 
        await service.updateAccountById(
            Number(req.params.id),
            Number(req.user.id),
            req.body
        );

    if (!account) {
        return res.status(404).json({
            message: "Account not found"
        })
    }    

    res.json(account);    
}

// DELETE /api/accounts/:id
export async function deleteAccountById(req, res) {
    const account =
        await service.deleteAccountById(
            Number(req.params.id),
            Number(req.user.id)
    );

    if (!account) {
        return res.status(404).json({
            message: "Account not found"
        });
    }

    res.json({
        message: "Account successfuly deleted",
        account
    });
}
// src/services/accountService.js
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js";

// READ - список счётов
export async function getAllAccounts(userId) {
    return prisma.account.findMany({
    where: { userId },
    select: {
        id: true,
        name: true,
        balance: true,

        user: {
            select: {
                id: true,
                name: true,
                email: true,
                role: true
            }
        }
    }
});

} 

// READ - счёт по ID
export async function getAccountById(id, userId) {
    const account = await prisma.account.findUnique({
        where: { id }
    });

    if (!account) {
        throw new AppError(
            "Account not found",
            404
        );
    }

    if (account.userId !== userId) {
        throw new AppError(
            "Forbidden",
            403
        );
    }

    return account;
}

// CREATE - добавить счёт
export async function createAccount(data) {
    return prisma.account.create({
        data: {
            name: data.name,
            balance: data.balance,
            userId: data.userId,
        }
    });
}

// PATCH - изменить счёт
export async function updateAccountById(id, userId, data) {
    const account = await prisma.account.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!account || account.userId !== userId) {
        return null;
    }

    return await prisma.account.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name,
            balance: data.balance
        }
    });
}

// DELETE - удалить счёт
export async function deleteAccountById(id, userId) {
    const account = await prisma.account.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!account || account.userId !== userId) {
        return null;
    }

    return await prisma.account.delete({
        where: {
            id: Number(id)
        }
    });
}
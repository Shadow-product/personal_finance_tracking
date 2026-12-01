// src/services/transactionServices.js
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/AppError.js"

// READ - список транзакций
export async function getAllTransactions(userId) {
  return prisma.transaction.findMany({
      where: {
         userId 
      },
      orderBy: {
         id: "asc" 
      },
      include: {
        account: true,
        category: true
      }
  });
}

// READ - транзакция по ID
export async function getTransactionById(id, userId) {
  const transaction = await prisma.transaction.findUnique({
    where: {
       id: Number(id)
    },
    include: {
      account: true,
      category: true
    }
  });

  if (!transaction) {
    throw new AppError(
      "Transaction not found", 
      404
    );
  }

  if (transaction.userId !== userId) {
    throw new AppError(
      "Forbidden",
      403
    );
  }

  return transaction;
}

// CREATE - добавить транзакцию
export async function createTransaction(data, userId) {
    // Проверяем принадлежность счёта пользователю
    const account = await prisma.account.findUnique({
        where: {
            id: Number(data.accountId)
        }
    });

    if (!account || account.userId !== userId) {
        return null;
    }

    // Проверяем существование категории
    const category = await prisma.category.findUnique({
        where: {
            id: Number(data.categoryId)
        }
    });

    if (!category) {
        throw new AppError(
          "Category not found",
          404
        );
    }

    return prisma.transaction.create({
        data: {
            amount: data.amount,
            description: data.description,
            type: data.type,
            userId,
            accountId: Number(data.accountId),
            categoryId: Number(data.categoryId)
        },
        include: {
            account: true,
            category: true
        }
    });
}

// PATCH - изменить транзакцию
export async function updateTransactionById(id, userId, data) {
    const transaction = await prisma.transaction.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!transaction || transaction.userId !== userId) {
        return null;
    }

    // Проверяем новый счёт, если он передан
    if (data.accountId !== undefined) {
        const account = await prisma.account.findUnique({
            where: {
                id: Number(data.accountId)
            }
        });

        if (!account || account.userId !== userId) {
            return null;
        }
    }

    // Проверяем новую категорию, если она передана
    if (data.categoryId !== undefined) {
        const category = await prisma.category.findUnique({
            where: {
                id: Number(data.categoryId)
            }
        });

        if (!category) {
            throw new AppError(
              "Category not found", 
              404
            );
        }
    }

    return prisma.transaction.update({
        where: {
            id: Number(id)
        },
        data: {
            ...(data.amount !== undefined && {
                amount: data.amount
            }),
            ...(data.description !== undefined && {
                description: data.description
            }),
            ...(data.type !== undefined && {
                type: data.type
            }),
            ...(data.accountId !== undefined && {
                accountId: Number(data.accountId)
            }),
            ...(data.categoryId !== undefined && {
                categoryId: Number(data.categoryId)
            })
        },
        include: {
            account: true,
            category: true
        }
    });
}

// DELETE - удалить транзакцию
export async function deleteTransactionById(id, userId) {
    const transaction = await prisma.transaction.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!transaction || transaction.userId !== userId) {
        return null;
    }

    return prisma.transaction.delete({
        where: {
            id: Number(id)
        }
    });
}
// src/services/categoryService.js

import { prisma } from "../config/prisma.js";
import { AppError} from "../utils/AppError.js";

// GET - список категорий
export async function getAllCategories() {
    return prisma.category.findMany({
        orderBy: {
            id: "asc"
        }
    });
}

// GET - категория по ID
export async function getCategoryById(id) {
    return prisma.category.findUnique({
        where: {
            id: Number(id)
        }
    });
}

// POST - создать категорию
export async function createCategory(data) {
    return prisma.category.create({
        data: {
            name: data.name
        }
    });
}

// PATCH - изменить категорию
export async function updateCategoryById(id, data) {
    const category = await prisma.category.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!category) {
        throw new AppError(
            "Category not found",
            404
        );
    }

    return prisma.category.update({
        where: {
            id: Number(id)
        },
        data: {
            name: data.name
        }
    });
}

// DELETE - удалить категорию
export async function deleteCategoryById(id) {
    const category = await prisma.category.findUnique({
        where: {
            id: Number(id)
        }
    });

    if (!category) {
        throw new AppError(
            "Category not found",
            404
        );
    }

    return prisma.category.delete({
        where: {
            id: Number(id)
        }
    });
}
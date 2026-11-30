// src/controllers/categoryController.js

import * as service from "../services/categoryService.js";

// GET /api/categories
export async function getCategories(req, res) {
    const categories = await service.getAllCategories();

    res.json(categories);
}

// GET /api/categories/:id
export async function getCategoryById(req, res) {
    const category = await service.getCategoryById(
        Number(req.params.id)
    );

    if (!category) {
        return res.status(404).json({
            message: "Category not found"
        });
    }

    res.json(category);
}

// POST /api/categories
export async function createCategory(req, res) {
    try {
        const category = await service.createCategory(req.body);

        res.status(201).json(category);
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Category already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
}

// PATCH /api/categories/:id
export async function updateCategoryById(req, res) {
    try {
        const category = await service.updateCategoryById(
            Number(req.params.id),
            req.body
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.json(category);
    } catch (error) {
        if (error.code === "P2002") {
            return res.status(409).json({
                message: "Category name already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
}

// DELETE /api/categories/:id
export async function deleteCategoryById(req, res) {
    try {
        const category = await service.deleteCategoryById(
            Number(req.params.id)
        );

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            });
        }

        res.json({
            message: "Category successfully deleted",
            category
        });
    } catch (error) {
        if (error.code === "P2003") {
            return res.status(409).json({
                message: "Cannot delete category because it is used by transactions"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
}
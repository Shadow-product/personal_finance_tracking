// src/services/authService.js
import { prisma } from "../config/prisma.js";
import { hashPassword, verifyPassword } from "./passwordService.js";
import { AppError } from "../utils/AppError.js";

// Регистрация пользователя
export async function registerUser({ name, email, password }) {
    const existing = await prisma.user.findUnique({
        where: { email }
    });

    // Валидация на проверку электронного адреса
    if (existing) {
        throw new AppError(
            "Email already exists",
            409
        );
    }

    // Валидация на проверку обязательных полей
    if (!name || !email || !password) {
        throw new Error("Required fields are not filled in");
    }

    const passwordHash = await hashPassword(password);

    return prisma.user.create({
        data: {
            name,
            email,
            passwordHash
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });
}

// Аутенфикация пользователя
export async function authenticateUser(email, password) {
    const user = await prisma.user.findUnique({
        where: { email }
    });

    if (!user) {
        return null;
    }

    const valid = await verifyPassword(
        user.passwordHash,
        password
    );

    if (!valid) {
        return null;
    }

    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
    };
}
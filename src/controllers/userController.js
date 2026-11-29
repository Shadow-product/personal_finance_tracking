// src/controllers/userController.js
import { prisma } from "../config/prisma.js";

export async function getMe(req, res, next) {
  try {
    const user = await prisma.user.findUnique({
        where: { 
            id: req.user.id 
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });

    if (!user) {
        return res.status(404).json({ 
            error: "User not found" 
        })
    }

    res.json(user);
  } catch (error) {
    next(error);
  }
}

export async function getUsers(req, res, next) {
  try {
    const users = await prisma.user.findMany({ 
        select: {
            id: true,
            name: true,
            email: true,
            role: true
        }
    });

    res.json(users);
  } catch (error) {
    next(error);
  }
}

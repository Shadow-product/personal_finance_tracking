// src/validators/userValidator.js
export function validateUserId(data) {
    const errors = [];

    if (
        !data ||
        typeof data.id !== "string" ||
        data.id.trim() === "" ||
        Number(data.id) <= 0 ||
        Number(data.id) % 1 !== 0
    ) {
        errors.push("Valid user ID is required");
    }

    return errors;
}

export function validateUser(data) {
    const errors = [];

    if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return ["Invalid request body"];
    }

    // Name
    if (
        typeof data.name !== "string" ||
        data.name.trim() === ""
    ) {
        errors.push("Name is required");
    }

    // Email
    if (
        typeof data.email !== "string" ||
        data.email.trim() === ""
    ) {
        errors.push("Email is required");
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    ) {
        errors.push("Invalid email format");
    }

    // Password
    if (
        typeof data.password !== "string" ||
        data.password.length < 8
    ) {
        errors.push("Password must contain at least 8 characters");
    }

    return errors;
}
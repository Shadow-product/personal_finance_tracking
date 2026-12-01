// src/validators/categoryValidator.js
export function validateCategoryId(data) {
    const errors = [];

    if (
        !data ||
        typeof data.id !== "string" ||
        data.id.trim() === "" ||
        Number(data.id) <= 0 ||
        Number(data.id) % 1 !== 0
    ) {
        errors.push("Valid category ID is required");
    }

    return errors;
}

export function validateCategory(data) {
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
        errors.push("Category name is required");
    }

    return errors;
}

export function validateCategoryUpdate(data) {
    const errors = [];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return ["Invalid request body"];
    }

    if (Object.keys(data).length === 0) {
        errors.push("At least one field is required");
    }

    if (
        data.name !== undefined &&
        (typeof data.name !== "string" || data.name.trim() === "")
    ) {
        errors.push("Category name must be a non-empty string");
    }

    return errors;
}
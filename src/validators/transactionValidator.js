// src/validators/transactionValidator.js
export function validateTransactionId(data) {
    const errors = [];

    if (
        !data ||
        typeof data.id !== "string" ||
        data.id.trim() === "" ||
        Number(data.id) <= 0 ||
        Number(data.id) % 1 !== 0
    ) {
        errors.push("Valid transaction ID is required");
    }

    return errors;
}

export function validateTransaction(data) {
    const errors = [];

    if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return ["Invalid request body"];
    }

    // Amount
    if (
        typeof data.amount !== "number" ||
        data.amount <= 0
    ) {
        errors.push("Amount must be a positive number");
    }

    // Description
    if (
        data.description !== undefined &&
        data.description !== null &&
        typeof data.description !== "string"
    ) {
        errors.push("Description must be a string");
    }

    // Type
    if (
        typeof data.type !== "string" ||
        data.type.trim() === ""
    ) {
        errors.push("Transaction type is required");
    }

    // Account ID
    if (
        typeof data.accountId !== "number" ||
        data.accountId <= 0 ||
        data.accountId % 1 !== 0
    ) {
        errors.push("Valid accountId is required");
    }

    // Category ID
    if (
        typeof data.categoryId !== "number" ||
        data.categoryId <= 0 ||
        data.categoryId % 1 !== 0
    ) {
        errors.push("Valid categoryId is required");
    }

    return errors;
}

export function validateTransactionUpdate(data) {
    const errors = [];

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return ["Invalid request body"];
    }

    if (Object.keys(data).length === 0) {
        errors.push("At least one field is required");
    }

    if (
        data.amount !== undefined &&
        (typeof data.amount !== "number" || data.amount <= 0)
    ) {
        errors.push("Amount must be a positive number");
    }

    if (
        data.description !== undefined &&
        data.description !== null &&
        typeof data.description !== "string"
    ) {
        errors.push("Description must be a string");
    }

    if (
        data.type !== undefined &&
        (typeof data.type !== "string" || data.type.trim() === "")
    ) {
        errors.push("Transaction type must be a non-empty string");
    }

    if (
        data.accountId !== undefined &&
        (
            typeof data.accountId !== "number" ||
            data.accountId <= 0 ||
            data.accountId % 1 !== 0
        )
    ) {
        errors.push("Valid accountId is required");
    }

    if (
        data.categoryId !== undefined &&
        (
            typeof data.categoryId !== "number" ||
            data.categoryId <= 0 ||
            data.categoryId % 1 !== 0
        )
    ) {
        errors.push("Valid categoryId is required");
    }

    return errors;
}
// src/validators/accountValidator.js
export function validateAccountId(data) {
    const errors = [];

    if (
        !data ||
        typeof data.id !== "string" ||
        data.id.trim() === "" ||
        Number(data.id) <= 0 ||
        Number(data.id) % 1 !== 0
    ) {
        errors.push("Valid account ID is required");
    }

    return errors;
}

export function validateAccount(data) {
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
        errors.push("Account name is required");
    }

    // Balance
    if (
        data.balance !== undefined &&
        typeof data.balance !== "number"
    ) {
        errors.push("Balance must be a number");
    }

    return errors;
}

export function validateAccountUpdate(data) {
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
        errors.push("Account name must be a non-empty string");
    }

    if (
        data.balance !== undefined &&
        typeof data.balance !== "number"
    ) {
        errors.push("Balance must be a number");
    }

    return errors;
}
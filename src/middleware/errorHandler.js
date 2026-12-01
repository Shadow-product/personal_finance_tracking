// src/middleware/errorHandler.js
export function errorHandler(err, req, res, next) {

    // Транзакция или другая запись не найдены
    if (err.code === "P2025") {
        return res.status(404).json({
            message: "Record not found"
        });
    }

    // Нарушение уникальности
    if (err.code === "P2002") {
        return res.status(409).json({
            message: "Record already exists"
        });
    }

    // Нарушение внешнего ключа
    if (err.code === "P2003") {
        return res.status(409).json({
            message: "Foreign key constraint violation"
        });
    }

    // Неккоректный JSON
    if (
        err instanceof SyntaxError &&
        err.status === 400 &&
        "body" in err
    ) {
        return res.status(400).json({
            message: "Invalid JSON"
        });
    }

    // Пользовательские ошибки
    if (err.status) {
        return res.status(err.status).json({
            message: err.message,
            errors: err.errors || []
        });
    }

    console.error(err);

    res.status(500).json({
        message: "Internal Server Error"
    });
}
// src/middleware/validate.js
export function validate(validator, source = "body") {
    return (req, res, next) => {
        const errors = validator(req[source]);

        // Проверка на длину
        if (errors.length > 0) {
            const error = new Error("Validation failed");
            
            error.status = 400;
            error.errors = errors
           
            return next(error);
        }
        
        next();
    };   
}
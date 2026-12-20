import Joi from "joi";

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
};

export type LoginInput = {
    email: string;
    password: string;
};

const PASSWORD_REGEX =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,72}$/;

const emailField = Joi.string()
    .trim()
    .lowercase()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
        "any.required": "Email is required.",
        "string.empty": "Email is required.",
        "string.email": "Enter a valid email address.",
    });

export const registerSchema = Joi.object<RegisterInput>({
    name: Joi.string().trim().min(2).max(50).required().messages({
        "any.required": "Name is required.",
        "string.empty": "Name is required.",
        "string.min": "Name must be at least 2 characters.",
        "string.max": "Name must be 50 characters or fewer.",
    }),
    email: emailField,
    password: Joi.string()
        .min(8)
        .max(72)
        .pattern(PASSWORD_REGEX)
        .required()
        .messages({
            "any.required": "Password is required.",
            "string.empty": "Password is required.",
            "string.min": "Password must be at least 8 characters.",
            "string.max": "Password must be 72 characters or fewer.",
            "string.pattern.base":
                "Password must include uppercase, lowercase, a number, and a special character with no spaces.",
        }),
});

export const loginSchema = Joi.object<LoginInput>({
    email: emailField,
    password: Joi.string().required().messages({
        "any.required": "Password is required.",
        "string.empty": "Password is required.",
    }),
});

export function validateBody<T>(
    schema: Joi.ObjectSchema<T>,
    data: unknown,
): { error: null; value: T } | { error: Record<string, string>; value: null } {
    const { error, value } = schema.validate(data ?? {}, { abortEarly: false });
    if (!error) {
        return { error: null, value };
    }

    const errors: Record<string, string> = {};
    for (const detail of error.details) {
        const key = String(detail.path[0] ?? "body");
        errors[key] ??= detail.message;
    }

    return { error: errors, value: null };
}

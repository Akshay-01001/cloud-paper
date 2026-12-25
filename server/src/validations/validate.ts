import type Joi from "joi";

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

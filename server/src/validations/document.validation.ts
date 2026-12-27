import Joi from "joi";

export type CreateDocumentInput = {
    title: string;
};

export type ListDocumentsInput = {
    page: number;
};

export const createDocumentSchema = Joi.object<CreateDocumentInput>({
    title: Joi.string().trim().max(255).required().messages({
        "any.required": "Title is required.",
        "string.base": "Title must be text.",
        "string.empty": "Title is required.",
        "string.max": "Title must be 255 characters or fewer.",
    }),
});

export const listDocumentsSchema = Joi.object<ListDocumentsInput>({
    page: Joi.number().integer().min(1).default(1).messages({
        "*": "Page must be a whole number, 1 or higher.",
    }),
});

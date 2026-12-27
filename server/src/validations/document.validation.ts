import Joi from "joi";

export type CreateDocumentInput = {
    title: string;
};

export type UpdateDocumentInput = {
    title: string;
};

export type DocParams = {
    docId: string;
};

export type ListDocumentsInput = {
    page: number;
};

const titleField = Joi.string().trim().max(255).required().messages({
    "any.required": "Title is required.",
    "string.base": "Title must be text.",
    "string.empty": "Title is required.",
    "string.max": "Title must be 255 characters or fewer.",
});

export const createDocumentSchema = Joi.object<CreateDocumentInput>({
    title: titleField,
});

export const updateDocumentSchema = Joi.object<UpdateDocumentInput>({
    title: titleField,
});

export const docParamsSchema = Joi.object<DocParams>({
    docId: Joi.string().uuid().required().messages({
        "*": "Invalid document id.",
    }),
});

export const listDocumentsSchema = Joi.object<ListDocumentsInput>({
    page: Joi.number().integer().min(1).default(1).messages({
        "*": "Page must be a whole number, 1 or higher.",
    }),
});

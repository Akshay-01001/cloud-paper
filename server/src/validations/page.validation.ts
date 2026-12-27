import Joi from "joi";

export type DocumentPagesParams = {
    docId: string;
};

export type DeletePageParams = {
    docId: string;
    pageId: string;
};

export type CreatePageInput = {
    title: string;
    parentPageId: string | null;
};

const docIdField = Joi.string().uuid().required().messages({
    "*": "Invalid document id.",
});

export const documentPagesParamsSchema = Joi.object<DocumentPagesParams>({
    docId: docIdField,
});

export const deletePageParamsSchema = Joi.object<DeletePageParams>({
    docId: docIdField,
    pageId: Joi.string().uuid().required().messages({
        "*": "Invalid page id.",
    }),
});

export const createPageSchema = Joi.object<CreatePageInput>({
    title: Joi.string().trim().max(255).default("Untitled").messages({
        "string.base": "Title must be text.",
        "string.empty": "Title cannot be empty.",
        "string.max": "Title must be 255 characters or fewer.",
    }),
    parentPageId: Joi.string().uuid().allow(null).default(null).messages({
        "*": "Invalid parent page id.",
    }),
});

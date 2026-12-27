import Joi from "joi";

export type DeletePageParams = {
    pageId: string;
};

export type CreatePageInput = {
    title: string;
    parentPageId: string | null;
};

export const deletePageParamsSchema = Joi.object<DeletePageParams>({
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

import Joi from "joi";

export type PageParams = {
    pageId: string;
};

export type CreatePageInput = {
    title: string;
    parentPageId: string | null;
};

export type UpdatePageInput = {
    title?: string;
    pageType?: string;
    parentPageId?: string | null;
};

export type ReorderPagesInput = {
    parentPageId: string | null;
    pageIds: string[];
};

const titleField = Joi.string().trim().max(255).messages({
    "string.base": "Title must be text.",
    "string.empty": "Title cannot be empty.",
    "string.max": "Title must be 255 characters or fewer.",
});

const parentPageIdField = Joi.string().uuid().allow(null).messages({
    "*": "Invalid parent page id.",
});

export const pageParamsSchema = Joi.object<PageParams>({
    pageId: Joi.string().uuid().required().messages({
        "*": "Invalid page id.",
    }),
});

export const createPageSchema = Joi.object<CreatePageInput>({
    title: titleField.default("Untitled"),
    parentPageId: parentPageIdField.default(null),
});

export const updatePageSchema = Joi.object<UpdatePageInput>({
    title: titleField,
    pageType: Joi.string().trim().max(50).messages({
        "string.base": "Page type must be text.",
        "string.empty": "Page type cannot be empty.",
        "string.max": "Page type must be 50 characters or fewer.",
    }),
    parentPageId: parentPageIdField,
})
    .min(1)
    .messages({
        "object.min": "Provide at least one field to update.",
    });

export const reorderPagesSchema = Joi.object<ReorderPagesInput>({
    parentPageId: parentPageIdField.default(null),
    pageIds: Joi.array()
        .items(Joi.string().uuid())
        .min(1)
        .unique()
        .required()
        .messages({
            "*": "Page ids must be a list of different page ids.",
        }),
});

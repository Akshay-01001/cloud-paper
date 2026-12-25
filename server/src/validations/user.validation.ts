import Joi from "joi";

export type UpdateUserInput = {
    name?: string;
    avatar?: string;
};

export const updateUserSchema = Joi.object<UpdateUserInput>({
    name: Joi.string().trim().min(2).max(50).messages({
        "string.empty": "Name cannot be empty.",
        "string.min": "Name must be at least 2 characters.",
        "string.max": "Name must be 50 characters or fewer.",
    }),
    avatar: Joi.string()
        .trim()
        .allow("")
        .max(2048)
        .uri({ scheme: ["http", "https"] })
        .messages({
            "string.max": "Avatar URL must be 2048 characters or fewer.",
            "string.uri": "Avatar must be a valid http or https URL.",
            "string.uriCustomScheme":
                "Avatar must be a valid http or https URL.",
        }),
})
    .min(1)
    .messages({
        "object.min": "Provide at least one field to update.",
    });

import { z } from "zod";

export const emailSchema = z
    .string()
    .trim()
    .min(1, "Enter your email.")
    .toLowerCase()
    .pipe(z.email("Enter a valid email address."));

export const signupSchema = z.object({
    name: z
        .string()
        .trim()
        .min(1, "Enter your full name.")
        .max(100, "Name must be 100 characters or fewer."),
    email: emailSchema,
    password: z
        .string()
        .min(8, "Password must be at least 8 characters.")
        .max(72, "Password must be 72 characters or fewer."),
    accept_terms: z.literal("on", {
        error: "Accept the Terms and Privacy Policy to continue.",
    }),
});

export const loginSchema = z.object({
    email: emailSchema,
    password: z.string().min(1, "Enter your password."),
    remember_me: z.literal("on").optional(),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

type FieldErrors<Field extends string> = Partial<Record<Field, string[]>>;

export type SignupFieldErrors = FieldErrors<keyof SignupInput>;
export type LoginFieldErrors = FieldErrors<"email" | "password">;

export type SignupFormState = {
    errors?: SignupFieldErrors;
    message?: string;
    values?: { name: string; email: string };
} | null;

export type LoginFormState = {
    errors?: LoginFieldErrors;
    message?: string;
    values?: { email: string };
} | null;

type ParseResult<Data, Errors, Values> =
    | { success: true; data: Data }
    | { success: false; errors: Errors; values: Values };

/**
 * Reads a text field from submitted form data.
 * @param formData The submitted form.
 * @param name The field's `name` attribute.
 * @returns The field's value, or `undefined` if it is missing or a file.
 */
export function getFormString(
    formData: FormData,
    name: string,
): string | undefined {
    const value = formData.get(name);
    return typeof value === "string" ? value : undefined;
}

/**
 * Validates the sign-up form.
 * @param formData The submitted sign-up form.
 * @returns The cleaned input on success, or field errors plus the typed name and email to refill the form.
 */
export function parseSignupForm(
    formData: FormData,
): ParseResult<
    SignupInput,
    SignupFieldErrors,
    { name: string; email: string }
> {
    const raw = {
        name: getFormString(formData, "name"),
        email: getFormString(formData, "email"),
        password: getFormString(formData, "password"),
        accept_terms: getFormString(formData, "accept_terms"),
    };

    const result = signupSchema.safeParse(raw);
    if (result.success) {
        return { success: true, data: result.data };
    }

    return {
        success: false,
        errors: z.flattenError(result.error).fieldErrors,
        values: { name: raw.name ?? "", email: raw.email ?? "" },
    };
}

/**
 * Validates the login form.
 * @param formData The submitted login form.
 * @returns The cleaned input on success, or field errors plus the typed email to refill the form.
 */
export function parseLoginForm(
    formData: FormData,
): ParseResult<LoginInput, LoginFieldErrors, { email: string }> {
    const raw = {
        email: getFormString(formData, "email"),
        password: getFormString(formData, "password"),
        remember_me: getFormString(formData, "remember_me"),
    };

    const result = loginSchema.safeParse(raw);
    if (result.success) {
        return { success: true, data: result.data };
    }

    const { email, password } = z.flattenError(result.error).fieldErrors;
    return {
        success: false,
        errors: { email, password },
        values: { email: raw.email ?? "" },
    };
}

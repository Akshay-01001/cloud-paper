import { isAxiosError } from "axios";

export type FormErrors = Record<string, string>;

/**
 * Turns a failed API request into messages a form can show.
 * @param error - The error thrown by the request.
 * @returns Messages by field name, with general messages under "form".
 */
export function getFormErrors(error: unknown): FormErrors {
    if (!isAxiosError(error)) {
        return { form: "Something went wrong. Please try again." };
    }
    if (!error.response) {
        return { form: "Can't reach the server. Please try again." };
    }

    const apiError = error.response.data?.error;
    if (apiError && typeof apiError === "object") {
        return apiError;
    }
    return { form: apiError || "Something went wrong. Please try again." };
}

/**
 * Picks one message to show for a failed API request.
 * @param error - The error thrown by the request.
 * @returns The first error message.
 */
export function getErrorMessage(error: unknown): string {
    return Object.values(getFormErrors(error))[0];
}

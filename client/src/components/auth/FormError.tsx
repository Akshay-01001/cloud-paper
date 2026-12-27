type FormErrorProps = {
    id: string;
    message?: string;
};

/**
 * Shows a form error, or nothing when there is no message.
 * @param props - The element id and the message to show.
 * @returns The error text, or null.
 */
export function FormError({ id, message }: FormErrorProps) {
    if (!message) {
        return null;
    }

    return (
        <p id={id} role="alert" className="text-sm text-danger">
            {message}
        </p>
    );
}

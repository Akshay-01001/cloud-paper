import { useState, type FormEvent } from "react";
import { Check, X } from "lucide-react";
import { FormError } from "@/components/auth/FormError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/utils/formErrors";

type RenameFormProps = {
    label: string;
    title: string;
    compact?: boolean;
    onSave: (title: string) => Promise<void>;
    onCancel: () => void;
};

/**
 * Inline form that renames something. Escape cancels it.
 * @param props - The current title, icon-only buttons when compact, and the save and cancel handlers.
 * @returns The form.
 */
export function RenameForm({
    label,
    title: currentTitle,
    compact = false,
    onSave,
    onCancel,
}: RenameFormProps) {
    const [title, setTitle] = useState(currentTitle);
    const [error, setError] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const buttonClassName = compact ? "h-7 w-7 px-0" : undefined;

    /**
     * Saves the new title.
     * @param event - Form submit event.
     * @returns Nothing.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsSaving(true);

        try {
            await onSave(title);
        } catch (error) {
            setError(getErrorMessage(error));
            setIsSaving(false);
        }
    }

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            onKeyDown={(event) => event.key === "Escape" && onCancel()}
            className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1 gap-y-2"
        >
            <Input
                aria-label={label}
                className="mr-1 h-8 w-0 min-w-0 flex-1 rounded-lg px-2.5"
                value={title}
                onChange={(event) => {
                    setTitle(event.target.value);
                    setError("");
                }}
                aria-invalid={Boolean(error)}
                aria-describedby="rename-error"
                autoFocus
            />
            <Button
                type="submit"
                size="sm"
                aria-label="Save"
                className={buttonClassName}
                disabled={isSaving}
            >
                {isSaving && <Spinner />}
                {compact ? !isSaving && <Check /> : "Save"}
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label="Cancel"
                className={buttonClassName}
                disabled={isSaving}
                onClick={onCancel}
            >
                {compact ? <X /> : "Cancel"}
            </Button>
            {error && (
                <div className="w-full">
                    <FormError id="rename-error" message={error} />
                </div>
            )}
        </form>
    );
}

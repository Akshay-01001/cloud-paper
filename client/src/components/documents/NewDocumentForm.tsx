import { useState, type FormEvent } from "react";
import { Plus } from "lucide-react";
import { createDocument } from "@/api/apiFunctions";
import { FormError } from "@/components/auth/FormError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getFormErrors } from "@/utils/formErrors";
import { navigate } from "@/utils/navigate";

/**
 * Form that creates a document and opens it.
 * @returns The form.
 */
export function NewDocumentForm() {
    const [title, setTitle] = useState("");
    const [error, setError] = useState("");
    const [isCreating, setIsCreating] = useState(false);

    /**
     * Creates the document and opens it.
     * @param event - Form submit event.
     * @returns Nothing.
     */
    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setIsCreating(true);

        try {
            const { document } = await createDocument({ title });
            navigate(`/docs/${document.id}`, { title: document.title });
        } catch (error) {
            const errors = getFormErrors(error);
            setError(errors.title || errors.form);
            setIsCreating(false);
        }
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-2">
            <div className="flex gap-2">
                <Input
                    aria-label="New document title"
                    placeholder="New document title"
                    value={title}
                    onChange={(event) => {
                        setTitle(event.target.value);
                        setError("");
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby="title-error"
                />
                <Button
                    type="submit"
                    className="h-11 shrink-0 rounded-xl"
                    disabled={isCreating}
                >
                    {isCreating ? <Spinner /> : <Plus />}
                    {isCreating ? "Creating..." : "Create"}
                </Button>
            </div>
            <FormError id="title-error" message={error} />
        </form>
    );
}

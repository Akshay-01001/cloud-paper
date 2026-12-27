import { useState } from "react";
import { Lock, LockOpen } from "lucide-react";
import { setDocumentLock } from "@/api/apiFunctions";
import type { IDocument } from "@/api/types";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { getErrorMessage } from "@/utils/formErrors";

type LockButtonProps = Pick<ButtonProps, "variant" | "className"> & {
    document: IDocument;
    onChanged: (document: IDocument) => void;
    onError: (message: string) => void;
};

/**
 * Button that locks or unlocks a document. Show it only to the owner.
 * @param props - The document, the button style, and the result handlers.
 * @returns The button.
 */
export function LockButton({
    document,
    onChanged,
    onError,
    ...buttonProps
}: LockButtonProps) {
    const [isBusy, setIsBusy] = useState(false);
    const label = document.isLocked ? "Unlock document" : "Lock document";
    const Icon = document.isLocked ? Lock : LockOpen;

    /**
     * Switches the document between locked and unlocked.
     * @returns Nothing.
     */
    async function handleClick() {
        onError("");
        setIsBusy(true);

        try {
            const data = await setDocumentLock(document.id, !document.isLocked);
            onChanged(data.document);
        } catch (error) {
            onError(getErrorMessage(error));
        } finally {
            setIsBusy(false);
        }
    }

    return (
        <Button
            type="button"
            size="icon"
            aria-label={label}
            title={label}
            disabled={isBusy}
            onClick={handleClick}
            {...buttonProps}
        >
            {isBusy ? <Spinner /> : <Icon />}
        </Button>
    );
}

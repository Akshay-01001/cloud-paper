import { LoaderCircle } from "lucide-react";

/**
 * Spinning icon shown while something loads.
 * @returns The spinner.
 */
export function Spinner() {
    return <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />;
}

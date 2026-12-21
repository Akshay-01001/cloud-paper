import * as React from "react";
import { Eye } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

export function PasswordInput({ className, ...props }: PasswordInputProps) {
    return (
        <div className="relative">
            <Input
                type="password"
                className={cn("pr-11", className)}
                {...props}
            />
            <button
                type="button"
                aria-label="Show password"
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
                <Eye className="h-4 w-4" />
            </button>
        </div>
    );
}

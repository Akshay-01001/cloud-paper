import * as React from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type PasswordInputProps = Omit<React.ComponentProps<typeof Input>, "type">;

/**
 * Password field with a button to show or hide the value.
 * @param props - Input props, except `type`.
 * @returns The password field.
 */
export function PasswordInput({ className, ...props }: PasswordInputProps) {
    const [isVisible, setIsVisible] = React.useState(false);
    const Icon = isVisible ? EyeOff : Eye;

    return (
        <div className="relative">
            <Input
                type={isVisible ? "text" : "password"}
                className={cn("pr-11", className)}
                {...props}
            />
            <button
                type="button"
                aria-label={isVisible ? "Hide password" : "Show password"}
                onClick={() => setIsVisible(!isVisible)}
                className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
            >
                <Icon className="h-4 w-4" />
            </button>
        </div>
    );
}

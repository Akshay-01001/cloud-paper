import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type SocialAuthButtonProps = {
    label?: string;
    className?: string;
};

export function SocialAuthButton({
    label = "Continue with Google",
    className,
}: SocialAuthButtonProps) {
    return (
        <Button
            type="button"
            variant="outline"
            size="lg"
            className={cn("w-full", className)}
        >
            <Globe className="h-4 w-4" />
            <span>{label}</span>
        </Button>
    );
}

import { cn } from "@/lib/utils";

export type Collaborator = {
    name: string;
    initials: string;
    colorClassName: string;
};

const DEFAULT_COLLABORATORS: readonly Collaborator[] = [
    { name: "Priya Sharma", initials: "PS", colorClassName: "bg-avatar-priya" },
    { name: "Arjun Mehta", initials: "AM", colorClassName: "bg-avatar-arjun" },
    { name: "You", initials: "YO", colorClassName: "bg-avatar-you" },
];

type CollaboratorAvatarsProps = {
    collaborators?: readonly Collaborator[];
    ringClassName?: string;
    className?: string;
};

export function CollaboratorAvatars({
    collaborators = DEFAULT_COLLABORATORS,
    ringClassName = "ring-header",
    className,
}: CollaboratorAvatarsProps) {
    return (
        <div
            className={cn("flex items-center -space-x-1.5", className)}
            aria-label="Active collaborators"
        >
            {collaborators.map((collaborator) => (
                <span
                    key={collaborator.initials}
                    title={collaborator.name}
                    className={cn(
                        "flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-on-primary ring-2 select-none",
                        ringClassName,
                        collaborator.colorClassName,
                    )}
                >
                    {collaborator.initials}
                </span>
            ))}
        </div>
    );
}

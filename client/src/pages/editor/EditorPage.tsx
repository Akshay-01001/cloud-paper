import Editor from "@/components/Editor/Editor";
import { EditorHeader } from "@/components/Editor/EditorHeader";
import { EditorRightPanel } from "@/components/Editor/EditorRightPanel";

export function EditorPage() {
    return (
        <div className="flex min-h-screen flex-col bg-bg text-ink lg:h-screen lg:overflow-hidden">
            <EditorHeader />
            <div className="flex flex-1 flex-col lg:flex-row lg:overflow-hidden">
                <main className="min-w-0 flex-1 overflow-y-auto px-4 py-8 sm:px-6">
                    <div className="mx-auto w-full max-w-4xl">
                        <Editor />
                    </div>
                </main>
                <EditorRightPanel />
            </div>
        </div>
    );
}

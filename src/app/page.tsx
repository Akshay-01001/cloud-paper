import Editor from "@/components/Editor/Editor";
import Paragraph from "@tiptap/extension-paragraph";

export default function Home() {
    return (
        <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
            <h1 className="mb-6 text-2xl font-semibold">Cloud-Paper</h1>
            <Editor />
        </main>
    );
}

import Editor from "./components/Editor/Editor";

export default function App() {
    return (
        <main className="mx-auto w-full max-w-3xl px-6 py-16">
            <h1 className="mb-6 text-2xl font-semibold tracking-tight">
                Cloud-Paper
            </h1>
            <Editor />
        </main>
    );
}

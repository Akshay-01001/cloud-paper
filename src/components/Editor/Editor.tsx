"use client";

import dynamic from "next/dynamic";

// Tiptap only works in the browser (it uses Math.random() and the DOM during setup),
// so skip server pre-rendering and show a same-sized placeholder until it loads.
const TiptapEditor = dynamic(() => import("./TiptapEditor"), {
    ssr: false,
    loading: () => (
        <div className="min-h-64 rounded-lg border border-zinc-200 dark:border-zinc-800" />
    ),
});

export default function Editor() {
    return <TiptapEditor documentId="demo" />;
}

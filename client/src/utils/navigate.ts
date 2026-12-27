type NavigateOptions = {
    title?: string;
    replace?: boolean;
};

/**
 * Moves to another app page without a full reload.
 * @param path - The path to open, such as "/docs".
 * @param options - The document title to pass along, and whether to replace the current history entry.
 * @returns Nothing.
 */
export function navigate(path: string, options: NavigateOptions = {}): void {
    const state = { title: options.title };

    if (options.replace) {
        window.history.replaceState(state, "", path);
    } else {
        window.history.pushState(state, "", path);
    }

    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "instant" });
}

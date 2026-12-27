type NavigateOptions = {
    replace?: boolean;
};

/**
 * Moves to another app page without a full reload.
 * @param path - The path to open, such as "/docs".
 * @param options - Whether to replace the current history entry.
 * @returns Nothing.
 */
export function navigate(path: string, options: NavigateOptions = {}): void {
    if (options.replace) {
        window.history.replaceState({}, "", path);
    } else {
        window.history.pushState({}, "", path);
    }

    window.dispatchEvent(new PopStateEvent("popstate"));
    window.scrollTo({ top: 0, behavior: "instant" });
}

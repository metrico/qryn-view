// Theme on load: a theme / autoTheme in the URL wins (shared and embedded
// links), then the choice saved in localStorage "theme" by the settings
// dialog, then automatic (follow the OS).

type Theme = "light" | "dark";

const isTheme = (t: unknown): t is Theme => t === "light" || t === "dark";

function savedTheme(): { theme?: Theme; auto?: boolean } {
    try {
        const saved = JSON.parse(localStorage.getItem("theme") || "null");
        return {
            theme: isTheme(saved?.theme) ? saved.theme : undefined,
            auto: typeof saved?.auto === "boolean" ? saved.auto : undefined,
        };
    } catch {
        return {};
    }
}

export function initialTheme(urlState: { theme?: string; autoTheme?: boolean }): {
    theme: Theme;
    autoTheme: boolean;
} {
    const params = new URLSearchParams(window.location.hash.replace(/#/, ""));
    const saved = savedTheme();
    const autoTheme = params.has("autoTheme")
        ? urlState.autoTheme === true
        : saved.auto ?? true;
    const theme =
        (params.has("theme") && isTheme(urlState.theme) && urlState.theme) ||
        saved.theme ||
        "light";
    return { theme, autoTheme };
}

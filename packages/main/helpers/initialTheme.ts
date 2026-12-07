// Theme on load: a theme / autoTheme in the URL wins (shared and embedded
// links), then the choice saved in localStorage "theme" by the settings
// dialog, then automatic (follow the OS). A link only sets the theme for that
// visit; it doesn't change the saved choice.

type Theme = "light" | "dark";

const isTheme = (t: unknown): t is Theme => t === "light" || t === "dark";

// The app's hash is "#/<route>/#key=value&...": the query is after the last "#".
export function hashParams(hash: string = window.location.hash): URLSearchParams {
    return new URLSearchParams(hash.slice(hash.lastIndexOf("#") + 1));
}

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

export function initialTheme(hash: string = window.location.hash): {
    theme: Theme;
    autoTheme: boolean;
} {
    const params = hashParams(hash);
    const saved = savedTheme();
    const urlTheme = params.get("theme");
    const autoTheme = params.has("autoTheme")
        ? params.get("autoTheme") === "true"
        : saved.auto ?? true;
    const theme = (isTheme(urlTheme) && urlTheme) || saved.theme || "light";
    return { theme, autoTheme };
}

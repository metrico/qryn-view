// Regression test: an autoTheme=true link follows the OS for that visit only.
// Renders the real Main view, whose auto-theme effect used to save
// { auto: true } and lose the saved manual theme.
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, act, cleanup } from "@testing-library/react";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import reducer from "../store/reducer";
import createInitialState from "../store/createInitialState";
import Main from "./Main";

// OS theme: light
function mockOsTheme(dark: boolean) {
    vi.stubGlobal("matchMedia", (query: string) => ({
        matches: query.includes("prefers-color-scheme: dark") ? dark : false,
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
    }));
}

async function visit(hash: string) {
    cleanup();
    window.location.hash = hash;
    const store = createStore(reducer, createInitialState(), applyMiddleware(thunk));
    await act(async () => {
        render(
            <Provider store={store}>
                <HashRouter>
                    <Main />
                </HashRouter>
            </Provider>
        );
    });
    const { theme, autoTheme } = store.getState() as any;
    return { theme, autoTheme };
}

describe("Main: theme from a link is scoped to the visit", () => {
    beforeEach(() => {
        mockOsTheme(false);
        localStorage.clear();
    });
    afterEach(() => {
        cleanup();
        vi.unstubAllGlobals();
    });

    it("save manual dark -> autoTheme=true link follows the OS -> next visit restores manual dark", async () => {
        localStorage.setItem("theme", JSON.stringify({ theme: "dark", auto: false }));

        expect(await visit("#/search/#step=5&autoTheme=true")).toEqual({ theme: "light", autoTheme: true });
        expect(JSON.parse(localStorage.getItem("theme")!)).toEqual({ theme: "dark", auto: false });

        expect(await visit("#/search/#step=5")).toEqual({ theme: "dark", autoTheme: false });
    });
});

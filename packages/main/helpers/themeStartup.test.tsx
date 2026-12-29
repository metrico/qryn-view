// Regression test for the startup flow: URL parsing (stateFromQueryParams via
// createInitialState) and the search view's initial Redux sync
// (UpdateStateFromQueryParams) must keep a saved manual theme.
import { describe, it, expect, beforeEach } from "vitest";
import { render, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { HashRouter } from "react-router-dom";
import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import reducer from "../store/reducer";
import createInitialState from "../store/createInitialState";
import { UpdateStateFromQueryParams } from "./UpdateStateFromQueryParams";

function SearchViewSync() {
    UpdateStateFromQueryParams();
    return null;
}

async function startApp(hash: string) {
    window.location.hash = hash;
    const store = createStore(reducer, createInitialState(), applyMiddleware(thunk));
    await act(async () => {
        render(
            <Provider store={store}>
                <HashRouter>
                    <SearchViewSync />
                </HashRouter>
            </Provider>
        );
    });
    const { theme, autoTheme } = store.getState() as any;
    return { theme, autoTheme, saved: JSON.parse(localStorage.getItem("theme") || "null") };
}

describe("theme on startup", () => {
    beforeEach(() => {
        localStorage.clear();
        localStorage.setItem("theme", JSON.stringify({ theme: "dark", auto: false }));
    });

    it("a link with theme=light only opens in light, automatic stays off", async () => {
        expect(await startApp("#/search/#step=5&theme=light")).toEqual({
            theme: "light",
            autoTheme: false,
            saved: { theme: "dark", auto: false },
        });
    });

    it("a search link without theme params keeps the saved manual dark", async () => {
        expect(await startApp("#/search/#step=5")).toEqual({
            theme: "dark",
            autoTheme: false,
            saved: { theme: "dark", auto: false },
        });
    });

    it("a link with autoTheme=true still turns automatic on", async () => {
        const s = await startApp("#/search/#step=5&autoTheme=true");
        expect(s.autoTheme).toBe(true);
    });
});

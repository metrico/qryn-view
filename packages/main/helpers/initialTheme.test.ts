import { describe, it, expect, beforeEach } from "vitest";
import { initialTheme } from "./initialTheme";

describe("initialTheme", () => {
    beforeEach(() => {
        localStorage.clear();
        window.location.hash = "";
    });

    it("defaults to automatic", () => {
        expect(initialTheme({ autoTheme: true, theme: "" })).toEqual({ theme: "light", autoTheme: true });
    });

    it("keeps automatic off when the URL says so", () => {
        window.location.hash = "#autoTheme=false&theme=dark";
        expect(initialTheme({ autoTheme: false, theme: "dark" })).toEqual({ theme: "dark", autoTheme: false });
    });

    it("uses the saved choice when the URL has no theme", () => {
        localStorage.setItem("theme", JSON.stringify({ theme: "dark", auto: false }));
        expect(initialTheme({ autoTheme: true, theme: "" })).toEqual({ theme: "dark", autoTheme: false });
    });

    it("lets the URL win over the saved choice", () => {
        localStorage.setItem("theme", JSON.stringify({ theme: "dark", auto: false }));
        window.location.hash = "#autoTheme=false&theme=light";
        expect(initialTheme({ autoTheme: false, theme: "light" })).toEqual({ theme: "light", autoTheme: false });
    });

    it("ignores a malformed saved value", () => {
        localStorage.setItem("theme", "not json");
        expect(initialTheme({ autoTheme: true, theme: "" })).toEqual({ theme: "light", autoTheme: true });
    });
});

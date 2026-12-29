import { describe, it, expect, beforeEach } from "vitest";
import { initialTheme } from "./initialTheme";

const saveDarkManual = () =>
    localStorage.setItem("theme", JSON.stringify({ theme: "dark", auto: false }));

describe("initialTheme", () => {
    beforeEach(() => localStorage.clear());

    it("defaults to automatic", () => {
        expect(initialTheme("")).toEqual({ theme: "light", autoTheme: true });
    });

    it("keeps automatic off when the URL says so", () => {
        expect(initialTheme("#/search/#step=5&theme=dark&autoTheme=false")).toEqual({ theme: "dark", autoTheme: false });
    });

    it("uses the saved choice when the URL has no theme", () => {
        saveDarkManual();
        expect(initialTheme("#/search/#step=5")).toEqual({ theme: "dark", autoTheme: false });
    });

    it("lets the URL theme win but keeps the saved automatic setting", () => {
        saveDarkManual();
        expect(initialTheme("#/search/#step=5&theme=light")).toEqual({ theme: "light", autoTheme: false });
    });

    it("reads a param that comes first after the route", () => {
        saveDarkManual();
        expect(initialTheme("#/search/#theme=light")).toEqual({ theme: "light", autoTheme: false });
    });

    it("ignores malformed values", () => {
        localStorage.setItem("theme", "not json");
        expect(initialTheme("#/search/#theme=purple")).toEqual({ theme: "light", autoTheme: true });
    });
});

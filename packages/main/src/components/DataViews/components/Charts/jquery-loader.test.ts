// jQuery 4 compat helpers for flot
import { describe, it, expect } from "vitest";
import "./jquery-loader";

const $: any = (window as any).jQuery;

describe("jQuery compat for flot", () => {
    it("has the helpers jQuery 4 removed", () => {
        expect($.isFunction(() => 1)).toBe(true);
        expect($.isFunction({})).toBe(false);
        expect($.isArray([1])).toBe(true);
        expect($.trim("  a ")).toBe("a");
        expect($.isNumeric("3.5")).toBe(true);
        expect($.isNumeric("x")).toBe(false);
        expect($.type([])).toBe("array");
        expect($.type(null)).toBe("null");
        expect($.type(1)).toBe("number");
    });
});

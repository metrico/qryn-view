import $ from 'jquery';

const w: any = window;
w.$ = $;
w.jQuery = $;

// the charts (flot, via react-flot) were written for jQuery 1-3, but the
// app ships jQuery 4, which removed these helpers. Without them every chart
// (Logs Volume, metric queries) throws "isFunction is not a function" before
// drawing and stays blank. Add them back, only where jQuery doesn't have them.
const jq: any = $;
const compat: Record<string, any> = {
    isFunction: (o: any) => typeof o === "function",
    isArray: Array.isArray,
    isNumeric: (o: any) => (typeof o === "number" || typeof o === "string") && !isNaN(Number(o) - parseFloat(String(o))),
    isWindow: (o: any) => o != null && o === o.window,
    trim: (s: any) => (s == null ? "" : String(s).trim()),
    now: Date.now,
    type: (o: any) => {
        if (o == null) return String(o);
        const t = Object.prototype.toString.call(o).slice(8, -1).toLowerCase();
        return typeof o === "object" || typeof o === "function" ? t : typeof o;
    },
};
for (const [name, fn] of Object.entries(compat)) {
    if (typeof jq[name] !== "function") jq[name] = fn;
}

// if (!w.$?.plot) {
//   w.$.plot = { plugins: [] };
// } else if (!w.$?.plot?.plugins) {
//   w.$.plot.plugins = [];
// }

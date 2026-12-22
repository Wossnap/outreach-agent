/* @ds-bundle: {"namespace":"OutreachAgentDS","components":[{"name":"Banner","sourcePath":"components/layout/Banner/Banner.jsx"},{"name":"Button","sourcePath":"components/actions/Button/Button.jsx"},{"name":"Card","sourcePath":"components/layout/Card/Card.jsx"},{"name":"InputError","sourcePath":"components/forms/InputError/InputError.jsx"},{"name":"InputLabel","sourcePath":"components/forms/InputLabel/InputLabel.jsx"},{"name":"NavLink","sourcePath":"components/navigation/NavLink/NavLink.jsx"},{"name":"Pill","sourcePath":"components/status/Pill/Pill.jsx"},{"name":"SegmentedToggle","sourcePath":"components/navigation/SegmentedToggle/SegmentedToggle.jsx"},{"name":"Select","sourcePath":"components/forms/Select/Select.jsx"},{"name":"StatTile","sourcePath":"components/layout/StatTile/StatTile.jsx"},{"name":"TextInput","sourcePath":"components/forms/TextInput/TextInput.jsx"},{"name":"Wordmark","sourcePath":"components/brand/Wordmark/Wordmark.jsx"}],"sourceHashes":{"components/layout/Banner/Banner.jsx":"dd8d72da1b32","components/layout/Banner/Banner.d.ts":"aa2b5e5525ba","components/layout/Banner/Banner.prompt.md":"f41713368765","components/actions/Button/Button.jsx":"887b5623245b","components/actions/Button/Button.d.ts":"01409e8c28d9","components/actions/Button/Button.prompt.md":"89b64dc1a073","components/layout/Card/Card.jsx":"a545aeca933c","components/layout/Card/Card.d.ts":"628afa59b271","components/layout/Card/Card.prompt.md":"fe1319ad66fa","components/forms/InputError/InputError.jsx":"e3765c38c3e0","components/forms/InputError/InputError.d.ts":"80458c04fe5c","components/forms/InputError/InputError.prompt.md":"8ad06d713093","components/forms/InputLabel/InputLabel.jsx":"41a24a3f921a","components/forms/InputLabel/InputLabel.d.ts":"009aa8f47e6f","components/forms/InputLabel/InputLabel.prompt.md":"f0f1c7e97df0","components/navigation/NavLink/NavLink.jsx":"01f681089029","components/navigation/NavLink/NavLink.d.ts":"05bcec550a43","components/navigation/NavLink/NavLink.prompt.md":"61992803f3d7","components/status/Pill/Pill.jsx":"42f630c2670b","components/status/Pill/Pill.d.ts":"817429f4ba24","components/status/Pill/Pill.prompt.md":"6c2d42d86936","components/navigation/SegmentedToggle/SegmentedToggle.jsx":"211446df83b1","components/navigation/SegmentedToggle/SegmentedToggle.d.ts":"fe18103d359e","components/navigation/SegmentedToggle/SegmentedToggle.prompt.md":"b924bd93cef3","components/forms/Select/Select.jsx":"1111970e52c2","components/forms/Select/Select.d.ts":"c15a9f54849e","components/forms/Select/Select.prompt.md":"195ba58dc9b8","components/layout/StatTile/StatTile.jsx":"f9fa0e957f60","components/layout/StatTile/StatTile.d.ts":"722ce0c81c7f","components/layout/StatTile/StatTile.prompt.md":"97815cfba04b","components/forms/TextInput/TextInput.jsx":"46fd09caed29","components/forms/TextInput/TextInput.d.ts":"5aab1d12dc71","components/forms/TextInput/TextInput.prompt.md":"e4833c5130c3","components/brand/Wordmark/Wordmark.jsx":"bb9cde0b780e","components/brand/Wordmark/Wordmark.d.ts":"41d657cb2a16","components/brand/Wordmark/Wordmark.prompt.md":"9f26b10d5c2f"},"inlinedExternals":[],"builtBy":"cc-design-sync"} */
"use strict";
var OutreachAgentDS = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // <define:import.meta.env>
  var init_define_import_meta_env = __esm({
    "<define:import.meta.env>"() {
    }
  });

  // shim:react-shim
  var require_react_shim = __commonJS({
    "shim:react-shim"(exports, module) {
      init_define_import_meta_env();
      var R = window.React;
      function np(p, k) {
        var o = {};
        for (var x in p) if (x !== "children") o[x] = p[x];
        if (k !== void 0) o.key = k;
        return o;
      }
      function jsx13(t, p, k) {
        var c = p && p.children;
        return c === void 0 ? R.createElement(t, np(p, k)) : R.createElement(t, np(p, k), c);
      }
      function jsxs5(t, p, k) {
        return R.createElement.apply(R, [t, np(p, k)].concat(p.children));
      }
      module.exports = R;
      module.exports.jsx = jsx13;
      module.exports.jsxs = jsxs5;
      module.exports.jsxDEV = function(t, p, k, s) {
        return (s ? jsxs5 : jsx13)(t, p, k);
      };
      module.exports.Fragment = R.Fragment;
    }
  });

  // design-system/dist/index.js
  var index_exports = {};
  __export(index_exports, {
    Banner: () => Banner,
    Button: () => Button,
    Card: () => Card,
    InputError: () => InputError,
    InputLabel: () => InputLabel,
    NavLink: () => NavLink,
    Pill: () => Pill,
    SegmentedToggle: () => SegmentedToggle,
    Select: () => Select,
    StatTile: () => StatTile,
    TextInput: () => TextInput,
    Wordmark: () => Wordmark
  });
  init_define_import_meta_env();
  var import_jsx_runtime = __toESM(require_react_shim(), 1);
  var import_jsx_runtime2 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime3 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime4 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime5 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime6 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime7 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime8 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime9 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime10 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime11 = __toESM(require_react_shim(), 1);
  var import_jsx_runtime12 = __toESM(require_react_shim(), 1);
  var cx = (...parts) => parts.filter(Boolean).join(" ");
  function Wordmark({ name = "outreach agent", className }) {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: cx("font-display font-semibold tracking-tight text-ink", className), children: [
      name.toLowerCase(),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "text-accent", children: "." })
    ] });
  }
  var variants = {
    primary: "border-transparent bg-brand text-brand-ink hover:bg-brand-hover focus-visible:ring-brand",
    secondary: "border-rule-strong bg-transparent text-ink hover:border-ink-dim focus-visible:ring-brand",
    danger: "border-danger bg-transparent text-danger hover:bg-danger/10 focus-visible:ring-danger"
  };
  function Button({ variant = "primary", size = "md", className, type = "button", ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "button",
      {
        type,
        className: cx(
          "inline-flex items-center justify-center gap-2 rounded-md border text-sm font-semibold active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-page disabled:opacity-50 transition",
          size === "sm" ? "px-3 py-1.5" : "px-4 py-2",
          variants[variant],
          className
        ),
        ...rest
      }
    );
  }
  var tones = {
    neutral: "bg-band text-ink border-rule",
    good: "bg-brand text-brand-ink border-brand",
    warn: "text-warn border-warn",
    danger: "text-danger border-danger"
  };
  function Pill({ tone = "neutral", className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "span",
      {
        "data-tone": tone,
        className: cx(
          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-semibold uppercase tracking-label whitespace-nowrap",
          tones[tone],
          className
        ),
        ...rest
      }
    );
  }
  function TextInput({ className, type = "text", ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "input",
      {
        type,
        className: cx(
          "rounded-md border border-rule-strong bg-surface text-ink placeholder:text-ink-dim focus:border-brand focus:ring-brand px-3 py-2 text-sm",
          className
        ),
        ...rest
      }
    );
  }
  function Select({ className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "select",
      {
        className: cx("rounded-md border border-rule-strong bg-surface text-ink focus:border-brand focus:ring-brand px-3 py-2 text-sm", className),
        ...rest
      }
    );
  }
  function InputLabel({ className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("label", { className: cx("block text-sm font-medium text-ink", className), ...rest });
  }
  function InputError({ messages, className }) {
    const list = (Array.isArray(messages) ? messages : [messages]).filter(Boolean);
    if (list.length === 0) return null;
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("ul", { className: cx("text-sm text-danger space-y-1", className), children: list.map((m) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("li", { children: m }, m)) });
  }
  function Card({ title, action, padding = "md", className, children, ...rest }) {
    const pad = { md: "p-6", lg: "p-8", none: "" }[padding];
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: cx("bg-surface border border-rule rounded-card", className), ...rest, children: [
      (title || action) && /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: cx("flex items-center justify-between gap-3", padding === "none" ? "px-6 py-4 border-b border-rule" : "px-6 pt-6"), children: [
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h3", { className: "text-base font-semibold text-ink", children: title }),
        action
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: cx(pad, title && padding !== "none" ? "pt-3" : ""), children })
    ] });
  }
  function StatTile({ label, value, sub, className }) {
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: cx("bg-surface border border-rule rounded-card p-5", className), children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "text-xs font-semibold uppercase tracking-label text-ink-dim", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mt-1 text-3xl font-semibold text-ink", children: value }),
      sub && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "mt-1 text-xs text-ink-dim", children: sub })
    ] });
  }
  var tones2 = {
    info: "border-rule text-ink",
    warn: "border-warn text-ink",
    danger: "border-danger text-danger"
  };
  function Banner({ tone = "info", className, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: cx("rounded-md bg-band border p-3 text-sm", tones2[tone], className), ...rest });
  }
  function NavLink({ active = false, badge, className, children, ...rest }) {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "a",
      {
        className: cx(
          "inline-flex items-center gap-1 px-1 pt-1 border-b-2 text-sm font-medium leading-5 focus:outline-none transition",
          active ? "border-brand text-ink" : "border-transparent text-ink-dim hover:text-ink hover:border-rule-strong",
          className
        ),
        ...rest,
        children: [
          children,
          badge !== void 0 && badge !== null && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Pill, { tone: "good", className: "ms-1", children: badge })
        ]
      }
    );
  }
  function SegmentedToggle({ options, value, onChange, className }) {
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: cx("inline-flex items-center gap-1 rounded-md border border-rule p-1 bg-surface", className), children: options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "button",
      {
        type: "button",
        onClick: () => onChange?.(o.value),
        className: cx(
          "px-3 py-1.5 text-sm font-medium rounded transition",
          o.value === value ? "bg-brand text-brand-ink" : "text-ink-dim hover:bg-band"
        ),
        children: o.label
      },
      o.value
    )) });
  }
  return __toCommonJS(index_exports);
})();
window.OutreachAgentDS=OutreachAgentDS.__dsMainNs?Object.assign({},OutreachAgentDS,OutreachAgentDS.__dsMainNs,{__dsMainNs:undefined}):OutreachAgentDS;

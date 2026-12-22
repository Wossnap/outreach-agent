// src/cx.ts
var cx = (...parts) => parts.filter(Boolean).join(" ");

// src/Wordmark.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function Wordmark({ name = "outreach agent", className }) {
  return /* @__PURE__ */ jsxs("span", { className: cx("font-display font-semibold tracking-tight text-ink", className), children: [
    name.toLowerCase(),
    /* @__PURE__ */ jsx("span", { className: "text-accent", children: "." })
  ] });
}

// src/Button.tsx
import { jsx as jsx2 } from "react/jsx-runtime";
var variants = {
  primary: "border-transparent bg-brand text-brand-ink hover:bg-brand-hover focus-visible:ring-brand",
  secondary: "border-rule-strong bg-transparent text-ink hover:border-ink-dim focus-visible:ring-brand",
  danger: "border-danger bg-transparent text-danger hover:bg-danger/10 focus-visible:ring-danger"
};
function Button({ variant = "primary", size = "md", className, type = "button", ...rest }) {
  return /* @__PURE__ */ jsx2(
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

// src/Pill.tsx
import { jsx as jsx3 } from "react/jsx-runtime";
var tones = {
  neutral: "bg-band text-ink border-rule",
  good: "bg-brand text-brand-ink border-brand",
  warn: "text-warn border-warn",
  danger: "text-danger border-danger"
};
function Pill({ tone = "neutral", className, ...rest }) {
  return /* @__PURE__ */ jsx3(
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

// src/TextInput.tsx
import { jsx as jsx4 } from "react/jsx-runtime";
function TextInput({ className, type = "text", ...rest }) {
  return /* @__PURE__ */ jsx4(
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

// src/Select.tsx
import { jsx as jsx5 } from "react/jsx-runtime";
function Select({ className, ...rest }) {
  return /* @__PURE__ */ jsx5(
    "select",
    {
      className: cx("rounded-md border border-rule-strong bg-surface text-ink focus:border-brand focus:ring-brand px-3 py-2 text-sm", className),
      ...rest
    }
  );
}

// src/InputLabel.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
function InputLabel({ className, ...rest }) {
  return /* @__PURE__ */ jsx6("label", { className: cx("block text-sm font-medium text-ink", className), ...rest });
}

// src/InputError.tsx
import { jsx as jsx7 } from "react/jsx-runtime";
function InputError({ messages, className }) {
  const list = (Array.isArray(messages) ? messages : [messages]).filter(Boolean);
  if (list.length === 0) return null;
  return /* @__PURE__ */ jsx7("ul", { className: cx("text-sm text-danger space-y-1", className), children: list.map((m) => /* @__PURE__ */ jsx7("li", { children: m }, m)) });
}

// src/Card.tsx
import { jsx as jsx8, jsxs as jsxs2 } from "react/jsx-runtime";
function Card({ title, action, padding = "md", className, children, ...rest }) {
  const pad = { md: "p-6", lg: "p-8", none: "" }[padding];
  return /* @__PURE__ */ jsxs2("div", { className: cx("bg-surface border border-rule rounded-card", className), ...rest, children: [
    (title || action) && /* @__PURE__ */ jsxs2("div", { className: cx("flex items-center justify-between gap-3", padding === "none" ? "px-6 py-4 border-b border-rule" : "px-6 pt-6"), children: [
      /* @__PURE__ */ jsx8("h3", { className: "text-base font-semibold text-ink", children: title }),
      action
    ] }),
    /* @__PURE__ */ jsx8("div", { className: cx(pad, title && padding !== "none" ? "pt-3" : ""), children })
  ] });
}

// src/StatTile.tsx
import { jsx as jsx9, jsxs as jsxs3 } from "react/jsx-runtime";
function StatTile({ label, value, sub, className }) {
  return /* @__PURE__ */ jsxs3("div", { className: cx("bg-surface border border-rule rounded-card p-5", className), children: [
    /* @__PURE__ */ jsx9("p", { className: "text-xs font-semibold uppercase tracking-label text-ink-dim", children: label }),
    /* @__PURE__ */ jsx9("p", { className: "mt-1 text-3xl font-semibold text-ink", children: value }),
    sub && /* @__PURE__ */ jsx9("p", { className: "mt-1 text-xs text-ink-dim", children: sub })
  ] });
}

// src/Banner.tsx
import { jsx as jsx10 } from "react/jsx-runtime";
var tones2 = {
  info: "border-rule text-ink",
  warn: "border-warn text-ink",
  danger: "border-danger text-danger"
};
function Banner({ tone = "info", className, ...rest }) {
  return /* @__PURE__ */ jsx10("div", { className: cx("rounded-md bg-band border p-3 text-sm", tones2[tone], className), ...rest });
}

// src/NavLink.tsx
import { jsx as jsx11, jsxs as jsxs4 } from "react/jsx-runtime";
function NavLink({ active = false, badge, className, children, ...rest }) {
  return /* @__PURE__ */ jsxs4(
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
        badge !== void 0 && badge !== null && /* @__PURE__ */ jsx11(Pill, { tone: "good", className: "ms-1", children: badge })
      ]
    }
  );
}

// src/SegmentedToggle.tsx
import { jsx as jsx12 } from "react/jsx-runtime";
function SegmentedToggle({ options, value, onChange, className }) {
  return /* @__PURE__ */ jsx12("div", { className: cx("inline-flex items-center gap-1 rounded-md border border-rule p-1 bg-surface", className), children: options.map((o) => /* @__PURE__ */ jsx12(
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
export {
  Banner,
  Button,
  Card,
  InputError,
  InputLabel,
  NavLink,
  Pill,
  SegmentedToggle,
  Select,
  StatTile,
  TextInput,
  Wordmark
};

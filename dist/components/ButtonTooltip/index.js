/* empty css              */
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import "react";
//#region src/components/ButtonTooltip/index.tsx
var n = /* @__PURE__ */ e("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	"aria-hidden": "true",
	role: "img",
	width: "2em",
	height: "2em",
	preserveAspectRatio: "xMidYMid meet",
	viewBox: "0 0 24 24",
	children: /* @__PURE__ */ e("path", {
		fill: "none",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "2",
		d: "M12 15V3m0 12l-4-4m4 4l4-4M2 17l.621 2.485A2 2 0 0 0 4.561 21h14.878a2 2 0 0 0 1.94-1.515L22 17"
	})
}), r = ({ text: r, tooltip: i, title: a, href: o, target: s = "_blank", icon: c = n, className: l = "absolute top-[130px] left-[130px] bottom-2 z-50" }) => /* @__PURE__ */ e("a", {
	href: o,
	className: l,
	target: s,
	rel: "noopener noreferrer",
	role: "link",
	children: /* @__PURE__ */ e("div", {
		className: "ButtonTooltip",
		"data-tooltip": i,
		title: a,
		children: /* @__PURE__ */ t("div", {
			className: "ButtonTooltip-wrapper",
			children: [/* @__PURE__ */ e("div", {
				className: "ButtonTooltip-text",
				children: r
			}), /* @__PURE__ */ e("span", {
				className: "ButtonTooltip-icon",
				children: c
			})]
		})
	})
});
//#endregion
export { r as ButtonTooltip };

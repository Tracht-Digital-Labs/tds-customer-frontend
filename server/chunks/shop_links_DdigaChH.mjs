import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { A as apiFetch, N as describeFailureFrom, P as sendJson, X as createComponent, b as FormAlert, q as toast, t as $$Layout, w as Spinner, y as ConfirmDialog } from "./Layout_Ih1XZfat.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
// node_modules/@tracht-digital-labs/tds-shared/dist/data/index.js
var DEFAULT_STALE_TIME = 3e4;
var entries = /* @__PURE__ */ new Map();
var inflight = /* @__PURE__ */ new Map();
var errors = /* @__PURE__ */ new Map();
var subscribers = /* @__PURE__ */ new Map();
var invalidated = /* @__PURE__ */ new Set();
var versions = /* @__PURE__ */ new Map();
var epochs = /* @__PURE__ */ new Map();
function bump(key) {
	versions.set(key, (versions.get(key) ?? 0) + 1);
	const set = subscribers.get(key);
	if (set) for (const fn of [...set]) fn();
}
function bumpEpoch(key) {
	epochs.set(key, (epochs.get(key) ?? 0) + 1);
	bump(key);
}
function subscribe(key, listener) {
	let set = subscribers.get(key);
	if (!set) {
		set = /* @__PURE__ */ new Set();
		subscribers.set(key, set);
	}
	set.add(listener);
	return () => {
		set.delete(listener);
		if (set.size === 0) subscribers.delete(key);
	};
}
function invalidate(prefix) {
	const keys = prefix === void 0 ? [...entries.keys()] : [...entries.keys()].filter((k) => k.startsWith(prefix));
	const listening = prefix === void 0 ? [...subscribers.keys()] : [...subscribers.keys()].filter((k) => k.startsWith(prefix));
	for (const key of /* @__PURE__ */ new Set([...keys, ...listening])) {
		errors.delete(key);
		inflight.delete(key);
		invalidated.add(key);
		bumpEpoch(key);
	}
}
function revalidate(key, fetcher) {
	const existing = inflight.get(key);
	if (existing) return existing;
	const request = fetcher().then((value) => {
		if (inflight.get(key) === request) {
			inflight.delete(key);
			entries.set(key, {
				value,
				at: Date.now()
			});
			errors.delete(key);
			invalidated.delete(key);
			bump(key);
		}
		return value;
	}).catch((cause) => {
		if (inflight.get(key) === request) {
			inflight.delete(key);
			errors.set(key, cause instanceof Error ? cause : new Error(String(cause)));
			bump(key);
		}
		throw cause;
	});
	inflight.set(key, request);
	bump(key);
	return request;
}
function useCachedResource(key, fetcher, options = {}) {
	const { staleTime = DEFAULT_STALE_TIME, enabled = true } = options;
	const fetcherRef = useRef(fetcher);
	fetcherRef.current = fetcher;
	const [nonce, setNonce] = useState(0);
	const listen = useCallback((listener) => key === null ? () => {} : subscribe(key, listener), [key]);
	const zero = useCallback(() => 0, []);
	const version = useSyncExternalStore(listen, () => key === null ? 0 : versions.get(key) ?? 0, zero);
	const epoch = useSyncExternalStore(listen, () => key === null ? 0 : epochs.get(key) ?? 0, zero);
	const active = key !== null && enabled;
	useEffect(() => {
		if (!active || key === null) return;
		const entry2 = entries.get(key);
		if (nonce === 0 && !invalidated.has(key) && entry2 !== void 0 && Date.now() - entry2.at < staleTime) return;
		revalidate(key, fetcherRef.current).catch(() => {});
	}, [
		active,
		key,
		staleTime,
		nonce,
		epoch
	]);
	const hasClientSnapshot = version !== 0;
	const entry = key === null || !hasClientSnapshot ? void 0 : entries.get(key);
	const pending = key !== null && hasClientSnapshot && inflight.has(key);
	const refresh = useCallback(() => {
		if (key !== null) inflight.delete(key);
		setNonce((n) => n + 1);
	}, [key]);
	return {
		data: entry?.value,
		stale: pending && entry !== void 0,
		loading: pending && entry === void 0,
		error: key === null || !hasClientSnapshot ? null : errors.get(key) ?? null,
		refresh
	};
}
var ApiError = class extends Error {
	constructor(status, path) {
		super(`HTTP ${status} f\xFCr ${path}`);
		this.status = status;
		this.path = path;
		this.name = "ApiError";
	}
	status;
	path;
};
function useCachedJson(path, options = {}) {
	return useCachedResource(path, async () => {
		const res = await apiFetch(path);
		if (!res.ok) throw new ApiError(res.status, path);
		return await res.json();
	}, options);
}
// node_modules/@tracht-digital-labs/tds-ext-shop/islands/ShortLinks.tsx
var EMPTY = {
	slug: "",
	label: "",
	target: ""
};
/**
* Affiliate short links. The partner address is kept here once, so a changed
* partner tag does not mean editing every article.
*/
function ShortLinks() {
	const query = useCachedJson("/shop/links");
	const links = query.data?.links ?? [];
	const [form, setForm] = useState(EMPTY);
	/** The link being edited; null while the form creates a new one. */
	const [editing, setEditing] = useState(null);
	const [removing, setRemoving] = useState(null);
	const [busy, setBusy] = useState(false);
	const [problem, setProblem] = useState(null);
	const edit = (link) => {
		setEditing(link);
		setForm(link ?? EMPTY);
		setProblem(null);
	};
	const submit = async (e) => {
		e.preventDefault();
		setBusy(true);
		setProblem(null);
		const { slug, label, target } = form;
		const res = await (editing ? sendJson(`/shop/links/${editing.id}`, "PUT", {
			label,
			target
		}) : sendJson("/shop/links", "POST", {
			slug,
			label,
			target
		})).catch(() => null);
		setBusy(false);
		if (!res?.ok) {
			setProblem(await describeFailureFrom(res, "Speichern fehlgeschlagen"));
			return;
		}
		toast.success(editing ? "Link gespeichert." : "Link angelegt.");
		edit(null);
		invalidate("/shop/links");
	};
	const toggle = async (link) => {
		const res = await sendJson(`/shop/links/${link.id}`, "PUT", { active: !link.active }).catch(() => null);
		if (!res?.ok) {
			toast.danger(await describeFailureFrom(res, "Umschalten fehlgeschlagen"));
			return;
		}
		toast.success(link.active ? "Link ausgeschaltet." : "Link eingeschaltet.");
		invalidate("/shop/links");
	};
	const copy = async (link) => {
		try {
			await navigator.clipboard.writeText(link.url);
			toast.success("Adresse kopiert.");
		} catch {
			toast.danger("Kopieren nicht möglich. Die Adresse steht in der Zeile.");
		}
	};
	const remove = async () => {
		if (!removing) return;
		setBusy(true);
		const res = await apiFetch(`/shop/links/${removing.id}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setRemoving(null);
		if (!res?.ok) {
			toast.danger(await describeFailureFrom(res, "Löschen fehlgeschlagen"));
			return;
		}
		toast.success("Link gelöscht.");
		if (editing?.id === removing.id) edit(null);
		invalidate("/shop/links");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack tds-stack--loose",
		children: [
			/* @__PURE__ */ jsxs("form", {
				className: "tds-card tds-stack",
				onSubmit: (e) => void submit(e),
				children: [
					/* @__PURE__ */ jsx("h2", { children: editing ? `„${editing.label}“ bearbeiten` : "Neuer Link" }),
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxs("label", {
							className: "tds-field-row",
							children: [/* @__PURE__ */ jsx("span", { children: "Bezeichnung" }), /* @__PURE__ */ jsx("input", {
								className: "field-boxed",
								required: true,
								maxLength: 200,
								value: form.label,
								placeholder: "Hosting bei Beispielpartner",
								onChange: (e) => setForm({
									...form,
									label: e.target.value
								})
							})]
						}), /* @__PURE__ */ jsxs("label", {
							className: "tds-field-row",
							children: [
								/* @__PURE__ */ jsx("span", { children: "Kürzel" }),
								/* @__PURE__ */ jsx("input", {
									className: "field-boxed",
									required: true,
									maxLength: 64,
									value: form.slug,
									placeholder: "hosting",
									disabled: editing !== null,
									onChange: (e) => setForm({
										...form,
										slug: e.target.value
									})
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "marginalia",
									children: [
										"Ergibt die Adresse /go/",
										form.slug || "hosting",
										" und bleibt danach fest."
									]
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "tds-field-row",
						children: [
							/* @__PURE__ */ jsx("span", { children: "Partner-Adresse" }),
							/* @__PURE__ */ jsx("input", {
								className: "field-boxed",
								type: "url",
								required: true,
								value: form.target,
								placeholder: "https://…",
								onChange: (e) => setForm({
									...form,
									target: e.target.value
								})
							}),
							/* @__PURE__ */ jsx("span", {
								className: "marginalia",
								children: "Mit Partner-Kennung. Amazon-Produkte bitte als Produkt im Shop anlegen."
							})
						]
					}),
					/* @__PURE__ */ jsx(FormAlert, { message: problem }),
					/* @__PURE__ */ jsxs("div", {
						className: "tds-toolbar",
						children: [editing ? /* @__PURE__ */ jsx("button", {
							type: "button",
							className: "btn btn-ghost",
							onClick: () => edit(null),
							children: "Abbrechen"
						}) : null, /* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "btn btn-primary",
							disabled: busy,
							"aria-busy": busy,
							children: editing ? "Speichern" : "Anlegen"
						})]
					})
				]
			}),
			query.error ? /* @__PURE__ */ jsxs(Alert, { children: [
				"Links konnten nicht geladen werden (",
				query.error.message,
				")."
			] }) : null,
			query.loading ? /* @__PURE__ */ jsx(Spinner, {}) : null,
			!query.loading && !query.error && links.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch keine Links."
			}) : null,
			links.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: links.map((link) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "tds-stack tds-stack--tight",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "tds-row",
								children: [/* @__PURE__ */ jsx("strong", { children: link.label }), /* @__PURE__ */ jsx("span", {
									className: link.active ? "chip chip--success" : "chip chip--neutral",
									children: link.active ? "Aktiv" : "Aus"
								})]
							}),
							/* @__PURE__ */ jsx("code", {
								className: "break-all",
								children: link.url
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "marginalia break-all",
								children: [
									link.clicks,
									" Klicks in 30 Tagen · führt zu ",
									link.target
								]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "tds-toolbar",
						children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "btn btn-ghost",
								"aria-label": `${link.label}: Adresse kopieren`,
								onClick: () => void copy(link),
								children: "Kopieren"
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "btn btn-ghost",
								"aria-label": `${link.label} bearbeiten`,
								onClick: () => edit(link),
								children: "Bearbeiten"
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "btn btn-ghost",
								"aria-label": `${link.label} ${link.active ? "ausschalten" : "einschalten"}`,
								onClick: () => void toggle(link),
								children: link.active ? "Ausschalten" : "Einschalten"
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								className: "btn btn-danger",
								"aria-label": `${link.label} löschen`,
								onClick: () => setRemoving(link),
								children: "Löschen"
							})
						]
					})]
				}, link.id))
			}) : null,
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: removing !== null,
				title: `Link „${removing?.label ?? ""}“ löschen?`,
				message: "In Artikeln, die ihn verwenden, führt er danach ins Leere.",
				busy,
				onConfirm: () => void remove(),
				onCancel: () => setRemoving(null)
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-shop/pages/Links.astro
var $$Links = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><h1 class="tds-page__title">Affiliate-Links</h1></div>${renderComponent($$result, "ShortLinks", ShortLinks, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-shop/islands/ShortLinks.tsx",
		"client:component-export": "default"
	})}</section>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-shop/pages/Links.astro", void 0);
// node_modules/.tds-frontend/routes/shop_links.astro
var shop_links_exports = /* @__PURE__ */ __exportAll({
	default: () => $$ShopLinks,
	file: () => $$file,
	url: () => void 0
});
var $$ShopLinks = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Panel" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Page", $$Links, {})}` })}`;
}, "/node_modules/.tds-frontend/routes/shop_links.astro", void 0);
var $$file = "/home/runner/work/tds-customer-frontend/tds-customer-frontend/node_modules/.tds-frontend/routes/shop_links.astro";
// \0virtual:astro:page:node_modules/.tds-frontend/routes/shop_links@_@astro
var page = () => shop_links_exports;
export { page };

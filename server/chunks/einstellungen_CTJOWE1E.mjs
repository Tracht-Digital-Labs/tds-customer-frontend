import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { _ as addAttribute, a as Fragment$2, i as renderComponent, m as maybeRenderHead, p as renderTemplate } from "./server_Dts3383k.mjs";
import "./compiler_Cp_N-eXU.mjs";
import { A as apiFetch, D as TabPanel, M as describeFailure, N as describeFailureFrom, O as Tabs, P as sendJson, X as createComponent, Y as renderScript, a as groupSections, b as FormAlert, g as FRONTEND_TARGET, i as BASE_SETTINGS, l as API_BASE, o as sectionReveal, p as frontendFetch, q as toast, s as settingsSections, t as $$Layout, w as Spinner, y as ConfirmDialog } from "./Layout_Ih1XZfat.mjs";
import { t as Alert } from "./chunk-S5MXGWAS_2cpfCwdN.mjs";
import { useCallback, useEffect, useRef, useState } from "react";
import { Fragment as Fragment$1, jsx, jsxs } from "react/jsx-runtime";
import { t as copyText } from "./chunk-2NLUY6RS_DB6qvbRy.mjs";
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/CorsSettings.tsx
var ENDPOINT$1 = `${API_BASE}/admin/cors`;
var SOURCE_LABEL = {
	baseline: "fest eingebaut",
	env: ".env des Hosts",
	db: "hier gepflegt"
};
var SOURCE_VARIANT = {
	baseline: "chip--neutral",
	env: "chip--warning",
	db: "chip--info"
};
/**
* *CORS / Freigegebene Origins* — which browser origins may call this API.
*
* It used to live only in `CORS_ALLOWED_ORIGINS` on the host, editable by
* opening a file over SSH on a host whose whole install model is "ohne SSH".
* So in practice the list was whatever the installer wrote once, and adding a
* customer domain or a staging host was not something anybody could do.
*
* Two things this form has to make visible, because getting either wrong is
* silent:
*
* The LAYER each origin comes from. The list is a union of a coded baseline,
* the host's `.env` and the rows edited here — a union, not an override, so
* that nothing saved in a browser can remove the origin that browser is
* running on. Without the layer shown, the entries that cannot be deleted look
* like a bug.
*
* And the REJECTS. The server compares an exact string, so `https://kunde.de/`
* — the standard paste error — unblocks nothing, forever, with no error
* anywhere. The API normalises what it can and hands back what it could not;
* that list is rendered IN FLOW rather than as a toast, because it is text to
* read and act on, not a passing notice.
*/
function CorsSettings() {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [status, setStatus] = useState(null);
	const [draft, setDraft] = useState("");
	const [rejected, setRejected] = useState([]);
	const [busy, setBusy] = useState(false);
	const load = async () => {
		try {
			const res = await frontendFetch(ENDPOINT$1);
			if (!res.ok) {
				setError(describeFailure(res, "Origins konnten nicht geladen werden", { adminOnly: true }));
				return;
			}
			const data = await res.json();
			setStatus(data);
			setDraft((data.custom ?? []).join("\n"));
			setError(null);
		} catch {
			setError(describeFailure(null, "Origins konnten nicht geladen werden"));
		} finally {
			setLoaded(true);
		}
	};
	useEffect(() => {
		load();
	}, []);
	const save = async () => {
		setBusy(true);
		setRejected([]);
		try {
			const res = await frontendFetch(ENDPOINT$1, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ origins: draft })
			});
			const data = await res.json().catch(() => null);
			if (!res.ok || !data?.ok) {
				toast.danger(data?.error ? `Speichern fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Speichern fehlgeschlagen (HTTP ${res.status}).`);
				return;
			}
			setStatus(data);
			setDraft((data.saved ?? []).join("\n"));
			setRejected(data.rejected ?? []);
			if ((data.rejected ?? []).length > 0) toast.warning("Gespeichert, einzelne Einträge wurden abgelehnt.");
			else toast.success("Gespeichert.");
		} catch {
			toast.danger(describeFailure(null, "Speichern fehlgeschlagen"));
		} finally {
			setBusy(false);
		}
	};
	if (!loaded) return /* @__PURE__ */ jsx(Spinner, {});
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-settings-section__body tds-stack",
		children: [
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			status && !status.store_available ? /* @__PURE__ */ jsxs("p", {
				className: "tds-alert tds-alert--warning",
				children: [
					"Noch keine Datenbank konfiguriert, es gelten nur die fest eingebauten Origins und die",
					" ",
					/* @__PURE__ */ jsx("code", { children: ".env" }),
					" des Hosts. Eigene Einträge lassen sich erst danach speichern."
				]
			}) : null,
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Nur Browser-Anfragen von diesen Herkünften dürfen die API lesen. Die fest eingebauten Adressen der eigenen Seiten lassen sich nicht entfernen, sonst könnte eine Änderung hier genau die Oberfläche aussperren, die sie zurücknehmen müsste."
			}),
			status ? /* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: status.origins.map((row) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row",
					children: [/* @__PURE__ */ jsx("code", { children: row.origin }), /* @__PURE__ */ jsx("span", {
						className: `chip ${SOURCE_VARIANT[row.source]}`,
						children: SOURCE_LABEL[row.source]
					})]
				}, `${row.source}-${row.origin}`))
			}) : null,
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsx("span", {
					className: "text-sm",
					children: "Zusätzliche Origins (eine pro Zeile)"
				}), /* @__PURE__ */ jsx("textarea", {
					className: "field-boxed",
					rows: 4,
					value: draft,
					onChange: (e) => setDraft(e.target.value),
					placeholder: "https://kunde.example\nhttp://localhost:4321",
					spellCheck: false,
					autoComplete: "off"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Schema, Host und gegebenenfalls Port, kein Pfad und kein Schrägstrich am Ende (",
					/* @__PURE__ */ jsx("code", { children: "https://kunde.example" }),
					", nicht ",
					/* @__PURE__ */ jsx("code", { children: "https://kunde.example/" }),
					"). Verglichen wird exakt, ein knapp danebenliegender Eintrag gibt also dauerhaft nichts frei. Ein",
					/* @__PURE__ */ jsx("code", { children: " *" }),
					" ist nicht möglich: zusammen mit Sitzungs-Cookies verbietet der Standard den Platzhalter."
				]
			}),
			rejected.length > 0 ? /* @__PURE__ */ jsxs("div", {
				className: "tds-alert tds-alert--warning",
				children: [/* @__PURE__ */ jsx("p", { children: "Diese Einträge wurden nicht übernommen:" }), /* @__PURE__ */ jsx("ul", { children: rejected.map((entry) => /* @__PURE__ */ jsxs("li", { children: [
					/* @__PURE__ */ jsx("code", { children: entry.value }),
					": ",
					entry.reason
				] }, entry.value)) })]
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				})
			}),
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Die Änderung gilt sofort für die nächste Anfrage, ein neues Deployment ist nicht nötig."
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/MailSettings.tsx
var NS$3 = `${API_BASE}/admin/settings/mail`;
var STATUS$2 = `${API_BASE}/admin/mail`;
var TEST$2 = `${API_BASE}/admin/mail/test`;
/** Coded defaults, mirrored from the API's `MailConfig`. */
var DEFAULTS$1 = {
	port: "587",
	security: "tls",
	from_email: "no-reply@tracht-digital.de",
	from_name: "Tracht Digital Solutions"
};
/**
* *E-Mail (SMTP)* — the base's own settings section for the one transport every
* composed module sends through (Ticket-Benachrichtigungen, Kontakt-Antworten,
* Live-Chat-Mails …).
*
* Two reads, because they answer different questions: the settings namespace
* holds what is *stored* (and is what this form edits), while `GET /admin/mail`
* reports what actually *sends* — including a transport that comes from the
* host's `MAIL_DSN`. Showing only the former would present an empty form on a
* host that mails perfectly well, and the first "fix" would overwrite a working
* transport.
*
* The password is a secret: it comes back masked and a blank field on save keeps
* the stored value, so it never round-trips through the browser.
*
* The test button exists because saving is not sending. SMTP fails on things no
* form can validate (wrong port, refused relay, bad credentials), and the
* modules that use the mailer send on events an admin cannot trigger at will —
* without this, the first proof that mail works would be a customer not getting
* one. Its failure is rendered IN FLOW, not as a toast: the SMTP server's reply
* is diagnostic text to read, not a passing notice.
*/
function MailSettings() {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [status, setStatus] = useState(null);
	const [host, setHost] = useState("");
	const [port, setPort] = useState(DEFAULTS$1.port);
	const [security, setSecurity] = useState(DEFAULTS$1.security);
	const [user, setUser] = useState("");
	const [password, setPassword] = useState("");
	const [passwordState, setPasswordState] = useState(null);
	const [fromEmail, setFromEmail] = useState("");
	const [fromName, setFromName] = useState("");
	const [dsn, setDsn] = useState("");
	const [dsnState, setDsnState] = useState(null);
	const [testTo, setTestTo] = useState("");
	const [testError, setTestError] = useState(null);
	const [busy, setBusy] = useState(false);
	const [testing, setTesting] = useState(false);
	const load = async () => {
		try {
			const [settingsRes, statusRes] = await Promise.all([frontendFetch(NS$3), frontendFetch(STATUS$2)]);
			if (!settingsRes.ok) {
				setError(describeFailure(settingsRes, "Einstellungen konnten nicht geladen werden", { adminOnly: true }));
				return;
			}
			const data = await settingsRes.json();
			const map = new Map((data.settings ?? []).map((s) => [s.key, s]));
			setHost(map.get("host")?.value ?? "");
			setPort(map.get("port")?.value || DEFAULTS$1.port);
			setSecurity(map.get("security")?.value || DEFAULTS$1.security);
			setUser(map.get("user")?.value ?? "");
			setPasswordState(map.get("password") ?? null);
			setFromEmail(map.get("from_email")?.value ?? "");
			setFromName(map.get("from_name")?.value ?? "");
			setDsnState(map.get("dsn") ?? null);
			setStatus(statusRes.ok ? await statusRes.json() : null);
			setError(null);
		} catch {
			setError(describeFailure(null, "Einstellungen konnten nicht geladen werden"));
		} finally {
			setLoaded(true);
		}
	};
	useEffect(() => {
		load();
	}, []);
	const save = async () => {
		setBusy(true);
		try {
			const res = await frontendFetch(NS$3, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ settings: [
					{
						key: "host",
						secret: false,
						value: host.trim()
					},
					{
						key: "port",
						secret: false,
						value: port.trim()
					},
					{
						key: "security",
						secret: false,
						value: security
					},
					{
						key: "user",
						secret: false,
						value: user.trim()
					},
					{
						key: "password",
						secret: true,
						value: password
					},
					{
						key: "from_email",
						secret: false,
						value: fromEmail.trim()
					},
					{
						key: "from_name",
						secret: false,
						value: fromName.trim()
					},
					{
						key: "dsn",
						secret: true,
						value: dsn.trim()
					}
				] })
			});
			if (res.ok) {
				setPassword("");
				setDsn("");
				toast.success("Gespeichert.");
				load();
			} else toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
		} catch {
			toast.danger(describeFailure(null, "Speichern fehlgeschlagen"));
		} finally {
			setBusy(false);
		}
	};
	const sendTest = async () => {
		setTesting(true);
		setTestError(null);
		try {
			const res = await frontendFetch(TEST$2, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ to: testTo.trim() })
			});
			const data = await res.json().catch(() => null);
			if (res.ok && data?.ok) toast.success(`Testmail an ${data.to ?? "die eigene Adresse"} übergeben.`);
			else setTestError(data?.error ? `Versand fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Versand fehlgeschlagen (HTTP ${res.status}).`);
		} catch {
			setTestError(describeFailure(null, "Versand fehlgeschlagen"));
		} finally {
			setTesting(false);
		}
	};
	const passwordHint = passwordState?.configured ? `hinterlegt (…${passwordState.last4 ?? "????"})` : "nicht hinterlegt";
	const dsnHint = dsnState?.configured ? `hinterlegt (…${dsnState.last4 ?? "????"})` : "nicht gesetzt";
	const sourceLabel = () => {
		if (!status) return {
			text: "Status unbekannt",
			variant: "warning"
		};
		if (!status.configured) return {
			text: "Kein Versand konfiguriert",
			variant: "danger"
		};
		return status.source === "env" ? {
			text: "Aktiv über MAIL_DSN aus der .env des Hosts",
			variant: "warning"
		} : {
			text: "Aktiv über diese Einstellungen",
			variant: "success"
		};
	};
	if (!loaded) return /* @__PURE__ */ jsx(Spinner, {});
	const state = sourceLabel();
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-settings-section__body tds-stack",
		children: [
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			/* @__PURE__ */ jsxs("p", {
				className: "tds-row",
				children: [/* @__PURE__ */ jsx("span", {
					className: `status-pill status-pill--${state.variant}`,
					children: state.text
				}), status?.configured ? /* @__PURE__ */ jsxs("span", {
					className: "marginalia",
					children: [
						"Absender: ",
						status.from_name,
						" <",
						status.from_email,
						">"
					]
				}) : null]
			}),
			status?.source === "env" ? /* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Der Versand läuft derzeit über die ",
					/* @__PURE__ */ jsx("code", { children: "MAIL_DSN" }),
					" auf dem Host. Sobald hier ein Server eingetragen und gespeichert ist, gilt diese Einstellung, die ",
					/* @__PURE__ */ jsx("code", { children: ".env" }),
					" ",
					"bleibt nur noch Rückfallebene."
				]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "SMTP-Server"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: host,
							onChange: (e) => setHost(e.target.value),
							placeholder: "smtp.example.net",
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Port"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "number",
							min: "1",
							max: "65535",
							value: port,
							onChange: (e) => setPort(e.target.value),
							placeholder: DEFAULTS$1.port
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Verschlüsselung"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: security,
							onChange: (e) => setSecurity(e.target.value),
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "tls",
									children: "STARTTLS (Port 587)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "ssl",
									children: "SSL/TLS (Port 465)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "none",
									children: "Keine"
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Benutzername"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: user,
							onChange: (e) => setUser(e.target.value),
							placeholder: "no-reply@example.net",
							autoComplete: "off"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "text-sm",
					children: ["Passwort ", /* @__PURE__ */ jsxs("em", {
						className: "opacity-60",
						children: [
							"(",
							passwordHint,
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					value: password,
					onChange: (e) => setPassword(e.target.value),
					placeholder: "leer = bestehendes Passwort behalten",
					autoComplete: "new-password"
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Absenderadresse"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "email",
						value: fromEmail,
						onChange: (e) => setFromEmail(e.target.value),
						placeholder: DEFAULTS$1.from_email
					})]
				}), /* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Absendername"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "text",
						value: fromName,
						onChange: (e) => setFromName(e.target.value),
						placeholder: DEFAULTS$1.from_name
					})]
				})]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "text-sm",
					children: ["Eigener DSN ", /* @__PURE__ */ jsxs("em", {
						className: "opacity-60",
						children: [
							"(",
							dsnHint,
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					value: dsn,
					onChange: (e) => setDsn(e.target.value),
					placeholder: "optional, z. B. sendmail://default",
					autoComplete: "off"
				})]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Ein eigener DSN übersteuert die Felder oben und ist nur für Transporte gedacht, die das Formular nicht abbildet. Er kann das Passwort enthalten und wird deshalb wie ein Geheimnis behandelt."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				})
			}),
			/* @__PURE__ */ jsx("hr", {}),
			/* @__PURE__ */ jsx("h3", {
				className: "text-sm",
				children: "Testmail"
			}),
			/* @__PURE__ */ jsx(FormAlert, { message: testError }),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Empfänger"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "email",
						value: testTo,
						onChange: (e) => setTestTo(e.target.value),
						placeholder: "leer = eigene Adresse"
					})]
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: () => void sendTest(),
					disabled: testing || !status?.configured,
					children: testing ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Testmail senden"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Der Test verwendet die ",
					/* @__PURE__ */ jsx("strong", { children: "gespeicherte" }),
					" Konfiguration, vorher speichern. Erfolg heißt: der SMTP-Server hat die Mail angenommen."
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/StripeSettings.tsx
var NS$2 = `${API_BASE}/admin/settings/stripe`;
var STATUS$1 = `${API_BASE}/admin/stripe`;
var TEST$1 = `${API_BASE}/admin/stripe/test`;
/**
* *Zahlungen (Stripe)* — the platform's one Stripe account.
*
* Rechnungen, Premium-Tools and the Shop each kept their own key field, so the
* same account had to be entered three times and nothing showed which module
* actually charged through which key. The key is entered once here; a module
* key, where one is set, still overrides it for that module only.
*
* The list below is the part an admin needs when setting up Stripe: every
* webhook endpoint the composed modules expect, with the events to subscribe
* and whether that endpoint's signing secret is stored. Without a secret a
* module refuses every webhook — no payment is ever confirmed — and nothing
* else in the panel would say so.
*
* "Verbindung testen" makes a read-only call (the balance), because saving a
* key is not proof that it works, and the first real proof would otherwise be
* a customer's failed payment.
*/
function StripeSettings() {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [status, setStatus] = useState(null);
	const [key, setKey] = useState("");
	const [busy, setBusy] = useState(false);
	const [testing, setTesting] = useState(false);
	const [testError, setTestError] = useState(null);
	const load = async () => {
		try {
			const res = await frontendFetch(STATUS$1);
			if (!res.ok) {
				setError(describeFailure(res, "Stripe-Status konnte nicht geladen werden", { adminOnly: true }));
				return;
			}
			setStatus(await res.json());
			setError(null);
		} catch {
			setError(describeFailure(null, "Stripe-Status konnte nicht geladen werden"));
		} finally {
			setLoaded(true);
		}
	};
	useEffect(() => {
		load();
	}, []);
	const save = async () => {
		if (key.trim() === "") {
			toast.info("Kein neuer Schlüssel eingegeben, der bestehende bleibt.");
			return;
		}
		setBusy(true);
		try {
			const res = await frontendFetch(NS$2, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ settings: [{
					key: "secret_key",
					secret: true,
					value: key.trim()
				}] })
			});
			if (res.ok) {
				setKey("");
				toast.success("Gespeichert.");
				load();
			} else {
				const data = await res.json().catch(() => null);
				toast.danger(data?.error ?? `Speichern fehlgeschlagen (HTTP ${res.status}).`);
			}
		} catch {
			toast.danger(describeFailure(null, "Speichern fehlgeschlagen"));
		} finally {
			setBusy(false);
		}
	};
	const test = async () => {
		setTesting(true);
		setTestError(null);
		try {
			const res = await frontendFetch(TEST$1, { method: "POST" });
			const data = await res.json().catch(() => null);
			if (res.ok && data?.ok) toast.success(`Verbindung steht (${data.mode === "live" ? "Live-Modus" : "Testmodus"}).`);
			else setTestError(data?.error ? `Test fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Test fehlgeschlagen (HTTP ${res.status}).`);
		} catch {
			setTestError(describeFailure(null, "Test fehlgeschlagen"));
		} finally {
			setTesting(false);
		}
	};
	const copy = async (text) => {
		if (await copyText(text)) toast.success("Adresse kopiert.");
		else toast.info(text);
	};
	if (!loaded) return /* @__PURE__ */ jsx(Spinner, {});
	const state = !status ? {
		text: "Status unbekannt",
		variant: "warning"
	} : !status.configured ? {
		text: "Kein Stripe-Konto verbunden",
		variant: "danger"
	} : status.source === "env" ? {
		text: "Aktiv über STRIPE_SECRET_KEY aus der .env des Hosts",
		variant: "warning"
	} : {
		text: "Aktiv über diese Einstellungen",
		variant: "success"
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-settings-section__body tds-stack",
		children: [
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			/* @__PURE__ */ jsxs("p", {
				className: "tds-row",
				children: [
					/* @__PURE__ */ jsx("span", {
						className: `status-pill status-pill--${state.variant}`,
						children: state.text
					}),
					status?.mode ? /* @__PURE__ */ jsx("span", {
						className: `status-pill status-pill--${status.mode === "live" ? "success" : "warning"}`,
						children: status.mode === "live" ? "Live-Modus" : "Testmodus"
					}) : null,
					status?.last4 ? /* @__PURE__ */ jsxs("span", {
						className: "marginalia",
						children: ["Schlüssel …", status.last4]
					}) : null
				]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsx("span", {
					className: "text-sm",
					children: "Secret Key"
				}), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					value: key,
					onChange: (e) => setKey(e.target.value),
					placeholder: "sk_live_… oder rk_live_… (leer = bestehenden behalten)",
					autoComplete: "off"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Gilt für Rechnungen, Premium-Tools und den Shop. Ein Modul mit eigenem Schlüssel in seinen Einstellungen nutzt weiterhin diesen. Ein eingeschränkter Schlüssel (",
					/* @__PURE__ */ jsx("code", { children: "rk_" }),
					") mit Schreibrechten für Kunden, Rechnungen und Checkout genügt."
				]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: () => void test(),
					disabled: testing || !status?.configured,
					children: testing ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Verbindung testen"
				})]
			}),
			/* @__PURE__ */ jsx(FormAlert, { message: testError }),
			/* @__PURE__ */ jsx("hr", {}),
			/* @__PURE__ */ jsx("h3", {
				className: "text-sm",
				children: "Webhooks"
			}),
			status && status.webhooks.length > 0 ? /* @__PURE__ */ jsxs(Fragment$1, { children: [/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"In Stripe unter ",
					/* @__PURE__ */ jsx("em", { children: "Entwickler → Webhooks" }),
					" je Adresse einen Endpunkt mit den genannten Ereignissen anlegen und dessen Signing Secret (",
					/* @__PURE__ */ jsx("code", { children: "whsec_…" }),
					") in den Einstellungen des Moduls eintragen."
				]
			}), /* @__PURE__ */ jsx("ul", {
				className: "tds-stack",
				"data-testid": "stripe-webhooks",
				children: status.webhooks.map((hook) => /* @__PURE__ */ jsxs("li", {
					className: "tds-card p-3",
					children: [
						/* @__PURE__ */ jsxs("p", {
							className: "tds-row",
							children: [/* @__PURE__ */ jsx("strong", { children: hook.label }), /* @__PURE__ */ jsx("span", {
								className: `status-pill status-pill--${hook.secretConfigured ? "success" : "danger"}`,
								children: hook.secretConfigured ? "Signing Secret hinterlegt" : "Signing Secret fehlt"
							})]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "tds-row",
							children: [/* @__PURE__ */ jsx("code", {
								className: "break-all",
								children: hook.url
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								className: "btn btn-ghost",
								onClick: () => void copy(hook.url),
								children: "Kopieren"
							})]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "marginalia",
							children: ["Ereignisse: ", hook.events.join(", ")]
						})
					]
				}, hook.url))
			})] }) : /* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Kein Modul mit Stripe-Zahlungen aktiv."
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SitemapSettings.tsx
var ENDPOINT = `${API_BASE}/admin/sites`;
/**
* The sites that actually READ the list (`src/lib/sitemapExclusions.ts` in the
* landingpage and the blog). The registry also knows tools, the shop, the card
* app and the login — offering a field there would promise an effect nobody
* delivers. Add a site here when it starts reading `/content/sitemap-exclusions`.
*/
var READS_EXCLUSIONS = /* @__PURE__ */ new Set(["landingpage", "blog"]);
var CACHE_LABEL = {
	refreshed: "Sitemap neu erzeugt",
	not_configured: "nicht gekoppelt, wirkt beim nächsten Rendern",
	failed: "Site nicht erreichbar, wirkt beim nächsten Rendern",
	skipped: "übersprungen"
};
var lines = (text) => text.split("\n").map((l) => l.trim()).filter((l) => l !== "");
/**
* *Suchmaschinen (Sitemap)* — the paths each public site leaves out of its
* sitemap and serves `noindex`.
*
* The sites have read this list since 2026-09 (`/content/sitemap-exclusions`)
* and the API has stored it on `PUT /admin/sites`, but no screen ever wrote it:
* an operator who wanted `/tag/*` out of the index had to send JSON by hand.
*
* One textarea per site, one pattern per line. The PUT REPLACES the whole map —
* a partial merge could never remove a site's last path — so every site's list
* is sent on every save, exactly as the form shows it. Rejects come back as
* text and stay in flow (see CorsSettings for why that is not a toast).
*/
function SitemapSettings() {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [sites, setSites] = useState([]);
	const [drafts, setDrafts] = useState({});
	const [limits, setLimits] = useState(null);
	const [rejected, setRejected] = useState([]);
	const [cache, setCache] = useState({});
	const [busy, setBusy] = useState(false);
	const [stored, setStored] = useState({});
	const apply = (data, list) => {
		const next = {};
		for (const site of list) next[site.id] = (data.sitemap_exclusions?.[site.id] ?? []).join("\n");
		setDrafts(next);
	};
	useEffect(() => {
		(async () => {
			try {
				const res = await frontendFetch(ENDPOINT);
				if (!res.ok) {
					setError(describeFailure(res, "Sites konnten nicht geladen werden", { adminOnly: true }));
					return;
				}
				const data = await res.json();
				const list = (data.sites ?? []).filter((s) => READS_EXCLUSIONS.has(s.id)).map((s) => ({
					id: s.id,
					label: s.label
				}));
				setSites(list);
				setLimits(data.sitemap_exclusion_limits ?? null);
				setStored(data.sitemap_exclusions ?? {});
				apply(data, list);
			} catch {
				setError(describeFailure(null, "Sites konnten nicht geladen werden"));
			} finally {
				setLoaded(true);
			}
		})();
	}, []);
	const save = async () => {
		setBusy(true);
		setRejected([]);
		setCache({});
		try {
			const body = { ...stored };
			for (const site of sites) body[site.id] = lines(drafts[site.id] ?? "");
			const res = await frontendFetch(ENDPOINT, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ sitemap_exclusions: body })
			});
			const data = await res.json().catch(() => null);
			if (!res.ok || !data?.ok) {
				toast.danger(data?.error ? `Speichern fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Speichern fehlgeschlagen (HTTP ${res.status}).`);
				return;
			}
			if (data.sitemap_exclusions) {
				setStored(data.sitemap_exclusions);
				apply({ sitemap_exclusions: data.sitemap_exclusions }, sites);
			}
			setRejected(data.rejected ?? []);
			setCache(data.cache_status ?? {});
			if ((data.rejected ?? []).length > 0) toast.warning("Gespeichert, einzelne Pfade wurden abgelehnt.");
			else toast.success("Gespeichert.");
		} catch {
			toast.danger(describeFailure(null, "Speichern fehlgeschlagen"));
		} finally {
			setBusy(false);
		}
	};
	if (!loaded) return /* @__PURE__ */ jsx(Spinner, {});
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-settings-section__body tds-stack",
		children: [/* @__PURE__ */ jsx(FormAlert, { message: error }), error ? null : /* @__PURE__ */ jsxs(Fragment$1, { children: [
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Pfade, die eine Site aus ihrer Sitemap nimmt und mit ",
					/* @__PURE__ */ jsx("code", { children: "noindex" }),
					" ausliefert, die Seite bleibt erreichbar, sie wird nur nicht mehr zum Indexieren angeboten. Ein Pfad pro Zeile, beginnend mit ",
					/* @__PURE__ */ jsx("code", { children: "/" }),
					"; ein ",
					/* @__PURE__ */ jsx("code", { children: "*" }),
					" am Ende schließt alles darunter aus (",
					/* @__PURE__ */ jsx("code", { children: "/tag/*" }),
					"). Ein Artikel fällt immer mit seiner Sprachfassung zusammen heraus.",
					limits ? ` Höchstens ${limits.max_per_site} Pfade je Site.` : null
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: sites.map((site) => /* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-sm font-semibold",
							children: site.label
						}),
						/* @__PURE__ */ jsx("textarea", {
							className: "field-boxed",
							rows: 4,
							value: drafts[site.id] ?? "",
							onChange: (e) => setDrafts((d) => ({
								...d,
								[site.id]: e.target.value
							})),
							placeholder: "/tag/*\n/aktuelles",
							spellCheck: false,
							autoComplete: "off",
							"aria-describedby": cache[site.id] ? `sitemap-cache-${site.id}` : void 0
						}),
						cache[site.id] ? /* @__PURE__ */ jsx("span", {
							id: `sitemap-cache-${site.id}`,
							className: "marginalia",
							children: CACHE_LABEL[cache[site.id]] ?? cache[site.id]
						}) : null
					]
				}, site.id))
			}),
			rejected.length > 0 ? /* @__PURE__ */ jsxs("div", {
				className: "tds-alert tds-alert--warning",
				children: [/* @__PURE__ */ jsx("p", { children: "Diese Pfade wurden nicht übernommen:" }), /* @__PURE__ */ jsx("ul", { children: rejected.map((entry, i) => /* @__PURE__ */ jsxs("li", { children: [
					/* @__PURE__ */ jsx("code", { children: entry.value || "(leer)" }),
					" — ",
					entry.reason
				] }, `${entry.value}-${i}`)) })]
			}) : null,
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				})
			})
		] })]
	});
}
// node_modules/@tracht-digital-labs/tds-shared/dist/admin/index.js
function secretHint(setting) {
	return setting?.configured ? `konfiguriert (\u2026${setting.last4 ?? "????"})` : "nicht konfiguriert";
}
function useRuntimeSettings(namespace) {
	const path = `/admin/settings/${namespace}`;
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [settings, setSettings] = useState(/* @__PURE__ */ new Map());
	const [busy, setBusy] = useState(false);
	const alive = useRef(true);
	const reload = useCallback(async () => {
		const res = await apiFetch(path).catch(() => null);
		if (!alive.current) return;
		if (res === null || !res.ok) {
			setError(describeFailure(res, "Einstellungen konnten nicht geladen werden", { adminOnly: true }));
			setLoaded(true);
			return;
		}
		const body = await res.json().catch(() => ({}));
		if (!alive.current) return;
		setSettings(new Map((body.settings ?? []).map((s) => [s.key, s])));
		setError(null);
		setLoaded(true);
	}, [path]);
	useEffect(() => {
		alive.current = true;
		reload();
		return () => {
			alive.current = false;
		};
	}, [reload]);
	return {
		loaded,
		error,
		settings,
		get: (key) => settings.get(key),
		value: (key, fallback = "") => settings.get(key)?.value || fallback,
		busy,
		save: useCallback(async (inputs, successText = "Gespeichert.") => {
			setBusy(true);
			const res = await sendJson(path, "PUT", { settings: inputs.map((s) => ({
				key: s.key,
				secret: s.secret ?? false,
				value: s.value
			})) }).catch(() => null);
			if (alive.current) setBusy(false);
			if (res === null || !res.ok) {
				toast.danger(describeFailure(res, "Speichern fehlgeschlagen", { adminOnly: true }));
				return false;
			}
			if (successText !== null) toast.success(successText);
			await reload();
			return true;
		}, [path, reload]),
		reload
	};
}
function SecretField({ label, setting, value, onChange, placeholder = "Neuen Wert setzen (leer = behalten)", disabled }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block",
		children: [/* @__PURE__ */ jsxs("span", {
			className: "text-sm",
			children: [
				label,
				" ",
				/* @__PURE__ */ jsxs("em", {
					className: "opacity-60",
					children: [
						"(",
						secretHint(setting),
						")"
					]
				})
			]
		}), /* @__PURE__ */ jsx("input", {
			className: "field-boxed",
			type: "password",
			value,
			onChange: (e) => onChange(e.target.value),
			placeholder,
			autoComplete: "off",
			disabled
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-billing/islands/BillingSettings.tsx
/**
* Stripe settings — secret key + webhook secret + default currency + payment
* term, in the core runtime settings store (`/admin/settings/billing`,
* admin-only), loaded and saved by tds-shared `useRuntimeSettings`. Secrets
* come back masked (configured + last4); a blank secret on save keeps the
* existing value.
*/
function BillingSettings() {
	const settings = useRuntimeSettings("billing");
	const [keyInput, setKeyInput] = useState("");
	const [whInput, setWhInput] = useState("");
	const [currency, setCurrency] = useState("EUR");
	const [days, setDays] = useState("14");
	useEffect(() => {
		setCurrency(settings.value("default_currency", "EUR"));
		setDays(settings.value("days_until_due", "14"));
	}, [settings.settings]);
	const save = async () => {
		if (await settings.save([
			{
				key: "stripe_secret_key",
				secret: true,
				value: keyInput.trim()
			},
			{
				key: "stripe_webhook_secret",
				secret: true,
				value: whInput.trim()
			},
			{
				key: "default_currency",
				value: currency.trim().toUpperCase()
			},
			{
				key: "days_until_due",
				value: days.trim()
			}
		])) {
			setKeyInput("");
			setWhInput("");
		}
	};
	if (!settings.loaded) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	return /* @__PURE__ */ jsxs("div", {
		className: "billing-settings space-y-4",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "text-sm opacity-70",
				children: "Nur nötig, wenn dieses Modul ein eigenes Stripe-Konto nutzen soll. Ohne eigenen Schlüssel gilt das zentrale Konto unter Einstellungen → Zahlungen (Stripe); dort stehen auch alle Webhook-Adressen."
			}),
			/* @__PURE__ */ jsx(SecretField, {
				label: "Stripe Secret Key, optional",
				setting: settings.get("stripe_secret_key"),
				value: keyInput,
				onChange: setKeyInput,
				placeholder: "sk_… (leer = behalten)"
			}),
			/* @__PURE__ */ jsx(SecretField, {
				label: "Webhook Secret",
				setting: settings.get("stripe_webhook_secret"),
				value: whInput,
				onChange: setWhInput,
				placeholder: "whsec_… (leer = behalten)"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [/* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Standard-Währung"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "text",
						maxLength: 3,
						value: currency,
						onChange: (e) => setCurrency(e.target.value),
						placeholder: "EUR"
					})]
				}), /* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Zahlungsziel (Tage)"
					}), /* @__PURE__ */ jsx("input", {
						className: "field-boxed",
						type: "number",
						min: "0",
						value: days,
						onChange: (e) => setDays(e.target.value),
						placeholder: "14"
					})]
				})]
			}),
			/* @__PURE__ */ jsx(Alert, { children: settings.error }),
			/* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-primary",
				onClick: () => void save(),
				disabled: settings.busy,
				"aria-busy": settings.busy,
				children: "Speichern"
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-billing/islands/Settings.astro
var $$Settings$3 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="tds-settings-section__body">${renderComponent($$result, "BillingSettings", BillingSettings, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-billing/islands/BillingSettings.tsx",
		"client:component-export": "default"
	})}</div>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-billing/islands/Settings.astro", void 0);
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/AutoReplySettings.tsx
var REPLIES = [
	{
		toggle: "autoreply_on_new",
		text: "autoreply_text_new",
		label: "Neues Ticket bestätigen",
		hint: "Geht an den Absender, sobald aus seiner E-Mail ein Ticket geworden ist."
	},
	{
		toggle: "autoreply_on_reply",
		text: "autoreply_text_reply",
		label: "Antwort auf ein Ticket bestätigen",
		hint: "Höchstens einmal am Tag je Ticket."
	},
	{
		toggle: "autoreply_on_rejected",
		text: "autoreply_text_rejected",
		label: "Absender ohne Berechtigung informieren",
		hint: "Höchstens einmal je Woche und Adresse. Auch Spam bekommt dann eine Antwort, oft an eine erfundene Adresse."
	}
];
var SIGNATURE = "autoreply_signature";
/** The automatic replies to incoming support mail: which ones go out, and their wording. */
function AutoReplySettings() {
	const [toggles, setToggles] = useState({});
	const [reply, setReply] = useState(null);
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);
	useEffect(() => {
		(async () => {
			const [texts, switches] = await Promise.all([apiFetch("/admin/tickets/autoreply").catch(() => null), apiFetch("/admin/ticket-settings").catch(() => null)]);
			if (!texts?.ok || !switches?.ok) {
				setError(describeFailure(texts?.ok ? switches : texts, "Automatische Antworten konnten nicht geladen werden", { adminOnly: true }));
				return;
			}
			setToggles((await switches.json()).settings);
			setReply(await texts.json());
		})();
	}, []);
	if (error) return /* @__PURE__ */ jsx(FormAlert, { message: error });
	if (reply === null) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	const setText = (key, value) => setReply({
		...reply,
		texts: {
			...reply.texts,
			[key]: value
		}
	});
	const save = async () => {
		setBusy(true);
		const responses = await Promise.all([sendJson("/admin/ticket-settings", "PUT", Object.fromEntries(REPLIES.map((r) => [r.toggle, Boolean(toggles[r.toggle])]))).catch(() => null), sendJson("/admin/settings/support-tickets", "PUT", { settings: Object.keys(reply.defaults).map((key) => {
			const text = (reply.texts[key] ?? "").trim();
			return {
				key,
				secret: false,
				value: text === reply.defaults[key] ? "" : text
			};
		}) }).catch(() => null)]);
		setBusy(false);
		const failed = responses.find((res) => !res?.ok);
		if (failed !== void 0) {
			toast.danger(describeFailure(failed, "Speichern fehlgeschlagen"));
			return;
		}
		setReply({
			...reply,
			texts: Object.fromEntries(Object.entries(reply.defaults).map(([key, fallback]) => [key, reply.texts[key]?.trim() || fallback]))
		});
		toast.success("Automatische Antworten gespeichert.");
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack tds-stack--loose",
		children: [
			reply.mailer_configured ? null : /* @__PURE__ */ jsxs(Alert, {
				tone: "warning",
				children: [
					"Es geht noch keine Antwort hinaus: Der E-Mail-Versand ist nicht eingerichtet.",
					" ",
					/* @__PURE__ */ jsx("a", {
						href: "#settings-mail",
						children: "E-Mail-Versand einrichten"
					})
				]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Die Anrede mit dem Namen des Absenders steht immer davor. ",
					/* @__PURE__ */ jsx("code", { children: "{{ticket}}" }),
					" wird zur Ticketnummer. Newsletter, Abwesenheitsnotizen und andere automatische E-Mails bekommen nie eine Antwort."
				]
			}),
			REPLIES.map((item) => /* @__PURE__ */ jsxs("div", {
				className: "tds-stack tds-stack--tight",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "tds-toggle-row",
						children: [/* @__PURE__ */ jsx("span", { children: item.label }), /* @__PURE__ */ jsx("input", {
							type: "checkbox",
							checked: Boolean(toggles[item.toggle]),
							onChange: (e) => setToggles({
								...toggles,
								[item.toggle]: e.target.checked
							})
						})]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "marginalia",
						children: item.hint
					}),
					toggles[item.toggle] ? /* @__PURE__ */ jsx("textarea", {
						className: "field-boxed",
						rows: 5,
						"aria-label": `${item.label}: Text`,
						value: reply.texts[item.text] ?? "",
						onChange: (e) => setText(item.text, e.target.value)
					}) : null
				]
			}, item.toggle)),
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsx("span", {
					className: "text-sm",
					children: "Grußformel"
				}), /* @__PURE__ */ jsx("textarea", {
					className: "field-boxed",
					rows: 3,
					value: reply.texts[SIGNATURE] ?? "",
					onChange: (e) => setText(SIGNATURE, e.target.value)
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				}), /* @__PURE__ */ jsx("span", {
					className: "marginalia",
					children: "Ein leerer Text stellt die Vorgabe wieder her."
				})]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/ImapSettings.tsx
var NS$1 = "/admin/settings/support-tickets";
var STATUS = "/admin/tickets/imap";
var TEST = "/admin/tickets/imap-test";
var POLL = "/admin/tickets/ingest";
/** Coded defaults, mirrored from the API's `ImapConfig`. */
var DEFAULTS = {
	port: "993",
	security: "ssl",
	folder: "INBOX"
};
/**
* *E-Mail-Eingang (IMAP)* — the mailbox the support system reads. What an
* incoming mail becomes is decided in `SenderRights`.
*
* Two reads, because they answer different questions: the settings namespace
* holds what is *stored* (and is what this form edits), while
* `GET /admin/tickets/imap` reports what the ingest actually *uses* — including
* a mailbox that still comes from the host's `IMAP_*`. Showing only the former
* would present an empty form on a host whose ingest works, and the first "fix"
* would overwrite a working mailbox.
*
* The password and the ingest token are secrets: they come back masked and a
* blank field on save keeps the stored value, so neither round-trips through
* the browser.
*
* Two actions sit below the form because saving is neither connecting nor
* fetching: IMAP fails on things no form can validate (wrong port, refused
* login, a folder that does not exist), and the poll is the whole point — on a
* host with no cron, "Jetzt abrufen" is how mail becomes tickets at all until
* an external scheduler calls the token-gated route.
*/
function ImapSettings() {
	const [loaded, setLoaded] = useState(false);
	const [error, setError] = useState(null);
	const [status, setStatus] = useState(null);
	const [host, setHost] = useState("");
	const [port, setPort] = useState(DEFAULTS.port);
	const [security, setSecurity] = useState(DEFAULTS.security);
	const [user, setUser] = useState("");
	const [password, setPassword] = useState("");
	const [passwordState, setPasswordState] = useState(null);
	const [folder, setFolder] = useState(DEFAULTS.folder);
	const [token, setToken] = useState("");
	const [tokenState, setTokenState] = useState(null);
	const [actionError, setActionError] = useState(null);
	const [busy, setBusy] = useState(false);
	const [testing, setTesting] = useState(false);
	const [polling, setPolling] = useState(false);
	const load = async () => {
		try {
			const [settingsRes, statusRes] = await Promise.all([apiFetch(NS$1), apiFetch(STATUS)]);
			if (!settingsRes.ok) {
				setError(settingsRes.status === 401 || settingsRes.status === 403 ? "Nur für Administratoren." : `Einstellungen konnten nicht geladen werden (HTTP ${settingsRes.status}).`);
				setLoaded(true);
				return;
			}
			const data = await settingsRes.json();
			const map = new Map((data.settings ?? []).map((s) => [s.key, s]));
			setHost(map.get("imap_host")?.value ?? "");
			setPort(map.get("imap_port")?.value || DEFAULTS.port);
			setSecurity(map.get("imap_security")?.value || DEFAULTS.security);
			setUser(map.get("imap_user")?.value ?? "");
			setPasswordState(map.get("imap_password") ?? null);
			setFolder(map.get("imap_folder")?.value || DEFAULTS.folder);
			setTokenState(map.get("ingest_token") ?? null);
			setStatus(statusRes.ok ? await statusRes.json() : null);
			setError(null);
		} catch {
			setError("Einstellungen konnten nicht geladen werden, die API ist nicht erreichbar.");
		} finally {
			setLoaded(true);
		}
	};
	useEffect(() => {
		load();
	}, []);
	const save = async () => {
		setBusy(true);
		try {
			const res = await sendJson(NS$1, "PUT", { settings: [
				{
					key: "imap_host",
					secret: false,
					value: host.trim()
				},
				{
					key: "imap_port",
					secret: false,
					value: port.trim()
				},
				{
					key: "imap_security",
					secret: false,
					value: security
				},
				{
					key: "imap_user",
					secret: false,
					value: user.trim()
				},
				{
					key: "imap_password",
					secret: true,
					value: password
				},
				{
					key: "imap_folder",
					secret: false,
					value: folder.trim()
				},
				{
					key: "ingest_token",
					secret: true,
					value: token
				}
			] });
			if (res.ok) {
				setPassword("");
				setToken("");
				toast.success("Gespeichert.");
				load();
			} else toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
		} catch {
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setBusy(false);
		}
	};
	const test = async () => {
		setTesting(true);
		setActionError(null);
		try {
			const res = await apiFetch(TEST);
			const data = await res.json().catch(() => null);
			if (res.ok && data?.ok) toast.success("Verbindung steht.");
			else setActionError(data?.error ? `Verbindung fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Verbindung fehlgeschlagen (HTTP ${res.status}).`);
		} catch {
			setActionError("Verbindung fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setTesting(false);
		}
	};
	const pollNow = async () => {
		setPolling(true);
		setActionError(null);
		try {
			const res = await apiFetch(POLL, { method: "POST" });
			const data = await res.json().catch(() => null);
			if (!res.ok || !data) {
				setActionError(data?.error ? `Abruf fehlgeschlagen (HTTP ${res.status}): ${data.error}` : `Abruf fehlgeschlagen (HTTP ${res.status}).`);
				return;
			}
			if (!data.polled) {
				setActionError(data.mode === "off" ? "Kein Abruf: Die Regel unter „Berechtigungen“ steht auf „Aus“." : "Kein Abruf: Es ist kein Postfach hinterlegt.");
				return;
			}
			toast.success(`${data.processed} Mail(s) gelesen: ${data.created} neu, ${data.appended} angehängt, ${data.skipped} übersprungen.`);
			window.dispatchEvent(new CustomEvent("tds:notification"));
		} catch {
			setActionError("Abruf fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setPolling(false);
		}
	};
	const secretHint = (s, verb) => s?.configured ? `hinterlegt (…${s.last4 ?? "????"})` : verb;
	const sourceLabel = () => {
		if (!status) return {
			text: "Status unbekannt",
			variant: "warning"
		};
		if (!status.configured) return {
			text: "Kein Postfach eingerichtet",
			variant: "danger"
		};
		if (!status.polling) return {
			text: "Postfach eingerichtet, Annahme aus",
			variant: "warning"
		};
		return status.source === "env" ? {
			text: "Aktiv über IMAP_* aus der .env des Hosts",
			variant: "warning"
		} : {
			text: "Aktiv über diese Einstellungen",
			variant: "success"
		};
	};
	if (!loaded) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	const state = sourceLabel();
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			/* @__PURE__ */ jsxs("p", {
				className: "tds-row",
				children: [/* @__PURE__ */ jsx("span", {
					className: `status-pill status-pill--${state.variant}`,
					children: state.text
				}), status?.configured ? /* @__PURE__ */ jsxs("span", {
					className: "marginalia",
					children: [
						status.user,
						" @ ",
						status.host,
						":",
						status.port,
						" (",
						status.folder,
						")"
					]
				}) : null]
			}),
			status?.source === "env" ? /* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Der Abruf läuft derzeit über ",
					/* @__PURE__ */ jsx("code", { children: "IMAP_*" }),
					" aus der ",
					/* @__PURE__ */ jsx("code", { children: ".env" }),
					" des Hosts. Sobald hier ein Postfach eingetragen und gespeichert ist, gilt diese Einstellung, die",
					" ",
					/* @__PURE__ */ jsx("code", { children: ".env" }),
					" bleibt nur noch Rückfallebene."
				]
			}) : null,
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "IMAP-Server"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: host,
							onChange: (e) => setHost(e.target.value),
							placeholder: "imap.example.net",
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Port"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "number",
							min: "1",
							max: "65535",
							value: port,
							onChange: (e) => setPort(e.target.value),
							placeholder: DEFAULTS.port
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Verschlüsselung"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: security,
							onChange: (e) => setSecurity(e.target.value),
							children: [
								/* @__PURE__ */ jsx("option", {
									value: "ssl",
									children: "SSL/TLS (Port 993)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "tls",
									children: "STARTTLS (Port 143)"
								}),
								/* @__PURE__ */ jsx("option", {
									value: "none",
									children: "Keine"
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Ordner"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: folder,
							onChange: (e) => setFolder(e.target.value),
							placeholder: DEFAULTS.folder,
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Benutzername"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: user,
							onChange: (e) => setUser(e.target.value),
							placeholder: "support@example.net",
							autoComplete: "off"
						})]
					}),
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "text-sm",
							children: ["Passwort ", /* @__PURE__ */ jsxs("em", {
								className: "opacity-60",
								children: [
									"(",
									secretHint(passwordState, "nicht hinterlegt"),
									")"
								]
							})]
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "password",
							value: password,
							onChange: (e) => setPassword(e.target.value),
							placeholder: "leer = bestehendes Passwort behalten",
							autoComplete: "new-password"
						})]
					})
				]
			}),
			/* @__PURE__ */ jsxs("label", {
				className: "block",
				children: [/* @__PURE__ */ jsxs("span", {
					className: "text-sm",
					children: ["Ingest-Token ", /* @__PURE__ */ jsxs("em", {
						className: "opacity-60",
						children: [
							"(",
							secretHint(tokenState, "nicht gesetzt"),
							")"
						]
					})]
				}), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					value: token,
					onChange: (e) => setToken(e.target.value),
					placeholder: "leer = bestehendes Token behalten",
					autoComplete: "off"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Nur nötig, wenn ein externer Zeitplan (z. B. ein Cron-Dienst) den Abruf regelmäßig anstoßen soll: ",
					/* @__PURE__ */ jsx("code", { children: "POST /tickets/ingest?token=…" }),
					". Ohne Token ist diese Route abgeschaltet; „Jetzt abrufen\" unten funktioniert davon unabhängig. Dasselbe Token schützt den Kontaktformular-Eingang."
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Speichern"
				})
			}),
			/* @__PURE__ */ jsx("hr", {}),
			/* @__PURE__ */ jsx(FormAlert, { message: actionError }),
			/* @__PURE__ */ jsxs("div", {
				className: "tds-toolbar",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: () => void test(),
					disabled: testing || !status?.configured,
					children: testing ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Verbindung testen"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-ghost",
					onClick: () => void pollNow(),
					disabled: polling || !status?.configured,
					children: polling ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Jetzt abrufen"
				})]
			}),
			/* @__PURE__ */ jsxs("p", {
				className: "marginalia",
				children: [
					"Beide Aktionen verwenden die ",
					/* @__PURE__ */ jsx("strong", { children: "gespeicherte" }),
					" Konfiguration, vorher speichern. Abgerufen werden ungelesene Mails (max. 50 je Durchgang); verarbeitete Mails werden als gelesen markiert."
				]
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/NotificationSettings.tsx
var LABELS = {
	notify_admin_on_new: "Admin bei neuem Ticket benachrichtigen",
	notify_customer_on_status: "Kunde bei Statusänderung benachrichtigen",
	notify_customer_on_reply: "Kunde bei Antwort benachrichtigen"
};
/**
* Admin notification toggles (checkpoint-4). Reads/writes
* /admin/ticket-settings. Emails also require the core Mailer (MAIL_DSN) + a
* recipient, so a toggle on with no SMTP simply no-ops.
*/
function NotificationSettings() {
	const [toggles, setToggles] = useState(null);
	const [saving, setSaving] = useState(false);
	useEffect(() => {
		apiFetch("/admin/ticket-settings").then((r) => r.ok ? r.json() : { settings: {} }).then((d) => setToggles(d.settings ?? {})).catch(() => setToggles({}));
	}, []);
	/**
	* The toggle flips optimistically, so the response MUST be checked: this
	* used to `await` the PUT and discard it, which meant a 403 or a 500 left
	* the checkbox showing a setting that was never stored. On failure the
	* optimistic flip is rolled back and the reason is toasted.
	*/
	const save = async (next) => {
		const previous = toggles;
		setToggles(next);
		setSaving(true);
		try {
			const own = Object.fromEntries(Object.keys(LABELS).map((key) => [key, Boolean(next[key])]));
			const res = await sendJson("/admin/ticket-settings", "PUT", own);
			if (res.ok) toast.success("Benachrichtigungen gespeichert.");
			else {
				setToggles(previous);
				toast.danger(`Speichern fehlgeschlagen (HTTP ${res.status}).`);
			}
		} catch {
			setToggles(previous);
			toast.danger("Speichern fehlgeschlagen, die API ist nicht erreichbar.");
		} finally {
			setSaving(false);
		}
	};
	if (toggles === null) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	return /* @__PURE__ */ jsx("fieldset", {
		className: "ticket-settings",
		disabled: saving,
		children: Object.keys(LABELS).map((key) => /* @__PURE__ */ jsxs("label", {
			className: "tds-toggle-row",
			children: [/* @__PURE__ */ jsx("span", { children: LABELS[key] }), /* @__PURE__ */ jsx("input", {
				type: "checkbox",
				checked: Boolean(toggles[key]),
				onChange: (e) => save({
					...toggles,
					[key]: e.target.checked
				})
			})]
		}, key))
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/SenderRights.tsx
var NS = "/admin/settings/support-tickets";
var SENDERS = "/admin/tickets/senders";
/** What an email without a ticket becomes. Mirrors the API's `ImapConfig` modes. */
var RULES = [
	{
		value: "off",
		label: "Aus",
		hint: "Das Postfach wird nicht abgerufen."
	},
	{
		value: "reply",
		label: "Nur Antworten auf bestehende Tickets",
		hint: "Antworten landen am passenden Ticket. Andere E-Mails werden verworfen, auch die der unten eingetragenen Absender."
	},
	{
		value: "allowlist",
		label: "Neue Tickets nur von berechtigten Absendern",
		hint: "Personen und Firmen aus der Liste unten dürfen per E-Mail ein Ticket erstellen."
	},
	{
		value: "all",
		label: "Neue Tickets von allen Absendern",
		hint: "Jede E-Mail wird zu einem Ticket, auch Spam. Nur für ein Postfach geeignet, das ausschließlich Support-Mails empfängt."
	}
];
/** Who may open a ticket by email: the rule, and the people and companies it names. */
function SenderRights() {
	const [mode, setMode] = useState(null);
	const [error, setError] = useState(null);
	const [allowlist, setAllowlist] = useState("");
	const [matchCompany, setMatchCompany] = useState(true);
	const [savedMode, setSavedMode] = useState("reply");
	const [busy, setBusy] = useState(false);
	const load = async () => {
		const res = await apiFetch(NS).catch(() => null);
		if (!res?.ok) {
			setError(describeFailure(res, "Regel konnte nicht geladen werden", { adminOnly: true }));
			return;
		}
		const { settings = [] } = await res.json();
		const stored = new Map(settings.map((s) => [s.key, s.value ?? ""]));
		const current = stored.get("ingest_mode") || "reply";
		setMode(current);
		setSavedMode(current);
		setAllowlist(stored.get("ingest_allowlist") ?? "");
		setMatchCompany(stored.get("ingest_match_company") !== "0");
		setError(null);
	};
	useEffect(() => {
		load();
	}, []);
	const save = async (nextMode) => {
		setBusy(true);
		const res = await sendJson(NS, "PUT", { settings: [
			{
				key: "ingest_mode",
				secret: false,
				value: nextMode
			},
			{
				key: "ingest_allowlist",
				secret: false,
				value: allowlist.trim()
			},
			{
				key: "ingest_match_company",
				secret: false,
				value: matchCompany ? "1" : "0"
			}
		] }).catch(() => null);
		setBusy(false);
		if (!res?.ok) {
			toast.danger(describeFailure(res, "Speichern fehlgeschlagen"));
			return;
		}
		setMode(nextMode);
		setSavedMode(nextMode);
		toast.success("Regel gespeichert.");
	};
	if (error) return /* @__PURE__ */ jsx(FormAlert, { message: error });
	if (mode === null) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack tds-stack--loose",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "tds-stack",
			children: [
				/* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [/* @__PURE__ */ jsx("span", {
						className: "text-sm",
						children: "Regel"
					}), /* @__PURE__ */ jsx("select", {
						className: "field-boxed",
						value: mode,
						onChange: (e) => setMode(e.target.value),
						children: RULES.map((rule) => /* @__PURE__ */ jsx("option", {
							value: rule.value,
							children: rule.label
						}, rule.value))
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "marginalia",
					children: RULES.find((rule) => rule.value === mode)?.hint
				}),
				mode === "allowlist" && allowlist !== "" ? /* @__PURE__ */ jsxs("label", {
					className: "block",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Weitere Adressen und Domains"
						}),
						/* @__PURE__ */ jsx("textarea", {
							className: "field-boxed",
							rows: 3,
							value: allowlist,
							onChange: (e) => setAllowlist(e.target.value)
						}),
						/* @__PURE__ */ jsx("span", {
							className: "marginalia",
							children: "Aus der bisherigen Liste, eine je Zeile. Sie gelten weiter; neue Absender gehören in die Liste unten."
						})
					]
				}) : null,
				/* @__PURE__ */ jsxs("label", {
					className: "tds-toggle-row",
					children: [/* @__PURE__ */ jsx("span", { children: "Absender anhand der Firmenadresse zuordnen" }), /* @__PURE__ */ jsx("input", {
						type: "checkbox",
						checked: matchCompany,
						onChange: (e) => setMatchCompany(e.target.checked)
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "marginalia",
					children: "Schreibt jemand von der Adresse, die im Firmenverzeichnis steht, sieht die Firma das Ticket in ihrem Portal."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "tds-toolbar",
					children: /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-primary",
						onClick: () => void save(mode),
						disabled: busy,
						children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Regel speichern"
					})
				})
			]
		}), /* @__PURE__ */ jsx(Senders, {
			inactive: savedMode === "reply" || savedMode === "off",
			activating: busy,
			onActivate: () => void save("allowlist")
		})]
	});
}
function Senders({ inactive, activating, onActivate }) {
	const [senders, setSenders] = useState(null);
	const [error, setError] = useState(null);
	const [removing, setRemoving] = useState(null);
	const [busy, setBusy] = useState(false);
	const load = async () => {
		const res = await apiFetch(SENDERS).catch(() => null);
		if (!res?.ok) {
			setError(describeFailure(res, "Absender konnten nicht geladen werden", { adminOnly: true }));
			return;
		}
		setSenders((await res.json()).senders);
		setError(null);
	};
	useEffect(() => {
		load();
	}, []);
	const remove = async () => {
		if (!removing) return;
		setBusy(true);
		const res = await apiFetch(`${SENDERS}/${removing.id}`, { method: "DELETE" }).catch(() => null);
		setBusy(false);
		setRemoving(null);
		if (!res?.ok) {
			toast.danger(describeFailure(res, "Entziehen fehlgeschlagen"));
			return;
		}
		toast.success("Recht entzogen.");
		await load();
	};
	return /* @__PURE__ */ jsxs("section", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("h3", { children: "Berechtigte Personen und Firmen" }),
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			inactive && senders && senders.length > 0 ? /* @__PURE__ */ jsx(Alert, {
				tone: "warning",
				children: /* @__PURE__ */ jsxs("div", {
					className: "tds-row tds-row--between",
					children: [/* @__PURE__ */ jsx("span", { children: "Die Liste wirkt noch nicht: Die gespeicherte Regel lässt keine neuen Tickets per E-Mail zu." }), /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						onClick: onActivate,
						disabled: activating,
						children: "Berechtigte zulassen"
					})]
				})
			}) : null,
			senders === null && !error ? /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) }) : null,
			senders?.length === 0 ? /* @__PURE__ */ jsx("p", {
				className: "tds-empty",
				children: "Noch niemand eingetragen."
			}) : null,
			senders && senders.length > 0 ? /* @__PURE__ */ jsx("ul", {
				className: "tds-list",
				children: senders.map((sender) => /* @__PURE__ */ jsxs("li", {
					className: "tds-list__row",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "tds-stack tds-stack--tight",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "tds-row",
							children: [/* @__PURE__ */ jsx("strong", { children: senderTitle(sender) }), /* @__PURE__ */ jsx("span", {
								className: "chip chip--neutral",
								children: sender.kind === "company" ? "Firma" : "Person"
							})]
						}), /* @__PURE__ */ jsx("span", {
							className: "marginalia",
							children: senderFacts(sender)
						})]
					}), /* @__PURE__ */ jsx("button", {
						type: "button",
						className: "btn btn-ghost",
						"aria-label": `${senderTitle(sender)}: Recht entziehen`,
						onClick: () => setRemoving(sender),
						children: "Entziehen"
					})]
				}, sender.id))
			}) : null,
			/* @__PURE__ */ jsx(AddSender, { onAdded: load }),
			/* @__PURE__ */ jsx(ConfirmDialog, {
				open: removing !== null,
				title: removing ? `${senderTitle(removing)}: Recht entziehen?` : "",
				message: "Neue E-Mails dieses Absenders erstellen dann kein Ticket mehr. Bestehende Tickets bleiben.",
				confirmLabel: "Entziehen",
				busy,
				onConfirm: () => void remove(),
				onCancel: () => setRemoving(null)
			})
		]
	});
}
var companyLabel = (sender) => sender.company_name ?? `Firma ${sender.company_id}`;
var senderTitle = (sender) => sender.kind === "company" ? companyLabel(sender) : sender.name ?? sender.address;
/** What the sender is recognised by, and where the tickets go. */
function senderFacts(sender) {
	if (sender.kind === "person") return [sender.name ? sender.address : null, sender.company_id ? `Tickets für ${companyLabel(sender)}` : "ohne Firma"].filter(Boolean).join(" · ");
	const known = [sender.company_email, sender.address ? `alle Adressen @${sender.address}` : null].filter(Boolean);
	return known.length > 0 ? known.join(" · ") : "Keine Adresse im Firmenverzeichnis: Diese Firma wird noch nicht erkannt.";
}
function AddSender({ onAdded }) {
	const [kind, setKind] = useState("person");
	const [address, setAddress] = useState("");
	const [name, setName] = useState("");
	const [companyId, setCompanyId] = useState("");
	/** null: the company directory is not installed or did not answer. */
	const [companies, setCompanies] = useState(null);
	const [error, setError] = useState(null);
	const [busy, setBusy] = useState(false);
	useEffect(() => {
		apiFetch("/admin/companies").then(async (res) => res.ok ? (await res.json()).companies ?? null : null).then(setCompanies).catch(() => setCompanies(null));
	}, []);
	const add = async (event) => {
		event.preventDefault();
		setBusy(true);
		const res = await sendJson(SENDERS, "POST", {
			kind,
			address: address.trim(),
			name: kind === "person" ? name.trim() : "",
			company_id: companyId === "" ? null : Number(companyId)
		}).catch(() => null);
		setBusy(false);
		if (!res?.ok) {
			setError(await describeFailureFrom(res, "Eintragen fehlgeschlagen"));
			return;
		}
		setError(null);
		setAddress("");
		setName("");
		setCompanyId("");
		toast.success("Absender eingetragen.");
		await onAdded();
	};
	return /* @__PURE__ */ jsxs("form", {
		className: "tds-card tds-stack",
		onSubmit: (event) => void add(event),
		children: [
			/* @__PURE__ */ jsx("h4", { children: "Absender eintragen" }),
			/* @__PURE__ */ jsx(FormAlert, { message: error }),
			/* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
				children: [
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Art"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: kind,
							onChange: (e) => setKind(e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "person",
								children: "Person"
							}), /* @__PURE__ */ jsx("option", {
								value: "company",
								disabled: companies === null,
								children: "Firma"
							})]
						})]
					}),
					companies !== null ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: kind === "company" ? "Firma" : "Firma (optional)"
						}), /* @__PURE__ */ jsxs("select", {
							className: "field-boxed",
							value: companyId,
							required: kind === "company",
							onChange: (e) => setCompanyId(e.target.value),
							children: [/* @__PURE__ */ jsx("option", {
								value: "",
								children: kind === "company" ? "Bitte wählen" : "Keine"
							}), companies.map((company) => /* @__PURE__ */ jsx("option", {
								value: company.id,
								children: company.name
							}, company.id))]
						})]
					}) : null,
					/* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: kind === "company" ? "Domain (optional)" : "E-Mail-Adresse"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: kind === "company" ? "text" : "email",
							value: address,
							required: kind === "person",
							placeholder: kind === "company" ? "firma.de" : "name@firma.de",
							autoComplete: "off",
							onChange: (e) => setAddress(e.target.value)
						})]
					}),
					kind === "person" ? /* @__PURE__ */ jsxs("label", {
						className: "block",
						children: [/* @__PURE__ */ jsx("span", {
							className: "text-sm",
							children: "Name (optional)"
						}), /* @__PURE__ */ jsx("input", {
							className: "field-boxed",
							type: "text",
							value: name,
							autoComplete: "off",
							onChange: (e) => setName(e.target.value)
						})]
					}) : null
				]
			}),
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: kind === "company" ? "Eine Firma wird an ihrer Adresse aus dem Firmenverzeichnis erkannt. Mit Domain gilt das Recht für alle Adressen der Firma. Die Firma sieht diese Tickets in ihrem Portal." : "Mit Firma sieht die ganze Firma die Tickets dieser Person in ihrem Portal."
			}),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "submit",
					className: "btn btn-primary",
					disabled: busy,
					children: busy ? /* @__PURE__ */ jsx(Spinner, { size: "sm" }) : "Eintragen"
				})
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/TicketSettingsTabs.tsx
var TABS = [
	["mailbox", "Postfach"],
	["senders", "Berechtigungen"],
	["replies", "Automatische Antworten"],
	["notifications", "Benachrichtigungen"]
];
var PANELS = {
	mailbox: ImapSettings,
	senders: SenderRights,
	replies: AutoReplySettings,
	notifications: NotificationSettings
};
/**
* The ticket settings, one subject per tab. A tab loads when it is first opened
* and then stays mounted, so an unsaved form survives a look at another tab.
*/
function TicketSettingsTabs() {
	const [tab, setTab] = useState("mailbox");
	const [opened, setOpened] = useState(/* @__PURE__ */ new Set(["mailbox"]));
	const open = (id) => {
		setTab(id);
		setOpened((seen) => new Set(seen).add(id));
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [/* @__PURE__ */ jsx(Tabs, {
			tabs: TABS,
			value: tab,
			onChange: open,
			label: "Ticket-Einstellungen",
			idPrefix: "ticket-settings"
		}), TABS.map(([id]) => {
			const Panel = PANELS[id];
			return /* @__PURE__ */ jsx(TabPanel, {
				idPrefix: "ticket-settings",
				id,
				active: id === tab,
				children: opened.has(id) ? /* @__PURE__ */ jsx(Panel, {}) : null
			}, id);
		})]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/Settings.astro
var $$Settings$2 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="tds-settings-section__body">${renderComponent($$result, "TicketSettingsTabs", TicketSettingsTabs, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/TicketSettingsTabs.tsx",
		"client:component-export": "default"
	})}</div>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-support-tickets/islands/Settings.astro", void 0);
// node_modules/@tracht-digital-labs/tds-ext-shop/islands/ShopSettings.tsx
/**
* TDShop settings — the Amazon Product Advertising credentials.
*
* Persisted in the core's runtime settings store (admin-only), so they live in
* the database rather than in `.env` and can be changed without a deploy.
* Secrets come back **masked** (`configured` + `last4`) and a blank secret on
* save keeps the stored value — the raw key never round-trips to the browser.
*
* The module reads them DB-first with an env fallback, and treats all three of
* key/secret/tag as one unit: with any of them missing the sync is simply off,
* rather than half-configured and failing every call with a signature error
* that reads like a code bug.
*/
function ShopSettings() {
	const settings = useRuntimeSettings("shop");
	const [rebuilding, setRebuilding] = useState(false);
	const [cacheUrl, setCacheUrl] = useState("https://shop.tracht-digital.de");
	const [cacheToken, setCacheToken] = useState("");
	const [accessInput, setAccessInput] = useState("");
	const [secretInput, setSecretInput] = useState("");
	const [partnerTag, setPartnerTag] = useState("");
	const [marketplace, setMarketplace] = useState("www.amazon.de");
	const [stripeKeyInput, setStripeKeyInput] = useState("");
	const [stripeHookInput, setStripeHookInput] = useState("");
	const [ppClientId, setPpClientId] = useState("");
	const [ppSecretInput, setPpSecretInput] = useState("");
	const [ppWebhookId, setPpWebhookId] = useState("");
	const [ppSandbox, setPpSandbox] = useState(false);
	const [weroPsp, setWeroPsp] = useState("");
	const [weroKeyInput, setWeroKeyInput] = useState("");
	const [weroHookInput, setWeroHookInput] = useState("");
	const [shipFlat, setShipFlat] = useState("");
	const [shipFreeFrom, setShipFreeFrom] = useState("");
	useEffect(() => {
		const get = (key) => settings.get(key)?.value;
		setCacheUrl(get("cache_url") ?? "https://shop.tracht-digital.de");
		setPartnerTag(get("amazon_partner_tag") ?? "");
		setMarketplace(get("amazon_marketplace") ?? "www.amazon.de");
		setPpClientId(get("paypal_client_id") ?? "");
		setPpWebhookId(get("paypal_webhook_id") ?? "");
		setPpSandbox((get("paypal_sandbox") ?? "") !== "");
		setWeroPsp(get("wero_psp") ?? "");
		setShipFlat(get("shipping_flat_cents") ?? "");
		setShipFreeFrom(get("shipping_free_from_cents") ?? "");
	}, [settings.settings]);
	const save = async () => {
		if (!await settings.save([
			{
				key: "cache_url",
				value: cacheUrl.trim()
			},
			{
				key: "cache_token",
				secret: true,
				value: cacheToken.trim()
			},
			{
				key: "amazon_access_key",
				secret: true,
				value: accessInput.trim()
			},
			{
				key: "amazon_secret_key",
				secret: true,
				value: secretInput.trim()
			},
			{
				key: "amazon_partner_tag",
				value: partnerTag.trim()
			},
			{
				key: "amazon_marketplace",
				value: marketplace.trim()
			},
			{
				key: "stripe_secret_key",
				secret: true,
				value: stripeKeyInput.trim()
			},
			{
				key: "stripe_webhook_secret",
				secret: true,
				value: stripeHookInput.trim()
			},
			{
				key: "paypal_client_id",
				value: ppClientId.trim()
			},
			{
				key: "paypal_secret",
				secret: true,
				value: ppSecretInput.trim()
			},
			{
				key: "paypal_webhook_id",
				value: ppWebhookId.trim()
			},
			{
				key: "paypal_sandbox",
				value: ppSandbox ? "1" : ""
			},
			{
				key: "wero_psp",
				value: weroPsp.trim()
			},
			{
				key: "wero_api_key",
				secret: true,
				value: weroKeyInput.trim()
			},
			{
				key: "wero_webhook_secret",
				secret: true,
				value: weroHookInput.trim()
			},
			{
				key: "shipping_flat_cents",
				value: shipFlat.trim()
			},
			{
				key: "shipping_free_from_cents",
				value: shipFreeFrom.trim()
			}
		])) return;
		setAccessInput("");
		setCacheToken("");
		setSecretInput("");
		setStripeKeyInput("");
		setStripeHookInput("");
		setPpSecretInput("");
		setWeroKeyInput("");
		setWeroHookInput("");
	};
	if (!settings.loaded) return /* @__PURE__ */ jsx(Spinner, {});
	return /* @__PURE__ */ jsxs(Fragment$1, { children: [
		/* @__PURE__ */ jsx(Alert, { children: settings.error }),
		/* @__PURE__ */ jsx("h3", { children: "Öffentlichen Shop aktualisieren" }),
		/* @__PURE__ */ jsx("p", { children: "Freigaben aktualisieren den Seiten-Cache automatisch. Das Token muss mit TDS_CACHE_TOKEN auf dem Shop-Host übereinstimmen. Angaben zuerst speichern." }),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Shop-Adresse", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				type: "url",
				value: cacheUrl,
				onChange: (e) => setCacheUrl(e.target.value)
			})] }), /* @__PURE__ */ jsxs("label", { children: [
				"Cache-Token ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("cache_token")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: cacheToken,
					onChange: (e) => setCacheToken(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] })]
		}),
		/* @__PURE__ */ jsx("button", {
			className: "btn btn-ghost",
			type: "button",
			disabled: settings.busy || rebuilding,
			"aria-busy": rebuilding,
			onClick: async () => {
				setRebuilding(true);
				try {
					const res = await apiFetch("/shop/cache/rebuild", { method: "POST" });
					const report = await res.json();
					if (res.ok && report.cached) toast.success("Öffentlicher Shop aktualisiert.");
					else toast.warning(report.cache_status === "not_configured" ? "Bitte Shop-Adresse und Cache-Token konfigurieren und speichern." : "Seiten-Cache konnte nicht vollständig aktualisiert werden. Bitte Verbindung und Token prüfen.");
				} catch {
					toast.danger("Keine Verbindung zur API.");
				} finally {
					setRebuilding(false);
				}
			},
			children: "Seiten-Cache neu aufbauen"
		}),
		/* @__PURE__ */ jsx(Alert, {
			tone: "info",
			children: "Ohne diese drei Angaben ist der Angebotsabgleich aus. Der Katalog funktioniert trotzdem: Affiliate-Links sind nicht die API. Nur Preise verschwinden dann nach 24 Stunden von selbst aus der Anzeige, weil sie laut Lizenz nicht länger gezeigt werden dürfen."
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: [
				"Access Key ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("amazon_access_key")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: accessInput,
					onChange: (e) => setAccessInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] }), /* @__PURE__ */ jsxs("label", { children: [
				"Secret Key ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("amazon_secret_key")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: secretInput,
					onChange: (e) => setSecretInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] })]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Partner-Tag", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				value: partnerTag,
				onChange: (e) => setPartnerTag(e.target.value),
				placeholder: "tds-21"
			})] }), /* @__PURE__ */ jsxs("label", { children: ["Marktplatz", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				value: marketplace,
				onChange: (e) => setMarketplace(e.target.value)
			})] })]
		}),
		/* @__PURE__ */ jsx("h3", { children: "Stripe" }),
		/* @__PURE__ */ jsxs(Alert, {
			tone: "info",
			children: [
				"Für den Verkauf eigener Leistungen. Der Secret Key ist nur nötig, wenn der Shop ein eigenes Stripe-Konto nutzen soll, sonst gilt das zentrale Konto unter Einstellungen → Zahlungen (Stripe). Das Webhook-Secret ist kein Nice-to-have: fehlt es, weist der Webhook ",
				/* @__PURE__ */ jsx("strong", { children: "jede" }),
				" ",
				"Anfrage ab, statt irgendeinen POST als Zahlung zu akzeptieren."
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: [
				"Secret Key, optional ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("stripe_secret_key")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: stripeKeyInput,
					onChange: (e) => setStripeKeyInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] }), /* @__PURE__ */ jsxs("label", { children: [
				"Webhook-Secret ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("stripe_webhook_secret")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: stripeHookInput,
					onChange: (e) => setStripeHookInput(e.target.value),
					placeholder: "whsec_…"
				})
			] })]
		}),
		/* @__PURE__ */ jsx("h3", { children: "PayPal" }),
		/* @__PURE__ */ jsxs(Alert, {
			tone: "info",
			children: [
				"Direkt über Orders v2, nicht über einen zweiten Dienstleister. Die Webhook-ID gehört zu den Zugangsdaten und ist keine Formalität: ohne sie lässt sich ein Ereignis nicht prüfen, und eine Zahlungsart, die eine Zahlung starten, aber nie bestätigen kann, wird deshalb gar nicht erst angeboten. Webhook-Adresse:",
				" ",
				/* @__PURE__ */ jsx("code", { children: "/shop/payment/paypal/webhook" })
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Client-ID", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				value: ppClientId,
				onChange: (e) => setPpClientId(e.target.value),
				placeholder: "leer = PayPal aus"
			})] }), /* @__PURE__ */ jsxs("label", { children: [
				"Secret ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("paypal_secret")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: ppSecretInput,
					onChange: (e) => setPpSecretInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] })]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Webhook-ID", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				value: ppWebhookId,
				onChange: (e) => setPpWebhookId(e.target.value),
				placeholder: "WH-…"
			})] }), /* @__PURE__ */ jsxs("label", {
				className: "tds-toggle-row",
				children: [/* @__PURE__ */ jsx("input", {
					type: "checkbox",
					checked: ppSandbox,
					onChange: (e) => setPpSandbox(e.target.checked)
				}), "Sandbox statt Live"]
			})]
		}),
		/* @__PURE__ */ jsx("h3", { children: "Wero" }),
		/* @__PURE__ */ jsxs(Alert, {
			tone: "warning",
			children: [
				"Noch nicht angeschlossen. Wero läuft über einen Zahlungsdienstleister, und solange hier keiner eingetragen ist, erscheint die Zahlungsart in der Kasse überhaupt nicht, sie lässt sich also nicht versehentlich anbieten. Was zum Fertigstellen fehlt, steht in",
				" ",
				/* @__PURE__ */ jsx("code", { children: "docs/wero-adapter.md" }),
				"."
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Dienstleister", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				value: weroPsp,
				onChange: (e) => setWeroPsp(e.target.value),
				placeholder: "leer = Wero aus"
			})] }), /* @__PURE__ */ jsxs("label", { children: [
				"API-Schlüssel ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("wero_api_key")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: weroKeyInput,
					onChange: (e) => setWeroKeyInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] })]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "tds-field-row",
			children: /* @__PURE__ */ jsxs("label", { children: [
				"Webhook-Secret ",
				/* @__PURE__ */ jsxs("em", { children: [
					"(",
					secretHint(settings.get("wero_webhook_secret")),
					")"
				] }),
				/* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "password",
					autoComplete: "off",
					value: weroHookInput,
					onChange: (e) => setWeroHookInput(e.target.value),
					placeholder: "leer lassen = unverändert"
				})
			] })
		}),
		/* @__PURE__ */ jsx("h3", { children: "Versand" }),
		/* @__PURE__ */ jsxs(Alert, {
			tone: "info",
			children: [
				"Gilt nur für Bestellungen mit körperlicher Ware; ein Warenkorb aus reinen Leistungen wird nie mit Versand belastet und fragt auch keine Lieferanschrift ab. Beträge in ",
				/* @__PURE__ */ jsx("strong", { children: "Cent" }),
				", netto, die Steuer kommt oben drauf, und zwar mit dem Satz der gelieferten Ware, bei gemischten Sätzen anteilig aufgeteilt (Abschn. 3.10 UStAE). 0 als Pauschale heißt versandkostenfrei."
			]
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "tds-field-row",
			children: [/* @__PURE__ */ jsxs("label", { children: ["Pauschale (Cent, netto)", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				inputMode: "numeric",
				value: shipFlat,
				onChange: (e) => setShipFlat(e.target.value),
				placeholder: "495"
			})] }), /* @__PURE__ */ jsxs("label", { children: ["Versandfrei ab (Cent, netto)", /* @__PURE__ */ jsx("input", {
				className: "field-boxed",
				inputMode: "numeric",
				value: shipFreeFrom,
				onChange: (e) => setShipFreeFrom(e.target.value),
				placeholder: "0 = keine Grenze"
			})] })]
		}),
		/* @__PURE__ */ jsx("div", {
			className: "tds-toolbar",
			children: /* @__PURE__ */ jsx("button", {
				type: "button",
				className: "btn btn-primary",
				onClick: () => void save(),
				disabled: settings.busy,
				"aria-busy": settings.busy,
				children: "Speichern"
			})
		})
	] });
}
// node_modules/@tracht-digital-labs/tds-ext-shop/islands/Settings.astro
var $$Settings$1 = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="tds-settings-section__body">${renderComponent($$result, "ShopSettings", ShopSettings, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-shop/islands/ShopSettings.tsx",
		"client:component-export": "default"
	})}</div>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-shop/islands/Settings.astro", void 0);
// node_modules/@tracht-digital-labs/tds-ext-referrals/islands/ReferralsSettings.tsx
var FIELDS = [
	{
		key: "default_rate_percent",
		label: "Standard-Provision (% vom Netto)",
		placeholder: "10",
		inputMode: "decimal"
	},
	{
		key: "hold_days",
		label: "Wartefrist nach Zahlung (Tage)",
		placeholder: "21",
		inputMode: "numeric"
	},
	{
		key: "link_days",
		label: "Gültigkeit eines Empfehlungslinks (Tage)",
		placeholder: "30",
		inputMode: "numeric"
	},
	{
		key: "link_base",
		label: "Ziel des Empfehlungslinks",
		placeholder: "https://shop.tracht-digital.de/",
		inputMode: "url"
	},
	{
		key: "terms_url",
		label: "Adresse der Partnerbedingungen",
		placeholder: "https://…",
		inputMode: "url"
	}
];
/** The programme's terms, in the core settings store (admin only). Empty = default. */
function ReferralsSettings() {
	const settings = useRuntimeSettings("referrals");
	const [values, setValues] = useState({});
	useEffect(() => {
		setValues(Object.fromEntries(FIELDS.map((f) => [f.key, settings.get(f.key)?.value ?? ""])));
	}, [settings.settings]);
	const save = () => settings.save(FIELDS.map((f) => ({
		key: f.key,
		value: (values[f.key] ?? "").trim()
	})));
	if (!settings.loaded) return /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx(Spinner, {}) });
	return /* @__PURE__ */ jsxs("div", {
		className: "tds-stack",
		children: [
			/* @__PURE__ */ jsx("p", {
				className: "marginalia",
				children: "Gilt für neue Vermittlungen. Bereits erfasste behalten ihren Satz. Leere Felder nehmen den angezeigten Standardwert."
			}),
			FIELDS.map((f) => /* @__PURE__ */ jsxs("label", {
				className: "tds-field-row",
				children: [/* @__PURE__ */ jsx("span", { children: f.label }), /* @__PURE__ */ jsx("input", {
					className: "field-boxed",
					type: "text",
					inputMode: f.inputMode,
					value: values[f.key] ?? "",
					placeholder: f.placeholder,
					onChange: (e) => setValues({
						...values,
						[f.key]: e.target.value
					})
				})]
			}, f.key)),
			/* @__PURE__ */ jsx(Alert, { children: settings.error }),
			/* @__PURE__ */ jsx("div", {
				className: "tds-toolbar",
				children: /* @__PURE__ */ jsx("button", {
					type: "button",
					className: "btn btn-primary",
					onClick: () => void save(),
					disabled: settings.busy,
					"aria-busy": settings.busy,
					children: "Speichern"
				})
			})
		]
	});
}
// node_modules/@tracht-digital-labs/tds-ext-referrals/islands/Settings.astro
var $$Settings = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div class="tds-settings-section__body">${renderComponent($$result, "ReferralsSettings", ReferralsSettings, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-ext-referrals/islands/ReferralsSettings.tsx",
		"client:component-export": "default"
	})}</div>`;
}, "/node_modules/@tracht-digital-labs/tds-ext-referrals/islands/Settings.astro", void 0);
// \0virtual:frontend-settings
var settings = [
	{
		"id": "billing",
		"label": "Stripe / Rechnungen",
		"island": "@tracht-digital-labs/tds-ext-billing/islands/Settings.astro",
		"order": 10,
		Component: $$Settings$3
	},
	{
		"id": "support-tickets",
		"label": "Support-Tickets",
		"island": "@tracht-digital-labs/tds-ext-support-tickets/islands/Settings.astro",
		"order": 30,
		Component: $$Settings$2
	},
	{
		"id": "shop",
		"label": "TDShop",
		"island": "@tracht-digital-labs/tds-ext-shop/islands/Settings.astro",
		"order": 55,
		Component: $$Settings$1
	},
	{
		"id": "referrals",
		"label": "Empfehlungsprogramm",
		"island": "@tracht-digital-labs/tds-ext-referrals/islands/Settings.astro",
		"order": 60,
		Component: $$Settings
	}
];
// node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/einstellungen.astro
var einstellungen_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Einstellungen,
	file: () => $$file,
	url: () => $$url
});
var $$Einstellungen = createComponent(($$result, $$props, $$slots) => {
	const showAdminSettings = FRONTEND_TARGET === "admin";
	const baseLabel = (id) => BASE_SETTINGS.find((s) => s.id === id)?.label ?? id;
	const groups = groupSections(settingsSections(settings).map((section) => ({
		...section,
		...sectionReveal(section)
	})));
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Einstellungen" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="tds-page"><div class="tds-page__head"><div><p class="tds-page__eyebrow">Konfiguration</p><h1 class="tds-page__title">Einstellungen</h1></div></div><p class="tds-empty" data-settings-empty${addAttribute(settings.length > 0 || showAdminSettings, "hidden")}>Für Ihr Konto gibt es hier nichts einzustellen. Darstellung und Passwort ändern Sie im <a href="/profil" class="link-underline">Profil</a>.</p><div class="settings-layout"><div class="settings-picker" data-settings-picker hidden><label class="tds-field-row"><span>Bereich</span><select class="field-boxed" data-settings-select></select></label></div><nav class="settings-index" aria-label="Einstellungsbereiche" data-settings-index>${groups.map((group) => renderTemplate`<div class="settings-index__group"${addAttribute(group.label, "data-settings-group")}><p class="tds-dropdown__caption"${addAttribute(`settings-group-${group.id}`, "id")}>${group.label}</p><ul${addAttribute(`settings-group-${group.id}`, "aria-labelledby")}>${group.sections.map((section) => renderTemplate`<li${addAttribute(section.revealFor, "data-reveal-for")}${addAttribute(section.permission, "data-reveal-permission")} hidden><a class="settings-index__link"${addAttribute(`#settings-${section.id}`, "href")}${addAttribute(section.id, "data-settings-link")}><span data-settings-name>${section.label}</span></a></li>`)}</ul></div>`)}</nav><div class="settings-list flex flex-col gap-6">${showAdminSettings ? renderTemplate`<section class="tds-settings-section" data-settings-idle id="settings-mail" data-settings="mail" data-reveal-for="platform-admin" hidden><h2 class="tds-settings-section__title">${baseLabel("mail")}</h2>${renderComponent($$result, "MailSettings", MailSettings, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/MailSettings.tsx",
		"client:component-export": "default"
	})}</section>` : null}${showAdminSettings ? renderTemplate`<section class="tds-settings-section" data-settings-idle id="settings-stripe" data-settings="stripe" data-reveal-for="platform-admin" hidden><h2 class="tds-settings-section__title">${baseLabel("stripe")}</h2>${renderComponent($$result, "StripeSettings", StripeSettings, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/StripeSettings.tsx",
		"client:component-export": "default"
	})}</section>` : null}${showAdminSettings ? renderTemplate`${renderComponent($$result, "Fragment", Fragment$2, {}, { "default": ($$result) => renderTemplate`<section class="tds-settings-section" data-settings-idle id="settings-cors" data-settings="cors" data-reveal-for="platform-admin" hidden><h2 class="tds-settings-section__title">${baseLabel("cors")}</h2>${renderComponent($$result, "CorsSettings", CorsSettings, {
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/CorsSettings.tsx",
		"client:component-export": "default"
	})}</section><section class="tds-settings-section" data-settings-idle id="settings-sitemap" data-settings="sitemap" data-reveal-for="platform-admin" hidden><h2 class="tds-settings-section__title">${baseLabel("sitemap")}</h2>${renderComponent($$result, "SitemapSettings", SitemapSettings, {
		"client:visible": true,
		"client:component-hydration": "visible",
		"client:component-path": "/node_modules/@tracht-digital-labs/tds-core-frontend/src/components/SitemapSettings.tsx",
		"client:component-export": "default"
	})}</section>` })}` : null}${settings.map((panel) => {
		const Panel = panel.Component;
		return renderTemplate`<section class="tds-settings-section" data-settings-idle${addAttribute(`settings-${panel.id}`, "id")}${addAttribute(panel.id, "data-settings")}${addAttribute(panel.permission, "data-reveal-permission")}${addAttribute(panel.permission ? void 0 : "platform-admin", "data-reveal-for")} hidden><h2 class="tds-settings-section__title">${panel.label}</h2>${renderComponent($$result, "Panel", Panel, {})}</section>`;
	})}</div></div></section>` })}${renderScript($$result, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/einstellungen.astro?astro&type=script&index=0&lang.ts")}`;
}, "/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/einstellungen.astro", void 0);
var $$file = "/home/runner/work/tds-customer-frontend/tds-customer-frontend/node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/einstellungen.astro";
var $$url = "/einstellungen";
// \0virtual:astro:page:node_modules/@tracht-digital-labs/tds-core-frontend/src/pages/einstellungen@_@astro
var page = () => einstellungen_exports;
export { page };

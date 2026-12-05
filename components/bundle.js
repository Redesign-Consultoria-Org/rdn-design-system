/* @ds-bundle: {"format":4,"namespace":"RDN","components":[{"name":"Logo"},{"name":"Icon"},{"name":"ThemeToggle"},{"name":"Button"},{"name":"IconButton"},{"name":"Badge"},{"name":"Field"},{"name":"Input"},{"name":"Select"},{"name":"Checkbox"},{"name":"Switch"},{"name":"AppShell"},{"name":"Sidebar"},{"name":"Topbar"},{"name":"PageHeader"},{"name":"Tabs"},{"name":"Card"},{"name":"KpiCard"},{"name":"BarChart"},{"name":"DataTable"},{"name":"Alert"},{"name":"LoginScreen"}]} */
(function () {
  "use strict";
  var React = window.React;
  var h = React.createElement;
  var useState = React.useState, useEffect = React.useEffect, useRef = React.useRef, Fragment = React.Fragment;

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) { if (arguments[i]) out.push(arguments[i]); }
    return out.join(" ");
  }
  function omit(obj, keys) {
    var o = {};
    for (var k in obj) { if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) o[k] = obj[k]; }
    return o;
  }

  /* ---------------- Assets (logos) ---------------- */
  var ASSETS = {
    symbol: "/_blob/690ac23d6a746c1c281b63885e39a29d",
    wordmarkLight: "/_blob/b9f75501c628ae4c47c9cec8521e8930",
    wordmarkDark: "/_blob/8fba97935152de2a3320ff5b47d00a3b",
    full: "/_blob/5e03a8da98471fa00eea1185fba389d4",
    submarcas: "/_blob/5d15448e1dee9afaf836ab5f3c250f03"
  };
  function setAssets(map) { for (var k in map) ASSETS[k] = map[k]; }

  /* ---------------- Theme ---------------- */
  var THEME_KEY = "rdn-theme";
  function getTheme() {
    var t = document.documentElement.getAttribute("data-theme");
    return t === "light" ? "light" : "dark";
  }
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    try { window.localStorage.setItem(THEME_KEY, t); } catch (e) { /* sem storage */ }
    try { window.dispatchEvent(new CustomEvent("rdn-theme", { detail: t })); } catch (e) { /* */ }
  }
  function initTheme() {
    var t = "dark";
    try { t = window.localStorage.getItem(THEME_KEY) || "dark"; } catch (e) { /* */ }
    document.documentElement.setAttribute("data-theme", t === "light" ? "light" : "dark");
    return t;
  }
  function useTheme() {
    var s = useState(getTheme()); var theme = s[0], set = s[1];
    useEffect(function () {
      function on() { set(getTheme()); }
      window.addEventListener("rdn-theme", on);
      var mo = new MutationObserver(on);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      return function () { window.removeEventListener("rdn-theme", on); mo.disconnect(); };
    }, []);
    return theme;
  }

  /* ---------------- Icon (Lucide, sempre monocromático) ---------------- */
  function toCamel(k) { return k.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function pascal(name) { return String(name).replace(/(^|[-_ ])([a-z0-9])/g, function (_, __, c) { return c.toUpperCase(); }); }
  function Icon(props) {
    var size = props.size || 20, sw = props.strokeWidth || 1.5;
    var common = { width: size, height: size, className: cx("rdn-icon", props.className), "aria-hidden": props.label ? undefined : true, "aria-label": props.label, role: props.label ? "img" : undefined, style: props.style };
    if (props.as) {
      return h(props.as, Object.assign({ size: size, strokeWidth: sw, color: "currentColor" }, common));
    }
    var lib = window.lucide && window.lucide.icons;
    var node = props.node || (lib && (lib[pascal(props.name)] || lib[props.name]));
    if (!node) return h("span", { className: common.className, style: Object.assign({ width: size, height: size }, props.style) });
    var children = node[0] === "svg" ? node[2] : node;
    return h("svg", Object.assign({ xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round" }, common),
      children.map(function (c, i) {
        var a = {}; for (var k in c[1]) a[toCamel(k)] = c[1][k];
        a.key = i; return h(c[0], a);
      }));
  }
  function ic(icon, size) {
    if (!icon) return null;
    if (typeof icon === "string") return h(Icon, { name: icon, size: size || 16 });
    if (typeof icon === "function" || (typeof icon === "object" && icon.$$typeof && !icon.props)) return h(Icon, { as: icon, size: size || 16 });
    return icon;
  }

  /* ---------------- Logo ---------------- */
  function Logo(props) {
    var variant = props.variant || "lockup";
    var height = props.height || 28;
    var cls = cx("rdn-logo", props.className);
    var style = Object.assign({ height: height, gap: Math.round(height * 0.3) }, props.style);
    var alt = "Redesign";
    if (variant === "symbol") {
      return h("span", { className: cls, style: style }, h("img", { className: "rdn-logo-symbol", src: ASSETS.symbol, alt: alt }));
    }
    if (variant === "full") {
      return h("span", { className: cls, style: style }, h("img", { src: ASSETS.full, alt: alt }));
    }
    var word = [
      h("img", { key: "d", className: "rdn-logo-word rdn-only-dark", src: ASSETS.wordmarkLight, alt: variant === "wordmark" ? alt : "" }),
      h("img", { key: "l", className: "rdn-logo-word rdn-only-light", src: ASSETS.wordmarkDark, alt: variant === "wordmark" ? alt : "" })
    ];
    if (variant === "wordmark") return h("span", { className: cls, style: style }, word);
    return h("span", { className: cls, style: style, role: "img", "aria-label": alt },
      h("img", { className: "rdn-logo-symbol", src: ASSETS.symbol, alt: "" }), word);
  }

  /* ---------------- Button ---------------- */
  function Button(props) {
    var variant = props.variant || "secondary", size = props.size || "md";
    var rest = omit(props, ["variant", "size", "icon", "iconRight", "loading", "block", "className", "children", "as"]);
    var tag = props.as || (props.href ? "a" : "button");
    if (tag === "button" && !rest.type) rest.type = "button";
    var isz = size === "sm" ? 14 : 16;
    return h(tag, Object.assign(rest, {
      className: cx("rdn-btn", "rdn-btn-" + variant, size !== "md" && "rdn-btn-" + size, props.block && "rdn-btn-block", props.className),
      disabled: tag === "button" ? (props.disabled || props.loading) : undefined,
      "aria-busy": props.loading || undefined
    }),
      props.loading ? h(Icon, { name: "loader-circle", size: isz, className: "rdn-spin" }) : ic(props.icon, isz),
      props.children,
      ic(props.iconRight, isz));
  }
  function IconButton(props) {
    var rest = omit(props, ["icon", "label", "variant", "size", "className"]);
    var size = props.size || "md";
    return h("button", Object.assign({ type: "button" }, rest, {
      className: cx("rdn-btn", "rdn-btn-icon", "rdn-btn-" + (props.variant || "ghost"), size !== "md" && "rdn-btn-" + size, props.className),
      "aria-label": props.label, title: props.label
    }), ic(props.icon, size === "sm" ? 16 : 18));
  }

  /* ---------------- ThemeToggle ---------------- */
  function ThemeToggle(props) {
    var theme = useTheme();
    var next = theme === "dark" ? "light" : "dark";
    return h(IconButton, {
      icon: theme === "dark" ? "sun" : "moon",
      label: theme === "dark" ? "Usar tema claro" : "Usar tema escuro",
      onClick: function () { setTheme(next); if (props.onChange) props.onChange(next); },
      className: props.className
    });
  }

  /* ---------------- Badge ---------------- */
  function Badge(props) {
    var tone = props.tone || "neutral";
    return h("span", { className: cx("rdn-badge", tone !== "neutral" && "rdn-badge-" + tone, props.className) },
      props.dot ? h("span", { className: "rdn-badge-dot" }) : ic(props.icon, 12), props.children);
  }

  /* ---------------- Form ---------------- */
  var uid = 0;
  function useId(given) { var r = useRef(given || "rdn-f" + (++uid)); return r.current; }
  function Field(props) {
    var id = props.htmlFor;
    return h("div", { className: cx("rdn-field", props.className) },
      props.label && h("label", { className: "rdn-label", htmlFor: id }, props.label, props.optional && h("span", { className: "rdn-req" }, "(opcional)")),
      props.children,
      props.error ? h("div", { className: "rdn-error", role: "alert" }, h(Icon, { name: "circle-alert", size: 14 }), props.error)
        : props.hint && h("div", { className: "rdn-hint" }, props.hint));
  }
  function Input(props) {
    var id = useId(props.id);
    var rest = omit(props, ["label", "hint", "error", "icon", "size", "optional", "className", "multiline", "id"]);
    var ctl = h("div", { className: cx("rdn-control", props.multiline && "rdn-textarea", props.size === "lg" && "rdn-lg", props.size === "sm" && "rdn-sm", props.error && "is-invalid", props.disabled && "is-disabled") },
      ic(props.icon, 16),
      h(props.multiline ? "textarea" : "input", Object.assign({ id: id, className: "rdn-input", "aria-invalid": props.error ? true : undefined }, rest)));
    if (!props.label && !props.hint && !props.error) return ctl;
    return h(Field, { label: props.label, hint: props.hint, error: props.error, optional: props.optional, htmlFor: id, className: props.className }, ctl);
  }
  function Select(props) {
    var id = useId(props.id);
    var rest = omit(props, ["label", "hint", "error", "options", "placeholder", "size", "optional", "className", "id"]);
    var opts = (props.options || []).map(function (o) {
      var v = typeof o === "string" ? o : o.value, l = typeof o === "string" ? o : o.label;
      return h("option", { key: v, value: v }, l);
    });
    if (props.placeholder) opts.unshift(h("option", { key: "__ph", value: "", disabled: true }, props.placeholder));
    var ctl = h("div", { className: cx("rdn-control", props.size === "lg" && "rdn-lg", props.size === "sm" && "rdn-sm", props.error && "is-invalid", props.disabled && "is-disabled") },
      h("select", Object.assign({ id: id, className: "rdn-select", defaultValue: props.value === undefined && props.placeholder ? "" : undefined }, rest), opts),
      h(Icon, { name: "chevron-down", size: 16 }));
    if (!props.label && !props.hint && !props.error) return ctl;
    return h(Field, { label: props.label, hint: props.hint, error: props.error, optional: props.optional, htmlFor: id, className: props.className }, ctl);
  }
  function Checkbox(props) {
    var rest = omit(props, ["label", "description", "className", "indeterminate"]);
    return h("label", { className: cx("rdn-check", props.className) },
      h("input", Object.assign({ type: "checkbox" }, rest)),
      h("span", { className: "rdn-check-box" }, h(Icon, { name: props.indeterminate ? "minus" : "check", size: 12, strokeWidth: 2.5 })),
      (props.label || props.description) && h("span", { className: "rdn-check-text" }, props.label, props.description && h("small", null, props.description)));
  }
  function Switch(props) {
    var rest = omit(props, ["label", "className"]);
    return h("label", { className: cx("rdn-switch", props.className) },
      h("input", Object.assign({ type: "checkbox", role: "switch" }, rest)),
      h("span", { className: "rdn-switch-track" }),
      props.label && h("span", null, props.label));
  }

  /* ---------------- Tabs ---------------- */
  function Tabs(props) {
    var s = useState(props.defaultValue || (props.items[0] && props.items[0].id));
    var value = props.value !== undefined ? props.value : s[0];
    return h("div", { className: cx("rdn-tabs", props.className), role: "tablist" },
      props.items.map(function (t) {
        return h("button", {
          key: t.id, type: "button", role: "tab", className: "rdn-tab", "aria-selected": value === t.id,
          onClick: function () { s[1](t.id); if (props.onChange) props.onChange(t.id); }
        }, ic(t.icon, 16), t.label, t.count != null && h("span", { className: "rdn-tab-count rdn-num" }, t.count));
      }));
  }

  /* ---------------- Sidebar ---------------- */
  function findParent(items, activeId) {
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (it.children) for (var j = 0; j < it.children.length; j++) if (it.children[j].id === activeId) return it.id;
    }
    return null;
  }
  function NavLeaf(p) {
    var it = p.item, active = p.activeId === it.id;
    var hs = useState(false);
    return h("div", { className: "rdn-nav-group", onMouseEnter: function () { hs[1](true); }, onMouseLeave: function () { hs[1](false); } },
      h(it.href ? "a" : "button", {
        href: it.href, type: it.href ? undefined : "button",
        className: cx("rdn-nav-item", active && "is-active"), "aria-current": active ? "page" : undefined,
        onClick: function (e) { if (p.onNavigate) { if (it.href) e.preventDefault(); p.onNavigate(it.id, it); } }
      }, it.icon && ic(it.icon, 18), h("span", { className: "rdn-nav-label" }, it.label), it.badge != null && h("span", { className: "rdn-nav-badge rdn-num" }, it.badge)),
      p.collapsed && p.depth === 0 && hs[0] && h("div", { className: "rdn-nav-tip" }, it.label));
  }
  function NavParent(p) {
    var it = p.item;
    var childActive = (it.children || []).some(function (c) { return c.id === p.activeId; });
    var hs = useState(false);
    var open = p.open;
    return h("div", { className: cx("rdn-nav-group", open && "is-open"), onMouseEnter: function () { hs[1](true); }, onMouseLeave: function () { hs[1](false); } },
      h("button", {
        type: "button", className: cx("rdn-nav-item", childActive && (p.collapsed ? "is-active" : "is-parent-active")), "aria-expanded": p.collapsed ? undefined : open,
        onClick: function () { if (!p.collapsed) p.onToggle(it.id); }
      }, it.icon && ic(it.icon, 18), h("span", { className: "rdn-nav-label" }, it.label), h(Icon, { name: "chevron-right", size: 14, className: "rdn-nav-chevron" })),
      !p.collapsed && open && h("div", { className: "rdn-nav-sub" }, it.children.map(function (c) {
        return h(NavLeaf, { key: c.id, item: c, activeId: p.activeId, onNavigate: p.onNavigate, depth: 1 });
      })),
      p.collapsed && hs[0] && h("div", { className: "rdn-nav-flyout", role: "menu" },
        h("div", { className: "rdn-nav-flyout-title" }, it.label),
        it.children.map(function (c) { return h(NavLeaf, { key: c.id, item: c, activeId: p.activeId, onNavigate: p.onNavigate, depth: 1 }); })));
  }
  function Sidebar(props) {
    var items = props.items || [];
    var initialOpen = {}; var par = findParent(items, props.activeId); if (par) initialOpen[par] = true;
    var os = useState(initialOpen); var openMap = os[0];
    useEffect(function () { var p2 = findParent(items, props.activeId); if (p2 && !openMap[p2]) { var m = Object.assign({}, openMap); m[p2] = true; os[1](m); } }, [props.activeId]);
    function toggle(id) { var m = Object.assign({}, openMap); m[id] = !m[id]; os[1](m); }
    var collapsed = !!props.collapsed;
    return h("aside", { className: cx("rdn-sidebar", collapsed && "is-collapsed", props.className), "aria-label": "Navegação principal" },
      h("div", { className: "rdn-sidebar-head" },
        collapsed ? h(Logo, { variant: "symbol", height: 26 })
          : h(Fragment, null, h(Logo, { variant: "lockup", height: 30 }),
            props.appName && h("div", { className: "rdn-sidebar-app" }, h("b", null, props.appName), props.appTag && h("span", null, props.appTag)))),
      h("nav", { className: "rdn-sidebar-nav" }, items.map(function (it, i) {
        if (it.section) return h("div", { key: "s" + i, className: "rdn-nav-section" }, it.section);
        if (it.children && it.children.length) return h(NavParent, { key: it.id, item: it, activeId: props.activeId, open: !!openMap[it.id], onToggle: toggle, onNavigate: props.onNavigate, collapsed: collapsed });
        return h(NavLeaf, { key: it.id, item: it, activeId: props.activeId, onNavigate: props.onNavigate, collapsed: collapsed, depth: 0 });
      })),
      props.footer && h("div", { className: "rdn-sidebar-foot" }, props.footer));
  }

  /* ---------------- Topbar ---------------- */
  function initials(name) { return String(name || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0].toUpperCase(); }).join(""); }
  function Topbar(props) {
    var crumbs = props.breadcrumbs || [];
    return h("header", { className: cx("rdn-topbar", props.className) },
      props.onToggleSidebar && h(IconButton, { icon: "panel-left", label: "Recolher/expandir menu", onClick: props.onToggleSidebar }),
      props.showLogo && h("div", { className: "rdn-topbar-logo" }, h(Logo, { variant: "lockup", height: 26 })),
      crumbs.length > 0 && h("nav", { className: "rdn-crumbs", "aria-label": "Você está em" }, crumbs.map(function (c, i) {
        var last = i === crumbs.length - 1;
        return h(Fragment, { key: i }, i > 0 && h(Icon, { name: "chevron-right", size: 14 }),
          last ? h("span", { className: "is-current", "aria-current": "page" }, c.label) : h("a", { href: c.href || "#" }, c.label));
      })),
      h("div", { className: "rdn-topbar-spacer" }),
      props.search !== false && h("label", { className: "rdn-search" }, h(Icon, { name: "search", size: 16 }),
        h("input", { placeholder: props.searchPlaceholder || "Buscar…", "aria-label": "Buscar" }), h("span", { className: "rdn-kbd" }, "Ctrl K")),
      h("div", { className: "rdn-topbar-actions" },
        props.actions,
        h(ThemeToggle, null),
        props.user && h(Fragment, null, h("div", { className: "rdn-topbar-divider" }),
          h("button", { type: "button", className: "rdn-user", onClick: props.onUserClick },
            h("span", { className: "rdn-avatar" }, initials(props.user.name)),
            h("span", null, h("b", null, props.user.name), props.user.role && h("span", null, props.user.role))))));
  }

  /* ---------------- AppShell ---------------- */
  function AppShell(props) {
    var cs = useState(!!props.defaultCollapsed);
    var as = useState(props.defaultActive || null);
    var collapsed = props.collapsed !== undefined ? props.collapsed : cs[0];
    var active = props.activeId !== undefined ? props.activeId : as[0];
    function nav(id, it) { as[1](id); if (props.onNavigate) props.onNavigate(id, it); }
    var topbarProps = Object.assign({}, props.topbar || {}, { onToggleSidebar: function () { cs[1](!collapsed); if (props.onCollapsedChange) props.onCollapsedChange(!collapsed); } });
    return h("div", { className: cx("rdn-root", "rdn-shell", props.className), style: props.style },
      h(Sidebar, Object.assign({}, props.sidebar || {}, { collapsed: collapsed, activeId: active, onNavigate: nav })),
      h("div", { className: "rdn-shell-main" },
        h(Topbar, topbarProps),
        h("main", { className: "rdn-shell-content" }, h("div", { className: "rdn-page" }, typeof props.children === "function" ? props.children(active) : props.children))));
  }

  /* ---------------- PageHeader ---------------- */
  function PageHeader(props) {
    return h("div", { className: cx("rdn-pagehead", props.className) },
      h("div", { className: "rdn-pagehead-row" },
        h("div", null, h("h1", null, props.title), props.description && h("p", null, props.description)),
        props.actions && h("div", { className: "rdn-pagehead-actions" }, props.actions)),
      props.tabs);
  }

  /* ---------------- Card ---------------- */
  function Card(props) {
    var head = props.title || props.actions;
    return h("section", { className: cx("rdn-card", props.className), style: props.style },
      head && h("header", { className: "rdn-card-head" },
        h("div", null, props.title && h("h3", null, props.title), props.subtitle && h("p", null, props.subtitle)),
        props.actions),
      h("div", { className: cx("rdn-card-body", props.flush && "is-flush") }, props.children));
  }

  /* ---------------- Money (R$ com algarismos alinhados, sem alargar o espaço) ---------------- */
  function Money(props) {
    var v = Number(props.value) || 0, dec = props.decimals == null ? 2 : props.decimals;
    var num = Math.abs(v).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return h("span", { className: cx("rdn-money", props.className) },
      (v < 0 ? "−" : "") + (props.currency || "R$") + " ", h("span", { className: "rdn-money-n" }, num));
  }

  /* ---------------- Sparkline / KpiCard ---------------- */
  function Sparkline(p) {
    var d = p.data || [], w = p.width || 72, hh = p.height || 28;
    if (d.length < 2) return null;
    var mn = Math.min.apply(null, d), mx = Math.max.apply(null, d), rg = mx - mn || 1;
    var pts = d.map(function (v, i) { return [(i / (d.length - 1)) * w, hh - 2 - ((v - mn) / rg) * (hh - 4)]; });
    var path = pts.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(" ");
    return h("svg", { className: "rdn-spark", width: w, height: hh, viewBox: "0 0 " + w + " " + hh, "aria-hidden": true },
      h("path", { d: path, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }));
  }
  function KpiCard(props) {
    var trend = props.trend || (props.delta && /^-/.test(String(props.delta)) ? "down" : props.delta ? "up" : "flat");
    var arrow = trend === "up" ? "trending-up" : trend === "down" ? "trending-down" : "minus";
    return h("section", { className: cx("rdn-card", "rdn-kpi", props.className) },
      h("div", { className: "rdn-kpi-top" }, h("span", { className: "rdn-kpi-label" }, props.label), ic(props.icon, 18)),
      h("div", { className: "rdn-kpi-value" }, props.value),
      h("div", { className: "rdn-kpi-foot" },
        h("div", null, props.delta && h("span", { className: "rdn-delta is-" + trend }, h(Icon, { name: arrow, size: 14 }), props.delta), props.hint && h("span", null, props.hint)),
        props.spark && h(Sparkline, { data: props.spark })));
  }

  /* ---------------- BarChart ---------------- */
  function BarChart(props) {
    var labels = props.labels || [], series = props.series || [];
    var W = 640, H = props.height || 220, padL = 44, padB = 26, padT = 8;
    var all = []; series.forEach(function (s) { all = all.concat(s.data); });
    var mx = Math.max.apply(null, all.concat([0])) || 1;
    var step = Math.pow(10, Math.floor(Math.log10(mx))); var top = Math.ceil(mx / step) * step;
    var ticks = 4, gw = (W - padL) / Math.max(labels.length, 1);
    var bw = Math.min(18, (gw * 0.6) / Math.max(series.length, 1)), gap = 3;
    var fmt = props.format || function (v) { return v >= 1000 ? (v / 1000).toFixed(v % 1000 ? 1 : 0) + "k" : String(v); };
    var y = function (v) { return padT + (H - padT - padB) * (1 - v / top); };
    return h("div", { className: cx("rdn-chart", props.className) },
      series.length > 1 && h("div", { className: "rdn-legend" }, series.map(function (s, i) {
        return h("span", { key: i }, h("i", { className: "rdn-d" + ((i % 6) + 1) }), s.name);
      })),
      h("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": props.label || "Gráfico de barras" },
        Array.from({ length: ticks + 1 }, function (_, i) {
          var v = (top / ticks) * i, yy = y(v);
          return h("g", { key: "t" + i }, h("line", { className: "grid", x1: padL, x2: W, y1: yy, y2: yy }),
            h("text", { className: "axis", x: padL - 10, y: yy + 4, textAnchor: "end" }, fmt(v)));
        }),
        labels.map(function (lb, li) {
          var gx = padL + gw * li + gw / 2 - (series.length * (bw + gap) - gap) / 2;
          return h("g", { key: "g" + li },
            series.map(function (s, si) {
              var v = s.data[li] || 0, yy = y(v);
              return h("rect", { key: si, className: "bar rdn-d" + ((si % 6) + 1), x: gx + si * (bw + gap), y: yy, width: bw, height: Math.max(0, H - padB - yy), rx: 3 },
                h("title", null, s.name + " · " + lb + ": " + (props.formatValue ? props.formatValue(v) : v)));
            }),
            h("text", { className: "axis", x: padL + gw * li + gw / 2, y: H - 6, textAnchor: "middle" }, lb));
        })));
  }

  /* ---------------- DataTable ---------------- */
  function DataTable(props) {
    var cols = props.columns || [], rows = props.rows || [];
    var ss = useState({ key: props.defaultSort || null, dir: 1 }); var sort = ss[0];
    var sel = useState({}); var selected = sel[0];
    var data = rows.slice();
    if (sort.key) data.sort(function (a, b) { var x = a[sort.key], y = b[sort.key]; return (x > y ? 1 : x < y ? -1 : 0) * sort.dir; });
    var rowKey = props.rowKey || "id";
    var allOn = data.length > 0 && data.every(function (r) { return selected[r[rowKey]]; });
    function toggleAll() { var m = {}; if (!allOn) data.forEach(function (r) { m[r[rowKey]] = true; }); sel[1](m); if (props.onSelectionChange) props.onSelectionChange(Object.keys(m)); }
    function toggle(k) { var m = Object.assign({}, selected); if (m[k]) delete m[k]; else m[k] = true; sel[1](m); if (props.onSelectionChange) props.onSelectionChange(Object.keys(m)); }
    var count = Object.keys(selected).length;
    return h("div", { className: cx("rdn-table-wrap", props.className) },
      h("table", { className: "rdn-table" },
        h("thead", null, h("tr", null,
          props.selectable && h("th", { style: { width: 44 } }, h(Checkbox, { checked: allOn, onChange: toggleAll, "aria-label": "Selecionar todos" })),
          cols.map(function (c) {
            var on = sort.key === c.key;
            return h("th", {
              key: c.key, className: cx(c.align === "right" && "is-num", c.sortable && "is-sortable"), style: { width: c.width },
              "aria-sort": on ? (sort.dir > 0 ? "ascending" : "descending") : undefined,
              onClick: c.sortable ? function () { ss[1]({ key: c.key, dir: on ? -sort.dir : 1 }); } : undefined
            }, c.label, c.sortable && h(Icon, { name: on ? (sort.dir > 0 ? "arrow-up" : "arrow-down") : "chevrons-up-down", size: 12 }));
          }))),
        h("tbody", null, data.length === 0
          ? h("tr", null, h("td", { colSpan: cols.length + (props.selectable ? 1 : 0), className: "rdn-table-empty" }, props.empty || "Nenhum registro encontrado."))
          : data.map(function (r) {
            var k = r[rowKey];
            return h("tr", { key: k, className: selected[k] ? "is-selected" : undefined, onClick: props.onRowClick ? function () { props.onRowClick(r); } : undefined, style: props.onRowClick ? { cursor: "pointer" } : undefined },
              props.selectable && h("td", { onClick: function (e) { e.stopPropagation(); } }, h(Checkbox, { checked: !!selected[k], onChange: function () { toggle(k); }, "aria-label": "Selecionar linha" })),
              cols.map(function (c) {
                return h("td", { key: c.key, className: cx(c.align === "right" && "is-num", c.muted && "is-muted") }, c.render ? c.render(r[c.key], r) : r[c.key]);
              }));
          }))),
      props.footer !== false && h("div", { className: "rdn-table-foot" },
        h("span", { className: "rdn-num" }, count ? count + " selecionado(s)" : data.length + " registro(s)"),
        props.footer));
  }

  /* ---------------- Alert ---------------- */
  var ALERT_ICON = { info: "info", success: "circle-check", warning: "triangle-alert", danger: "circle-alert" };
  function Alert(props) {
    var tone = props.tone || "info";
    return h("div", { className: cx("rdn-alert", "rdn-alert-" + tone, props.className), role: tone === "danger" ? "alert" : "status" },
      h(Icon, { name: ALERT_ICON[tone], size: 18 }),
      h("div", { style: { flex: 1 } }, props.title && h("b", null, props.title), props.children),
      props.action);
  }

  /* ---------------- LoginScreen ---------------- */
  function LoginScreen(props) {
    var es = useState(""), ps = useState("");
    return h("div", { className: cx("rdn-root", "rdn-login", props.className), style: props.style },
      h("aside", { className: "rdn-login-brand" },
        h("div", { className: "rdn-gradient-line" }),
        h(Logo, { variant: "lockup", height: 42 }),
        h("div", null, h("h2", null, props.headline || "Ferramentas Redesign, em um só lugar."), h("p", null, props.subline || "Acesse com sua conta corporativa para continuar.")),
        h("div", { className: "rdn-login-foot" }, "© " + new Date().getFullYear() + " Redesign. Todos os direitos reservados."),
        h("img", { className: "rdn-login-mark", src: ASSETS.symbol, alt: "" })),
      h("main", { className: "rdn-login-form" },
        h("form", { className: "rdn-login-card", onSubmit: function (e) { e.preventDefault(); if (props.onSubmit) props.onSubmit({ email: es[0], password: ps[0] }); } },
          h("h1", null, props.title || ("Entrar no " + (props.appName || "RDN-Apps"))),
          h("p", null, props.description || "Use seu e-mail Redesign."),
          props.error && h(Alert, { tone: "danger" }, props.error),
          h(Input, { label: "E-mail", type: "email", icon: "mail", size: "lg", placeholder: "nome@redesign.com.br", value: es[0], onChange: function (e) { es[1](e.target.value); }, autoComplete: "username" }),
          h(Input, { label: "Senha", type: "password", icon: "lock", size: "lg", placeholder: "••••••••", value: ps[0], onChange: function (e) { ps[1](e.target.value); }, autoComplete: "current-password" }),
          h("div", { className: "rdn-login-row" }, h(Checkbox, { label: "Manter conectado" }), h("a", { className: "rdn-link", href: props.forgotHref || "#" }, "Esqueci a senha")),
          h(Button, { variant: "primary", size: "lg", block: true, type: "submit", loading: props.loading, iconRight: "arrow-right" }, "Entrar"),
          props.sso && h(Fragment, null, h("div", { className: "rdn-divider-text" }, "ou"),
            h(Button, { variant: "secondary", size: "lg", block: true, icon: "building-2", onClick: props.onSso }, "Entrar com conta corporativa")))),
      props.submarcas !== false && h("footer", { className: "rdn-login-sub" },
        h("div", { className: "rdn-login-sub-strip" },
          h("img", { src: ASSETS.submarcas, alt: "Submarcas Redesign: RDN Labs, RDN Suricatos, RDN Oficina e RDN Women" }))));
  }

  window.RDN = {
    Logo: Logo, Icon: Icon, ThemeToggle: ThemeToggle, Button: Button, IconButton: IconButton, Badge: Badge,
    Field: Field, Input: Input, Select: Select, Checkbox: Checkbox, Switch: Switch,
    AppShell: AppShell, Sidebar: Sidebar, Topbar: Topbar, PageHeader: PageHeader, Tabs: Tabs,
    Card: Card, KpiCard: KpiCard, BarChart: BarChart, DataTable: DataTable, Alert: Alert, LoginScreen: LoginScreen,
    Sparkline: Sparkline, Money: Money, initTheme: initTheme, setTheme: setTheme, getTheme: getTheme, useTheme: useTheme, setAssets: setAssets
  };
})();

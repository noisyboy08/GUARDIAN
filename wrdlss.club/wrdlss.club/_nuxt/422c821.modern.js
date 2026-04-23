(window.webpackJsonp = window.webpackJsonp || []).push([
    [4], {
        352: function(e, t, r) {
            "use strict";
            r.r(t),
                function(e) {
                    r.d(t, "fetch", (function() {
                        return o
                    })), r.d(t, "Headers", (function() {
                        return c
                    })), r.d(t, "Request", (function() {
                        return h
                    })), r.d(t, "Response", (function() {
                        return l
                    }));
                    var n = function() {
                        if ("undefined" != typeof self) return self;
                        if ("undefined" != typeof window) return window;
                        if (void 0 !== e) return e;
                        throw new Error("unable to locate global object")
                    }();
                    const o = n.fetch;
                    t.default = n.fetch.bind(n);
                    const c = n.Headers,
                        h = n.Request,
                        l = n.Response
                }.call(this, r(24))
        },
        355: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const o = n(r(379));
            class c extends o.default {
                eq(e, t) {
                    return this.url.searchParams.append(e, `eq.${t}`), this
                }
                neq(e, t) {
                    return this.url.searchParams.append(e, `neq.${t}`), this
                }
                gt(e, t) {
                    return this.url.searchParams.append(e, `gt.${t}`), this
                }
                gte(e, t) {
                    return this.url.searchParams.append(e, `gte.${t}`), this
                }
                lt(e, t) {
                    return this.url.searchParams.append(e, `lt.${t}`), this
                }
                lte(e, t) {
                    return this.url.searchParams.append(e, `lte.${t}`), this
                }
                like(e, pattern) {
                    return this.url.searchParams.append(e, `like.${pattern}`), this
                }
                likeAllOf(e, t) {
                    return this.url.searchParams.append(e, `like(all).{${t.join(",")}}`), this
                }
                likeAnyOf(e, t) {
                    return this.url.searchParams.append(e, `like(any).{${t.join(",")}}`), this
                }
                ilike(e, pattern) {
                    return this.url.searchParams.append(e, `ilike.${pattern}`), this
                }
                ilikeAllOf(e, t) {
                    return this.url.searchParams.append(e, `ilike(all).{${t.join(",")}}`), this
                }
                ilikeAnyOf(e, t) {
                    return this.url.searchParams.append(e, `ilike(any).{${t.join(",")}}`), this
                }
                is(e, t) {
                    return this.url.searchParams.append(e, `is.${t}`), this
                } in (e, t) {
                    const r = Array.from(new Set(t)).map((s => "string" == typeof s && new RegExp("[,()]").test(s) ? `"${s}"` : `${s}`)).join(",");
                    return this.url.searchParams.append(e, `in.(${r})`), this
                }
                contains(e, t) {
                    return "string" == typeof t ? this.url.searchParams.append(e, `cs.${t}`) : Array.isArray(t) ? this.url.searchParams.append(e, `cs.{${t.join(",")}}`) : this.url.searchParams.append(e, `cs.${JSON.stringify(t)}`), this
                }
                containedBy(e, t) {
                    return "string" == typeof t ? this.url.searchParams.append(e, `cd.${t}`) : Array.isArray(t) ? this.url.searchParams.append(e, `cd.{${t.join(",")}}`) : this.url.searchParams.append(e, `cd.${JSON.stringify(t)}`), this
                }
                rangeGt(e, t) {
                    return this.url.searchParams.append(e, `sr.${t}`), this
                }
                rangeGte(e, t) {
                    return this.url.searchParams.append(e, `nxl.${t}`), this
                }
                rangeLt(e, t) {
                    return this.url.searchParams.append(e, `sl.${t}`), this
                }
                rangeLte(e, t) {
                    return this.url.searchParams.append(e, `nxr.${t}`), this
                }
                rangeAdjacent(e, t) {
                    return this.url.searchParams.append(e, `adj.${t}`), this
                }
                overlaps(e, t) {
                    return "string" == typeof t ? this.url.searchParams.append(e, `ov.${t}`) : this.url.searchParams.append(e, `ov.{${t.join(",")}}`), this
                }
                textSearch(e, t, {
                    config: r,
                    type: n
                } = {}) {
                    let o = "";
                    "plain" === n ? o = "pl" : "phrase" === n ? o = "ph" : "websearch" === n && (o = "w");
                    const c = void 0 === r ? "" : `(${r})`;
                    return this.url.searchParams.append(e, `${o}fts${c}.${t}`), this
                }
                match(e) {
                    return Object.entries(e).forEach((([e, t]) => {
                        this.url.searchParams.append(e, `eq.${t}`)
                    })), this
                }
                not(e, t, r) {
                    return this.url.searchParams.append(e, `not.${t}.${r}`), this
                }
                or(e, {
                    foreignTable: t,
                    referencedTable: r = t
                } = {}) {
                    const n = r ? `${r}.or` : "or";
                    return this.url.searchParams.append(n, `(${e})`), this
                }
                filter(e, t, r) {
                    return this.url.searchParams.append(e, `${t}.${r}`), this
                }
            }
            t.default = c
        },
        356: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return o
            })), r.d(t, "c", (function() {
                return c
            })), r.d(t, "a", (function() {
                return h
            }));
            var n = function(e, t, r, n) {
                return new(r || (r = Promise))((function(o, c) {
                    function h(e) {
                        try {
                            d(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            d(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function d(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(h, l)
                    }
                    d((n = n.apply(e, t || [])).next())
                }))
            };
            const o = e => {
                    let t;
                    return t = e || ("undefined" == typeof fetch ? (...e) => Promise.resolve().then(r.bind(null, 352)).then((({
                        default: t
                    }) => t(...e))) : fetch), (...e) => t(...e)
                },
                c = () => n(void 0, void 0, void 0, (function*() {
                    return "undefined" == typeof Response ? (yield Promise.resolve().then(r.bind(null, 352))).Response : Response
                })),
                h = e => {
                    if (Array.isArray(e)) return e.map((e => h(e)));
                    if ("function" == typeof e || e !== Object(e)) return e;
                    const t = {};
                    return Object.entries(e).forEach((([e, r]) => {
                        const n = e.replace(/([-_][a-z])/gi, (e => e.toUpperCase().replace(/[-_]/g, "")));
                        t[n] = h(r)
                    })), t
                }
        },
        357: function(e, t, r) {
            "use strict";
            r.d(t, "b", (function() {
                return n
            })), r.d(t, "d", (function() {
                return o
            })), r.d(t, "a", (function() {
                return c
            })), r.d(t, "c", (function() {
                return h
            }));
            class n extends Error {
                constructor(e) {
                    super(e), this.__isStorageError = !0, this.name = "StorageError"
                }
            }

            function o(e) {
                return "object" == typeof e && null !== e && "__isStorageError" in e
            }
            class c extends n {
                constructor(e, t) {
                    super(e), this.name = "StorageApiError", this.status = t
                }
                toJSON() {
                    return {
                        name: this.name,
                        message: this.message,
                        status: this.status
                    }
                }
            }
            class h extends n {
                constructor(e, t) {
                    super(e), this.name = "StorageUnknownError", this.originalError = t
                }
            }
        },
        378: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const o = n(r(355));
            t.default = class {
                constructor(e, {
                    headers: t = {},
                    schema: r,
                    fetch: n
                }) {
                    this.url = e, this.headers = t, this.schema = r, this.fetch = n
                }
                select(e, {
                    head: head = !1,
                    count: t
                } = {}) {
                    const r = head ? "HEAD" : "GET";
                    let n = !1;
                    const c = (null != e ? e : "*").split("").map((e => /\s/.test(e) && !n ? "" : ('"' === e && (n = !n), e))).join("");
                    return this.url.searchParams.set("select", c), t && (this.headers.Prefer = `count=${t}`), new o.default({
                        method: r,
                        url: this.url,
                        headers: this.headers,
                        schema: this.schema,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
                insert(e, {
                    count: t,
                    defaultToNull: r = !0
                } = {}) {
                    const n = [];
                    if (this.headers.Prefer && n.push(this.headers.Prefer), t && n.push(`count=${t}`), r || n.push("missing=default"), this.headers.Prefer = n.join(","), Array.isArray(e)) {
                        const t = e.reduce(((e, t) => e.concat(Object.keys(t))), []);
                        if (t.length > 0) {
                            const e = [...new Set(t)].map((e => `"${e}"`));
                            this.url.searchParams.set("columns", e.join(","))
                        }
                    }
                    return new o.default({
                        method: "POST",
                        url: this.url,
                        headers: this.headers,
                        schema: this.schema,
                        body: e,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
                upsert(e, {
                    onConflict: t,
                    ignoreDuplicates: r = !1,
                    count: n,
                    defaultToNull: c = !0
                } = {}) {
                    const h = [`resolution=${r?"ignore":"merge"}-duplicates`];
                    if (void 0 !== t && this.url.searchParams.set("on_conflict", t), this.headers.Prefer && h.push(this.headers.Prefer), n && h.push(`count=${n}`), c || h.push("missing=default"), this.headers.Prefer = h.join(","), Array.isArray(e)) {
                        const t = e.reduce(((e, t) => e.concat(Object.keys(t))), []);
                        if (t.length > 0) {
                            const e = [...new Set(t)].map((e => `"${e}"`));
                            this.url.searchParams.set("columns", e.join(","))
                        }
                    }
                    return new o.default({
                        method: "POST",
                        url: this.url,
                        headers: this.headers,
                        schema: this.schema,
                        body: e,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
                update(e, {
                    count: t
                } = {}) {
                    const r = [];
                    return this.headers.Prefer && r.push(this.headers.Prefer), t && r.push(`count=${t}`), this.headers.Prefer = r.join(","), new o.default({
                        method: "PATCH",
                        url: this.url,
                        headers: this.headers,
                        schema: this.schema,
                        body: e,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
                delete({
                    count: e
                } = {}) {
                    const t = [];
                    return e && t.push(`count=${e}`), this.headers.Prefer && t.unshift(this.headers.Prefer), this.headers.Prefer = t.join(","), new o.default({
                        method: "DELETE",
                        url: this.url,
                        headers: this.headers,
                        schema: this.schema,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
            }
        },
        379: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const o = n(r(380));
            class c extends o.default {
                select(e) {
                    let t = !1;
                    const r = (null != e ? e : "*").split("").map((e => /\s/.test(e) && !t ? "" : ('"' === e && (t = !t), e))).join("");
                    return this.url.searchParams.set("select", r), this.headers.Prefer && (this.headers.Prefer += ","), this.headers.Prefer += "return=representation", this
                }
                order(e, {
                    ascending: t = !0,
                    nullsFirst: r,
                    foreignTable: n,
                    referencedTable: o = n
                } = {}) {
                    const c = o ? `${o}.order` : "order",
                        h = this.url.searchParams.get(c);
                    return this.url.searchParams.set(c, `${h?`${h},`:""}${e}.${t?"asc":"desc"}${void 0===r?"":r?".nullsfirst":".nullslast"}`), this
                }
                limit(e, {
                    foreignTable: t,
                    referencedTable: r = t
                } = {}) {
                    const n = void 0 === r ? "limit" : `${r}.limit`;
                    return this.url.searchParams.set(n, `${e}`), this
                }
                range(e, t, {
                    foreignTable: r,
                    referencedTable: n = r
                } = {}) {
                    const o = void 0 === n ? "offset" : `${n}.offset`,
                        c = void 0 === n ? "limit" : `${n}.limit`;
                    return this.url.searchParams.set(o, `${e}`), this.url.searchParams.set(c, "" + (t - e + 1)), this
                }
                abortSignal(e) {
                    return this.signal = e, this
                }
                single() {
                    return this.headers.Accept = "application/vnd.pgrst.object+json", this
                }
                maybeSingle() {
                    return "GET" === this.method ? this.headers.Accept = "application/json" : this.headers.Accept = "application/vnd.pgrst.object+json", this.isMaybeSingle = !0, this
                }
                csv() {
                    return this.headers.Accept = "text/csv", this
                }
                geojson() {
                    return this.headers.Accept = "application/geo+json", this
                }
                explain({
                    analyze: e = !1,
                    verbose: t = !1,
                    settings: r = !1,
                    buffers: n = !1,
                    wal: o = !1,
                    format: c = "text"
                } = {}) {
                    var h;
                    const l = [e ? "analyze" : null, t ? "verbose" : null, r ? "settings" : null, n ? "buffers" : null, o ? "wal" : null].filter(Boolean).join("|"),
                        d = null !== (h = this.headers.Accept) && void 0 !== h ? h : "application/json";
                    return this.headers.Accept = `application/vnd.pgrst.plan+${c}; for="${d}"; options=${l};`, this
                }
                rollback() {
                    var e;
                    return (null !== (e = this.headers.Prefer) && void 0 !== e ? e : "").trim().length > 0 ? this.headers.Prefer += ",tx=rollback" : this.headers.Prefer = "tx=rollback", this
                }
                returns() {
                    return this
                }
            }
            t.default = c
        },
        380: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const o = n(r(352)),
                c = n(r(381));
            t.default = class {
                constructor(e) {
                    this.shouldThrowOnError = !1, this.method = e.method, this.url = e.url, this.headers = e.headers, this.schema = e.schema, this.body = e.body, this.shouldThrowOnError = e.shouldThrowOnError, this.signal = e.signal, this.isMaybeSingle = e.isMaybeSingle, e.fetch ? this.fetch = e.fetch : "undefined" == typeof fetch ? this.fetch = o.default : this.fetch = fetch
                }
                throwOnError() {
                    return this.shouldThrowOnError = !0, this
                }
                setHeader(e, t) {
                    return this.headers = Object.assign({}, this.headers), this.headers[e] = t, this
                }
                then(e, t) {
                    void 0 === this.schema || (["GET", "HEAD"].includes(this.method) ? this.headers["Accept-Profile"] = this.schema : this.headers["Content-Profile"] = this.schema), "GET" !== this.method && "HEAD" !== this.method && (this.headers["Content-Type"] = "application/json");
                    let r = (0, this.fetch)(this.url.toString(), {
                        method: this.method,
                        headers: this.headers,
                        body: JSON.stringify(this.body),
                        signal: this.signal
                    }).then((async e => {
                        var t, r, n;
                        let o = null,
                            data = null,
                            h = null,
                            l = e.status,
                            d = e.statusText;
                        if (e.ok) {
                            if ("HEAD" !== this.method) {
                                const body = await e.text();
                                "" === body || (data = "text/csv" === this.headers.Accept || this.headers.Accept && this.headers.Accept.includes("application/vnd.pgrst.plan+text") ? body : JSON.parse(body))
                            }
                            const n = null === (t = this.headers.Prefer) || void 0 === t ? void 0 : t.match(/count=(exact|planned|estimated)/),
                                c = null === (r = e.headers.get("content-range")) || void 0 === r ? void 0 : r.split("/");
                            n && c && c.length > 1 && (h = parseInt(c[1])), this.isMaybeSingle && "GET" === this.method && Array.isArray(data) && (data.length > 1 ? (o = {
                                code: "PGRST116",
                                details: `Results contain ${data.length} rows, application/vnd.pgrst.object+json requires 1 row`,
                                hint: null,
                                message: "JSON object requested, multiple (or no) rows returned"
                            }, data = null, h = null, l = 406, d = "Not Acceptable") : data = 1 === data.length ? data[0] : null)
                        } else {
                            const body = await e.text();
                            try {
                                o = JSON.parse(body), Array.isArray(o) && 404 === e.status && (data = [], o = null, l = 200, d = "OK")
                            } catch (t) {
                                404 === e.status && "" === body ? (l = 204, d = "No Content") : o = {
                                    message: body
                                }
                            }
                            if (o && this.isMaybeSingle && (null === (n = null == o ? void 0 : o.details) || void 0 === n ? void 0 : n.includes("0 rows")) && (o = null, l = 200, d = "OK"), o && this.shouldThrowOnError) throw new c.default(o)
                        }
                        return {
                            error: o,
                            data: data,
                            count: h,
                            status: l,
                            statusText: d
                        }
                    }));
                    return this.shouldThrowOnError || (r = r.catch((e => {
                        var t, r, n;
                        return {
                            error: {
                                message: `${null!==(t=null==e?void 0:e.name)&&void 0!==t?t:"FetchError"}: ${null==e?void 0:e.message}`,
                                details: `${null!==(r=null==e?void 0:e.stack)&&void 0!==r?r:""}`,
                                hint: "",
                                code: `${null!==(n=null==e?void 0:e.code)&&void 0!==n?n:""}`
                            },
                            data: null,
                            count: null,
                            status: 0,
                            statusText: ""
                        }
                    }))), r.then(e, t)
                }
            }
        },
        381: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            class n extends Error {
                constructor(e) {
                    super(e.message), this.name = "PostgrestError", this.details = e.details, this.hint = e.hint, this.code = e.code
                }
            }
            t.default = n
        },
        382: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return v
            })), r.d(t, "c", (function() {
                return y
            })), r.d(t, "d", (function() {
                return m
            })), r.d(t, "b", (function() {
                return head
            })), r.d(t, "e", (function() {
                return w
            }));
            var n = r(357),
                o = r(356),
                c = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(o, c) {
                        function h(e) {
                            try {
                                d(n.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                d(n.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function d(e) {
                            var t;
                            e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(h, l)
                        }
                        d((n = n.apply(e, t || [])).next())
                    }))
                };
            const h = e => e.msg || e.message || e.error_description || e.error || JSON.stringify(e),
                l = (e, t, r) => c(void 0, void 0, void 0, (function*() {
                    const c = yield Object(o.c)();
                    e instanceof c && !(null == r ? void 0 : r.noResolveJson) ? e.json().then((r => {
                        t(new n.a(h(r), e.status || 500))
                    })).catch((e => {
                        t(new n.c(h(e), e))
                    })) : t(new n.c(h(e), e))
                })),
                d = (e, t, r, body) => {
                    const n = {
                        method: e,
                        headers: (null == t ? void 0 : t.headers) || {}
                    };
                    return "GET" === e ? n : (n.headers = Object.assign({
                        "Content-Type": "application/json"
                    }, null == t ? void 0 : t.headers), body && (n.body = JSON.stringify(body)), Object.assign(Object.assign({}, n), r))
                };

            function f(e, t, r, n, o, body) {
                return c(this, void 0, void 0, (function*() {
                    return new Promise(((c, h) => {
                        e(r, d(t, n, o, body)).then((e => {
                            if (!e.ok) throw e;
                            return (null == n ? void 0 : n.noResolveJson) ? e : e.json()
                        })).then((data => c(data))).catch((e => l(e, h, n)))
                    }))
                }))
            }

            function v(e, t, r, n) {
                return c(this, void 0, void 0, (function*() {
                    return f(e, "GET", t, r, n)
                }))
            }

            function y(e, t, body, r, n) {
                return c(this, void 0, void 0, (function*() {
                    return f(e, "POST", t, r, n, body)
                }))
            }

            function m(e, t, body, r, n) {
                return c(this, void 0, void 0, (function*() {
                    return f(e, "PUT", t, r, n, body)
                }))
            }

            function head(e, t, r, n) {
                return c(this, void 0, void 0, (function*() {
                    return f(e, "HEAD", t, Object.assign(Object.assign({}, r), {
                        noResolveJson: !0
                    }), n)
                }))
            }

            function w(e, t, body, r, n) {
                return c(this, void 0, void 0, (function*() {
                    return f(e, "DELETE", t, r, n, body)
                }))
            }
        },
        386: function(e, t, r) {
            "use strict";
            r.d(t, "a", (function() {
                return St
            }));
            class n extends Error {
                constructor(e, t = "FunctionsError", r) {
                    super(e), this.name = t, this.context = r
                }
            }
            class o extends n {
                constructor(e) {
                    super("Failed to send a request to the Edge Function", "FunctionsFetchError", e)
                }
            }
            class c extends n {
                constructor(e) {
                    super("Relay Error invoking the Edge Function", "FunctionsRelayError", e)
                }
            }
            class h extends n {
                constructor(e) {
                    super("Edge Function returned a non-2xx status code", "FunctionsHttpError", e)
                }
            }
            var l;
            ! function(e) {
                e.Any = "any", e.ApNortheast1 = "ap-northeast-1", e.ApNortheast2 = "ap-northeast-2", e.ApSouth1 = "ap-south-1", e.ApSoutheast1 = "ap-southeast-1", e.ApSoutheast2 = "ap-southeast-2", e.CaCentral1 = "ca-central-1", e.EuCentral1 = "eu-central-1", e.EuWest1 = "eu-west-1", e.EuWest2 = "eu-west-2", e.EuWest3 = "eu-west-3", e.SaEast1 = "sa-east-1", e.UsEast1 = "us-east-1", e.UsWest1 = "us-west-1", e.UsWest2 = "us-west-2"
            }(l || (l = {}));
            var d = function(e, t, r, n) {
                return new(r || (r = Promise))((function(o, c) {
                    function h(e) {
                        try {
                            d(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            d(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function d(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(h, l)
                    }
                    d((n = n.apply(e, t || [])).next())
                }))
            };
            class f {
                constructor(e, {
                    headers: t = {},
                    customFetch: n,
                    region: o = l.Any
                } = {}) {
                    this.url = e, this.headers = t, this.region = o, this.fetch = (e => {
                        let t;
                        return t = e || ("undefined" == typeof fetch ? (...e) => Promise.resolve().then(r.bind(null, 352)).then((({
                            default: t
                        }) => t(...e))) : fetch), (...e) => t(...e)
                    })(n)
                }
                setAuth(e) {
                    this.headers.Authorization = `Bearer ${e}`
                }
                invoke(e, t = {}) {
                    var r;
                    return d(this, void 0, void 0, (function*() {
                        try {
                            const {
                                headers: n,
                                method: l,
                                body: d
                            } = t;
                            let body, f = {},
                                {
                                    region: v
                                } = t;
                            v || (v = this.region), v && "any" !== v && (f["x-region"] = v), d && (n && !Object.prototype.hasOwnProperty.call(n, "Content-Type") || !n) && ("undefined" != typeof Blob && d instanceof Blob || d instanceof ArrayBuffer ? (f["Content-Type"] = "application/octet-stream", body = d) : "string" == typeof d ? (f["Content-Type"] = "text/plain", body = d) : "undefined" != typeof FormData && d instanceof FormData ? body = d : (f["Content-Type"] = "application/json", body = JSON.stringify(d)));
                            const y = yield this.fetch(`${this.url}/${e}`, {
                                method: l || "POST",
                                headers: Object.assign(Object.assign(Object.assign({}, f), this.headers), n),
                                body: body
                            }).catch((e => {
                                throw new o(e)
                            })), m = y.headers.get("x-relay-error");
                            if (m && "true" === m) throw new c(y);
                            if (!y.ok) throw new h(y);
                            let data, w = (null !== (r = y.headers.get("Content-Type")) && void 0 !== r ? r : "text/plain").split(";")[0].trim();
                            return data = "application/json" === w ? yield y.json(): "application/octet-stream" === w ? yield y.blob(): "text/event-stream" === w ? y : "multipart/form-data" === w ? yield y.formData(): yield y.text(), {
                                data: data,
                                error: null
                            }
                        } catch (e) {
                            return {
                                data: null,
                                error: e
                            }
                        }
                    }))
                }
            }
            var v = r(393);
            const {
                PostgrestClient: y,
                PostgrestQueryBuilder: m,
                PostgrestFilterBuilder: w,
                PostgrestTransformBuilder: _,
                PostgrestBuilder: k
            } = v;
            const T = {
                "X-Client-Info": "realtime-js/2.10.7"
            };
            var S, j, O, E, P, $;
            ! function(e) {
                e[e.connecting = 0] = "connecting", e[e.open = 1] = "open", e[e.closing = 2] = "closing", e[e.closed = 3] = "closed"
            }(S || (S = {})),
            function(e) {
                e.closed = "closed", e.errored = "errored", e.joined = "joined", e.joining = "joining", e.leaving = "leaving"
            }(j || (j = {})),
            function(e) {
                e.close = "phx_close", e.error = "phx_error", e.join = "phx_join", e.reply = "phx_reply", e.leave = "phx_leave", e.access_token = "access_token"
            }(O || (O = {})),
            function(e) {
                e.websocket = "websocket"
            }(E || (E = {})),
            function(e) {
                e.Connecting = "connecting", e.Open = "open", e.Closing = "closing", e.Closed = "closed"
            }(P || (P = {}));
            class A {
                constructor() {
                    this.HEADER_LENGTH = 1
                }
                decode(e, t) {
                    return e.constructor === ArrayBuffer ? t(this._binaryDecode(e)) : t("string" == typeof e ? JSON.parse(e) : {})
                }
                _binaryDecode(e) {
                    const view = new DataView(e),
                        t = new TextDecoder;
                    return this._decodeBroadcast(e, view, t)
                }
                _decodeBroadcast(e, view, t) {
                    const r = view.getUint8(1),
                        n = view.getUint8(2);
                    let o = this.HEADER_LENGTH + 2;
                    const c = t.decode(e.slice(o, o + r));
                    o += r;
                    const h = t.decode(e.slice(o, o + n));
                    o += n;
                    return {
                        ref: null,
                        topic: c,
                        event: h,
                        payload: JSON.parse(t.decode(e.slice(o, e.byteLength)))
                    }
                }
            }
            class R {
                constructor(e, t) {
                    this.callback = e, this.timerCalc = t, this.timer = void 0, this.tries = 0, this.callback = e, this.timerCalc = t
                }
                reset() {
                    this.tries = 0, clearTimeout(this.timer)
                }
                scheduleTimeout() {
                    clearTimeout(this.timer), this.timer = setTimeout((() => {
                        this.tries = this.tries + 1, this.callback()
                    }), this.timerCalc(this.tries + 1))
                }
            }! function(e) {
                e.abstime = "abstime", e.bool = "bool", e.date = "date", e.daterange = "daterange", e.float4 = "float4", e.float8 = "float8", e.int2 = "int2", e.int4 = "int4", e.int4range = "int4range", e.int8 = "int8", e.int8range = "int8range", e.json = "json", e.jsonb = "jsonb", e.money = "money", e.numeric = "numeric", e.oid = "oid", e.reltime = "reltime", e.text = "text", e.time = "time", e.timestamp = "timestamp", e.timestamptz = "timestamptz", e.timetz = "timetz", e.tsrange = "tsrange", e.tstzrange = "tstzrange"
            }($ || ($ = {}));
            const C = (e, t, r = {}) => {
                    var n;
                    const o = null !== (n = r.skipTypes) && void 0 !== n ? n : [];
                    return Object.keys(t).reduce(((r, n) => (r[n] = x(n, e, t, o), r)), {})
                },
                x = (e, t, r, n) => {
                    const o = t.find((t => t.name === e)),
                        c = null == o ? void 0 : o.type,
                        h = r[e];
                    return c && !n.includes(c) ? I(c, h) : L(h)
                },
                I = (e, t) => {
                    if ("_" === e.charAt(0)) {
                        const r = e.slice(1, e.length);
                        return B(t, r)
                    }
                    switch (e) {
                        case $.bool:
                            return U(t);
                        case $.float4:
                        case $.float8:
                        case $.int2:
                        case $.int4:
                        case $.int8:
                        case $.numeric:
                        case $.oid:
                            return D(t);
                        case $.json:
                        case $.jsonb:
                            return N(t);
                        case $.timestamp:
                            return F(t);
                        case $.abstime:
                        case $.date:
                        case $.daterange:
                        case $.int4range:
                        case $.int8range:
                        case $.money:
                        case $.reltime:
                        case $.text:
                        case $.time:
                        case $.timestamptz:
                        case $.timetz:
                        case $.tsrange:
                        case $.tstzrange:
                        default:
                            return L(t)
                    }
                },
                L = e => e,
                U = e => {
                    switch (e) {
                        case "t":
                            return !0;
                        case "f":
                            return !1;
                        default:
                            return e
                    }
                },
                D = e => {
                    if ("string" == typeof e) {
                        const t = parseFloat(e);
                        if (!Number.isNaN(t)) return t
                    }
                    return e
                },
                N = e => {
                    if ("string" == typeof e) try {
                        return JSON.parse(e)
                    } catch (t) {
                        return console.log(`JSON parse error: ${t}`), e
                    }
                    return e
                },
                B = (e, t) => {
                    if ("string" != typeof e) return e;
                    const r = e.length - 1,
                        n = e[r];
                    if ("{" === e[0] && "}" === n) {
                        let n;
                        const o = e.slice(1, r);
                        try {
                            n = JSON.parse("[" + o + "]")
                        } catch (e) {
                            n = o ? o.split(",") : []
                        }
                        return n.map((e => I(t, e)))
                    }
                    return e
                },
                F = e => "string" == typeof e ? e.replace(" ", "T") : e,
                M = e => {
                    let t = e;
                    return t = t.replace(/^ws/i, "http"), t = t.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i, ""), t.replace(/\/+$/, "")
                };
            class z {
                constructor(e, t, r = {}, n = 1e4) {
                    this.channel = e, this.event = t, this.payload = r, this.timeout = n, this.sent = !1, this.timeoutTimer = void 0, this.ref = "", this.receivedResp = null, this.recHooks = [], this.refEvent = null
                }
                resend(e) {
                    this.timeout = e, this._cancelRefEvent(), this.ref = "", this.refEvent = null, this.receivedResp = null, this.sent = !1, this.send()
                }
                send() {
                    this._hasReceived("timeout") || (this.startTimeout(), this.sent = !0, this.channel.socket.push({
                        topic: this.channel.topic,
                        event: this.event,
                        payload: this.payload,
                        ref: this.ref,
                        join_ref: this.channel._joinRef()
                    }))
                }
                updatePayload(e) {
                    this.payload = Object.assign(Object.assign({}, this.payload), e)
                }
                receive(e, t) {
                    var r;
                    return this._hasReceived(e) && t(null === (r = this.receivedResp) || void 0 === r ? void 0 : r.response), this.recHooks.push({
                        status: e,
                        callback: t
                    }), this
                }
                startTimeout() {
                    if (this.timeoutTimer) return;
                    this.ref = this.channel.socket._makeRef(), this.refEvent = this.channel._replyEventName(this.ref);
                    this.channel._on(this.refEvent, {}, (e => {
                        this._cancelRefEvent(), this._cancelTimeout(), this.receivedResp = e, this._matchReceive(e)
                    })), this.timeoutTimer = setTimeout((() => {
                        this.trigger("timeout", {})
                    }), this.timeout)
                }
                trigger(e, t) {
                    this.refEvent && this.channel._trigger(this.refEvent, {
                        status: e,
                        response: t
                    })
                }
                destroy() {
                    this._cancelRefEvent(), this._cancelTimeout()
                }
                _cancelRefEvent() {
                    this.refEvent && this.channel._off(this.refEvent, {})
                }
                _cancelTimeout() {
                    clearTimeout(this.timeoutTimer), this.timeoutTimer = void 0
                }
                _matchReceive({
                    status: e,
                    response: t
                }) {
                    this.recHooks.filter((t => t.status === e)).forEach((e => e.callback(t)))
                }
                _hasReceived(e) {
                    return this.receivedResp && this.receivedResp.status === e
                }
            }
            var J, K, H, G;
            ! function(e) {
                e.SYNC = "sync", e.JOIN = "join", e.LEAVE = "leave"
            }(J || (J = {}));
            class W {
                constructor(e, t) {
                    this.channel = e, this.state = {}, this.pendingDiffs = [], this.joinRef = null, this.caller = {
                        onJoin: () => {},
                        onLeave: () => {},
                        onSync: () => {}
                    };
                    const r = (null == t ? void 0 : t.events) || {
                        state: "presence_state",
                        diff: "presence_diff"
                    };
                    this.channel._on(r.state, {}, (e => {
                        const {
                            onJoin: t,
                            onLeave: r,
                            onSync: n
                        } = this.caller;
                        this.joinRef = this.channel._joinRef(), this.state = W.syncState(this.state, e, t, r), this.pendingDiffs.forEach((e => {
                            this.state = W.syncDiff(this.state, e, t, r)
                        })), this.pendingDiffs = [], n()
                    })), this.channel._on(r.diff, {}, (e => {
                        const {
                            onJoin: t,
                            onLeave: r,
                            onSync: n
                        } = this.caller;
                        this.inPendingSyncState() ? this.pendingDiffs.push(e) : (this.state = W.syncDiff(this.state, e, t, r), n())
                    })), this.onJoin(((e, t, r) => {
                        this.channel._trigger("presence", {
                            event: "join",
                            key: e,
                            currentPresences: t,
                            newPresences: r
                        })
                    })), this.onLeave(((e, t, r) => {
                        this.channel._trigger("presence", {
                            event: "leave",
                            key: e,
                            currentPresences: t,
                            leftPresences: r
                        })
                    })), this.onSync((() => {
                        this.channel._trigger("presence", {
                            event: "sync"
                        })
                    }))
                }
                static syncState(e, t, r, n) {
                    const o = this.cloneDeep(e),
                        c = this.transformState(t),
                        h = {},
                        l = {};
                    return this.map(o, ((e, t) => {
                        c[e] || (l[e] = t)
                    })), this.map(c, ((e, t) => {
                        const r = o[e];
                        if (r) {
                            const n = t.map((e => e.presence_ref)),
                                o = r.map((e => e.presence_ref)),
                                c = t.filter((e => o.indexOf(e.presence_ref) < 0)),
                                d = r.filter((e => n.indexOf(e.presence_ref) < 0));
                            c.length > 0 && (h[e] = c), d.length > 0 && (l[e] = d)
                        } else h[e] = t
                    })), this.syncDiff(o, {
                        joins: h,
                        leaves: l
                    }, r, n)
                }
                static syncDiff(e, t, r, n) {
                    const {
                        joins: o,
                        leaves: c
                    } = {
                        joins: this.transformState(t.joins),
                        leaves: this.transformState(t.leaves)
                    };
                    return r || (r = () => {}), n || (n = () => {}), this.map(o, ((t, n) => {
                        var o;
                        const c = null !== (o = e[t]) && void 0 !== o ? o : [];
                        if (e[t] = this.cloneDeep(n), c.length > 0) {
                            const r = e[t].map((e => e.presence_ref)),
                                n = c.filter((e => r.indexOf(e.presence_ref) < 0));
                            e[t].unshift(...n)
                        }
                        r(t, c, n)
                    })), this.map(c, ((t, r) => {
                        let o = e[t];
                        if (!o) return;
                        const c = r.map((e => e.presence_ref));
                        o = o.filter((e => c.indexOf(e.presence_ref) < 0)), e[t] = o, n(t, o, r), 0 === o.length && delete e[t]
                    })), e
                }
                static map(e, t) {
                    return Object.getOwnPropertyNames(e).map((r => t(r, e[r])))
                }
                static transformState(e) {
                    return e = this.cloneDeep(e), Object.getOwnPropertyNames(e).reduce(((t, r) => {
                        const n = e[r];
                        return t[r] = "metas" in n ? n.metas.map((e => (e.presence_ref = e.phx_ref, delete e.phx_ref, delete e.phx_ref_prev, e))) : n, t
                    }), {})
                }
                static cloneDeep(e) {
                    return JSON.parse(JSON.stringify(e))
                }
                onJoin(e) {
                    this.caller.onJoin = e
                }
                onLeave(e) {
                    this.caller.onLeave = e
                }
                onSync(e) {
                    this.caller.onSync = e
                }
                inPendingSyncState() {
                    return !this.joinRef || this.joinRef !== this.channel._joinRef()
                }
            }! function(e) {
                e.ALL = "*", e.INSERT = "INSERT", e.UPDATE = "UPDATE", e.DELETE = "DELETE"
            }(K || (K = {})),
            function(e) {
                e.BROADCAST = "broadcast", e.PRESENCE = "presence", e.POSTGRES_CHANGES = "postgres_changes", e.SYSTEM = "system"
            }(H || (H = {})),
            function(e) {
                e.SUBSCRIBED = "SUBSCRIBED", e.TIMED_OUT = "TIMED_OUT", e.CLOSED = "CLOSED", e.CHANNEL_ERROR = "CHANNEL_ERROR"
            }(G || (G = {}));
            class V {
                constructor(e, t = {
                    config: {}
                }, r) {
                    this.topic = e, this.params = t, this.socket = r, this.bindings = {}, this.state = j.closed, this.joinedOnce = !1, this.pushBuffer = [], this.subTopic = e.replace(/^realtime:/i, ""), this.params.config = Object.assign({
                        broadcast: {
                            ack: !1,
                            self: !1
                        },
                        presence: {
                            key: ""
                        },
                        private: !1
                    }, t.config), this.timeout = this.socket.timeout, this.joinPush = new z(this, O.join, this.params, this.timeout), this.rejoinTimer = new R((() => this._rejoinUntilConnected()), this.socket.reconnectAfterMs), this.joinPush.receive("ok", (() => {
                        this.state = j.joined, this.rejoinTimer.reset(), this.pushBuffer.forEach((e => e.send())), this.pushBuffer = []
                    })), this._onClose((() => {
                        this.rejoinTimer.reset(), this.socket.log("channel", `close ${this.topic} ${this._joinRef()}`), this.state = j.closed, this.socket._remove(this)
                    })), this._onError((e => {
                        this._isLeaving() || this._isClosed() || (this.socket.log("channel", `error ${this.topic}`, e), this.state = j.errored, this.rejoinTimer.scheduleTimeout())
                    })), this.joinPush.receive("timeout", (() => {
                        this._isJoining() && (this.socket.log("channel", `timeout ${this.topic}`, this.joinPush.timeout), this.state = j.errored, this.rejoinTimer.scheduleTimeout())
                    })), this._on(O.reply, {}, ((e, t) => {
                        this._trigger(this._replyEventName(t), e)
                    })), this.presence = new W(this), this.broadcastEndpointURL = M(this.socket.endPoint) + "/api/broadcast", this.private = this.params.config.private || !1
                }
                subscribe(e, t = this.timeout) {
                    var r, n;
                    if (this.socket.isConnected() || this.socket.connect(), this.joinedOnce) throw "tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance"; {
                        const {
                            config: {
                                broadcast: o,
                                presence: c,
                                private: h
                            }
                        } = this.params;
                        this._onError((t => e && e("CHANNEL_ERROR", t))), this._onClose((() => e && e("CLOSED")));
                        const l = {},
                            d = {
                                broadcast: o,
                                presence: c,
                                postgres_changes: null !== (n = null === (r = this.bindings.postgres_changes) || void 0 === r ? void 0 : r.map((e => e.filter))) && void 0 !== n ? n : [],
                                private: h
                            };
                        this.socket.accessToken && (l.access_token = this.socket.accessToken), this.updateJoinPayload(Object.assign({
                            config: d
                        }, l)), this.joinedOnce = !0, this._rejoin(t), this.joinPush.receive("ok", (({
                            postgres_changes: t
                        }) => {
                            var r;
                            if (this.socket.accessToken && this.socket.setAuth(this.socket.accessToken), void 0 !== t) {
                                const n = this.bindings.postgres_changes,
                                    o = null !== (r = null == n ? void 0 : n.length) && void 0 !== r ? r : 0,
                                    c = [];
                                for (let i = 0; i < o; i++) {
                                    const r = n[i],
                                        {
                                            filter: {
                                                event: o,
                                                schema: h,
                                                table: table,
                                                filter: filter
                                            }
                                        } = r,
                                        l = t && t[i];
                                    if (!l || l.event !== o || l.schema !== h || l.table !== table || l.filter !== filter) return this.unsubscribe(), void(e && e("CHANNEL_ERROR", new Error("mismatch between server and client bindings for postgres changes")));
                                    c.push(Object.assign(Object.assign({}, r), {
                                        id: l.id
                                    }))
                                }
                                return this.bindings.postgres_changes = c, void(e && e("SUBSCRIBED"))
                            }
                            e && e("SUBSCRIBED")
                        })).receive("error", (t => {
                            e && e("CHANNEL_ERROR", new Error(JSON.stringify(Object.values(t).join(", ") || "error")))
                        })).receive("timeout", (() => {
                            e && e("TIMED_OUT")
                        }))
                    }
                    return this
                }
                presenceState() {
                    return this.presence.state
                }
                async track(e, t = {}) {
                    return await this.send({
                        type: "presence",
                        event: "track",
                        payload: e
                    }, t.timeout || this.timeout)
                }
                async untrack(e = {}) {
                    return await this.send({
                        type: "presence",
                        event: "untrack"
                    }, e)
                }
                on(e, filter, t) {
                    return this._on(e, filter, t)
                }
                async send(e, t = {}) {
                    var r, n;
                    if (this._canPush() || "broadcast" !== e.type) return new Promise((r => {
                        var n, o, c;
                        const h = this._push(e.type, e, t.timeout || this.timeout);
                        "broadcast" !== e.type || (null === (c = null === (o = null === (n = this.params) || void 0 === n ? void 0 : n.config) || void 0 === o ? void 0 : o.broadcast) || void 0 === c ? void 0 : c.ack) || r("ok"), h.receive("ok", (() => r("ok"))), h.receive("error", (() => r("error"))), h.receive("timeout", (() => r("timed out")))
                    })); {
                        const {
                            event: o,
                            payload: c
                        } = e, h = {
                            method: "POST",
                            headers: {
                                Authorization: this.socket.accessToken ? `Bearer ${this.socket.accessToken}` : "",
                                apikey: this.socket.apiKey ? this.socket.apiKey : "",
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                messages: [{
                                    topic: this.subTopic,
                                    event: o,
                                    payload: c,
                                    private: this.private
                                }]
                            })
                        };
                        try {
                            const e = await this._fetchWithTimeout(this.broadcastEndpointURL, h, null !== (r = t.timeout) && void 0 !== r ? r : this.timeout);
                            return await (null === (n = e.body) || void 0 === n ? void 0 : n.cancel()), e.ok ? "ok" : "error"
                        } catch (e) {
                            return "AbortError" === e.name ? "timed out" : "error"
                        }
                    }
                }
                updateJoinPayload(e) {
                    this.joinPush.updatePayload(e)
                }
                unsubscribe(e = this.timeout) {
                    this.state = j.leaving;
                    const t = () => {
                        this.socket.log("channel", `leave ${this.topic}`), this._trigger(O.close, "leave", this._joinRef())
                    };
                    return this.rejoinTimer.reset(), this.joinPush.destroy(), new Promise((r => {
                        const n = new z(this, O.leave, {}, e);
                        n.receive("ok", (() => {
                            t(), r("ok")
                        })).receive("timeout", (() => {
                            t(), r("timed out")
                        })).receive("error", (() => {
                            r("error")
                        })), n.send(), this._canPush() || n.trigger("ok", {})
                    }))
                }
                async _fetchWithTimeout(e, t, r) {
                    const n = new AbortController,
                        o = setTimeout((() => n.abort()), r),
                        c = await this.socket.fetch(e, Object.assign(Object.assign({}, t), {
                            signal: n.signal
                        }));
                    return clearTimeout(o), c
                }
                _push(e, t, r = this.timeout) {
                    if (!this.joinedOnce) throw `tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;
                    let n = new z(this, e, t, r);
                    return this._canPush() ? n.send() : (n.startTimeout(), this.pushBuffer.push(n)), n
                }
                _onMessage(e, t, r) {
                    return t
                }
                _isMember(e) {
                    return this.topic === e
                }
                _joinRef() {
                    return this.joinPush.ref
                }
                _trigger(e, t, r) {
                    var n, o;
                    const c = e.toLocaleLowerCase(),
                        {
                            close: h,
                            error: l,
                            leave: d,
                            join: f
                        } = O;
                    if (r && [h, l, d, f].indexOf(c) >= 0 && r !== this._joinRef()) return;
                    let v = this._onMessage(c, t, r);
                    if (t && !v) throw "channel onMessage callbacks must return the payload, modified or unmodified";
                    ["insert", "update", "delete"].includes(c) ? null === (n = this.bindings.postgres_changes) || void 0 === n || n.filter((e => {
                        var t, r, n;
                        return "*" === (null === (t = e.filter) || void 0 === t ? void 0 : t.event) || (null === (n = null === (r = e.filter) || void 0 === r ? void 0 : r.event) || void 0 === n ? void 0 : n.toLocaleLowerCase()) === c
                    })).map((e => e.callback(v, r))) : null === (o = this.bindings[c]) || void 0 === o || o.filter((e => {
                        var r, n, o, h, l, d;
                        if (["broadcast", "presence", "postgres_changes"].includes(c)) {
                            if ("id" in e) {
                                const c = e.id,
                                    h = null === (r = e.filter) || void 0 === r ? void 0 : r.event;
                                return c && (null === (n = t.ids) || void 0 === n ? void 0 : n.includes(c)) && ("*" === h || (null == h ? void 0 : h.toLocaleLowerCase()) === (null === (o = t.data) || void 0 === o ? void 0 : o.type.toLocaleLowerCase()))
                            } {
                                const r = null === (l = null === (h = null == e ? void 0 : e.filter) || void 0 === h ? void 0 : h.event) || void 0 === l ? void 0 : l.toLocaleLowerCase();
                                return "*" === r || r === (null === (d = null == t ? void 0 : t.event) || void 0 === d ? void 0 : d.toLocaleLowerCase())
                            }
                        }
                        return e.type.toLocaleLowerCase() === c
                    })).map((e => {
                        if ("object" == typeof v && "ids" in v) {
                            const e = v.data,
                                {
                                    schema: t,
                                    table: table,
                                    commit_timestamp: r,
                                    type: n,
                                    errors: o
                                } = e,
                                c = {
                                    schema: t,
                                    table: table,
                                    commit_timestamp: r,
                                    eventType: n,
                                    new: {},
                                    old: {},
                                    errors: o
                                };
                            v = Object.assign(Object.assign({}, c), this._getPayloadRecords(e))
                        }
                        e.callback(v, r)
                    }))
                }
                _isClosed() {
                    return this.state === j.closed
                }
                _isJoined() {
                    return this.state === j.joined
                }
                _isJoining() {
                    return this.state === j.joining
                }
                _isLeaving() {
                    return this.state === j.leaving
                }
                _replyEventName(e) {
                    return `chan_reply_${e}`
                }
                _on(e, filter, t) {
                    const r = e.toLocaleLowerCase(),
                        n = {
                            type: r,
                            filter: filter,
                            callback: t
                        };
                    return this.bindings[r] ? this.bindings[r].push(n) : this.bindings[r] = [n], this
                }
                _off(e, filter) {
                    const t = e.toLocaleLowerCase();
                    return this.bindings[t] = this.bindings[t].filter((e => {
                        var r;
                        return !((null === (r = e.type) || void 0 === r ? void 0 : r.toLocaleLowerCase()) === t && V.isEqual(e.filter, filter))
                    })), this
                }
                static isEqual(e, t) {
                    if (Object.keys(e).length !== Object.keys(t).length) return !1;
                    for (const r in e)
                        if (e[r] !== t[r]) return !1;
                    return !0
                }
                _rejoinUntilConnected() {
                    this.rejoinTimer.scheduleTimeout(), this.socket.isConnected() && this._rejoin()
                }
                _onClose(e) {
                    this._on(O.close, {}, e)
                }
                _onError(e) {
                    this._on(O.error, {}, (t => e(t)))
                }
                _canPush() {
                    return this.socket.isConnected() && this._isJoined()
                }
                _rejoin(e = this.timeout) {
                    this._isLeaving() || (this.socket._leaveOpenTopic(this.topic), this.state = j.joining, this.joinPush.resend(e))
                }
                _getPayloadRecords(e) {
                    const t = {
                        new: {},
                        old: {}
                    };
                    return "INSERT" !== e.type && "UPDATE" !== e.type || (t.new = C(e.columns, e.record)), "UPDATE" !== e.type && "DELETE" !== e.type || (t.old = C(e.columns, e.old_record)), t
                }
            }
            const Y = () => {},
                Q = "undefined" != typeof WebSocket;
            class X {
                constructor(e, t) {
                    var n;
                    this.accessToken = null, this.apiKey = null, this.channels = [], this.endPoint = "", this.httpEndpoint = "", this.headers = T, this.params = {}, this.timeout = 1e4, this.heartbeatIntervalMs = 3e4, this.heartbeatTimer = void 0, this.pendingHeartbeatRef = null, this.ref = 0, this.logger = Y, this.conn = null, this.sendBuffer = [], this.serializer = new A, this.stateChangeCallbacks = {
                        open: [],
                        close: [],
                        error: [],
                        message: []
                    }, this._resolveFetch = e => {
                        let t;
                        return t = e || ("undefined" == typeof fetch ? (...e) => Promise.resolve().then(r.bind(null, 352)).then((({
                            default: t
                        }) => t(...e))) : fetch), (...e) => t(...e)
                    }, this.endPoint = `${e}/${E.websocket}`, this.httpEndpoint = M(e), (null == t ? void 0 : t.transport) ? this.transport = t.transport : this.transport = null, (null == t ? void 0 : t.params) && (this.params = t.params), (null == t ? void 0 : t.headers) && (this.headers = Object.assign(Object.assign({}, this.headers), t.headers)), (null == t ? void 0 : t.timeout) && (this.timeout = t.timeout), (null == t ? void 0 : t.logger) && (this.logger = t.logger), (null == t ? void 0 : t.heartbeatIntervalMs) && (this.heartbeatIntervalMs = t.heartbeatIntervalMs);
                    const o = null === (n = null == t ? void 0 : t.params) || void 0 === n ? void 0 : n.apikey;
                    if (o && (this.accessToken = o, this.apiKey = o), this.reconnectAfterMs = (null == t ? void 0 : t.reconnectAfterMs) ? t.reconnectAfterMs : e => [1e3, 2e3, 5e3, 1e4][e - 1] || 1e4, this.encode = (null == t ? void 0 : t.encode) ? t.encode : (e, t) => t(JSON.stringify(e)), this.decode = (null == t ? void 0 : t.decode) ? t.decode : this.serializer.decode.bind(this.serializer), this.reconnectTimer = new R((async () => {
                            this.disconnect(), this.connect()
                        }), this.reconnectAfterMs), this.fetch = this._resolveFetch(null == t ? void 0 : t.fetch), null == t ? void 0 : t.worker) {
                        if ("undefined" != typeof window && !window.Worker) throw new Error("Web Worker is not supported");
                        this.worker = (null == t ? void 0 : t.worker) || !1, this.workerUrl = null == t ? void 0 : t.workerUrl
                    }
                }
                connect() {
                    if (!this.conn)
                        if (this.transport) this.conn = new this.transport(this._endPointURL(), void 0, {
                            headers: this.headers
                        });
                        else {
                            if (Q) return this.conn = new WebSocket(this._endPointURL()), void this.setupConnection();
                            this.conn = new Z(this._endPointURL(), void 0, {
                                close: () => {
                                    this.conn = null
                                }
                            }), r.e(38).then(r.t.bind(null, 409, 7)).then((({
                                default: e
                            }) => {
                                this.conn = new e(this._endPointURL(), void 0, {
                                    headers: this.headers
                                }), this.setupConnection()
                            }))
                        }
                }
                disconnect(code, e) {
                    this.conn && (this.conn.onclose = function() {}, code ? this.conn.close(code, null != e ? e : "") : this.conn.close(), this.conn = null, this.heartbeatTimer && clearInterval(this.heartbeatTimer), this.reconnectTimer.reset())
                }
                getChannels() {
                    return this.channels
                }
                async removeChannel(e) {
                    const t = await e.unsubscribe();
                    return 0 === this.channels.length && this.disconnect(), t
                }
                async removeAllChannels() {
                    const e = await Promise.all(this.channels.map((e => e.unsubscribe())));
                    return this.disconnect(), e
                }
                log(e, t, data) {
                    this.logger(e, t, data)
                }
                connectionState() {
                    switch (this.conn && this.conn.readyState) {
                        case S.connecting:
                            return P.Connecting;
                        case S.open:
                            return P.Open;
                        case S.closing:
                            return P.Closing;
                        default:
                            return P.Closed
                    }
                }
                isConnected() {
                    return this.connectionState() === P.Open
                }
                channel(e, t = {
                    config: {}
                }) {
                    const r = new V(`realtime:${e}`, t, this);
                    return this.channels.push(r), r
                }
                push(data) {
                    const {
                        topic: e,
                        event: t,
                        payload: r,
                        ref: n
                    } = data, o = () => {
                        this.encode(data, (e => {
                            var t;
                            null === (t = this.conn) || void 0 === t || t.send(e)
                        }))
                    };
                    this.log("push", `${e} ${t} (${n})`, r), this.isConnected() ? o() : this.sendBuffer.push(o)
                }
                setAuth(e) {
                    this.accessToken = e, this.channels.forEach((t => {
                        e && t.updateJoinPayload({
                            access_token: e
                        }), t.joinedOnce && t._isJoined() && t._push(O.access_token, {
                            access_token: e
                        })
                    }))
                }
                _makeRef() {
                    let e = this.ref + 1;
                    return e === this.ref ? this.ref = 0 : this.ref = e, this.ref.toString()
                }
                _leaveOpenTopic(e) {
                    let t = this.channels.find((t => t.topic === e && (t._isJoined() || t._isJoining())));
                    t && (this.log("transport", `leaving duplicate topic "${e}"`), t.unsubscribe())
                }
                _remove(e) {
                    this.channels = this.channels.filter((t => t._joinRef() !== e._joinRef()))
                }
                setupConnection() {
                    this.conn && (this.conn.binaryType = "arraybuffer", this.conn.onopen = () => this._onConnOpen(), this.conn.onerror = e => this._onConnError(e), this.conn.onmessage = e => this._onConnMessage(e), this.conn.onclose = e => this._onConnClose(e))
                }
                _endPointURL() {
                    return this._appendParams(this.endPoint, Object.assign({}, this.params, {
                        vsn: "1.0.0"
                    }))
                }
                _onConnMessage(e) {
                    this.decode(e.data, (e => {
                        let {
                            topic: t,
                            event: r,
                            payload: n,
                            ref: o
                        } = e;
                        (o && o === this.pendingHeartbeatRef || r === (null == n ? void 0 : n.type)) && (this.pendingHeartbeatRef = null), this.log("receive", `${n.status||""} ${t} ${r} ${o&&"("+o+")"||""}`, n), this.channels.filter((e => e._isMember(t))).forEach((e => e._trigger(r, n, o))), this.stateChangeCallbacks.message.forEach((t => t(e)))
                    }))
                }
                async _onConnOpen() {
                    if (this.log("transport", `connected to ${this._endPointURL()}`), this._flushSendBuffer(), this.reconnectTimer.reset(), this.worker) {
                        this.workerUrl ? this.log("worker", `starting worker for from ${this.workerUrl}`) : this.log("worker", "starting default worker");
                        const e = this._workerObjectUrl(this.workerUrl);
                        this.workerRef = new Worker(e), this.workerRef.onerror = e => {
                            this.log("worker", "worker error", e.message), this.workerRef.terminate()
                        }, this.workerRef.onmessage = e => {
                            "keepAlive" === e.data.event && this._sendHeartbeat()
                        }, this.workerRef.postMessage({
                            event: "start",
                            interval: this.heartbeatIntervalMs
                        })
                    } else this.heartbeatTimer && clearInterval(this.heartbeatTimer), this.heartbeatTimer = setInterval((() => this._sendHeartbeat()), this.heartbeatIntervalMs);
                    this.stateChangeCallbacks.open.forEach((e => e()))
                }
                _onConnClose(e) {
                    this.log("transport", "close", e), this._triggerChanError(), this.heartbeatTimer && clearInterval(this.heartbeatTimer), this.reconnectTimer.scheduleTimeout(), this.stateChangeCallbacks.close.forEach((t => t(e)))
                }
                _onConnError(e) {
                    this.log("transport", e.message), this._triggerChanError(), this.stateChangeCallbacks.error.forEach((t => t(e)))
                }
                _triggerChanError() {
                    this.channels.forEach((e => e._trigger(O.error)))
                }
                _appendParams(e, t) {
                    if (0 === Object.keys(t).length) return e;
                    const r = e.match(/\?/) ? "&" : "?";
                    return `${e}${r}${new URLSearchParams(t)}`
                }
                _flushSendBuffer() {
                    this.isConnected() && this.sendBuffer.length > 0 && (this.sendBuffer.forEach((e => e())), this.sendBuffer = [])
                }
                _sendHeartbeat() {
                    var e;
                    if (this.isConnected()) {
                        if (this.pendingHeartbeatRef) return this.pendingHeartbeatRef = null, this.log("transport", "heartbeat timeout. Attempting to re-establish connection"), void(null === (e = this.conn) || void 0 === e || e.close(1e3, "hearbeat timeout"));
                        this.pendingHeartbeatRef = this._makeRef(), this.push({
                            topic: "phoenix",
                            event: "heartbeat",
                            payload: {},
                            ref: this.pendingHeartbeatRef
                        }), this.setAuth(this.accessToken)
                    }
                }
                _workerObjectUrl(e) {
                    let t;
                    if (e) t = e;
                    else {
                        const e = new Blob(['\n  addEventListener("message", (e) => {\n    if (e.data.event === "start") {\n      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);\n    }\n  });'], {
                            type: "application/javascript"
                        });
                        t = URL.createObjectURL(e)
                    }
                    return t
                }
            }
            class Z {
                constructor(address, e, t) {
                    this.binaryType = "arraybuffer", this.onclose = () => {}, this.onerror = () => {}, this.onmessage = () => {}, this.onopen = () => {}, this.readyState = S.connecting, this.send = () => {}, this.url = null, this.url = address, this.close = t.close
                }
            }
            var ee = r(397);
            const te = {
                "X-Client-Info": "storage-js/2.7.1"
            };
            var se = r(357),
                re = r(382),
                ie = r(356),
                ne = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(o, c) {
                        function h(e) {
                            try {
                                d(n.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                d(n.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function d(e) {
                            var t;
                            e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(h, l)
                        }
                        d((n = n.apply(e, t || [])).next())
                    }))
                };
            class oe {
                constructor(e, t = {}, r) {
                    this.url = e, this.headers = Object.assign(Object.assign({}, te), t), this.fetch = Object(ie.b)(r)
                }
                listBuckets() {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.a)(this.fetch, `${this.url}/bucket`, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                getBucket(e) {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.a)(this.fetch, `${this.url}/bucket/${e}`, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                createBucket(e, t = {
                    public: !1
                }) {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.c)(this.fetch, `${this.url}/bucket`, {
                                    id: e,
                                    name: e,
                                    public: t.public,
                                    file_size_limit: t.fileSizeLimit,
                                    allowed_mime_types: t.allowedMimeTypes
                                }, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                updateBucket(e, t) {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.d)(this.fetch, `${this.url}/bucket/${e}`, {
                                    id: e,
                                    name: e,
                                    public: t.public,
                                    file_size_limit: t.fileSizeLimit,
                                    allowed_mime_types: t.allowedMimeTypes
                                }, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                emptyBucket(e) {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.c)(this.fetch, `${this.url}/bucket/${e}/empty`, {}, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                deleteBucket(e) {
                    return ne(this, void 0, void 0, (function*() {
                        try {
                            return {
                                data: yield Object(re.e)(this.fetch, `${this.url}/bucket/${e}`, {}, {
                                    headers: this.headers
                                }), error: null
                            }
                        } catch (e) {
                            if (Object(se.d)(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
            }
            class ae extends oe {
                constructor(e, t = {}, r) {
                    super(e, t, r)
                }
                from(e) {
                    return new ee.a(this.url, this.headers, e, this.fetch)
                }
            }
            let ce = "";
            ce = "undefined" != typeof Deno ? "deno" : "undefined" != typeof document ? "web" : "undefined" != typeof navigator && "ReactNative" === navigator.product ? "react-native" : "node";
            const he = {
                    headers: {
                        "X-Client-Info": `supabase-js-${ce}/2.46.1`
                    }
                },
                le = {
                    schema: "public"
                },
                ue = {
                    autoRefreshToken: !0,
                    persistSession: !0,
                    detectSessionInUrl: !0,
                    flowType: "implicit"
                },
                de = {};
            var fe = r(352),
                pe = function(e, t, r, n) {
                    return new(r || (r = Promise))((function(o, c) {
                        function h(e) {
                            try {
                                d(n.next(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function l(e) {
                            try {
                                d(n.throw(e))
                            } catch (e) {
                                c(e)
                            }
                        }

                        function d(e) {
                            var t;
                            e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                e(t)
                            }))).then(h, l)
                        }
                        d((n = n.apply(e, t || [])).next())
                    }))
                };
            const ge = e => {
                    let t;
                    return t = e || ("undefined" == typeof fetch ? fe.default : fetch), (...e) => t(...e)
                },
                ve = (e, t, r) => {
                    const n = ge(r),
                        o = "undefined" == typeof Headers ? fe.Headers : Headers;
                    return (input, r) => pe(void 0, void 0, void 0, (function*() {
                        var c;
                        const h = null !== (c = yield t()) && void 0 !== c ? c : e;
                        let l = new o(null == r ? void 0 : r.headers);
                        return l.has("apikey") || l.set("apikey", e), l.has("Authorization") || l.set("Authorization", `Bearer ${h}`), n(input, Object.assign(Object.assign({}, r), {
                            headers: l
                        }))
                    }))
                };
            var ye = function(e, t, r, n) {
                return new(r || (r = Promise))((function(o, c) {
                    function h(e) {
                        try {
                            d(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            d(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function d(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(h, l)
                    }
                    d((n = n.apply(e, t || [])).next())
                }))
            };
            const me = "2.65.1",
                we = {
                    "X-Client-Info": `gotrue-js/${me}`
                },
                _e = "X-Supabase-Api-Version",
                be = {
                    timestamp: Date.parse("2024-01-01T00:00:00.0Z"),
                    name: "2024-01-01"
                };
            const ke = () => "undefined" != typeof document,
                Te = {
                    tested: !1,
                    writable: !1
                },
                Se = () => {
                    if (!ke()) return !1;
                    try {
                        if ("object" != typeof globalThis.localStorage) return !1
                    } catch (e) {
                        return !1
                    }
                    if (Te.tested) return Te.writable;
                    const e = `lswt-${Math.random()}${Math.random()}`;
                    try {
                        globalThis.localStorage.setItem(e, e), globalThis.localStorage.removeItem(e), Te.tested = !0, Te.writable = !0
                    } catch (e) {
                        Te.tested = !0, Te.writable = !1
                    }
                    return Te.writable
                };

            function je(e) {
                const t = {},
                    r = new URL(e);
                if (r.hash && "#" === r.hash[0]) try {
                    new URLSearchParams(r.hash.substring(1)).forEach(((e, r) => {
                        t[r] = e
                    }))
                } catch (e) {}
                return r.searchParams.forEach(((e, r) => {
                    t[r] = e
                })), t
            }
            const Oe = e => {
                    let t;
                    return t = e || ("undefined" == typeof fetch ? (...e) => Promise.resolve().then(r.bind(null, 352)).then((({
                        default: t
                    }) => t(...e))) : fetch), (...e) => t(...e)
                },
                Ee = async (e, t, data) => {
                    await e.setItem(t, JSON.stringify(data))
                },
                Pe = async (e, t) => {
                    const r = await e.getItem(t);
                    if (!r) return null;
                    try {
                        return JSON.parse(r)
                    } catch (e) {
                        return r
                    }
                },
                $e = async (e, t) => {
                    await e.removeItem(t)
                };
            class Ae {
                constructor() {
                    this.promise = new Ae.promiseConstructor(((e, t) => {
                        this.resolve = e, this.reject = t
                    }))
                }
            }

            function Re(e) {
                const t = e.split(".");
                if (3 !== t.length) throw new Error("JWT is not valid: not a JWT structure");
                if (!/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i.test(t[1])) throw new Error("JWT is not valid: payload is not in base64url format");
                const r = t[1];
                return JSON.parse(function(e) {
                    const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
                    let r, n, o, c, h, l, d, f = "",
                        i = 0;
                    for (e = e.replace("-", "+").replace("_", "/"); i < e.length;) c = t.indexOf(e.charAt(i++)), h = t.indexOf(e.charAt(i++)), l = t.indexOf(e.charAt(i++)), d = t.indexOf(e.charAt(i++)), r = c << 2 | h >> 4, n = (15 & h) << 4 | l >> 2, o = (3 & l) << 6 | d, f += String.fromCharCode(r), 64 != l && 0 != n && (f += String.fromCharCode(n)), 64 != d && 0 != o && (f += String.fromCharCode(o));
                    return f
                }(r))
            }

            function Ce(e) {
                return ("0" + e.toString(16)).substr(-2)
            }
            async function xe(e) {
                if (!("undefined" != typeof crypto && void 0 !== crypto.subtle && "undefined" != typeof TextEncoder)) return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."), e;
                const t = await async function(e) {
                    const t = (new TextEncoder).encode(e),
                        r = await crypto.subtle.digest("SHA-256", t),
                        n = new Uint8Array(r);
                    return Array.from(n).map((e => String.fromCharCode(e))).join("")
                }(e);
                return btoa(t).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
            }
            async function Ie(e, t, r = !1) {
                const n = function() {
                    const e = new Uint32Array(56);
                    if ("undefined" == typeof crypto) {
                        const e = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",
                            t = e.length;
                        let r = "";
                        for (let i = 0; i < 56; i++) r += e.charAt(Math.floor(Math.random() * t));
                        return r
                    }
                    return crypto.getRandomValues(e), Array.from(e, Ce).join("")
                }();
                let o = n;
                r && (o += "/PASSWORD_RECOVERY"), await Ee(e, `${t}-code-verifier`, o);
                const c = await xe(n);
                return [c, n === c ? "plain" : "s256"]
            }
            Ae.promiseConstructor = Promise;
            const Le = /^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;
            class Ue extends Error {
                constructor(e, t, code) {
                    super(e), this.__isAuthError = !0, this.name = "AuthError", this.status = t, this.code = code
                }
            }

            function De(e) {
                return "object" == typeof e && null !== e && "__isAuthError" in e
            }
            class Ne extends Ue {
                constructor(e, t, code) {
                    super(e, t, code), this.name = "AuthApiError", this.status = t, this.code = code
                }
            }
            class Be extends Ue {
                constructor(e, t) {
                    super(e), this.name = "AuthUnknownError", this.originalError = t
                }
            }
            class Fe extends Ue {
                constructor(e, t, r, code) {
                    super(e, r, code), this.name = t, this.status = r
                }
            }
            class Me extends Fe {
                constructor() {
                    super("Auth session missing!", "AuthSessionMissingError", 400, void 0)
                }
            }
            class qe extends Fe {
                constructor() {
                    super("Auth session or user missing", "AuthInvalidTokenResponseError", 500, void 0)
                }
            }
            class ze extends Fe {
                constructor(e) {
                    super(e, "AuthInvalidCredentialsError", 400, void 0)
                }
            }
            class Je extends Fe {
                constructor(e, details = null) {
                    super(e, "AuthImplicitGrantRedirectError", 500, void 0), this.details = null, this.details = details
                }
                toJSON() {
                    return {
                        name: this.name,
                        message: this.message,
                        status: this.status,
                        details: this.details
                    }
                }
            }
            class Ke extends Fe {
                constructor(e, details = null) {
                    super(e, "AuthPKCEGrantCodeExchangeError", 500, void 0), this.details = null, this.details = details
                }
                toJSON() {
                    return {
                        name: this.name,
                        message: this.message,
                        status: this.status,
                        details: this.details
                    }
                }
            }
            class He extends Fe {
                constructor(e, t) {
                    super(e, "AuthRetryableFetchError", t, void 0)
                }
            }

            function Ge(e) {
                return De(e) && "AuthRetryableFetchError" === e.name
            }
            class We extends Fe {
                constructor(e, t, r) {
                    super(e, "AuthWeakPasswordError", t, "weak_password"), this.reasons = r
                }
            }
            var Ve = function(s, e) {
                var t = {};
                for (var p in s) Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0 && (t[p] = s[p]);
                if (null != s && "function" == typeof Object.getOwnPropertySymbols) {
                    var i = 0;
                    for (p = Object.getOwnPropertySymbols(s); i < p.length; i++) e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]) && (t[p[i]] = s[p[i]])
                }
                return t
            };
            const Ye = e => e.msg || e.message || e.error_description || e.error || JSON.stringify(e),
                Qe = [502, 503, 504];
            async function Xe(e) {
                var t, r;
                if (!("object" == typeof(r = e) && null !== r && "status" in r && "ok" in r && "json" in r && "function" == typeof r.json)) throw new He(Ye(e), 0);
                if (Qe.includes(e.status)) throw new He(Ye(e), e.status);
                let data, n;
                try {
                    data = await e.json()
                } catch (e) {
                    throw new Be(Ye(e), e)
                }
                const o = function(e) {
                    const t = e.headers.get(_e);
                    if (!t) return null;
                    if (!t.match(Le)) return null;
                    try {
                        return new Date(`${t}T00:00:00.0Z`)
                    } catch (e) {
                        return null
                    }
                }(e);
                if (o && o.getTime() >= be.timestamp && "object" == typeof data && data && "string" == typeof data.code ? n = data.code : "object" == typeof data && data && "string" == typeof data.error_code && (n = data.error_code), n) {
                    if ("weak_password" === n) throw new We(Ye(data), e.status, (null === (t = data.weak_password) || void 0 === t ? void 0 : t.reasons) || []);
                    if ("session_not_found" === n) throw new Me
                } else if ("object" == typeof data && data && "object" == typeof data.weak_password && data.weak_password && Array.isArray(data.weak_password.reasons) && data.weak_password.reasons.length && data.weak_password.reasons.reduce(((a, i) => a && "string" == typeof i), !0)) throw new We(Ye(data), e.status, data.weak_password.reasons);
                throw new Ne(Ye(data), e.status || 500, n)
            }
            async function Ze(e, t, r, n) {
                var o;
                const c = Object.assign({}, null == n ? void 0 : n.headers);
                c[_e] || (c[_e] = be.name), (null == n ? void 0 : n.jwt) && (c.Authorization = `Bearer ${n.jwt}`);
                const h = null !== (o = null == n ? void 0 : n.query) && void 0 !== o ? o : {};
                (null == n ? void 0 : n.redirectTo) && (h.redirect_to = n.redirectTo);
                const l = Object.keys(h).length ? "?" + new URLSearchParams(h).toString() : "",
                    data = await async function(e, t, r, n, o, body) {
                        const c = ((e, t, r, body) => {
                            const n = {
                                method: e,
                                headers: (null == t ? void 0 : t.headers) || {}
                            };
                            return "GET" === e ? n : (n.headers = Object.assign({
                                "Content-Type": "application/json;charset=UTF-8"
                            }, null == t ? void 0 : t.headers), n.body = JSON.stringify(body), Object.assign(Object.assign({}, n), r))
                        })(t, n, o, body);
                        let h;
                        try {
                            h = await e(r, Object.assign({}, c))
                        } catch (e) {
                            throw console.error(e), new He(Ye(e), 0)
                        }
                        h.ok || await Xe(h);
                        if (null == n ? void 0 : n.noResolveJson) return h;
                        try {
                            return await h.json()
                        } catch (e) {
                            await Xe(e)
                        }
                    }(e, t, r + l, {
                        headers: c,
                        noResolveJson: null == n ? void 0 : n.noResolveJson
                    }, {}, null == n ? void 0 : n.body);
                return (null == n ? void 0 : n.xform) ? null == n ? void 0 : n.xform(data) : {
                    data: Object.assign({}, data),
                    error: null
                }
            }

            function et(data) {
                var e;
                let t = null;
                var r;
                (function(data) {
                    return data.access_token && data.refresh_token && data.expires_in
                })(data) && (t = Object.assign({}, data), data.expires_at || (t.expires_at = (r = data.expires_in, Math.round(Date.now() / 1e3) + r)));
                return {
                    data: {
                        session: t,
                        user: null !== (e = data.user) && void 0 !== e ? e : data
                    },
                    error: null
                }
            }

            function tt(data) {
                const e = et(data);
                return !e.error && data.weak_password && "object" == typeof data.weak_password && Array.isArray(data.weak_password.reasons) && data.weak_password.reasons.length && data.weak_password.message && "string" == typeof data.weak_password.message && data.weak_password.reasons.reduce(((a, i) => a && "string" == typeof i), !0) && (e.data.weak_password = data.weak_password), e
            }

            function st(data) {
                var e;
                return {
                    data: {
                        user: null !== (e = data.user) && void 0 !== e ? e : data
                    },
                    error: null
                }
            }

            function it(data) {
                return {
                    data: data,
                    error: null
                }
            }

            function nt(data) {
                const {
                    action_link: e,
                    email_otp: t,
                    hashed_token: r,
                    redirect_to: n,
                    verification_type: o
                } = data, c = Ve(data, ["action_link", "email_otp", "hashed_token", "redirect_to", "verification_type"]);
                return {
                    data: {
                        properties: {
                            action_link: e,
                            email_otp: t,
                            hashed_token: r,
                            redirect_to: n,
                            verification_type: o
                        },
                        user: Object.assign({}, c)
                    },
                    error: null
                }
            }

            function ot(data) {
                return data
            }
            var at = function(s, e) {
                var t = {};
                for (var p in s) Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0 && (t[p] = s[p]);
                if (null != s && "function" == typeof Object.getOwnPropertySymbols) {
                    var i = 0;
                    for (p = Object.getOwnPropertySymbols(s); i < p.length; i++) e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]) && (t[p[i]] = s[p[i]])
                }
                return t
            };
            class ct {
                constructor({
                    url: e = "",
                    headers: t = {},
                    fetch: r
                }) {
                    this.url = e, this.headers = t, this.fetch = Oe(r), this.mfa = {
                        listFactors: this._listFactors.bind(this),
                        deleteFactor: this._deleteFactor.bind(this)
                    }
                }
                async signOut(e, t = "global") {
                    try {
                        return await Ze(this.fetch, "POST", `${this.url}/logout?scope=${t}`, {
                            headers: this.headers,
                            jwt: e,
                            noResolveJson: !0
                        }), {
                            data: null,
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async inviteUserByEmail(e, t = {}) {
                    try {
                        return await Ze(this.fetch, "POST", `${this.url}/invite`, {
                            body: {
                                email: e,
                                data: t.data
                            },
                            headers: this.headers,
                            redirectTo: t.redirectTo,
                            xform: st
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async generateLink(e) {
                    try {
                        const {
                            options: t
                        } = e, r = at(e, ["options"]), body = Object.assign(Object.assign({}, r), t);
                        return "newEmail" in r && (body.new_email = null == r ? void 0 : r.newEmail, delete body.newEmail), await Ze(this.fetch, "POST", `${this.url}/admin/generate_link`, {
                            body: body,
                            headers: this.headers,
                            xform: nt,
                            redirectTo: null == t ? void 0 : t.redirectTo
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                properties: null,
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async createUser(e) {
                    try {
                        return await Ze(this.fetch, "POST", `${this.url}/admin/users`, {
                            body: e,
                            headers: this.headers,
                            xform: st
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async listUsers(e) {
                    var t, r, n, o, c, h, l;
                    try {
                        const d = {
                                nextPage: null,
                                lastPage: 0,
                                total: 0
                            },
                            f = await Ze(this.fetch, "GET", `${this.url}/admin/users`, {
                                headers: this.headers,
                                noResolveJson: !0,
                                query: {
                                    page: null !== (r = null === (t = null == e ? void 0 : e.page) || void 0 === t ? void 0 : t.toString()) && void 0 !== r ? r : "",
                                    per_page: null !== (o = null === (n = null == e ? void 0 : e.perPage) || void 0 === n ? void 0 : n.toString()) && void 0 !== o ? o : ""
                                },
                                xform: ot
                            });
                        if (f.error) throw f.error;
                        const v = await f.json(),
                            y = null !== (c = f.headers.get("x-total-count")) && void 0 !== c ? c : 0,
                            m = null !== (l = null === (h = f.headers.get("link")) || void 0 === h ? void 0 : h.split(",")) && void 0 !== l ? l : [];
                        return m.length > 0 && (m.forEach((link => {
                            const e = parseInt(link.split(";")[0].split("=")[1].substring(0, 1)),
                                t = JSON.parse(link.split(";")[1].split("=")[1]);
                            d[`${t}Page`] = e
                        })), d.total = parseInt(y)), {
                            data: Object.assign(Object.assign({}, v), d),
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                users: []
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async getUserById(e) {
                    try {
                        return await Ze(this.fetch, "GET", `${this.url}/admin/users/${e}`, {
                            headers: this.headers,
                            xform: st
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async updateUserById(e, t) {
                    try {
                        return await Ze(this.fetch, "PUT", `${this.url}/admin/users/${e}`, {
                            body: t,
                            headers: this.headers,
                            xform: st
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async deleteUser(e, t = !1) {
                    try {
                        return await Ze(this.fetch, "DELETE", `${this.url}/admin/users/${e}`, {
                            headers: this.headers,
                            body: {
                                should_soft_delete: t
                            },
                            xform: st
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async _listFactors(e) {
                    try {
                        const {
                            data: data,
                            error: t
                        } = await Ze(this.fetch, "GET", `${this.url}/admin/users/${e.userId}/factors`, {
                            headers: this.headers,
                            xform: e => ({
                                data: {
                                    factors: e
                                },
                                error: null
                            })
                        });
                        return {
                            data: data,
                            error: t
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async _deleteFactor(e) {
                    try {
                        return {
                            data: await Ze(this.fetch, "DELETE", `${this.url}/admin/users/${e.userId}/factors/${e.id}`, {
                                headers: this.headers
                            }),
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
            }
            const ht = {
                getItem: e => Se() ? globalThis.localStorage.getItem(e) : null,
                setItem: (e, t) => {
                    Se() && globalThis.localStorage.setItem(e, t)
                },
                removeItem: e => {
                    Se() && globalThis.localStorage.removeItem(e)
                }
            };

            function lt(e = {}) {
                return {
                    getItem: t => e[t] || null,
                    setItem: (t, r) => {
                        e[t] = r
                    },
                    removeItem: t => {
                        delete e[t]
                    }
                }
            }
            const ut = !!(globalThis && Se() && globalThis.localStorage && "true" === globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug"));
            class ft extends Error {
                constructor(e) {
                    super(e), this.isAcquireTimeout = !0
                }
            }
            class pt extends ft {}
            async function gt(e, t, r) {
                ut && console.log("@supabase/gotrue-js: navigatorLock: acquire lock", e, t);
                const n = new globalThis.AbortController;
                return t > 0 && setTimeout((() => {
                    n.abort(), ut && console.log("@supabase/gotrue-js: navigatorLock acquire timed out", e)
                }), t), await globalThis.navigator.locks.request(e, 0 === t ? {
                    mode: "exclusive",
                    ifAvailable: !0
                } : {
                    mode: "exclusive",
                    signal: n.signal
                }, (async n => {
                    if (!n) {
                        if (0 === t) throw ut && console.log("@supabase/gotrue-js: navigatorLock: not immediately available", e), new pt(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);
                        if (ut) try {
                            const e = await globalThis.navigator.locks.query();
                            console.log("@supabase/gotrue-js: Navigator LockManager state", JSON.stringify(e, null, "  "))
                        } catch (e) {
                            console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state", e)
                        }
                        return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"), await r()
                    }
                    ut && console.log("@supabase/gotrue-js: navigatorLock: acquired", e, n.name);
                    try {
                        return await r()
                    } finally {
                        ut && console.log("@supabase/gotrue-js: navigatorLock: released", e, n.name)
                    }
                }))
            }! function() {
                if ("object" != typeof globalThis) try {
                    Object.defineProperty(Object.prototype, "__magic__", {
                        get: function() {
                            return this
                        },
                        configurable: !0
                    }), __magic__.globalThis = __magic__, delete Object.prototype.__magic__
                } catch (e) {
                    "undefined" != typeof self && (self.globalThis = self)
                }
            }();
            const vt = {
                    url: "http://localhost:9999",
                    storageKey: "supabase.auth.token",
                    autoRefreshToken: !0,
                    persistSession: !0,
                    detectSessionInUrl: !0,
                    headers: we,
                    flowType: "implicit",
                    debug: !1,
                    hasCustomAuthorizationHeader: !1
                },
                yt = 3e4;
            async function mt(e, t, r) {
                return await r()
            }
            class wt {
                constructor(e) {
                    var t, r;
                    this.memoryStorage = null, this.stateChangeEmitters = new Map, this.autoRefreshTicker = null, this.visibilityChangedCallback = null, this.refreshingDeferred = null, this.initializePromise = null, this.detectSessionInUrl = !0, this.hasCustomAuthorizationHeader = !1, this.suppressGetSessionWarning = !1, this.lockAcquired = !1, this.pendingInLock = [], this.broadcastChannel = null, this.logger = console.log, this.instanceID = wt.nextInstanceID, wt.nextInstanceID += 1, this.instanceID > 0 && ke() && console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");
                    const n = Object.assign(Object.assign({}, vt), e);
                    if (this.logDebugMessages = !!n.debug, "function" == typeof n.debug && (this.logger = n.debug), this.persistSession = n.persistSession, this.storageKey = n.storageKey, this.autoRefreshToken = n.autoRefreshToken, this.admin = new ct({
                            url: n.url,
                            headers: n.headers,
                            fetch: n.fetch
                        }), this.url = n.url, this.headers = n.headers, this.fetch = Oe(n.fetch), this.lock = n.lock || mt, this.detectSessionInUrl = n.detectSessionInUrl, this.flowType = n.flowType, this.hasCustomAuthorizationHeader = n.hasCustomAuthorizationHeader, n.lock ? this.lock = n.lock : ke() && (null === (t = null === globalThis || void 0 === globalThis ? void 0 : globalThis.navigator) || void 0 === t ? void 0 : t.locks) ? this.lock = gt : this.lock = mt, this.mfa = {
                            verify: this._verify.bind(this),
                            enroll: this._enroll.bind(this),
                            unenroll: this._unenroll.bind(this),
                            challenge: this._challenge.bind(this),
                            listFactors: this._listFactors.bind(this),
                            challengeAndVerify: this._challengeAndVerify.bind(this),
                            getAuthenticatorAssuranceLevel: this._getAuthenticatorAssuranceLevel.bind(this)
                        }, this.persistSession ? n.storage ? this.storage = n.storage : Se() ? this.storage = ht : (this.memoryStorage = {}, this.storage = lt(this.memoryStorage)) : (this.memoryStorage = {}, this.storage = lt(this.memoryStorage)), ke() && globalThis.BroadcastChannel && this.persistSession && this.storageKey) {
                        try {
                            this.broadcastChannel = new globalThis.BroadcastChannel(this.storageKey)
                        } catch (e) {
                            console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available", e)
                        }
                        null === (r = this.broadcastChannel) || void 0 === r || r.addEventListener("message", (async e => {
                            this._debug("received broadcast notification from other tab or client", e), await this._notifyAllSubscribers(e.data.event, e.data.session, !1)
                        }))
                    }
                    this.initialize()
                }
                _debug(...e) {
                    return this.logDebugMessages && this.logger(`GoTrueClient@${this.instanceID} (${me}) ${(new Date).toISOString()}`, ...e), this
                }
                async initialize() {
                    return this.initializePromise || (this.initializePromise = (async () => await this._acquireLock(-1, (async () => await this._initialize())))()), await this.initializePromise
                }
                async _initialize() {
                    try {
                        const e = !!ke() && await this._isPKCEFlow();
                        if (this._debug("#_initialize()", "begin", "is PKCE flow", e), e || this.detectSessionInUrl && this._isImplicitGrantFlow()) {
                            const {
                                data: data,
                                error: t
                            } = await this._getSessionFromURL(e);
                            if (t) return this._debug("#_initialize()", "error detecting session from URL", t), "identity_already_exists" === (null == t ? void 0 : t.code) || await this._removeSession(), {
                                error: t
                            };
                            const {
                                session: r,
                                redirectType: n
                            } = data;
                            return this._debug("#_initialize()", "detected session in URL", r, "redirect type", n), await this._saveSession(r), setTimeout((async () => {
                                "recovery" === n ? await this._notifyAllSubscribers("PASSWORD_RECOVERY", r) : await this._notifyAllSubscribers("SIGNED_IN", r)
                            }), 0), {
                                error: null
                            }
                        }
                        return await this._recoverAndRefresh(), {
                            error: null
                        }
                    } catch (e) {
                        return De(e) ? {
                            error: e
                        } : {
                            error: new Be("Unexpected error during initialization", e)
                        }
                    } finally {
                        await this._handleVisibilityChange(), this._debug("#_initialize()", "end")
                    }
                }
                async signInAnonymously(e) {
                    var t, r, n;
                    try {
                        const o = await Ze(this.fetch, "POST", `${this.url}/signup`, {
                                headers: this.headers,
                                body: {
                                    data: null !== (r = null === (t = null == e ? void 0 : e.options) || void 0 === t ? void 0 : t.data) && void 0 !== r ? r : {},
                                    gotrue_meta_security: {
                                        captcha_token: null === (n = null == e ? void 0 : e.options) || void 0 === n ? void 0 : n.captchaToken
                                    }
                                },
                                xform: et
                            }),
                            {
                                data: data,
                                error: c
                            } = o;
                        if (c || !data) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: c
                        };
                        const h = data.session,
                            l = data.user;
                        return data.session && (await this._saveSession(data.session), await this._notifyAllSubscribers("SIGNED_IN", h)), {
                            data: {
                                user: l,
                                session: h
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signUp(e) {
                    var t, r, n;
                    try {
                        let o;
                        if ("email" in e) {
                            const {
                                email: r,
                                password: n,
                                options: c
                            } = e;
                            let h = null,
                                l = null;
                            "pkce" === this.flowType && ([h, l] = await Ie(this.storage, this.storageKey)), o = await Ze(this.fetch, "POST", `${this.url}/signup`, {
                                headers: this.headers,
                                redirectTo: null == c ? void 0 : c.emailRedirectTo,
                                body: {
                                    email: r,
                                    password: n,
                                    data: null !== (t = null == c ? void 0 : c.data) && void 0 !== t ? t : {},
                                    gotrue_meta_security: {
                                        captcha_token: null == c ? void 0 : c.captchaToken
                                    },
                                    code_challenge: h,
                                    code_challenge_method: l
                                },
                                xform: et
                            })
                        } else {
                            if (!("phone" in e)) throw new ze("You must provide either an email or phone number and a password"); {
                                const {
                                    phone: t,
                                    password: c,
                                    options: h
                                } = e;
                                o = await Ze(this.fetch, "POST", `${this.url}/signup`, {
                                    headers: this.headers,
                                    body: {
                                        phone: t,
                                        password: c,
                                        data: null !== (r = null == h ? void 0 : h.data) && void 0 !== r ? r : {},
                                        channel: null !== (n = null == h ? void 0 : h.channel) && void 0 !== n ? n : "sms",
                                        gotrue_meta_security: {
                                            captcha_token: null == h ? void 0 : h.captchaToken
                                        }
                                    },
                                    xform: et
                                })
                            }
                        }
                        const {
                            data: data,
                            error: c
                        } = o;
                        if (c || !data) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: c
                        };
                        const h = data.session,
                            l = data.user;
                        return data.session && (await this._saveSession(data.session), await this._notifyAllSubscribers("SIGNED_IN", h)), {
                            data: {
                                user: l,
                                session: h
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signInWithPassword(e) {
                    try {
                        let t;
                        if ("email" in e) {
                            const {
                                email: r,
                                password: n,
                                options: o
                            } = e;
                            t = await Ze(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                                headers: this.headers,
                                body: {
                                    email: r,
                                    password: n,
                                    gotrue_meta_security: {
                                        captcha_token: null == o ? void 0 : o.captchaToken
                                    }
                                },
                                xform: tt
                            })
                        } else {
                            if (!("phone" in e)) throw new ze("You must provide either an email or phone number and a password"); {
                                const {
                                    phone: r,
                                    password: n,
                                    options: o
                                } = e;
                                t = await Ze(this.fetch, "POST", `${this.url}/token?grant_type=password`, {
                                    headers: this.headers,
                                    body: {
                                        phone: r,
                                        password: n,
                                        gotrue_meta_security: {
                                            captcha_token: null == o ? void 0 : o.captchaToken
                                        }
                                    },
                                    xform: tt
                                })
                            }
                        }
                        const {
                            data: data,
                            error: r
                        } = t;
                        return r ? {
                            data: {
                                user: null,
                                session: null
                            },
                            error: r
                        } : data && data.session && data.user ? (data.session && (await this._saveSession(data.session), await this._notifyAllSubscribers("SIGNED_IN", data.session)), {
                            data: Object.assign({
                                user: data.user,
                                session: data.session
                            }, data.weak_password ? {
                                weakPassword: data.weak_password
                            } : null),
                            error: r
                        }) : {
                            data: {
                                user: null,
                                session: null
                            },
                            error: new qe
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signInWithOAuth(e) {
                    var t, r, n, o;
                    return await this._handleProviderSignIn(e.provider, {
                        redirectTo: null === (t = e.options) || void 0 === t ? void 0 : t.redirectTo,
                        scopes: null === (r = e.options) || void 0 === r ? void 0 : r.scopes,
                        queryParams: null === (n = e.options) || void 0 === n ? void 0 : n.queryParams,
                        skipBrowserRedirect: null === (o = e.options) || void 0 === o ? void 0 : o.skipBrowserRedirect
                    })
                }
                async exchangeCodeForSession(e) {
                    return await this.initializePromise, this._acquireLock(-1, (async () => this._exchangeCodeForSession(e)))
                }
                async _exchangeCodeForSession(e) {
                    const t = await Pe(this.storage, `${this.storageKey}-code-verifier`),
                        [r, n] = (null != t ? t : "").split("/");
                    try {
                        const {
                            data: data,
                            error: t
                        } = await Ze(this.fetch, "POST", `${this.url}/token?grant_type=pkce`, {
                            headers: this.headers,
                            body: {
                                auth_code: e,
                                code_verifier: r
                            },
                            xform: et
                        });
                        if (await $e(this.storage, `${this.storageKey}-code-verifier`), t) throw t;
                        return data && data.session && data.user ? (data.session && (await this._saveSession(data.session), await this._notifyAllSubscribers("SIGNED_IN", data.session)), {
                            data: Object.assign(Object.assign({}, data), {
                                redirectType: null != n ? n : null
                            }),
                            error: t
                        }) : {
                            data: {
                                user: null,
                                session: null,
                                redirectType: null
                            },
                            error: new qe
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null,
                                redirectType: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signInWithIdToken(e) {
                    try {
                        const {
                            options: t,
                            provider: r,
                            token: n,
                            access_token: o,
                            nonce: c
                        } = e, h = await Ze(this.fetch, "POST", `${this.url}/token?grant_type=id_token`, {
                            headers: this.headers,
                            body: {
                                provider: r,
                                id_token: n,
                                access_token: o,
                                nonce: c,
                                gotrue_meta_security: {
                                    captcha_token: null == t ? void 0 : t.captchaToken
                                }
                            },
                            xform: et
                        }), {
                            data: data,
                            error: l
                        } = h;
                        return l ? {
                            data: {
                                user: null,
                                session: null
                            },
                            error: l
                        } : data && data.session && data.user ? (data.session && (await this._saveSession(data.session), await this._notifyAllSubscribers("SIGNED_IN", data.session)), {
                            data: data,
                            error: l
                        }) : {
                            data: {
                                user: null,
                                session: null
                            },
                            error: new qe
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signInWithOtp(e) {
                    var t, r, n, o, c;
                    try {
                        if ("email" in e) {
                            const {
                                email: n,
                                options: o
                            } = e;
                            let c = null,
                                h = null;
                            "pkce" === this.flowType && ([c, h] = await Ie(this.storage, this.storageKey));
                            const {
                                error: l
                            } = await Ze(this.fetch, "POST", `${this.url}/otp`, {
                                headers: this.headers,
                                body: {
                                    email: n,
                                    data: null !== (t = null == o ? void 0 : o.data) && void 0 !== t ? t : {},
                                    create_user: null === (r = null == o ? void 0 : o.shouldCreateUser) || void 0 === r || r,
                                    gotrue_meta_security: {
                                        captcha_token: null == o ? void 0 : o.captchaToken
                                    },
                                    code_challenge: c,
                                    code_challenge_method: h
                                },
                                redirectTo: null == o ? void 0 : o.emailRedirectTo
                            });
                            return {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: l
                            }
                        }
                        if ("phone" in e) {
                            const {
                                phone: t,
                                options: r
                            } = e, {
                                data: data,
                                error: h
                            } = await Ze(this.fetch, "POST", `${this.url}/otp`, {
                                headers: this.headers,
                                body: {
                                    phone: t,
                                    data: null !== (n = null == r ? void 0 : r.data) && void 0 !== n ? n : {},
                                    create_user: null === (o = null == r ? void 0 : r.shouldCreateUser) || void 0 === o || o,
                                    gotrue_meta_security: {
                                        captcha_token: null == r ? void 0 : r.captchaToken
                                    },
                                    channel: null !== (c = null == r ? void 0 : r.channel) && void 0 !== c ? c : "sms"
                                }
                            });
                            return {
                                data: {
                                    user: null,
                                    session: null,
                                    messageId: null == data ? void 0 : data.message_id
                                },
                                error: h
                            }
                        }
                        throw new ze("You must provide either an email or phone number.")
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async verifyOtp(e) {
                    var t, r;
                    try {
                        let n, o;
                        "options" in e && (n = null === (t = e.options) || void 0 === t ? void 0 : t.redirectTo, o = null === (r = e.options) || void 0 === r ? void 0 : r.captchaToken);
                        const {
                            data: data,
                            error: c
                        } = await Ze(this.fetch, "POST", `${this.url}/verify`, {
                            headers: this.headers,
                            body: Object.assign(Object.assign({}, e), {
                                gotrue_meta_security: {
                                    captcha_token: o
                                }
                            }),
                            redirectTo: n,
                            xform: et
                        });
                        if (c) throw c;
                        if (!data) throw new Error("An error occurred on token verification.");
                        const h = data.session,
                            l = data.user;
                        return (null == h ? void 0 : h.access_token) && (await this._saveSession(h), await this._notifyAllSubscribers("recovery" == e.type ? "PASSWORD_RECOVERY" : "SIGNED_IN", h)), {
                            data: {
                                user: l,
                                session: h
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async signInWithSSO(e) {
                    var t, r, n;
                    try {
                        let o = null,
                            c = null;
                        return "pkce" === this.flowType && ([o, c] = await Ie(this.storage, this.storageKey)), await Ze(this.fetch, "POST", `${this.url}/sso`, {
                            body: Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({}, "providerId" in e ? {
                                provider_id: e.providerId
                            } : null), "domain" in e ? {
                                domain: e.domain
                            } : null), {
                                redirect_to: null !== (r = null === (t = e.options) || void 0 === t ? void 0 : t.redirectTo) && void 0 !== r ? r : void 0
                            }), (null === (n = null == e ? void 0 : e.options) || void 0 === n ? void 0 : n.captchaToken) ? {
                                gotrue_meta_security: {
                                    captcha_token: e.options.captchaToken
                                }
                            } : null), {
                                skip_http_redirect: !0,
                                code_challenge: o,
                                code_challenge_method: c
                            }),
                            headers: this.headers,
                            xform: it
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async reauthenticate() {
                    return await this.initializePromise, await this._acquireLock(-1, (async () => await this._reauthenticate()))
                }
                async _reauthenticate() {
                    try {
                        return await this._useSession((async e => {
                            const {
                                data: {
                                    session: t
                                },
                                error: r
                            } = e;
                            if (r) throw r;
                            if (!t) throw new Me;
                            const {
                                error: n
                            } = await Ze(this.fetch, "GET", `${this.url}/reauthenticate`, {
                                headers: this.headers,
                                jwt: t.access_token
                            });
                            return {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: n
                            }
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async resend(e) {
                    try {
                        const t = `${this.url}/resend`;
                        if ("email" in e) {
                            const {
                                email: r,
                                type: n,
                                options: o
                            } = e, {
                                error: c
                            } = await Ze(this.fetch, "POST", t, {
                                headers: this.headers,
                                body: {
                                    email: r,
                                    type: n,
                                    gotrue_meta_security: {
                                        captcha_token: null == o ? void 0 : o.captchaToken
                                    }
                                },
                                redirectTo: null == o ? void 0 : o.emailRedirectTo
                            });
                            return {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: c
                            }
                        }
                        if ("phone" in e) {
                            const {
                                phone: r,
                                type: n,
                                options: o
                            } = e, {
                                data: data,
                                error: c
                            } = await Ze(this.fetch, "POST", t, {
                                headers: this.headers,
                                body: {
                                    phone: r,
                                    type: n,
                                    gotrue_meta_security: {
                                        captcha_token: null == o ? void 0 : o.captchaToken
                                    }
                                }
                            });
                            return {
                                data: {
                                    user: null,
                                    session: null,
                                    messageId: null == data ? void 0 : data.message_id
                                },
                                error: c
                            }
                        }
                        throw new ze("You must provide either an email or phone number and a type")
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async getSession() {
                    await this.initializePromise;
                    return await this._acquireLock(-1, (async () => this._useSession((async e => e))))
                }
                async _acquireLock(e, t) {
                    this._debug("#_acquireLock", "begin", e);
                    try {
                        if (this.lockAcquired) {
                            const e = this.pendingInLock.length ? this.pendingInLock[this.pendingInLock.length - 1] : Promise.resolve(),
                                r = (async () => (await e, await t()))();
                            return this.pendingInLock.push((async () => {
                                try {
                                    await r
                                } catch (e) {}
                            })()), r
                        }
                        return await this.lock(`lock:${this.storageKey}`, e, (async () => {
                            this._debug("#_acquireLock", "lock acquired for storage key", this.storageKey);
                            try {
                                this.lockAcquired = !0;
                                const e = t();
                                for (this.pendingInLock.push((async () => {
                                        try {
                                            await e
                                        } catch (e) {}
                                    })()), await e; this.pendingInLock.length;) {
                                    const e = [...this.pendingInLock];
                                    await Promise.all(e), this.pendingInLock.splice(0, e.length)
                                }
                                return await e
                            } finally {
                                this._debug("#_acquireLock", "lock released for storage key", this.storageKey), this.lockAcquired = !1
                            }
                        }))
                    } finally {
                        this._debug("#_acquireLock", "end")
                    }
                }
                async _useSession(e) {
                    this._debug("#_useSession", "begin");
                    try {
                        const t = await this.__loadSession();
                        return await e(t)
                    } finally {
                        this._debug("#_useSession", "end")
                    }
                }
                async __loadSession() {
                    this._debug("#__loadSession()", "begin"), this.lockAcquired || this._debug("#__loadSession()", "used outside of an acquired lock!", (new Error).stack);
                    try {
                        let e = null;
                        const t = await Pe(this.storage, this.storageKey);
                        if (this._debug("#getSession()", "session from storage", t), null !== t && (this._isValidSession(t) ? e = t : (this._debug("#getSession()", "session from storage is not valid"), await this._removeSession())), !e) return {
                            data: {
                                session: null
                            },
                            error: null
                        };
                        const r = !!e.expires_at && e.expires_at <= Date.now() / 1e3;
                        if (this._debug("#__loadSession()", `session has${r?"":" not"} expired`, "expires_at", e.expires_at), !r) {
                            if (this.storage.isServer) {
                                let t = this.suppressGetSessionWarning;
                                e = new Proxy(e, {
                                    get: (e, r, n) => (t || "user" !== r || (console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."), t = !0, this.suppressGetSessionWarning = !0), Reflect.get(e, r, n))
                                })
                            }
                            return {
                                data: {
                                    session: e
                                },
                                error: null
                            }
                        }
                        const {
                            session: n,
                            error: o
                        } = await this._callRefreshToken(e.refresh_token);
                        return o ? {
                            data: {
                                session: null
                            },
                            error: o
                        } : {
                            data: {
                                session: n
                            },
                            error: null
                        }
                    } finally {
                        this._debug("#__loadSession()", "end")
                    }
                }
                async getUser(e) {
                    if (e) return await this._getUser(e);
                    await this.initializePromise;
                    return await this._acquireLock(-1, (async () => await this._getUser()))
                }
                async _getUser(e) {
                    try {
                        return e ? await Ze(this.fetch, "GET", `${this.url}/user`, {
                            headers: this.headers,
                            jwt: e,
                            xform: st
                        }) : await this._useSession((async e => {
                            var t, r, n;
                            const {
                                data: data,
                                error: o
                            } = e;
                            if (o) throw o;
                            return (null === (t = data.session) || void 0 === t ? void 0 : t.access_token) || this.hasCustomAuthorizationHeader ? await Ze(this.fetch, "GET", `${this.url}/user`, {
                                headers: this.headers,
                                jwt: null !== (n = null === (r = data.session) || void 0 === r ? void 0 : r.access_token) && void 0 !== n ? n : void 0,
                                xform: st
                            }) : {
                                data: {
                                    user: null
                                },
                                error: new Me
                            }
                        }))
                    } catch (e) {
                        if (De(e)) return function(e) {
                            return De(e) && "AuthSessionMissingError" === e.name
                        }(e) && (await this._removeSession(), await $e(this.storage, `${this.storageKey}-code-verifier`)), {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async updateUser(e, t = {}) {
                    return await this.initializePromise, await this._acquireLock(-1, (async () => await this._updateUser(e, t)))
                }
                async _updateUser(e, t = {}) {
                    try {
                        return await this._useSession((async r => {
                            const {
                                data: n,
                                error: o
                            } = r;
                            if (o) throw o;
                            if (!n.session) throw new Me;
                            const c = n.session;
                            let h = null,
                                l = null;
                            "pkce" === this.flowType && null != e.email && ([h, l] = await Ie(this.storage, this.storageKey));
                            const {
                                data: data,
                                error: d
                            } = await Ze(this.fetch, "PUT", `${this.url}/user`, {
                                headers: this.headers,
                                redirectTo: null == t ? void 0 : t.emailRedirectTo,
                                body: Object.assign(Object.assign({}, e), {
                                    code_challenge: h,
                                    code_challenge_method: l
                                }),
                                jwt: c.access_token,
                                xform: st
                            });
                            if (d) throw d;
                            return c.user = data.user, await this._saveSession(c), await this._notifyAllSubscribers("USER_UPDATED", c), {
                                data: {
                                    user: c.user
                                },
                                error: null
                            }
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                _decodeJWT(e) {
                    return Re(e)
                }
                async setSession(e) {
                    return await this.initializePromise, await this._acquireLock(-1, (async () => await this._setSession(e)))
                }
                async _setSession(e) {
                    try {
                        if (!e.access_token || !e.refresh_token) throw new Me;
                        const t = Date.now() / 1e3;
                        let r = t,
                            n = !0,
                            o = null;
                        const c = Re(e.access_token);
                        if (c.exp && (r = c.exp, n = r <= t), n) {
                            const {
                                session: t,
                                error: r
                            } = await this._callRefreshToken(e.refresh_token);
                            if (r) return {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: r
                            };
                            if (!t) return {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: null
                            };
                            o = t
                        } else {
                            const {
                                data: data,
                                error: n
                            } = await this._getUser(e.access_token);
                            if (n) throw n;
                            o = {
                                access_token: e.access_token,
                                refresh_token: e.refresh_token,
                                user: data.user,
                                token_type: "bearer",
                                expires_in: r - t,
                                expires_at: r
                            }, await this._saveSession(o), await this._notifyAllSubscribers("SIGNED_IN", o)
                        }
                        return {
                            data: {
                                user: o.user,
                                session: o
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                session: null,
                                user: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async refreshSession(e) {
                    return await this.initializePromise, await this._acquireLock(-1, (async () => await this._refreshSession(e)))
                }
                async _refreshSession(e) {
                    try {
                        return await this._useSession((async t => {
                            var r;
                            if (!e) {
                                const {
                                    data: data,
                                    error: n
                                } = t;
                                if (n) throw n;
                                e = null !== (r = data.session) && void 0 !== r ? r : void 0
                            }
                            if (!(null == e ? void 0 : e.refresh_token)) throw new Me;
                            const {
                                session: n,
                                error: o
                            } = await this._callRefreshToken(e.refresh_token);
                            return o ? {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: o
                            } : n ? {
                                data: {
                                    user: n.user,
                                    session: n
                                },
                                error: null
                            } : {
                                data: {
                                    user: null,
                                    session: null
                                },
                                error: null
                            }
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                user: null,
                                session: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                async _getSessionFromURL(e) {
                    try {
                        if (!ke()) throw new Je("No browser detected.");
                        if ("implicit" === this.flowType && !this._isImplicitGrantFlow()) throw new Je("Not a valid implicit grant flow url.");
                        if ("pkce" == this.flowType && !e) throw new Ke("Not a valid PKCE flow url.");
                        const t = je(window.location.href);
                        if (e) {
                            if (!t.code) throw new Ke("No code detected.");
                            const {
                                data: data,
                                error: e
                            } = await this._exchangeCodeForSession(t.code);
                            if (e) throw e;
                            const r = new URL(window.location.href);
                            return r.searchParams.delete("code"), window.history.replaceState(window.history.state, "", r.toString()), {
                                data: {
                                    session: data.session,
                                    redirectType: null
                                },
                                error: null
                            }
                        }
                        if (t.error || t.error_description || t.error_code) throw new Je(t.error_description || "Error in URL with unspecified error_description", {
                            error: t.error || "unspecified_error",
                            code: t.error_code || "unspecified_code"
                        });
                        const {
                            provider_token: r,
                            provider_refresh_token: n,
                            access_token: o,
                            refresh_token: c,
                            expires_in: h,
                            expires_at: l,
                            token_type: d
                        } = t;
                        if (!(o && h && c && d)) throw new Je("No session defined in URL");
                        const f = Math.round(Date.now() / 1e3),
                            v = parseInt(h);
                        let y = f + v;
                        l && (y = parseInt(l));
                        const m = y - f;
                        1e3 * m <= yt && console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${m}s, should have been closer to ${v}s`);
                        const w = y - v;
                        f - w >= 120 ? console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale", w, y, f) : f - w < 0 && console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew", w, y, f);
                        const {
                            data: data,
                            error: _
                        } = await this._getUser(o);
                        if (_) throw _;
                        const k = {
                            provider_token: r,
                            provider_refresh_token: n,
                            access_token: o,
                            expires_in: v,
                            expires_at: y,
                            refresh_token: c,
                            token_type: d,
                            user: data.user
                        };
                        return window.location.hash = "", this._debug("#_getSessionFromURL()", "clearing window.location.hash"), {
                            data: {
                                session: k,
                                redirectType: t.type
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: {
                                session: null,
                                redirectType: null
                            },
                            error: e
                        };
                        throw e
                    }
                }
                _isImplicitGrantFlow() {
                    const e = je(window.location.href);
                    return !(!ke() || !e.access_token && !e.error_description)
                }
                async _isPKCEFlow() {
                    const e = je(window.location.href),
                        t = await Pe(this.storage, `${this.storageKey}-code-verifier`);
                    return !(!e.code || !t)
                }
                async signOut(e = {
                    scope: "global"
                }) {
                    return await this.initializePromise, await this._acquireLock(-1, (async () => await this._signOut(e)))
                }
                async _signOut({
                    scope: e
                } = {
                    scope: "global"
                }) {
                    return await this._useSession((async t => {
                        var r;
                        const {
                            data: data,
                            error: n
                        } = t;
                        if (n) return {
                            error: n
                        };
                        const o = null === (r = data.session) || void 0 === r ? void 0 : r.access_token;
                        if (o) {
                            const {
                                error: t
                            } = await this.admin.signOut(o, e);
                            if (t && (! function(e) {
                                    return De(e) && "AuthApiError" === e.name
                                }(t) || 404 !== t.status && 401 !== t.status && 403 !== t.status)) return {
                                error: t
                            }
                        }
                        return "others" !== e && (await this._removeSession(), await $e(this.storage, `${this.storageKey}-code-verifier`)), {
                            error: null
                        }
                    }))
                }
                onAuthStateChange(e) {
                    const t = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (function(e) {
                            const t = 16 * Math.random() | 0;
                            return ("x" == e ? t : 3 & t | 8).toString(16)
                        })),
                        r = {
                            id: t,
                            callback: e,
                            unsubscribe: () => {
                                this._debug("#unsubscribe()", "state change callback with id removed", t), this.stateChangeEmitters.delete(t)
                            }
                        };
                    return this._debug("#onAuthStateChange()", "registered callback with id", t), this.stateChangeEmitters.set(t, r), (async () => {
                        await this.initializePromise, await this._acquireLock(-1, (async () => {
                            this._emitInitialSession(t)
                        }))
                    })(), {
                        data: {
                            subscription: r
                        }
                    }
                }
                async _emitInitialSession(e) {
                    return await this._useSession((async t => {
                        var r, n;
                        try {
                            const {
                                data: {
                                    session: n
                                },
                                error: o
                            } = t;
                            if (o) throw o;
                            await (null === (r = this.stateChangeEmitters.get(e)) || void 0 === r ? void 0 : r.callback("INITIAL_SESSION", n)), this._debug("INITIAL_SESSION", "callback id", e, "session", n)
                        } catch (t) {
                            await (null === (n = this.stateChangeEmitters.get(e)) || void 0 === n ? void 0 : n.callback("INITIAL_SESSION", null)), this._debug("INITIAL_SESSION", "callback id", e, "error", t), console.error(t)
                        }
                    }))
                }
                async resetPasswordForEmail(e, t = {}) {
                    let r = null,
                        n = null;
                    "pkce" === this.flowType && ([r, n] = await Ie(this.storage, this.storageKey, !0));
                    try {
                        return await Ze(this.fetch, "POST", `${this.url}/recover`, {
                            body: {
                                email: e,
                                code_challenge: r,
                                code_challenge_method: n,
                                gotrue_meta_security: {
                                    captcha_token: t.captchaToken
                                }
                            },
                            headers: this.headers,
                            redirectTo: t.redirectTo
                        })
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async getUserIdentities() {
                    var e;
                    try {
                        const {
                            data: data,
                            error: t
                        } = await this.getUser();
                        if (t) throw t;
                        return {
                            data: {
                                identities: null !== (e = data.user.identities) && void 0 !== e ? e : []
                            },
                            error: null
                        }
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async linkIdentity(e) {
                    var t;
                    try {
                        const {
                            data: data,
                            error: r
                        } = await this._useSession((async t => {
                            var r, n, o, c, h;
                            const {
                                data: data,
                                error: l
                            } = t;
                            if (l) throw l;
                            const d = await this._getUrlForProvider(`${this.url}/user/identities/authorize`, e.provider, {
                                redirectTo: null === (r = e.options) || void 0 === r ? void 0 : r.redirectTo,
                                scopes: null === (n = e.options) || void 0 === n ? void 0 : n.scopes,
                                queryParams: null === (o = e.options) || void 0 === o ? void 0 : o.queryParams,
                                skipBrowserRedirect: !0
                            });
                            return await Ze(this.fetch, "GET", d, {
                                headers: this.headers,
                                jwt: null !== (h = null === (c = data.session) || void 0 === c ? void 0 : c.access_token) && void 0 !== h ? h : void 0
                            })
                        }));
                        if (r) throw r;
                        return ke() && !(null === (t = e.options) || void 0 === t ? void 0 : t.skipBrowserRedirect) && window.location.assign(null == data ? void 0 : data.url), {
                            data: {
                                provider: e.provider,
                                url: null == data ? void 0 : data.url
                            },
                            error: null
                        }
                    } catch (t) {
                        if (De(t)) return {
                            data: {
                                provider: e.provider,
                                url: null
                            },
                            error: t
                        };
                        throw t
                    }
                }
                async unlinkIdentity(e) {
                    try {
                        return await this._useSession((async t => {
                            var r, n;
                            const {
                                data: data,
                                error: o
                            } = t;
                            if (o) throw o;
                            return await Ze(this.fetch, "DELETE", `${this.url}/user/identities/${e.identity_id}`, {
                                headers: this.headers,
                                jwt: null !== (n = null === (r = data.session) || void 0 === r ? void 0 : r.access_token) && void 0 !== n ? n : void 0
                            })
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async _refreshAccessToken(e) {
                    const t = `#_refreshAccessToken(${e.substring(0,5)}...)`;
                    this._debug(t, "begin");
                    try {
                        const o = Date.now();
                        return await (r = async r => (r > 0 && await async function(time) {
                            return await new Promise((e => {
                                setTimeout((() => e(null)), time)
                            }))
                        }(200 * Math.pow(2, r - 1)), this._debug(t, "refreshing attempt", r), await Ze(this.fetch, "POST", `${this.url}/token?grant_type=refresh_token`, {
                            body: {
                                refresh_token: e
                            },
                            headers: this.headers,
                            xform: et
                        })), n = (e, t) => {
                            const r = 200 * Math.pow(2, e);
                            return t && Ge(t) && Date.now() + r - o < yt
                        }, new Promise(((e, t) => {
                            (async () => {
                                for (let o = 0; o < 1 / 0; o++) try {
                                    const t = await r(o);
                                    if (!n(o, null, t)) return void e(t)
                                } catch (e) {
                                    if (!n(o, e)) return void t(e)
                                }
                            })()
                        })))
                    } catch (e) {
                        if (this._debug(t, "error", e), De(e)) return {
                            data: {
                                session: null,
                                user: null
                            },
                            error: e
                        };
                        throw e
                    } finally {
                        this._debug(t, "end")
                    }
                    var r, n
                }
                _isValidSession(e) {
                    return "object" == typeof e && null !== e && "access_token" in e && "refresh_token" in e && "expires_at" in e
                }
                async _handleProviderSignIn(e, t) {
                    const r = await this._getUrlForProvider(`${this.url}/authorize`, e, {
                        redirectTo: t.redirectTo,
                        scopes: t.scopes,
                        queryParams: t.queryParams
                    });
                    return this._debug("#_handleProviderSignIn()", "provider", e, "options", t, "url", r), ke() && !t.skipBrowserRedirect && window.location.assign(r), {
                        data: {
                            provider: e,
                            url: r
                        },
                        error: null
                    }
                }
                async _recoverAndRefresh() {
                    var e;
                    const t = "#_recoverAndRefresh()";
                    this._debug(t, "begin");
                    try {
                        const r = await Pe(this.storage, this.storageKey);
                        if (this._debug(t, "session from storage", r), !this._isValidSession(r)) return this._debug(t, "session is not valid"), void(null !== r && await this._removeSession());
                        const n = Math.round(Date.now() / 1e3),
                            o = (null !== (e = r.expires_at) && void 0 !== e ? e : 1 / 0) < n + 10;
                        if (this._debug(t, `session has${o?"":" not"} expired with margin of 10s`), o) {
                            if (this.autoRefreshToken && r.refresh_token) {
                                const {
                                    error: e
                                } = await this._callRefreshToken(r.refresh_token);
                                e && (console.error(e), Ge(e) || (this._debug(t, "refresh failed with a non-retryable error, removing the session", e), await this._removeSession()))
                            }
                        } else await this._notifyAllSubscribers("SIGNED_IN", r)
                    } catch (e) {
                        return this._debug(t, "error", e), void console.error(e)
                    } finally {
                        this._debug(t, "end")
                    }
                }
                async _callRefreshToken(e) {
                    var t, r;
                    if (!e) throw new Me;
                    if (this.refreshingDeferred) return this.refreshingDeferred.promise;
                    const n = `#_callRefreshToken(${e.substring(0,5)}...)`;
                    this._debug(n, "begin");
                    try {
                        this.refreshingDeferred = new Ae;
                        const {
                            data: data,
                            error: t
                        } = await this._refreshAccessToken(e);
                        if (t) throw t;
                        if (!data.session) throw new Me;
                        await this._saveSession(data.session), await this._notifyAllSubscribers("TOKEN_REFRESHED", data.session);
                        const r = {
                            session: data.session,
                            error: null
                        };
                        return this.refreshingDeferred.resolve(r), r
                    } catch (e) {
                        if (this._debug(n, "error", e), De(e)) {
                            const r = {
                                session: null,
                                error: e
                            };
                            return Ge(e) || await this._removeSession(), null === (t = this.refreshingDeferred) || void 0 === t || t.resolve(r), r
                        }
                        throw null === (r = this.refreshingDeferred) || void 0 === r || r.reject(e), e
                    } finally {
                        this.refreshingDeferred = null, this._debug(n, "end")
                    }
                }
                async _notifyAllSubscribers(e, t, r = !0) {
                    const n = `#_notifyAllSubscribers(${e})`;
                    this._debug(n, "begin", t, `broadcast = ${r}`);
                    try {
                        this.broadcastChannel && r && this.broadcastChannel.postMessage({
                            event: e,
                            session: t
                        });
                        const n = [],
                            o = Array.from(this.stateChangeEmitters.values()).map((async r => {
                                try {
                                    await r.callback(e, t)
                                } catch (e) {
                                    n.push(e)
                                }
                            }));
                        if (await Promise.all(o), n.length > 0) {
                            for (let i = 0; i < n.length; i += 1) console.error(n[i]);
                            throw n[0]
                        }
                    } finally {
                        this._debug(n, "end")
                    }
                }
                async _saveSession(e) {
                    this._debug("#_saveSession()", e), this.suppressGetSessionWarning = !0, await Ee(this.storage, this.storageKey, e)
                }
                async _removeSession() {
                    this._debug("#_removeSession()"), await $e(this.storage, this.storageKey), await this._notifyAllSubscribers("SIGNED_OUT", null)
                }
                _removeVisibilityChangedCallback() {
                    this._debug("#_removeVisibilityChangedCallback()");
                    const e = this.visibilityChangedCallback;
                    this.visibilityChangedCallback = null;
                    try {
                        e && ke() && (null === window || void 0 === window ? void 0 : window.removeEventListener) && window.removeEventListener("visibilitychange", e)
                    } catch (e) {
                        console.error("removing visibilitychange callback failed", e)
                    }
                }
                async _startAutoRefresh() {
                    await this._stopAutoRefresh(), this._debug("#_startAutoRefresh()");
                    const e = setInterval((() => this._autoRefreshTokenTick()), yt);
                    this.autoRefreshTicker = e, e && "object" == typeof e && "function" == typeof e.unref ? e.unref() : "undefined" != typeof Deno && "function" == typeof Deno.unrefTimer && Deno.unrefTimer(e), setTimeout((async () => {
                        await this.initializePromise, await this._autoRefreshTokenTick()
                    }), 0)
                }
                async _stopAutoRefresh() {
                    this._debug("#_stopAutoRefresh()");
                    const e = this.autoRefreshTicker;
                    this.autoRefreshTicker = null, e && clearInterval(e)
                }
                async startAutoRefresh() {
                    this._removeVisibilityChangedCallback(), await this._startAutoRefresh()
                }
                async stopAutoRefresh() {
                    this._removeVisibilityChangedCallback(), await this._stopAutoRefresh()
                }
                async _autoRefreshTokenTick() {
                    this._debug("#_autoRefreshTokenTick()", "begin");
                    try {
                        await this._acquireLock(0, (async () => {
                            try {
                                const e = Date.now();
                                try {
                                    return await this._useSession((async t => {
                                        const {
                                            data: {
                                                session: r
                                            }
                                        } = t;
                                        if (!r || !r.refresh_token || !r.expires_at) return void this._debug("#_autoRefreshTokenTick()", "no session");
                                        const n = Math.floor((1e3 * r.expires_at - e) / yt);
                                        this._debug("#_autoRefreshTokenTick()", `access token expires in ${n} ticks, a tick lasts 30000ms, refresh threshold is 3 ticks`), n <= 3 && await this._callRefreshToken(r.refresh_token)
                                    }))
                                } catch (e) {
                                    console.error("Auto refresh tick failed with error. This is likely a transient error.", e)
                                }
                            } finally {
                                this._debug("#_autoRefreshTokenTick()", "end")
                            }
                        }))
                    } catch (e) {
                        if (!(e.isAcquireTimeout || e instanceof ft)) throw e;
                        this._debug("auto refresh token tick lock not available")
                    }
                }
                async _handleVisibilityChange() {
                    if (this._debug("#_handleVisibilityChange()"), !ke() || !(null === window || void 0 === window ? void 0 : window.addEventListener)) return this.autoRefreshToken && this.startAutoRefresh(), !1;
                    try {
                        this.visibilityChangedCallback = async () => await this._onVisibilityChanged(!1), null === window || void 0 === window || window.addEventListener("visibilitychange", this.visibilityChangedCallback), await this._onVisibilityChanged(!0)
                    } catch (e) {
                        console.error("_handleVisibilityChange", e)
                    }
                }
                async _onVisibilityChanged(e) {
                    const t = `#_onVisibilityChanged(${e})`;
                    this._debug(t, "visibilityState", document.visibilityState), "visible" === document.visibilityState ? (this.autoRefreshToken && this._startAutoRefresh(), e || (await this.initializePromise, await this._acquireLock(-1, (async () => {
                        "visible" === document.visibilityState ? await this._recoverAndRefresh() : this._debug(t, "acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting")
                    })))) : "hidden" === document.visibilityState && this.autoRefreshToken && this._stopAutoRefresh()
                }
                async _getUrlForProvider(e, t, r) {
                    const n = [`provider=${encodeURIComponent(t)}`];
                    if ((null == r ? void 0 : r.redirectTo) && n.push(`redirect_to=${encodeURIComponent(r.redirectTo)}`), (null == r ? void 0 : r.scopes) && n.push(`scopes=${encodeURIComponent(r.scopes)}`), "pkce" === this.flowType) {
                        const [e, t] = await Ie(this.storage, this.storageKey), r = new URLSearchParams({
                            code_challenge: `${encodeURIComponent(e)}`,
                            code_challenge_method: `${encodeURIComponent(t)}`
                        });
                        n.push(r.toString())
                    }
                    if (null == r ? void 0 : r.queryParams) {
                        const e = new URLSearchParams(r.queryParams);
                        n.push(e.toString())
                    }
                    return (null == r ? void 0 : r.skipBrowserRedirect) && n.push(`skip_http_redirect=${r.skipBrowserRedirect}`), `${e}?${n.join("&")}`
                }
                async _unenroll(e) {
                    try {
                        return await this._useSession((async t => {
                            var r;
                            const {
                                data: n,
                                error: o
                            } = t;
                            return o ? {
                                data: null,
                                error: o
                            } : await Ze(this.fetch, "DELETE", `${this.url}/factors/${e.factorId}`, {
                                headers: this.headers,
                                jwt: null === (r = null == n ? void 0 : n.session) || void 0 === r ? void 0 : r.access_token
                            })
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async _enroll(e) {
                    try {
                        return await this._useSession((async t => {
                            var r, n;
                            const {
                                data: o,
                                error: c
                            } = t;
                            if (c) return {
                                data: null,
                                error: c
                            };
                            const body = Object.assign({
                                    friendly_name: e.friendlyName,
                                    factor_type: e.factorType
                                }, "phone" === e.factorType ? {
                                    phone: e.phone
                                } : {
                                    issuer: e.issuer
                                }),
                                {
                                    data: data,
                                    error: h
                                } = await Ze(this.fetch, "POST", `${this.url}/factors`, {
                                    body: body,
                                    headers: this.headers,
                                    jwt: null === (r = null == o ? void 0 : o.session) || void 0 === r ? void 0 : r.access_token
                                });
                            return h ? {
                                data: null,
                                error: h
                            } : ("totp" === e.factorType && (null === (n = null == data ? void 0 : data.totp) || void 0 === n ? void 0 : n.qr_code) && (data.totp.qr_code = `data:image/svg+xml;utf-8,${data.totp.qr_code}`), {
                                data: data,
                                error: null
                            })
                        }))
                    } catch (e) {
                        if (De(e)) return {
                            data: null,
                            error: e
                        };
                        throw e
                    }
                }
                async _verify(e) {
                    return this._acquireLock(-1, (async () => {
                        try {
                            return await this._useSession((async t => {
                                var r;
                                const {
                                    data: n,
                                    error: o
                                } = t;
                                if (o) return {
                                    data: null,
                                    error: o
                                };
                                const {
                                    data: data,
                                    error: c
                                } = await Ze(this.fetch, "POST", `${this.url}/factors/${e.factorId}/verify`, {
                                    body: {
                                        code: e.code,
                                        challenge_id: e.challengeId
                                    },
                                    headers: this.headers,
                                    jwt: null === (r = null == n ? void 0 : n.session) || void 0 === r ? void 0 : r.access_token
                                });
                                return c ? {
                                    data: null,
                                    error: c
                                } : (await this._saveSession(Object.assign({
                                    expires_at: Math.round(Date.now() / 1e3) + data.expires_in
                                }, data)), await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED", data), {
                                    data: data,
                                    error: c
                                })
                            }))
                        } catch (e) {
                            if (De(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                async _challenge(e) {
                    return this._acquireLock(-1, (async () => {
                        try {
                            return await this._useSession((async t => {
                                var r;
                                const {
                                    data: n,
                                    error: o
                                } = t;
                                return o ? {
                                    data: null,
                                    error: o
                                } : await Ze(this.fetch, "POST", `${this.url}/factors/${e.factorId}/challenge`, {
                                    body: {
                                        channel: e.channel
                                    },
                                    headers: this.headers,
                                    jwt: null === (r = null == n ? void 0 : n.session) || void 0 === r ? void 0 : r.access_token
                                })
                            }))
                        } catch (e) {
                            if (De(e)) return {
                                data: null,
                                error: e
                            };
                            throw e
                        }
                    }))
                }
                async _challengeAndVerify(e) {
                    const {
                        data: t,
                        error: r
                    } = await this._challenge({
                        factorId: e.factorId
                    });
                    return r ? {
                        data: null,
                        error: r
                    } : await this._verify({
                        factorId: e.factorId,
                        challengeId: t.id,
                        code: e.code
                    })
                }
                async _listFactors() {
                    const {
                        data: {
                            user: e
                        },
                        error: t
                    } = await this.getUser();
                    if (t) return {
                        data: null,
                        error: t
                    };
                    const r = (null == e ? void 0 : e.factors) || [],
                        n = r.filter((e => "totp" === e.factor_type && "verified" === e.status)),
                        o = r.filter((e => "phone" === e.factor_type && "verified" === e.status));
                    return {
                        data: {
                            all: r,
                            totp: n,
                            phone: o
                        },
                        error: null
                    }
                }
                async _getAuthenticatorAssuranceLevel() {
                    return this._acquireLock(-1, (async () => await this._useSession((async e => {
                        var t, r;
                        const {
                            data: {
                                session: n
                            },
                            error: o
                        } = e;
                        if (o) return {
                            data: null,
                            error: o
                        };
                        if (!n) return {
                            data: {
                                currentLevel: null,
                                nextLevel: null,
                                currentAuthenticationMethods: []
                            },
                            error: null
                        };
                        const c = this._decodeJWT(n.access_token);
                        let h = null;
                        c.aal && (h = c.aal);
                        let l = h;
                        (null !== (r = null === (t = n.user.factors) || void 0 === t ? void 0 : t.filter((e => "verified" === e.status))) && void 0 !== r ? r : []).length > 0 && (l = "aal2");
                        return {
                            data: {
                                currentLevel: h,
                                nextLevel: l,
                                currentAuthenticationMethods: c.amr || []
                            },
                            error: null
                        }
                    }))))
                }
            }
            wt.nextInstanceID = 0;
            var _t = wt;
            class bt extends _t {
                constructor(e) {
                    super(e)
                }
            }
            var kt = function(e, t, r, n) {
                return new(r || (r = Promise))((function(o, c) {
                    function h(e) {
                        try {
                            d(n.next(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function l(e) {
                        try {
                            d(n.throw(e))
                        } catch (e) {
                            c(e)
                        }
                    }

                    function d(e) {
                        var t;
                        e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                            e(t)
                        }))).then(h, l)
                    }
                    d((n = n.apply(e, t || [])).next())
                }))
            };
            class Tt {
                constructor(e, t, r) {
                    var n, o, c;
                    if (this.supabaseUrl = e, this.supabaseKey = t, !e) throw new Error("supabaseUrl is required.");
                    if (!t) throw new Error("supabaseKey is required.");
                    const h = e.replace(/\/$/, "");
                    this.realtimeUrl = `${h}/realtime/v1`.replace(/^http/i, "ws"), this.authUrl = `${h}/auth/v1`, this.storageUrl = `${h}/storage/v1`, this.functionsUrl = `${h}/functions/v1`;
                    const l = `sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,
                        d = function(e, t) {
                            const {
                                db: r,
                                auth: n,
                                realtime: o,
                                global: c
                            } = e, {
                                db: h,
                                auth: l,
                                realtime: d,
                                global: f
                            } = t, v = {
                                db: Object.assign(Object.assign({}, h), r),
                                auth: Object.assign(Object.assign({}, l), n),
                                realtime: Object.assign(Object.assign({}, d), o),
                                global: Object.assign(Object.assign({}, f), c),
                                accessToken: () => ye(this, void 0, void 0, (function*() {
                                    return ""
                                }))
                            };
                            return e.accessToken ? v.accessToken = e.accessToken : delete v.accessToken, v
                        }(null != r ? r : {}, {
                            db: le,
                            realtime: de,
                            auth: Object.assign(Object.assign({}, ue), {
                                storageKey: l
                            }),
                            global: he
                        });
                    this.storageKey = null !== (n = d.auth.storageKey) && void 0 !== n ? n : "", this.headers = null !== (o = d.global.headers) && void 0 !== o ? o : {}, d.accessToken ? (this.accessToken = d.accessToken, this.auth = new Proxy({}, {
                        get: (e, t) => {
                            throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)
                        }
                    })) : this.auth = this._initSupabaseAuthClient(null !== (c = d.auth) && void 0 !== c ? c : {}, this.headers, d.global.fetch), this.fetch = ve(t, this._getAccessToken.bind(this), d.global.fetch), this.realtime = this._initRealtimeClient(Object.assign({
                        headers: this.headers
                    }, d.realtime)), this.rest = new y(`${h}/rest/v1`, {
                        headers: this.headers,
                        schema: d.db.schema,
                        fetch: this.fetch
                    }), d.accessToken || this._listenForAuthEvents()
                }
                get functions() {
                    return new f(this.functionsUrl, {
                        headers: this.headers,
                        customFetch: this.fetch
                    })
                }
                get storage() {
                    return new ae(this.storageUrl, this.headers, this.fetch)
                }
                from(e) {
                    return this.rest.from(e)
                }
                schema(e) {
                    return this.rest.schema(e)
                }
                rpc(e, t = {}, r = {}) {
                    return this.rest.rpc(e, t, r)
                }
                channel(e, t = {
                    config: {}
                }) {
                    return this.realtime.channel(e, t)
                }
                getChannels() {
                    return this.realtime.getChannels()
                }
                removeChannel(e) {
                    return this.realtime.removeChannel(e)
                }
                removeAllChannels() {
                    return this.realtime.removeAllChannels()
                }
                _getAccessToken() {
                    var e, t;
                    return kt(this, void 0, void 0, (function*() {
                        if (this.accessToken) return yield this.accessToken();
                        const {
                            data: data
                        } = yield this.auth.getSession();
                        return null !== (t = null === (e = data.session) || void 0 === e ? void 0 : e.access_token) && void 0 !== t ? t : null
                    }))
                }
                _initSupabaseAuthClient({
                    autoRefreshToken: e,
                    persistSession: t,
                    detectSessionInUrl: r,
                    storage: n,
                    storageKey: o,
                    flowType: c,
                    lock: h,
                    debug: l
                }, d, f) {
                    var v;
                    const y = {
                        Authorization: `Bearer ${this.supabaseKey}`,
                        apikey: `${this.supabaseKey}`
                    };
                    return new bt({
                        url: this.authUrl,
                        headers: Object.assign(Object.assign({}, y), d),
                        storageKey: o,
                        autoRefreshToken: e,
                        persistSession: t,
                        detectSessionInUrl: r,
                        storage: n,
                        flowType: c,
                        lock: h,
                        debug: l,
                        fetch: f,
                        hasCustomAuthorizationHeader: null !== (v = "Authorization" in this.headers) && void 0 !== v && v
                    })
                }
                _initRealtimeClient(e) {
                    return new X(this.realtimeUrl, Object.assign(Object.assign({}, e), {
                        params: Object.assign({
                            apikey: this.supabaseKey
                        }, null == e ? void 0 : e.params)
                    }))
                }
                _listenForAuthEvents() {
                    return this.auth.onAuthStateChange(((e, t) => {
                        this._handleTokenChanged(e, "CLIENT", null == t ? void 0 : t.access_token)
                    }))
                }
                _handleTokenChanged(e, source, t) {
                    "TOKEN_REFRESHED" !== e && "SIGNED_IN" !== e || this.changedAccessToken === t ? "SIGNED_OUT" === e && (this.realtime.setAuth(this.supabaseKey), "STORAGE" == source && this.auth.signOut(), this.changedAccessToken = void 0) : (this.realtime.setAuth(null != t ? t : null), this.changedAccessToken = t)
                }
            }
            const St = (e, t, r) => new Tt(e, t, r)
        },
        393: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.PostgrestError = t.PostgrestBuilder = t.PostgrestTransformBuilder = t.PostgrestFilterBuilder = t.PostgrestQueryBuilder = t.PostgrestClient = void 0;
            const o = n(r(394));
            t.PostgrestClient = o.default;
            const c = n(r(378));
            t.PostgrestQueryBuilder = c.default;
            const h = n(r(355));
            t.PostgrestFilterBuilder = h.default;
            const l = n(r(379));
            t.PostgrestTransformBuilder = l.default;
            const d = n(r(380));
            t.PostgrestBuilder = d.default;
            const f = n(r(381));
            t.PostgrestError = f.default, t.default = {
                PostgrestClient: o.default,
                PostgrestQueryBuilder: c.default,
                PostgrestFilterBuilder: h.default,
                PostgrestTransformBuilder: l.default,
                PostgrestBuilder: d.default,
                PostgrestError: f.default
            }
        },
        394: function(e, t, r) {
            "use strict";
            var n = this && this.__importDefault || function(e) {
                return e && e.__esModule ? e : {
                    default: e
                }
            };
            Object.defineProperty(t, "__esModule", {
                value: !0
            });
            const o = n(r(378)),
                c = n(r(355)),
                h = r(395);
            class l {
                constructor(e, {
                    headers: t = {},
                    schema: r,
                    fetch: n
                } = {}) {
                    this.url = e, this.headers = Object.assign(Object.assign({}, h.DEFAULT_HEADERS), t), this.schemaName = r, this.fetch = n
                }
                from(e) {
                    const t = new URL(`${this.url}/${e}`);
                    return new o.default(t, {
                        headers: Object.assign({}, this.headers),
                        schema: this.schemaName,
                        fetch: this.fetch
                    })
                }
                schema(e) {
                    return new l(this.url, {
                        headers: this.headers,
                        schema: e,
                        fetch: this.fetch
                    })
                }
                rpc(e, t = {}, {
                    head: head = !1,
                    get: r = !1,
                    count: n
                } = {}) {
                    let o;
                    const h = new URL(`${this.url}/rpc/${e}`);
                    let body;
                    head || r ? (o = head ? "HEAD" : "GET", Object.entries(t).filter((([e, t]) => void 0 !== t)).map((([e, t]) => [e, Array.isArray(t) ? `{${t.join(",")}}` : `${t}`])).forEach((([e, t]) => {
                        h.searchParams.append(e, t)
                    }))) : (o = "POST", body = t);
                    const l = Object.assign({}, this.headers);
                    return n && (l.Prefer = `count=${n}`), new c.default({
                        method: o,
                        url: h,
                        headers: l,
                        schema: this.schemaName,
                        body: body,
                        fetch: this.fetch,
                        allowEmpty: !1
                    })
                }
            }
            t.default = l
        },
        395: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.DEFAULT_HEADERS = void 0;
            const n = r(396);
            t.DEFAULT_HEADERS = {
                "X-Client-Info": `postgrest-js/${n.version}`
            }
        },
        396: function(e, t, r) {
            "use strict";
            Object.defineProperty(t, "__esModule", {
                value: !0
            }), t.version = void 0, t.version = "0.0.0-automated"
        },
        397: function(e, t, r) {
            "use strict";
            (function(e) {
                r.d(t, "a", (function() {
                    return f
                }));
                var n = r(357),
                    o = r(382),
                    c = r(356),
                    h = function(e, t, r, n) {
                        return new(r || (r = Promise))((function(o, c) {
                            function h(e) {
                                try {
                                    d(n.next(e))
                                } catch (e) {
                                    c(e)
                                }
                            }

                            function l(e) {
                                try {
                                    d(n.throw(e))
                                } catch (e) {
                                    c(e)
                                }
                            }

                            function d(e) {
                                var t;
                                e.done ? o(e.value) : (t = e.value, t instanceof r ? t : new r((function(e) {
                                    e(t)
                                }))).then(h, l)
                            }
                            d((n = n.apply(e, t || [])).next())
                        }))
                    };
                const l = {
                        limit: 100,
                        offset: 0,
                        sortBy: {
                            column: "name",
                            order: "asc"
                        }
                    },
                    d = {
                        cacheControl: "3600",
                        contentType: "text/plain;charset=UTF-8",
                        upsert: !1
                    };
                class f {
                    constructor(e, t = {}, r, n) {
                        this.url = e, this.headers = t, this.bucketId = r, this.fetch = Object(c.b)(n)
                    }
                    uploadOrUpdate(e, path, t, r) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                let body;
                                const n = Object.assign(Object.assign({}, d), r);
                                let o = Object.assign(Object.assign({}, this.headers), "POST" === e && {
                                    "x-upsert": String(n.upsert)
                                });
                                const c = n.metadata;
                                "undefined" != typeof Blob && t instanceof Blob ? (body = new FormData, body.append("cacheControl", n.cacheControl), c && body.append("metadata", this.encodeMetadata(c)), body.append("", t)) : "undefined" != typeof FormData && t instanceof FormData ? (body = t, body.append("cacheControl", n.cacheControl), c && body.append("metadata", this.encodeMetadata(c))) : (body = t, o["cache-control"] = `max-age=${n.cacheControl}`, o["content-type"] = n.contentType, c && (o["x-metadata"] = this.toBase64(this.encodeMetadata(c)))), (null == r ? void 0 : r.headers) && (o = Object.assign(Object.assign({}, o), r.headers));
                                const h = this._removeEmptyFolders(path),
                                    l = this._getFinalPath(h),
                                    f = yield this.fetch(`${this.url}/object/${l}`, Object.assign({
                                        method: e,
                                        body: body,
                                        headers: o
                                    }, (null == n ? void 0 : n.duplex) ? {
                                        duplex: n.duplex
                                    } : {})), data = yield f.json();
                                if (f.ok) return {
                                    data: {
                                        path: h,
                                        id: data.Id,
                                        fullPath: data.Key
                                    },
                                    error: null
                                };
                                return {
                                    data: null,
                                    error: data
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    upload(path, e, t) {
                        return h(this, void 0, void 0, (function*() {
                            return this.uploadOrUpdate("POST", path, e, t)
                        }))
                    }
                    uploadToSignedUrl(path, e, t, r) {
                        return h(this, void 0, void 0, (function*() {
                            const o = this._removeEmptyFolders(path),
                                c = this._getFinalPath(o),
                                h = new URL(this.url + `/object/upload/sign/${c}`);
                            h.searchParams.set("token", e);
                            try {
                                let body;
                                const e = Object.assign({
                                        upsert: d.upsert
                                    }, r),
                                    n = Object.assign(Object.assign({}, this.headers), {
                                        "x-upsert": String(e.upsert)
                                    });
                                "undefined" != typeof Blob && t instanceof Blob ? (body = new FormData, body.append("cacheControl", e.cacheControl), body.append("", t)) : "undefined" != typeof FormData && t instanceof FormData ? (body = t, body.append("cacheControl", e.cacheControl)) : (body = t, n["cache-control"] = `max-age=${e.cacheControl}`, n["content-type"] = e.contentType);
                                const c = yield this.fetch(h.toString(), {
                                    method: "PUT",
                                    body: body,
                                    headers: n
                                }), data = yield c.json();
                                if (c.ok) return {
                                    data: {
                                        path: o,
                                        fullPath: data.Key
                                    },
                                    error: null
                                };
                                return {
                                    data: null,
                                    error: data
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    createSignedUploadUrl(path, e) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                let t = this._getFinalPath(path);
                                const r = Object.assign({}, this.headers);
                                (null == e ? void 0 : e.upsert) && (r["x-upsert"] = "true");
                                const data = yield Object(o.c)(this.fetch, `${this.url}/object/upload/sign/${t}`, {}, {
                                    headers: r
                                }), c = new URL(this.url + data.url), h = c.searchParams.get("token");
                                if (!h) throw new n.b("No token returned by API");
                                return {
                                    data: {
                                        signedUrl: c.toString(),
                                        path: path,
                                        token: h
                                    },
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    update(path, e, t) {
                        return h(this, void 0, void 0, (function*() {
                            return this.uploadOrUpdate("PUT", path, e, t)
                        }))
                    }
                    move(e, t, r) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                return {
                                    data: yield Object(o.c)(this.fetch, `${this.url}/object/move`, {
                                        bucketId: this.bucketId,
                                        sourceKey: e,
                                        destinationKey: t,
                                        destinationBucket: null == r ? void 0 : r.destinationBucket
                                    }, {
                                        headers: this.headers
                                    }), error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    copy(e, t, r) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                return {
                                    data: {
                                        path: (yield Object(o.c)(this.fetch, `${this.url}/object/copy`, {
                                            bucketId: this.bucketId,
                                            sourceKey: e,
                                            destinationKey: t,
                                            destinationBucket: null == r ? void 0 : r.destinationBucket
                                        }, {
                                            headers: this.headers
                                        })).Key
                                    },
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    createSignedUrl(path, e, t) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                let r = this._getFinalPath(path),
                                    data = yield Object(o.c)(this.fetch, `${this.url}/object/sign/${r}`, Object.assign({
                                        expiresIn: e
                                    }, (null == t ? void 0 : t.transform) ? {
                                        transform: t.transform
                                    } : {}), {
                                        headers: this.headers
                                    });
                                const n = (null == t ? void 0 : t.download) ? `&download=${!0===t.download?"":t.download}` : "";
                                return data = {
                                    signedUrl: encodeURI(`${this.url}${data.signedURL}${n}`)
                                }, {
                                    data: data,
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    createSignedUrls(e, t, r) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                const data = yield Object(o.c)(this.fetch, `${this.url}/object/sign/${this.bucketId}`, {
                                    expiresIn: t,
                                    paths: e
                                }, {
                                    headers: this.headers
                                }), n = (null == r ? void 0 : r.download) ? `&download=${!0===r.download?"":r.download}` : "";
                                return {
                                    data: data.map((e => Object.assign(Object.assign({}, e), {
                                        signedUrl: e.signedURL ? encodeURI(`${this.url}${e.signedURL}${n}`) : null
                                    }))),
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    download(path, e) {
                        return h(this, void 0, void 0, (function*() {
                            const t = void 0 !== (null == e ? void 0 : e.transform) ? "render/image/authenticated" : "object",
                                r = this.transformOptsToQueryString((null == e ? void 0 : e.transform) || {}),
                                c = r ? `?${r}` : "";
                            try {
                                const e = this._getFinalPath(path),
                                    r = yield Object(o.a)(this.fetch, `${this.url}/${t}/${e}${c}`, {
                                        headers: this.headers,
                                        noResolveJson: !0
                                    });
                                return {
                                    data: yield r.blob(), error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    info(path) {
                        return h(this, void 0, void 0, (function*() {
                            const e = this._getFinalPath(path);
                            try {
                                const data = yield Object(o.a)(this.fetch, `${this.url}/object/info/${e}`, {
                                    headers: this.headers
                                });
                                return {
                                    data: Object(c.a)(data),
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    exists(path) {
                        return h(this, void 0, void 0, (function*() {
                            const e = this._getFinalPath(path);
                            try {
                                return yield Object(o.b)(this.fetch, `${this.url}/object/${e}`, {
                                    headers: this.headers
                                }), {
                                    data: !0,
                                    error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e) && e instanceof n.c) {
                                    const t = e.originalError;
                                    if ([400, 404].includes(null == t ? void 0 : t.status)) return {
                                        data: !1,
                                        error: e
                                    }
                                }
                                throw e
                            }
                        }))
                    }
                    getPublicUrl(path, e) {
                        const t = this._getFinalPath(path),
                            r = [],
                            n = (null == e ? void 0 : e.download) ? `download=${!0===e.download?"":e.download}` : "";
                        "" !== n && r.push(n);
                        const o = void 0 !== (null == e ? void 0 : e.transform) ? "render/image" : "object",
                            c = this.transformOptsToQueryString((null == e ? void 0 : e.transform) || {});
                        "" !== c && r.push(c);
                        let h = r.join("&");
                        return "" !== h && (h = `?${h}`), {
                            data: {
                                publicUrl: encodeURI(`${this.url}/${o}/public/${t}${h}`)
                            }
                        }
                    }
                    remove(e) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                return {
                                    data: yield Object(o.e)(this.fetch, `${this.url}/object/${this.bucketId}`, {
                                        prefixes: e
                                    }, {
                                        headers: this.headers
                                    }), error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    list(path, e, t) {
                        return h(this, void 0, void 0, (function*() {
                            try {
                                const body = Object.assign(Object.assign(Object.assign({}, l), e), {
                                    prefix: path || ""
                                });
                                return {
                                    data: yield Object(o.c)(this.fetch, `${this.url}/object/list/${this.bucketId}`, body, {
                                        headers: this.headers
                                    }, t), error: null
                                }
                            } catch (e) {
                                if (Object(n.d)(e)) return {
                                    data: null,
                                    error: e
                                };
                                throw e
                            }
                        }))
                    }
                    encodeMetadata(e) {
                        return JSON.stringify(e)
                    }
                    toBase64(data) {
                        return void 0 !== e ? e.from(data).toString("base64") : btoa(data)
                    }
                    _getFinalPath(path) {
                        return `${this.bucketId}/${path}`
                    }
                    _removeEmptyFolders(path) {
                        return path.replace(/^\/|\/$/g, "").replace(/\/+/g, "/")
                    }
                    transformOptsToQueryString(e) {
                        const t = [];
                        return e.width && t.push(`width=${e.width}`), e.height && t.push(`height=${e.height}`), e.resize && t.push(`resize=${e.resize}`), e.format && t.push(`format=${e.format}`), e.quality && t.push(`quality=${e.quality}`), t.join("&")
                    }
                }
            }).call(this, r(204).Buffer)
        }
    }
]);
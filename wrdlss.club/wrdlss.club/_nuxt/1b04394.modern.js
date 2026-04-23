(window.webpackJsonp = window.webpackJsonp || []).push([
    [15], {
        108: function(t, e, r) {
            "use strict";
            var n = r(182);
            e.a = (t, e) => {
                var {
                    app: r
                } = t;
                e("LocomotiveScroll", n.a)
            }
        },
        109: function(t, e, r) {
            "use strict";
            var n = r(0),
                o = r(115),
                c = r.n(o);
            e.a = (t, e) => {
                n.a.component("MarqueeText", c.a)
            }
        },
        110: function(t, e, r) {
            "use strict";
            var n = r(0),
                o = r(183),
                c = r.n(o);
            n.a.directive("lazy", {
                bind(t) {
                    t.item = [], t.item.push(t), t.instance = new c.a({
                        thresholds: "".concat(window.innerHeight, "px 0%"),
                        use_native: !0
                    }, t.item)
                },
                unbind(t) {
                    t.instance.destroy()
                }
            })
        },
        111: function(t, e, r) {
            "use strict";
            (function(t) {
                var n = r(2);
                r(10), r(17), r(45), r(12), r(77);
                e.a = function(e, r) {
                    var {
                        $config: o
                    } = e, c = function() {
                        var e = Object(n.a)((function*() {
                            try {
                                var e = t.from("".concat(o.spotifyClientID, ":").concat(o.spotifyClientSecret)).toString("base64"),
                                    r = yield fetch("https://accounts.spotify.com/api/token", {
                                        method: "POST",
                                        headers: {
                                            Authorization: "Basic ".concat(e),
                                            "Content-Type": "application/x-www-form-urlencoded"
                                        },
                                        body: new URLSearchParams({
                                            grant_type: "refresh_token",
                                            refresh_token: o.spotifyRefreshToken,
                                            client_id: o.spotifyClientID
                                        })
                                    }), data = yield r.json();
                                if (data.error) throw console.error("Token refresh error:", data), new Error(data.error_description || "Failed to refresh token");
                                return data
                            } catch (t) {
                                throw console.error("Error in getAccessToken:", t), t
                            }
                        }));
                        return function() {
                            return e.apply(this, arguments)
                        }
                    }(), l = function() {
                        var t = Object(n.a)((function*() {
                            try {
                                var {
                                    access_token: t
                                } = yield c(), e = yield fetch("https://api.spotify.com/v1/me/player/currently-playing", {
                                    headers: {
                                        Authorization: "Bearer ".concat(t),
                                        "Content-Type": "application/json"
                                    }
                                });
                                if (204 === e.status) return {
                                    status: 204
                                };
                                if (!e.ok) throw new Error("HTTP error! status: ".concat(e.status));
                                return e
                            } catch (t) {
                                throw console.error("Error fetching now playing:", t), t
                            }
                        }));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }(), d = function() {
                        var t = Object(n.a)((function*() {
                            try {
                                var {
                                    access_token: t
                                } = yield c(), e = yield fetch("https://api.spotify.com/v1/me/player/queue", {
                                    headers: {
                                        Authorization: "Bearer ".concat(t),
                                        "Content-Type": "application/json"
                                    }
                                });
                                if (!e.ok) throw new Error("HTTP error! status: ".concat(e.status));
                                return e.json()
                            } catch (t) {
                                throw console.error("Error fetching queue:", t), t
                            }
                        }));
                        return function() {
                            return t.apply(this, arguments)
                        }
                    }();
                    r("spotify", {
                        getAccessToken: c,
                        getNowPlaying: l,
                        getQueue: d
                    })
                }
            }).call(this, r(204).Buffer)
        },
        112: function(t, e, r) {
            "use strict";
            var n = r(2);
            r(10), r(17), r(45), r(12), r(187), r(188), r(77);
            e.a = function(t, e) {
                var {
                    $config: r
                } = t;
                e("umami", {
                    getStats: (t, e) => Object(n.a)((function*() {
                        try {
                            var n, o, c, l, d, h, v = new URL("https://api.umami.is/v1/websites/".concat(r.public.umamiWebsiteId, "/sessions/stats"));
                            v.searchParams.append("startAt", t.toString()), v.searchParams.append("endAt", e.toString());
                            var f = {
                                    "x-umami-api-key": r.public.umamiApiKey,
                                    Accept: "application/json"
                                },
                                m = yield fetch(v, {
                                    method: "GET",
                                    headers: f
                                });
                            if (!m.ok) throw new Error("Failed to fetch stats");
                            var w = yield m.json(), y = new URL("https://api.umami.is/v1/websites/".concat(r.public.umamiWebsiteId, "/stats"));
                            y.searchParams.append("startAt", t.toString()), y.searchParams.append("endAt", e.toString());
                            var x = yield fetch(y, {
                                method: "GET",
                                headers: f
                            });
                            if (!x.ok) throw new Error("Failed to fetch total time");
                            var _ = yield x.json(), k = new URL("https://api.umami.is/v1/websites/".concat(r.public.umamiWebsiteId, "/active")), O = yield fetch(k, {
                                method: "GET",
                                headers: f
                            });
                            if (!O.ok) throw new Error("Failed to fetch active users");
                            var E = yield O.json();
                            return {
                                pageviews: (null === (n = w.pageviews) || void 0 === n ? void 0 : n.value) || 0,
                                uniques: (null === (o = w.visitors) || void 0 === o ? void 0 : o.value) || 0,
                                sessions: (null === (c = w.visits) || void 0 === c ? void 0 : c.value) || 0,
                                events: (null === (l = w.events) || void 0 === l ? void 0 : l.value) || 0,
                                topCountry: (null === (d = w.countries) || void 0 === d ? void 0 : d.value) || 0,
                                totalTime: (null === (h = _.totaltime) || void 0 === h ? void 0 : h.value) || 0,
                                activeUsers: E.x || 0
                            }
                        } catch (t) {
                            return console.error("Error in getStats:", t), {
                                pageviews: "-",
                                uniques: "-",
                                sessions: "-",
                                events: "-",
                                topCountry: "-",
                                totalTime: "-",
                                activeUsers: "-"
                            }
                        }
                    }))()
                })
            }
        },
        175: function(t, e, r) {
            var map = {
                "./Cards/index.vue": [190, 5],
                "./Carousel/index.vue": [191, 0, 6],
                "./Gallery/index.vue": [192, 7],
                "./Headline/index.vue": [193, 8],
                "./Hero/index.vue": [194, 9],
                "./ImageGrid/index.vue": [195, 10],
                "./Map/index.vue": [196, 1, 14],
                "./Marquee/index.vue": [197, 11],
                "./Table/index.vue": [198, 12],
                "./Text/index.vue": [199, 13]
            };

            function n(t) {
                if (!r.o(map, t)) return Promise.resolve().then((function() {
                    var e = new Error("Cannot find module '" + t + "'");
                    throw e.code = "MODULE_NOT_FOUND", e
                }));
                var e = map[t],
                    n = e[0];
                return Promise.all(e.slice(1).map(r.e)).then((function() {
                    return r(n)
                }))
            }
            n.keys = function() {
                return Object.keys(map)
            }, n.id = 175, t.exports = n
        },
        185: function(t, e, r) {
            "use strict";
            r(10), r(12), r(202);
            var n = r(73),
                o = {
                    isDev: !1,
                    nuxt: {
                        routerBase: "/",
                        globalName: "nuxt",
                        publicPath: "/_nuxt/"
                    },
                    app: {
                        name: "GUARDIAN",
                        shortName: "GUARDIAN",
                        description: "KNOW BEFORE YOU LOSE",
                        author: "Andrea Grasso",
                        title: "GUARDIAN",
                        titleSeparator: " — ",
                        titleTemplate: "KNOW BEFORE YOU LOSE",
                        charset: "utf-8",
                        lang: "en-US",
                        locale: "en_US",
                        type: "website",
                        themeColor: "#030303",
                        backgroundColor: "#030303"
                    },
                    breakpoints: {
                        sm: "640px",
                        md: "768px",
                        lg: "1024px",
                        xl: "1280px",
                        "2xl": "1536px"
                    }
                },
                c = o.isDev ? {
                    server: {
                        hostname: "localhost",
                        port: "3003"
                    },
                    app: {
                        baseUrl: "http://localhost:3003",
                        url: "http://localhost:3003"
                    }
                } : {
                    server: {
                        hostname: "localhost",
                        port: "8008"
                    },
                    app: {
                        baseUrl: "https://guardian.club",
                        url: "https://guardian.club"
                    }
                },
                l = Object(n.a)({}, c, o),
                d = function() {
                    var path = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return [{
                        rel: "canonical",
                        href: l.app.url + path
                    }]
                },
                h = function() {
                    var path = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return [{
                        hid: "og:title",
                        property: "og:title",
                        content: l.app.title
                    }, {
                        hid: "og:description",
                        property: "og:description",
                        content: l.app.description
                    }, {
                        hid: "og:image",
                        property: "og:image",
                        content: l.app.url + r(251)
                    }, {
                        hid: "og:type",
                        property: "og:type",
                        content: l.app.type
                    }, {
                        hid: "og:site_name",
                        property: "og:site_name",
                        content: l.app.title
                    }, {
                        hid: "og:locale",
                        property: "og:locale",
                        content: l.app.locale
                    }, {
                        hid: "og:url",
                        property: "og:url",
                        content: l.app.url + path
                    }]
                },
                v = function() {
                    var path = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
                    return [{
                        hid: "application/ld+json",
                        type: "application/ld+json",
                        json: {
                            "@context": "https://schema.org",
                            "@type": l.app.type,
                            name: l.app.name,
                            url: l.app.url + path,
                            sameAs: ["https://www.facebook.com/", "https://www.instagram.com/", "https://www.twitter.com/"]
                        }
                    }]
                },
                f = {
                    head() {
                        var {
                            path: path
                        } = this.$route;
                        return {
                            meta: [...h(path), {
                                hid: "twitter:card",
                                name: "twitter:card",
                                content: "summary_large_image"
                            }, {
                                hid: "twitter:image:src",
                                name: "twitter:image:src",
                                content: l.app.url + r(252)
                            }, {
                                hid: "twitter:title",
                                name: "twitter:title",
                                content: l.app.title
                            }, {
                                hid: "twitter:description",
                                name: "twitter:description",
                                content: l.app.description
                            }],
                            link: [...d(path)],
                            script: [...v(path)]
                        }
                    }
                },
                m = r(29),
                component = Object(m.a)(f, (function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("div", {
                        attrs: {
                            id: "__default"
                        }
                    }, [e("Nuxt")], 1)
                }), [], !1, null, null, null);
            e.a = component.exports
        },
        186: function(t, e, r) {
            "use strict";
            var n = {},
                o = r(29),
                component = Object(o.a)(n, (function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("div", {
                        attrs: {
                            id: "__error"
                        }
                    }, [e("Nuxt")], 1)
                }), [], !1, null, null, null);
            e.a = component.exports
        },
        205: function(t, e, r) {
            r(206), t.exports = r(207)
        },
        249: function(t, e, r) {},
        250: function(t, e, r) {},
        251: function(t, e, r) {
            t.exports = r.p + "img/facebook-img.788ff11.png"
        },
        252: function(t, e, r) {
            t.exports = r.p + "img/twitter-img.44a0061.png"
        },
        270: function(t, e, r) {
            var map = {
                "./Cards/index.vue": [190, 5],
                "./Carousel/index.vue": [191, 0, 6],
                "./Gallery/index.vue": [192, 7],
                "./Headline/index.vue": [193, 8],
                "./Hero/index.vue": [194, 9],
                "./ImageGrid/index.vue": [195, 10],
                "./Map/index.vue": [196, 1, 14],
                "./Marquee/index.vue": [197, 11],
                "./Table/index.vue": [198, 12],
                "./Text/index.vue": [199, 13]
            };

            function n(t) {
                if (!r.o(map, t)) return Promise.resolve().then((function() {
                    var e = new Error("Cannot find module '" + t + "'");
                    throw e.code = "MODULE_NOT_FOUND", e
                }));
                var e = map[t],
                    n = e[0];
                return Promise.all(e.slice(1).map(r.e)).then((function() {
                    return r(n)
                }))
            }
            n.keys = function() {
                return Object.keys(map)
            }, n.id = 270, t.exports = n
        },
        271: function(t, e) {
            function r(t) {
                return Promise.resolve().then((function() {
                    var e = new Error("Cannot find module '" + t + "'");
                    throw e.code = "MODULE_NOT_FOUND", e
                }))
            }
            r.keys = function() {
                return []
            }, r.resolve = r, t.exports = r, r.id = 271
        },
        275: function(t, e) {
            function r(t) {
                var e = new Error("Cannot find module '" + t + "'");
                throw e.code = "MODULE_NOT_FOUND", e
            }
            r.keys = function() {
                return []
            }, r.resolve = r, t.exports = r, r.id = 275
        },
        33: function(t, e, r) {
            "use strict";
            var n = {
                    layout: "errorLayout",
                    props: {
                        error: {
                            type: Object,
                            required: !0
                        }
                    },
                    head() {
                        return {
                            title: "Error" + this.$config.app.titleSeparator + "404 Not Found"
                        }
                    }
                },
                o = r(29),
                component = Object(o.a)(n, (function() {
                    var t = this,
                        e = t.$createElement,
                        r = t._self._c || e;
                    return r("article", {
                        staticClass: "vh-100 dt w-100 bg-black b--black relative z-0 br4",
                        attrs: {
                            id: "siteTitleSection",
                            "data-scroll-section": ""
                        }
                    }, [r("div", {
                        staticClass: "dtc v-mid tc white ph3 typeFitContainer",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-direction": "vertical",
                            "data-scroll-speed": "-8",
                            "data-scroll-position": "top"
                        }
                    }, [r("h1", {
                        staticClass: "fittami center ttu",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-class": "appear",
                            "data-scroll-call": "itemAnimation",
                            "data-block-item": ""
                        }
                    }, [404 === t.error.statusCode ? r("span", [t._v("PAGE NOT FOUND — "), r("NuxtLink", {
                        attrs: {
                            to: "/"
                        }
                    }, [t._v("GO HOME")])], 1) : t._e()])])])
                }), [], !1, null, null, null);
            e.a = component.exports
        }
    },
    [
        [205, 29, 16, 30]
    ]
]);
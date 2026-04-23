(window.webpackJsonp = window.webpackJsonp || []).push([
    [32, 2, 14, 17, 19, 20, 21, 23, 24, 25, 31], {
        190: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "Cards",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(338), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-50 pv4 dt w-100 bg-white b--black z-2 relative br4",
                        attrs: {
                            id: "heroSection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid black ph3 b-black"
                    }, [n("div", {
                        staticClass: " ttu heroSection"
                    }, [n("div", {
                        staticClass: "flex justify-between f6"
                    }, t._l(t.slice.items, (function(e, i) {
                        return n("div", {
                            key: "slice-item-" + i,
                            class: "w-100 w-25-ns pv2 ph2"
                        }, [n("section", {
                            staticClass: "guardianCard black w-100",
                            attrs: {
                                "data-scroll": ""
                            }
                        }, [n("PrismicImage", {
                            directives: [{
                                name: "lazy",
                                rawName: "v-lazy"
                            }],
                            class: "db w-100 pb3",
                            attrs: {
                                field: e.cover,
                                "data-cursor": "label",
                                "data-cursor-label": e.title
                            }
                        }), t._v(" "), n("div", {
                            staticClass: "pt3 bt b--black"
                        }, [n("div", {
                            staticClass: "dt w-100 mt1"
                        }, [n("div", {
                            staticClass: "dtc"
                        }, [n("p", {
                            staticClass: "mv0"
                        }, [t._v(t._s(e.categories))])]), t._v(" "), n("div", {
                            staticClass: "dtc tr"
                        }, [n("p", {
                            staticClass: "mv0"
                        }, [t._v(t._s(e.date))])])]), t._v(" "), n("p", {
                            staticClass: "lh-solid measure mt2"
                        }, [t._v("\n                " + t._s(e.title) + "\n              ")])])], 1)])
                    })), 0)])])])
                }), [], !1, null, "3b039872", null);
            e.default = component.exports
        },
        191: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = n(359),
                l = n.n(o),
                c = (n(360), n(361), {
                    name: "Carousel",
                    components: {
                        VueSlickCarousel: l.a
                    },
                    props: Object(r.a)(["slice", "index", "slices", "context"]),
                    data: () => ({
                        settings: {
                            centerMode: !0,
                            centerPadding: "20px",
                            dots: !1,
                            edgeFriction: .35,
                            infinite: !0,
                            slidesToShow: 3,
                            slidesToScroll: 1,
                            autoplay: !0,
                            speed: 2e3,
                            autoplaySpeed: 2e3,
                            cssEase: "linear",
                            pauseOnFocus: !0,
                            pauseOnHover: !0
                        }
                    })
                }),
                d = (n(339), n(29)),
                component = Object(d.a)(c, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-75 dt w-100 bg-white b--black relative z-1 br4",
                        attrs: {
                            id: "carouselSection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid black b-black"
                    }, [n("VueSlickCarousel", t._b({}, "VueSlickCarousel", t.settings, !1), [n("div", [n("h1", [t._v("1")])]), t._v(" "), n("div", [n("h1", [t._v("2")])]), t._v(" "), n("div", [n("h1", [t._v("3")])]), t._v(" "), n("div", [n("h1", [t._v("4")])])])], 1)])
                }), [], !1, null, "163c083a", null);
            e.default = component.exports
        },
        192: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "Gallery",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(340), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-100 dt w-100 bg-white b--black relative br4",
                        attrs: {
                            id: "gallerySection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid black b-black"
                    }, [n("div", {
                        staticClass: "ttu heroSection",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-repeat": "true",
                            "data-scroll-speed": "-4"
                        }
                    }, [n("div", {
                        staticClass: "gallery gallery100vh"
                    }, t._l(t.slice.items, (function(t, i) {
                        return n("div", {
                            key: "slice-item-" + i,
                            class: "galleryCard galleryCardItem relative",
                            attrs: {
                                "data-scroll": ""
                            }
                        }, [n("PrismicImage", {
                            directives: [{
                                name: "lazy",
                                rawName: "v-lazy"
                            }],
                            attrs: {
                                field: t.image
                            }
                        })], 1)
                    })), 0), t._v(" "), n("div", {
                        staticClass: "galleryOverlay"
                    }), t._v(" "), n("h2", {
                        staticClass: "ttu galleryCardTitle",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-repeat": "true",
                            "data-scroll-speed": "1"
                        }
                    }, [t._v("\n        SIAM SEMPRE NOI!\n      ")])])])])
                }), [], !1, null, "7c458c80", null);
            e.default = component.exports
        },
        193: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "Headline",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(341), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-50 dt w-100 b--black z-3 relative br4",
                        style: "background-color: " + t.slice.primary.backgroundColor,
                        attrs: {
                            id: "heroSection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid ph3 b-black",
                        style: "color: " + t.slice.primary.textColor
                    }, [n("div", {
                        staticClass: "pv2 ph2 ttu heroSection z-2 tc"
                    }, [n("div", {
                        staticClass: "flex"
                    }, [n("div", {
                        staticClass: "w-100"
                    }, [n("div", {
                        staticClass: "animatedHeading",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-repeat": "true"
                        }
                    }, t._l(t.slice.items, (function(e, i) {
                        return n("div", {
                            key: "slice-item-" + i
                        }, [n("span", {
                            staticClass: "animatedHeadingLine mv0"
                        }, [n("span", [t._v(t._s(e.headingLine))])])])
                    })), 0)])])])])])
                }), [], !1, null, "98fe2b8a", null);
            e.default = component.exports
        },
        194: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "Hero",
                    props: Object(r.a)(["slice", "index", "slices", "context"]),
                    data: () => ({})
                },
                l = (n(342), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        attrs: {
                            id: "heroSectionImageBg2",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "vh-100 dt w-100 b--black relative z- br4",
                        style: "background-color: " + t.slice.primary.backgroundColor,
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-speed": "-4"
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid b-black heroSectionImageBg"
                    }, [n("PrismicImage", {
                        directives: [{
                            name: "lazy",
                            rawName: "v-lazy"
                        }],
                        attrs: {
                            field: t.slice.primary.backgroundImage
                        }
                    }), t._v(" "), n("div", {
                        staticClass: "pv2 ph2 ttu ph3"
                    }, [n("h2", {
                        staticClass: "tl ttu fittamiBlend heroMarquee",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-repeat": "true",
                            "data-scroll-direction": "horizontal",
                            "data-scroll-speed": "4",
                            "data-scroll-target": "#heroSectionImageBg2",
                            "data-scroll-position": "top"
                        }
                    }, [t._v("\n          " + t._s(t.slice.primary.text) + "\n        ")])])], 1)])])
                }), [], !1, null, "8472fac6", null);
            e.default = component.exports
        },
        195: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "ImageGrid",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(343), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-100 dt w-100 bg-white b--black relative z-1 br4",
                        attrs: {
                            id: "gallerySection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid black b-black"
                    }, [n("div", {
                        staticClass: "ttu heroSection"
                    }, [n("div", {
                        staticClass: "grid grid100vh"
                    }, t._l(t.slice.items, (function(t, i) {
                        return n("div", {
                            key: "slice-item-" + i,
                            class: "card cardItem relative",
                            attrs: {
                                "data-scroll": ""
                            }
                        }, [n("PrismicImage", {
                            directives: [{
                                name: "lazy",
                                rawName: "v-lazy"
                            }],
                            attrs: {
                                field: t.image,
                                "data-cursor": "label",
                                "data-cursor-label": t.title
                            }
                        })], 1)
                    })), 0)])])])
                }), [], !1, null, "28a013ed", null);
            e.default = component.exports
        },
        196: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(362),
                o = n.n(r),
                l = n(290),
                c = {
                    name: "Map",
                    props: Object(l.a)(["slice", "index", "slices", "context"]),
                    head: () => ({
                        link: [{
                            rel: "stylesheet",
                            href: "https://api.mapbox.com/mapbox-gl-js/v1.10.0/mapbox-gl.css"
                        }]
                    }),
                    mounted() {
                        new o.a.Map({
                            accessToken: "pk.eyJ1IjoiZmVlbGZldGNoIiwiYSI6ImNsMnJmenFuZjBibmwzcHFoZWFtYTA3Ym8ifQ.bVMj9cbiU0iiC-SqOZjgCg",
                            container: "map",
                            style: "mapbox://styles/feelfetch/cl3iqlz30000014p304hw7tor",
                            center: [-73.98752, 40.703],
                            zoom: 13.5
                        }).scrollZoom.disable()
                    }
                },
                d = (n(344), n(29)),
                component = Object(d.a)(c, (function() {
                    var t = this.$createElement;
                    return (this._self._c || t)("article", {
                        staticClass: "vh-50 dt w-100 bg-white b--black z-2 relative br4",
                        staticStyle: {
                            "margin-top": "1px"
                        },
                        attrs: {
                            id: "map",
                            "data-scroll-section": ""
                        }
                    })
                }), [], !1, null, "e30a8374", null);
            e.default = component.exports
        },
        197: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = n(115),
                l = {
                    name: "Marquee",
                    components: {
                        MarqueeText: n.n(o).a
                    },
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                c = (n(345), n(29)),
                component = Object(c.a)(l, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "dt w-100 marquee relative z-1",
                        style: "background-color: " + t.slice.primary.marqueeBackground,
                        attrs: {
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid ph3",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-speed": "0"
                        }
                    }, [n("marquee-text", {
                        attrs: {
                            repeat: 15
                        }
                    }, [n("p", {
                        staticClass: "lh-title ttu"
                    }, [t._v(t._s(t.slice.primary.marqueeContent))])])], 1)])
                }), [], !1, null, "47dd93cd", null);
            e.default = component.exports
        },
        198: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "Table",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(346), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-50 dt w-100 bg-white z-2 relative br4",
                        attrs: {
                            id: "tableSection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-top black"
                    }, [n("div", {
                        staticClass: "pv0 bg-white ttu br4"
                    }, [n("div", {
                        staticClass: "overflow-hidden br4"
                    }, [n("table", {
                        staticClass: "w-100",
                        attrs: {
                            cellspacing: "0"
                        }
                    }, [n("thead", {
                        staticClass: "tableHeadContainer",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-repeat": "true"
                        }
                    }, [n("tr", [n("th", {
                        staticClass: "w-40 tableHead moon-gray fw4 bb b--black tl pv2 pr3 bg-white"
                    }, [t._v(t._s(t.slice.primary.column1title))]), t._v(" "), n("th", {
                        staticClass: "w-30 moon-gray fw4 bb b--black tl pv2 pr3 bg-white"
                    }, [t._v(t._s(t.slice.primary.column2title))]), t._v(" "), n("th", {
                        staticClass: "w-20 moon-gray fw4 bb b--black tl pv2 pr3 bg-white"
                    }, [t._v(t._s(t.slice.primary.column3title))]), t._v(" "), n("th", {
                        staticClass: "w-10 tableHeadFinal moon-gray fw4 bb b--black tl pv2 pr3 bg-white tr"
                    }, [t._v(t._s(t.slice.primary.column4title))])])]), t._v(" "), t._l(t.slice.items, (function(e, i) {
                        return n("tbody", {
                            key: "slice-item-" + i,
                            class: "w-100 lh-copy tableContainer"
                        }, [n("tr", {
                            staticClass: "tableContent bb b--black",
                            attrs: {
                                "data-scroll": "",
                                "data-scroll-repeat": "true"
                            }
                        }, [n("td", {
                            staticClass: "w-40 tableHead pv2 pr3"
                        }, [t._v(t._s(e.title))]), t._v(" "), n("td", {
                            staticClass: "w-30 pv2 pr3"
                        }, [t._v(t._s(e.category))]), t._v(" "), n("td", {
                            staticClass: "w-20 pv2 pr3"
                        }, [t._v(t._s(e.client))]), t._v(" "), n("td", {
                            staticClass: "w-10 tableHeadFinal pv2 pr3 tr"
                        }, [t._v(t._s(e.year))])])])
                    }))], 2)])])])])
                }), [], !1, null, "6fd7594b", null);
            e.default = component.exports
        },
        199: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(290),
                o = {
                    name: "TextColumns",
                    props: Object(r.a)(["slice", "index", "slices", "context"])
                },
                l = (n(347), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("article", {
                        staticClass: "vh-75 dt w-100 b--white relative z-2 br4",
                        style: "background-color: " + t.slice.primary.backgroundColor,
                        attrs: {
                            id: "textSection",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        staticClass: "dtc v-mid ph2 b-black",
                        style: "color: " + t.slice.primary.textColor
                    }, [n("div", {
                        staticClass: "pv2 ph2 ttu textSectionContainer"
                    }, [n("div", {
                        staticClass: "textSection"
                    }, t._l(t.slice.items, (function(e, i) {
                        return n("div", {
                            key: "slice-item-" + i,
                            class: "sliceItem sliceItem-" + t.slice.variation,
                            attrs: {
                                "data-scroll": "",
                                "data-scroll-repeat": "true"
                            }
                        }, [n("PrismicRichText", {
                            class: "f6 sliceText sliceText-" + t.slice.variation,
                            attrs: {
                                field: e.textColumn
                            }
                        })], 1)
                    })), 0)])])])
                }), [], !1, null, "6f3b14df", null);
            e.default = component.exports
        },
        292: function(t, e, n) {},
        293: function(t, e, n) {},
        294: function(t, e, n) {},
        296: function(t, e, n) {},
        297: function(t, e, n) {},
        298: function(t, e, n) {},
        299: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = {},
                o = n(29),
                component = Object(o.a)(r, (function() {
                    var t = this,
                        e = t.$createElement;
                    return (t._self._c || e)("div", {
                        staticClass: "scrollContainer",
                        attrs: {
                            "data-scroll-container": ""
                        }
                    }, [t._t("default")], 2)
                }), [], !1, null, null, null);
            e.default = component.exports
        },
        300: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(2),
                o = (n(17), n(305)),
                l = n(306),
                c = n(307),
                d = {
                    components: {
                        MusicTab: o.default,
                        ReadingTab: l.default,
                        MoodBoardTab: c.default
                    },
                    data: function() {
                        return {
                            activeTab: "music",
                            recentTracks: [],
                            books: [],
                            arenaBlocks: [],
                            menuTl: null,
                            isLoading: !1,
                            error: null,
                            readingCollectionId: Number(this.$config.RAINDROP_COLLECTION_ID),
                            arenaChannelSlug: this.$config.ARENA_CHANNEL_SLUG,
                            isMenuOpen: !1
                        }
                    },
                    watch: {
                        activeTab(t) {
                            "music" === t ? this.fetchRecentTracks() : "reading" === t ? this.fetchBooks() : "moodboard" === t && this.fetchArenaBlocks()
                        }
                    },
                    methods: {
                        animateTrackRows() {
                            var t = this.$gsap,
                                e = document.querySelectorAll(".track-row");
                            e.forEach((track => {
                                t.set(track, {
                                    opacity: 0,
                                    y: 20
                                })
                            })), e.forEach(((track, e) => {
                                t.to(track, {
                                    opacity: 1,
                                    y: 0,
                                    duration: .8,
                                    delay: .1 * e,
                                    ease: "expo.out",
                                    clearProps: "transform"
                                })
                            }))
                        },
                        fetchRecentTracks() {
                            var t = this;
                            return Object(r.a)((function*() {
                                t.isLoading = !0, t.error = null, t.recentTracks = [];
                                try {
                                    var {
                                        access_token: e
                                    } = yield t.$spotify.getAccessToken(), n = yield fetch("https://api.spotify.com/v1/me/player/recently-played?limit=20", {
                                        headers: {
                                            Authorization: "Bearer ".concat(e),
                                            "Content-Type": "application/json"
                                        }
                                    });
                                    if (!n.ok) throw new Error("Failed to fetch tracks (".concat(n.status, ")"));
                                    var data = yield n.json();
                                    t.recentTracks = data.items, t.isLoading = !1, yield t.$nextTick(), t.animateTrackRows()
                                } catch (e) {
                                    console.error("Error fetching recent tracks:", e), t.error = "Failed to load recent tracks"
                                } finally {
                                    t.isLoading = !1
                                }
                            }))()
                        },
                        fetchBooks() {
                            var t = this;
                            return Object(r.a)((function*() {
                                t.isLoading = !0, t.error = null, t.books = [];
                                var e = t.$config.RAINDROP_TEST_TOKEN;
                                try {
                                    var n = yield fetch("https://api.raindrop.io/rest/v1/raindrops/".concat(t.readingCollectionId), {
                                        headers: {
                                            Authorization: "Bearer ".concat(e),
                                            "Content-Type": "application/json"
                                        }
                                    });
                                    if (!n.ok) throw new Error("Failed to fetch bookmarks (".concat(n.status, ")"));
                                    var data = yield n.json();
                                    t.books = data.items || [], t.isLoading = !1, yield t.$nextTick(), t.animateTrackRows()
                                } catch (e) {
                                    console.error("Error fetching bookmarks:", e), t.error = "Failed to load bookmarks"
                                } finally {
                                    t.isLoading = !1
                                }
                            }))()
                        },
                        fetchArenaBlocks() {
                            var t = this;
                            return Object(r.a)((function*() {
                                t.isLoading = !0, t.error = null, t.arenaBlocks = [];
                                try {
                                    var e = yield fetch("https://api.are.na/v2/channels/".concat(t.arenaChannelSlug, "/contents?page=1&per=20&sort=position&direction=desc"), {
                                        headers: {
                                            "Content-Type": "application/json"
                                        }
                                    });
                                    if (!e.ok) throw new Error("Failed to fetch blocks (".concat(e.status, ")"));
                                    var data = yield e.json();
                                    t.arenaBlocks = data.contents || [], t.isLoading = !1, yield t.$nextTick(), t.animateTrackRows()
                                } catch (e) {
                                    console.error("Error fetching arena blocks:", e), t.error = "Failed to load mood board"
                                } finally {
                                    t.isLoading = !1
                                }
                            }))()
                        },
                        setOverlayAnimation() {
                            var t = this.$gsap,
                                e = document.querySelector(".menuOpener"),
                                n = document.querySelector(".scrollContainer");
                            e.addEventListener("click", (() => {
                                e.classList.contains("menuOpened") ? this.closeMenu() : (this.isMenuOpen = !0, document.dispatchEvent(new CustomEvent("menuStateChange", {
                                    detail: {
                                        isOpen: !0
                                    }
                                })), this.$nextTick((() => {
                                    var menu = document.querySelector(".main-menu"),
                                        n = document.querySelectorAll(".tab-btn"),
                                        r = document.querySelectorAll(".separator");
                                    this.menuTl = t.timeline(), t.set(menu, {
                                        opacity: 0,
                                        scale: .95
                                    }), t.set(n, {
                                        opacity: 0,
                                        y: -20
                                    }), t.set(r, {
                                        opacity: 0,
                                        scaleY: 0
                                    }), this.menuTl.to(menu, {
                                        opacity: 1,
                                        scale: 1,
                                        duration: .5,
                                        ease: "power3.out"
                                    }).to(n, {
                                        opacity: 1,
                                        y: 0,
                                        duration: .4,
                                        stagger: .1,
                                        ease: "power3.out"
                                    }, "-=0.3").to(r, {
                                        opacity: .4,
                                        scaleY: 1,
                                        duration: .3,
                                        stagger: .1,
                                        ease: "power3.out"
                                    }, "-=0.3"), e.classList.add("menuOpened"), "music" === this.activeTab ? this.fetchRecentTracks() : "reading" === this.activeTab ? this.fetchBooks() : "moodboard" === this.activeTab && this.fetchArenaBlocks()
                                })))
                            })), n.addEventListener("click", (() => this.closeMenu())), this.handleEscKey = t => {
                                "Escape" === t.key && this.closeMenu()
                            }, document.addEventListener("keydown", this.handleEscKey)
                        },
                        closeMenu() {
                            var menu = document.querySelector(".main-menu"),
                                t = document.querySelectorAll(".tab-btn"),
                                e = document.querySelectorAll(".track-row"),
                                n = document.querySelectorAll(".separator"),
                                r = this.$gsap;
                            menu && (document.querySelector(".menuOpener").classList.remove("menuOpened"), r.timeline({
                                onComplete: () => {
                                    this.isMenuOpen = !1
                                }
                            }).to(n, {
                                opacity: 0,
                                scaleY: 0,
                                duration: .2,
                                stagger: .05,
                                ease: "power3.in"
                            }).to(t, {
                                opacity: 0,
                                y: -20,
                                duration: .2,
                                stagger: .05,
                                ease: "power3.in"
                            }, "-=0.1").to(e, {
                                opacity: 0,
                                y: -10,
                                duration: .2,
                                stagger: .02,
                                ease: "power3.in"
                            }, "-=0.1").to(menu, {
                                opacity: 0,
                                scale: .95,
                                duration: .2,
                                ease: "power3.in"
                            }, "-=0.2"));
                            document.dispatchEvent(new CustomEvent("menuStateChange", {
                                detail: {
                                    isOpen: !1
                                }
                            }))
                        }
                    },
                    mounted() {
                        this.setOverlayAnimation()
                    }
                },
                m = (n(313), n(29)),
                component = Object(m.a)(d, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return t.isMenuOpen ? n("nav", {
                        staticClass: "main-menu"
                    }, [n("div", {
                        staticClass: "main-menu__container ph3 pv3 flex flex-column justify-between"
                    }, [n("div", {
                        staticClass: "tabs mb4 vw-100 flex flex-col md:flex-row items-center md:items-start md:justify-between"
                    }, [n("div", {
                        staticClass: "flex space-x-2 items-center"
                    }, [n("button", {
                        staticClass: "tab-btn ttu f7 pb1",
                        class: {
                            white: "music" === t.activeTab, "light-silver": "music" !== t.activeTab
                        },
                        on: {
                            click: function(e) {
                                t.activeTab = "music"
                            }
                        }
                    }, [n("span", {
                        staticClass: "hidden md:inline"
                    }, [t._v("Recent Listens")]), t._v(" "), n("span", {
                        staticClass: "md:hidden"
                    }, [t._v("Listens")])]), t._v(" "), n("div", {
                        staticClass: "w-px bg-white opacity-40 mx-1 separator"
                    }), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb1",
                        class: {
                            white: "reading" === t.activeTab, "light-silver": "reading" !== t.activeTab
                        },
                        on: {
                            click: function(e) {
                                t.activeTab = "reading"
                            }
                        }
                    }, [n("span", {
                        staticClass: "hidden md:inline"
                    }, [t._v("Random Finds")]), t._v(" "), n("span", {
                        staticClass: "md:hidden"
                    }, [t._v("Finds")])]), t._v(" "), n("div", {
                        staticClass: "w-px bg-white opacity-40 mx-1 separator"
                    }), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb1",
                        class: {
                            white: "moodboard" === t.activeTab, "light-silver": "moodboard" !== t.activeTab
                        },
                        on: {
                            click: function(e) {
                                t.activeTab = "moodboard"
                            }
                        }
                    }, [n("span", {
                        staticClass: "hidden md:inline"
                    }, [t._v("Web Inspiration")]), t._v(" "), n("span", {
                        staticClass: "md:hidden"
                    }, [t._v("Inspiration")])]), t._v(" "), n("div", {
                        staticClass: "w-px bg-white opacity-40 mx-1 separator md:hidden"
                    }), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb1 light-silver hover:white md:hidden",
                        on: {
                            click: t.closeMenu
                        }
                    }, [t._v("\n          Close\n        ")])]), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb1 light-silver hover:white hidden md:block",
                        on: {
                            click: t.closeMenu
                        }
                    }, [t._v("\n        Close\n      ")])]), t._v(" "), "music" === t.activeTab ? n("MusicTab", {
                        attrs: {
                            "is-loading": t.isLoading,
                            error: t.error,
                            "recent-tracks": t.recentTracks
                        }
                    }) : t._e(), t._v(" "), "reading" === t.activeTab ? n("ReadingTab", {
                        attrs: {
                            "is-loading": t.isLoading,
                            error: t.error,
                            books: t.books
                        }
                    }) : t._e(), t._v(" "), "moodboard" === t.activeTab ? n("MoodBoardTab", {
                        attrs: {
                            "is-loading": t.isLoading,
                            error: t.error,
                            blocks: t.arenaBlocks
                        }
                    }) : t._e()], 1)]) : t._e()
                }), [], !1, null, "10799c01", null);
            e.default = component.exports
        },
        301: function(t, e, n) {
            "use strict";
            n(292)
        },
        302: function(t, e, n) {
            "use strict";
            n(293)
        },
        303: function(t, e, n) {
            "use strict";
            n(294)
        },
        304: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = {
                    mounted() {
                        this.setCursorAnimation()
                    },
                    methods: {
                        setCursorAnimation() {
                            var t = this.$gsap,
                                cursor = {
                                    element: document.querySelector("#adaptive-cursor"),
                                    states: {
                                        click: {
                                            backgroundColor: "rgba(0, 0, 0, 1)",
                                            scale: .3
                                        },
                                        default: {
                                            backgroundColor: "rgba(0, 0, 0, 0.25)",
                                            scale: 1
                                        },
                                        play: {
                                            backgroundColor: "rgba(238, 65, 34, 1)",
                                            scale: 1.8
                                        },
                                        label: {
                                            backgroundColor: "rgba(0, 0, 0, 1)",
                                            scale: 2
                                        },
                                        view: {
                                            backgroundColor: "rgba(7, 73, 153, 1)",
                                            scale: 1.8,
                                            z: 0
                                        }
                                    }
                                };

                            function e(e) {
                                var n, r, o, l;
                                o = e.clientX, l = e.clientY, t.to(cursor.element, .3, {
                                        x: o,
                                        y: l
                                    }),
                                    function(e, label) {
                                        t.to(cursor.element, .3, cursor.states[e] || cursor.states.default), cursor.element.className = "has-".concat(e, "-icon"), cursor.element.innerText = label
                                    }((null === (n = e.target) || void 0 === n || null === (n = n.attributes["data-cursor"]) || void 0 === n ? void 0 : n.value) || "default", (null === (r = e.target) || void 0 === r || null === (r = r.attributes["data-cursor-label"]) || void 0 === r ? void 0 : r.value) || "")
                            }
                            t.set(cursor.element, {
                                x: window.innerWidth / 2,
                                y: window.innerHeight / 2
                            }), t.to(cursor.element, .3, cursor.states.default), document.onmousemove = e
                        }
                    }
                },
                o = (n(309), n(29)),
                component = Object(o.a)(r, (function() {
                    var t = this.$createElement;
                    return (this._self._c || t)("div", {
                        attrs: {
                            id: "adaptive-cursor"
                        }
                    })
                }), [], !1, null, "d64b4642", null);
            e.default = component.exports
        },
        305: function(t, e, n) {
            "use strict";
            n.r(e);
            n(291);
            var r = {
                    name: "MusicTab",
                    props: {
                        isLoading: {
                            type: Boolean,
                            required: !0
                        },
                        error: {
                            type: String,
                            default: null
                        },
                        recentTracks: {
                            type: Array,
                            required: !0
                        }
                    },
                    methods: {
                        formatDate(t) {
                            var e = new Date(t),
                                n = e.getDate(),
                                r = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][e.getMonth()],
                                o = e.getFullYear(),
                                l = ["th", "st", "nd", "rd"][(n % 10 > 3 ? 0 : n % 10) * (n < 11 || n > 13 ? 1 : 0)] || "th";
                            return "".concat(r, " ").concat(n).concat(l, ", ").concat(o)
                        },
                        formatTime(t) {
                            var e = new Date(t),
                                n = e.getHours(),
                                r = String(e.getMinutes()).padStart(2, "0"),
                                o = n >= 12 ? "PM" : "AM";
                            return "".concat(n = (n %= 12) || 12, ":").concat(r, " ").concat(o)
                        },
                        getAlbumImage: t => t.length ? t[t.length - 1].url : ""
                    }
                },
                o = (n(301), n(29)),
                component = Object(o.a)(r, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "overflow-auto mt-auto"
                    }, [t.isLoading ? n("div", {
                        staticClass: "white tl p0 ttu f7"
                    }, [t._v("\n    Fetching from Spotify...\n  ")]) : t.error ? n("div", {
                        staticClass: "white tc pa3 ttu"
                    }, [t._v("\n    " + t._s(t.error) + "\n  ")]) : n("div", [n("table", {
                        staticClass: "f7 w-100 collapse hidden md:table",
                        attrs: {
                            cellspacing: "0"
                        }
                    }, [n("tbody", {
                        staticClass: "lh-copy"
                    }, t._l(t.recentTracks, (function(e, r) {
                        return n("tr", {
                            key: e.played_at,
                            staticClass: "track-row",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("td", {
                            staticClass: "pv1 white ttu flex items-center"
                        }, [n("img", {
                            staticClass: "w1 h1 br-100 mr3",
                            attrs: {
                                src: t.getAlbumImage(e.track.album.images),
                                alt: e.track.album.name,
                                loading: "lazy"
                            }
                        }), t._v(" "), n("a", {
                            staticClass: "hover:underline transition-opacity",
                            attrs: {
                                href: e.track.external_urls.spotify,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Spotify Overlay Click"
                            }
                        }, [t._v("\n              " + t._s(e.track.name) + "\n            ")])]), t._v(" "), n("td", {
                            staticClass: "pv1 white ttu"
                        }, t._l(e.track.artists, (function(r, o) {
                            return n("span", {
                                key: r.id
                            }, [n("a", {
                                staticClass: "hover:underline transition-opacity",
                                attrs: {
                                    href: r.external_urls.spotify,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    "data-umami-event": "Spotify Overlay Click"
                                }
                            }, [t._v(t._s(r.name))]), o < e.track.artists.length - 1 ? [t._v(", ")] : t._e()], 2)
                        })), 0), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatDate(e.played_at)))]), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatTime(e.played_at)))])])
                    })), 0)]), t._v(" "), n("div", {
                        staticClass: "block md:hidden"
                    }, t._l(t.recentTracks, (function(e, r) {
                        return n("div", {
                            key: e.played_at,
                            staticClass: "mobCard track-row pb-3 mb-3",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("div", {
                            staticClass: "flex items-center mb-2"
                        }, [n("img", {
                            staticClass: "w-8 h-8 rounded-full shadow-2 mr-3",
                            attrs: {
                                src: t.getAlbumImage(e.track.album.images),
                                alt: e.track.album.name,
                                loading: "lazy"
                            }
                        }), t._v(" "), n("div", {
                            staticClass: "flex-1"
                        }, [n("div", {
                            staticClass: "white ttu f7"
                        }, [n("a", {
                            staticClass: "hover:opacity-75 transition-opacity",
                            attrs: {
                                href: e.track.external_urls.spotify,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Spotify Overlay Click"
                            }
                        }, [t._v("\n                " + t._s(e.track.name) + "\n              ")])]), t._v(" "), n("div", {
                            staticClass: "white ttu opacity-75 text-xs"
                        }, t._l(e.track.artists, (function(r, o) {
                            return n("span", {
                                key: r.id
                            }, [n("a", {
                                staticClass: "hover:opacity-75 transition-opacity",
                                attrs: {
                                    href: r.external_urls.spotify,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    "data-umami-event": "Spotify Overlay Click"
                                }
                            }, [t._v(t._s(r.name))]), o < e.track.artists.length - 1 ? [t._v(", ")] : t._e()], 2)
                        })), 0)])]), t._v(" "), n("div", {
                            staticClass: "flex justify-between white ttu f7 opacity-75"
                        }, [n("span", [t._v(t._s(t.formatDate(e.played_at)))]), t._v(" "), n("span", [t._v(t._s(t.formatTime(e.played_at)))])])])
                    })), 0)])])
                }), [], !1, null, null, null);
            e.default = component.exports
        },
        306: function(t, e, n) {
            "use strict";
            n.r(e);
            n(10), n(295), n(30), n(291), n(49), n(12), n(187), n(188), n(77);
            var r = {
                    name: "ReadingTab",
                    props: {
                        isLoading: {
                            type: Boolean,
                            required: !0
                        },
                        error: {
                            type: String,
                            default: null
                        },
                        books: {
                            type: Array,
                            required: !0
                        }
                    },
                    computed: {
                        sortedBooks: function() {
                            return [...this.books].sort(((a, b) => new Date(b.created) - new Date(a.created)))
                        },
                        isMobile: () => window.innerWidth < 768
                    },
                    methods: {
                        getBookCover: function(t) {
                            var e;
                            return t.cover || (null === (e = t.media) || void 0 === e || null === (e = e[0]) || void 0 === e ? void 0 : e.link) || ""
                        },
                        getDomain: function(t) {
                            try {
                                return new URL(t).hostname.replace("www.", "")
                            } catch (e) {
                                return t
                            }
                        },
                        formatDate(t) {
                            var e = new Date(t),
                                n = e.getDate(),
                                r = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][e.getMonth()],
                                o = e.getFullYear(),
                                l = ["th", "st", "nd", "rd"][(n % 10 > 3 ? 0 : n % 10) * (n < 11 || n > 13 ? 1 : 0)] || "th";
                            return "".concat(r, " ").concat(n).concat(l, ", ").concat(o)
                        },
                        formatTime(t) {
                            var e = new Date(t),
                                n = e.getHours(),
                                r = String(e.getMinutes()).padStart(2, "0"),
                                o = n >= 12 ? "PM" : "AM";
                            return "".concat(n = (n %= 12) || 12, ":").concat(r, " ").concat(o)
                        },
                        getInitial: title => title ? title.charAt(0) : "?"
                    }
                },
                o = (n(302), n(29)),
                component = Object(o.a)(r, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "overflow-auto mt-auto"
                    }, [t.isLoading ? n("div", {
                        staticClass: "white tl p0 ttu f7"
                    }, [t._v("\n    Fetching from Raindrop...\n  ")]) : t.error ? n("div", {
                        staticClass: "white tc pa3 ttu"
                    }, [t._v("\n    " + t._s(t.error) + "\n  ")]) : n("div", [n("table", {
                        staticClass: "f7 w-100 collapse hidden md:table",
                        attrs: {
                            cellspacing: "0"
                        }
                    }, [n("tbody", {
                        staticClass: "lh-copy"
                    }, t._l(t.sortedBooks, (function(e) {
                        return n("tr", {
                            key: e._id,
                            staticClass: "track-row",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("td", {
                            staticClass: "pv1 white ttu flex items-center"
                        }, [t.getBookCover(e) ? n("div", {
                            class: ["mr3", {
                                "w1 h1": !t.isMobile,
                                "w-8 h-8": t.isMobile
                            }]
                        }, [n("img", {
                            class: ["br-100", {
                                "w1 h1": !t.isMobile,
                                "w-8 h-8": t.isMobile
                            }],
                            attrs: {
                                src: t.getBookCover(e),
                                alt: e.title,
                                loading: "lazy"
                            }
                        })]) : n("div", {
                            class: ["flex items-center justify-center bg-gray-700 text-white uppercase", "br-100 mr3", {
                                "w1 h1 f8": !t.isMobile,
                                "w-8 h-8 f6": t.isMobile
                            }]
                        }, [t._v("\n              " + t._s(t.getInitial(e.title)) + "\n            ")]), t._v("\n            " + t._s(e.title) + "\n          ")]), t._v(" "), n("td", {
                            staticClass: "pv1 white ttu"
                        }, [n("a", {
                            staticClass: "white no-underline hover:underline",
                            attrs: {
                                href: e.link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Raindrop Click"
                            }
                        }, [t._v("\n              " + t._s(t.getDomain(e.link)) + "\n            ")])]), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatDate(e.created)))]), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatTime(e.created)))])])
                    })), 0)]), t._v(" "), n("div", {
                        staticClass: "block md:hidden"
                    }, t._l(t.sortedBooks, (function(e) {
                        return n("div", {
                            key: e._id,
                            staticClass: "track-row mobCard pb-3 mb-3",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("div", {
                            staticClass: "flex items-center mb-2"
                        }, [t.getBookCover(e) ? n("div", {
                            class: ["mr3", {
                                "w1 h1": !t.isMobile,
                                "w-8 h-8": t.isMobile
                            }]
                        }, [n("img", {
                            class: ["br-100", {
                                "w1 h1": !t.isMobile,
                                "w-8 h-8": t.isMobile
                            }],
                            attrs: {
                                src: t.getBookCover(e),
                                alt: e.title,
                                loading: "lazy"
                            }
                        })]) : n("div", {
                            class: ["flex items-center justify-center bg-gray-700 text-white uppercase", "br-100 mr3", {
                                "w1 h1 f8": !t.isMobile,
                                "w-8 h-8 f6": t.isMobile
                            }]
                        }, [t._v("\n            " + t._s(t.getInitial(e.title)) + "\n          ")]), t._v(" "), n("div", {
                            staticClass: "flex-1"
                        }, [n("div", {
                            staticClass: "white ttu f7"
                        }, [t._v(t._s(e.title))]), t._v(" "), n("a", {
                            staticClass: "white ttu opacity-75 f7 no-underline hover-underline",
                            attrs: {
                                href: e.link,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Raindrop Click"
                            }
                        }, [t._v("\n              " + t._s(t.getDomain(e.link)) + "\n            ")])])]), t._v(" "), n("div", {
                            staticClass: "flex justify-between white ttu f7 opacity-75"
                        }, [n("span", [t._v(t._s(t.formatDate(e.created)))]), t._v(" "), n("span", [t._v(t._s(t.formatTime(e.created)))])])])
                    })), 0)])])
                }), [], !1, null, null, null);
            e.default = component.exports
        },
        307: function(t, e, n) {
            "use strict";
            n.r(e);
            n(10), n(295), n(30), n(291), n(49), n(12), n(187), n(188), n(77);
            var r = {
                    name: "MoodBoardTab",
                    props: {
                        isLoading: {
                            type: Boolean,
                            required: !0
                        },
                        error: {
                            type: String,
                            default: null
                        },
                        blocks: {
                            type: Array,
                            required: !0
                        }
                    },
                    computed: {
                        sortedBlocks() {
                            return [...this.blocks].sort(((a, b) => new Date(b.created_at) - new Date(a.created_at)))
                        }
                    },
                    methods: {
                        getDomain(t) {
                            try {
                                return new URL(t).hostname.replace("www.", "")
                            } catch (t) {
                                return ""
                            }
                        },
                        formatDate(t) {
                            var e = new Date(t),
                                n = e.getDate(),
                                r = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][e.getMonth()],
                                o = e.getFullYear(),
                                l = ["th", "st", "nd", "rd"][(n % 10 > 3 ? 0 : n % 10) * (n < 11 || n > 13 ? 1 : 0)] || "th";
                            return "".concat(r, " ").concat(n).concat(l, ", ").concat(o)
                        },
                        formatTime(t) {
                            var e = new Date(t),
                                n = e.getHours(),
                                r = String(e.getMinutes()).padStart(2, "0"),
                                o = n >= 12 ? "PM" : "AM";
                            return "".concat(n = (n %= 12) || 12, ":").concat(r, " ").concat(o)
                        }
                    }
                },
                o = (n(303), n(29)),
                component = Object(o.a)(r, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "overflow-auto mt-auto"
                    }, [t.isLoading ? n("div", {
                        staticClass: "white tl p0 ttu f7"
                    }, [t._v("\n    Fetching from Are.na...\n  ")]) : t.error ? n("div", {
                        staticClass: "white tl p0 ttu f7"
                    }, [t._v("\n    " + t._s(t.error) + "\n  ")]) : n("div", [n("table", {
                        staticClass: "f7 w-100 collapse hidden md:table",
                        attrs: {
                            cellspacing: "0"
                        }
                    }, [n("tbody", {
                        staticClass: "lh-copy"
                    }, t._l(t.sortedBlocks, (function(e) {
                        return n("tr", {
                            key: e.id,
                            staticClass: "track-row",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("td", {
                            staticClass: "pv1 white ttu flex items-center"
                        }, [e.image ? n("img", {
                            staticClass: "w1 h1 br-100 mr3",
                            attrs: {
                                src: e.image.thumb.url,
                                alt: e.title,
                                loading: "lazy"
                            }
                        }) : n("span", {
                            staticClass: "w1 h1 br-100 bg-gray-200 mr3"
                        }), t._v("\n            " + t._s(e.generated_title || "Untitled") + "\n          ")]), t._v(" "), n("td", {
                            staticClass: "pv1 white ttu"
                        }, [e.source ? n("a", {
                            staticClass: "white no-underline hover:underline",
                            attrs: {
                                href: e.source.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Moodboard Click"
                            }
                        }, [t._v("\n              " + t._s(t.getDomain(e.source.url)) + "\n            ")]) : t._e()]), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatDate(e.created_at)))]), t._v(" "), n("td", {
                            staticClass: "tr pv1 white ttu"
                        }, [t._v(t._s(t.formatTime(e.created_at)))])])
                    })), 0)]), t._v(" "), n("div", {
                        staticClass: "block md:hidden"
                    }, t._l(t.sortedBlocks, (function(e) {
                        return n("div", {
                            key: e.id,
                            staticClass: "track-row mobCard pb-3 mb-3",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("div", {
                            staticClass: "flex items-center mb-2"
                        }, [e.image ? n("img", {
                            staticClass: "w-8 h-8 rounded-full shadow-2 mr-3",
                            attrs: {
                                src: e.image.thumb.url,
                                alt: e.title,
                                loading: "lazy"
                            }
                        }) : n("span", {
                            staticClass: "w-8 h-8 rounded-full bg-gray-200 mr-3"
                        }), t._v(" "), n("div", {
                            staticClass: "flex-1"
                        }, [n("div", {
                            staticClass: "white ttu f7"
                        }, [t._v(t._s(e.generated_title || "Untitled"))]), t._v(" "), e.source ? n("a", {
                            staticClass: "white ttu opacity-75 f7 no-underline",
                            attrs: {
                                href: e.source.url,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Moodboard Click"
                            }
                        }, [t._v("\n              " + t._s(t.getDomain(e.source.url)) + "\n            ")]) : t._e()])]), t._v(" "), n("div", {
                            staticClass: "flex justify-between white ttu f7"
                        }, [n("span", [t._v(t._s(t.formatDate(e.created_at)))]), t._v(" "), n("span", [t._v(t._s(t.formatTime(e.created_at)))])])])
                    })), 0)])])
                }), [], !1, null, null, null);
            e.default = component.exports
        },
        308: function(t, e, n) {
            "use strict";
            n(296)
        },
        309: function(t, e, n) {
            "use strict";
            n(297)
        },
        313: function(t, e, n) {
            "use strict";
            n(298)
        },
        315: function(t, e, n) {},
        316: function(t, e, n) {},
        317: function(t, e, n) {},
        318: function(t, e, n) {},
        319: function(t, e, n) {},
        320: function(t, e, n) {},
        321: function(t, e, n) {},
        322: function(t, e, n) {},
        323: function(t, e, n) {},
        324: function(t, e, n) {},
        325: function(t, e, n) {},
        326: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(2),
                o = {
                    name: "NowPlaying",
                    data: () => ({
                        trackStr: "Loading...",
                        isPlaying: !1,
                        nextTrack: null,
                        currentTrack: null,
                        refreshInterval: null
                    }),
                    computed: {
                        nextTrackStr() {
                            return this.nextTrack ? "".concat(this.nextTrack.name, " by ").concat(this.nextTrack.artists.map((t => t.name)).join(", ")) : ""
                        }
                    },
                    methods: {
                        updatePlayerState() {
                            var t = this;
                            return Object(r.a)((function*() {
                                try {
                                    var e, n = yield t.$spotify.getNowPlaying();
                                    if (204 === n.status || !n.ok) return t.trackStr = "Not playing music right now", t.isPlaying = !1, t.nextTrack = null, void(t.currentTrack = null);
                                    var r = yield n.json();
                                    if (!r.item) return t.trackStr = "Nothing playing right now.", t.isPlaying = !1, t.nextTrack = null, void(t.currentTrack = null);
                                    var {
                                        item: o,
                                        is_playing: l
                                    } = r;
                                    t.isPlaying = l, t.currentTrack = o, t.trackStr = "".concat(o.name, " by ").concat(o.artists.map((t => t.name)).join(", "));
                                    var c = yield t.$spotify.getQueue();
                                    t.nextTrack = (null === (e = c.queue) || void 0 === e ? void 0 : e[0]) || null
                                } catch (e) {
                                    console.error("Error updating player state:", e), t.trackStr = "Couldn't fetch data :(", t.isPlaying = !1, t.nextTrack = null, t.currentTrack = null
                                }
                            }))()
                        }
                    },
                    mounted() {
                        this.updatePlayerState(), this.refreshInterval = setInterval(this.updatePlayerState.bind(this), 3e4)
                    },
                    beforeDestroy() {
                        this.refreshInterval && clearInterval(this.refreshInterval)
                    }
                },
                l = (n(308), n(29)),
                component = Object(l.a)(o, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "now-playing"
                    }, [n("div", {
                        staticClass: "current-track"
                    }, [t.isPlaying ? n("p", {
                        staticClass: "status"
                    }, [t._v("Now Playing")]) : t._e(), t._v(" "), n("p", {
                        staticClass: "track"
                    }, [t.currentTrack ? n("a", {
                        staticClass: "hover:underline transition-opacity",
                        attrs: {
                            href: t.currentTrack.external_urls.spotify,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "data-umami-event": "Spotify Footer Click"
                        }
                    }, [t._v(t._s(t.currentTrack.name))]) : t._e(), t._v(" "), t.currentTrack ? [t._v(" by ")] : t._e(), t._v(" "), t.currentTrack ? t._l(t.currentTrack.artists, (function(e, r) {
                        return n("span", {
                            key: e.id
                        }, [n("a", {
                            staticClass: "hover:underline transition-opacity",
                            attrs: {
                                href: e.external_urls.spotify,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Spotify Footer Click"
                            }
                        }, [t._v(t._s(e.name))]), r < t.currentTrack.artists.length - 1 ? [t._v(", ")] : t._e()], 2)
                    })) : t._e(), t._v(" "), t.currentTrack ? t._e() : [t._v(t._s(t.trackStr))]], 2)]), t._v(" "), t.nextTrack ? n("div", {
                        staticClass: "next-track mt3"
                    }, [n("p", {
                        staticClass: "status"
                    }, [t._v("Up Next")]), t._v(" "), n("p", {
                        staticClass: "track"
                    }, [n("a", {
                        staticClass: "hover:underline transition-opacity",
                        attrs: {
                            href: t.nextTrack.external_urls.spotify,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            "data-umami-event": "Spotify Footer Click"
                        }
                    }, [t._v(t._s(t.nextTrack.name))]), t._v(" by \n      "), t._l(t.nextTrack.artists, (function(e, r) {
                        return n("span", {
                            key: e.id
                        }, [n("a", {
                            staticClass: "hover:underline transition-opacity",
                            attrs: {
                                href: e.external_urls.spotify,
                                target: "_blank",
                                rel: "noopener noreferrer",
                                "data-umami-event": "Spotify Footer Click"
                            }
                        }, [t._v(t._s(e.name))]), r < t.nextTrack.artists.length - 1 ? [t._v(", ")] : t._e()], 2)
                    }))], 2)]) : t._e()])
                }), [], !1, null, "315afb6e", null);
            e.default = component.exports
        },
        331: function(t, e, n) {
            "use strict";
            n.d(e, "a", (function() {
                return _
            }));
            var r = n(190),
                o = n(191),
                l = n(192),
                c = n(193),
                d = n(194),
                m = n(195),
                v = n(196),
                h = n(197),
                f = n(198),
                y = n(199),
                _ = {
                    cards: r.default,
                    carousel: o.default,
                    gallery: l.default,
                    headline: c.default,
                    hero: d.default,
                    image_grid: m.default,
                    map: v.default,
                    marquee: h.default,
                    table: f.default,
                    text: y.default
                }
        },
        332: function(t, e, n) {
            "use strict";
            n.d(e, "a", (function() {
                return k
            }));
            var r = {
                preferredElementNodeName: "PRE",
                render: function(t, e) {
                    const element = t.settings.element;
                    t.rows == c && t.cols == l || (l = t.cols, c = t.rows, o.length = 0);
                    for (; element.childElementCount < c;) {
                        const span = document.createElement("span");
                        span.style.display = "block", element.appendChild(span)
                    }
                    for (; element.childElementCount > c;) element.removeChild(element.lastChild);
                    for (let n = 0; n < c; n++) {
                        const r = n * l;
                        let c = !1;
                        for (let i = 0; i < l; i++) {
                            const t = i + r,
                                n = e[t];
                            d(n, o[t]) || (0 == c && 0, c = !0, o[t] = { ...n
                            })
                        }
                        if (0 == c) continue;
                        let html = "",
                            m = {},
                            h = !1;
                        for (let i = 0; i < l; i++) {
                            const n = e[i + r];
                            if (n.beginHTML && (h && (html += "</span>", m = {}, h = !1), html += n.beginHTML), !v(n, m)) {
                                h && (html += "</span>");
                                const e = n.color === t.settings.color ? null : n.color,
                                    b = n.backgroundColor === t.settings.backgroundColor ? null : n.backgroundColor,
                                    r = n.fontWeight === t.settings.fontWeight ? null : n.fontWeight;
                                let o = "";
                                e && (o += "color:" + e + ";"), b && (o += "background:" + b + ";"), r && (o += "font-weight:" + r + ";"), o && (o = ' style="' + o + '"'), html += "<span" + o + ">", h = !0
                            }
                            html += n.char, m = n, n.endHTML && (h && (html += "</span>", m = {}, h = !1), html += n.endHTML)
                        }
                        h && (html += "</span>"), element.childNodes[n].innerHTML = html
                    }
                }
            };
            const o = [];
            let l, c;

            function d(t, e) {
                return "object" == typeof t && ("object" == typeof e && (t.char === e.char && (t.fontWeight === e.fontWeight && (t.color === e.color && t.backgroundColor === e.backgroundColor))))
            }

            function v(t, e) {
                return t.fontWeight === e.fontWeight && (t.color === e.color && t.backgroundColor === e.backgroundColor)
            }
            var h = {
                preferredElementNodeName: "CANVAS",
                render: function(t, e) {
                    const canvas = t.settings.element,
                        n = devicePixelRatio,
                        r = t.cols,
                        o = t.rows,
                        l = t.metrics,
                        c = l.cellWidth,
                        d = Math.round(l.lineHeight),
                        m = t.settings;
                    m.canvasSize ? (canvas.width = m.canvasSize.width * n, canvas.height = m.canvasSize.height * n, canvas.style.width = m.canvasSize.width + "px", canvas.style.height = m.canvasSize.height + "px") : (canvas.width = t.width * n, canvas.height = t.height * n);
                    const v = " " + l.fontSize + "px " + l.fontFamily,
                        h = m && m.backgroundColor ? m.backgroundColor : "white",
                        f = m && m.color ? m.color : "black",
                        y = m && m.fontWeight ? m.color : "400",
                        _ = canvas.getContext("2d");
                    if (_.fillStyle = h, _.fillRect(0, 0, canvas.width, canvas.height), _.save(), _.scale(n, n), _.fillStyle = f, _.textBaseline = "top", m.canvasOffset) {
                        const t = m.canvasOffset,
                            e = Math.round("auto" == t.x ? (canvas.width / n - r * c) / 2 : t.x),
                            l = Math.round("auto" == t.y ? (canvas.height / n - o * d) / 2 : t.y);
                        _.translate(e, l)
                    }
                    if ("center" == m.textAlign)
                        for (let t = 0; t < o; t++) {
                            const o = t * r,
                                l = [];
                            let c = 0;
                            for (let i = 0; i < r; i++) {
                                const t = e[o + i];
                                _.font = (t.fontWeight || y) + v;
                                const n = _.measureText(t.char).width;
                                c += n, l[i] = n
                            }
                            let m = .5 * (canvas.width / n - c);
                            const w = t * d;
                            for (let i = 0; i < r; i++) {
                                const t = e[o + i],
                                    n = m;
                                t.backgroundColor && t.backgroundColor != h && (_.fillStyle = t.backgroundColor || h, _.fillRect(Math.round(n), w, Math.ceil(l[i]), d)), _.font = (t.fontWeight || y) + v, _.fillStyle = t.color || f, _.fillText(t.char, m, w), m += l[i]
                            }
                        } else
                            for (let t = 0; t < o; t++)
                                for (let i = 0; i < r; i++) {
                                    const n = e[t * r + i],
                                        o = i * c,
                                        l = t * d;
                                    n.backgroundColor && n.backgroundColor != h && (_.fillStyle = n.backgroundColor || h, _.fillRect(Math.round(o), l, Math.ceil(c), d)), _.font = (n.fontWeight || y) + v, _.fillStyle = n.color || f, _.fillText(n.char, o, l)
                                }
                    _.restore()
                }
            };
            class f {
                constructor() {
                    this.frames = 0, this.ptime = 0, this.fps = 0
                }
                update(time) {
                    return this.frames++, time >= this.ptime + 1e3 && (this.fps = 1e3 * this.frames / (time - this.ptime), this.ptime = time, this.frames = 0), this.fps
                }
            }
            var y = {
                store: function(t, e) {
                    try {
                        return localStorage.setItem(t, JSON.stringify(e)), !0
                    } catch (t) {
                        return !1
                    }
                },
                restore: function(t, e = {}) {
                    const n = JSON.parse(localStorage.getItem(t));
                    return Object.assign(e, n), e
                },
                clear: function(t) {
                    localStorage.removeItem(t)
                }
            };
            const _ = {
                    canvas: h,
                    text: r
                },
                w = {
                    element: null,
                    cols: 0,
                    rows: 0,
                    once: !1,
                    fps: 30,
                    renderer: "text",
                    allowSelect: !1,
                    restoreState: !1
                },
                C = ["backgroundColor", "color", "fontFamily", "fontSize", "fontWeight", "letterSpacing", "lineHeight", "textAlign"];

            function k(t, e, n = {}) {
                return new Promise((function(r) {
                    const o = { ...w,
                            ...e,
                            ...t.settings
                        },
                        l = {
                            time: 0,
                            frame: 0,
                            cycle: 0
                        },
                        c = "currentState";
                    let d;
                    o.restoreState && (y.restore(c, l), l.cycle++), o.element ? "canvas" == o.renderer ? "CANVAS" == o.element.nodeName ? d = _[o.renderer] : console.warn("This renderer expects a canvas target element.") : "CANVAS" != o.element.nodeName ? d = _[o.renderer] : console.warn("This renderer expects a text target element.") : (d = _[o.renderer] || _.text, o.element = document.createElement(d.preferredElementNodeName), document.body.appendChild(o.element));
                    for (const s of C) o[s] && (o.element.style[s] = o[s]);
                    const m = [],
                        v = {
                            x: 0,
                            y: 0,
                            pressed: !1,
                            px: 0,
                            py: 0,
                            ppressed: !1
                        };
                    o.element.addEventListener("pointermove", (t => {
                        const rect = o.element.getBoundingClientRect();
                        v.x = t.clientX - rect.left, v.y = t.clientY - rect.top, m.push("pointerMove")
                    })), o.element.addEventListener("pointerdown", (t => {
                        v.pressed = !0, m.push("pointerDown")
                    })), o.element.addEventListener("pointerup", (t => {
                        v.pressed = !1, m.push("pointerUp")
                    }));
                    const h = t => {
                        const rect = o.element.getBoundingClientRect();
                        v.x = t.touches[0].clientX - rect.left, v.y = t.touches[0].clientY - rect.top, m.push("pointerMove")
                    };
                    o.element.addEventListener("touchmove", h), o.element.addEventListener("touchstart", h), o.element.addEventListener("touchend", h), o.element.style.fontStrech = "normal", o.allowSelect || x(o.element), document.fonts.ready.then((e => {
                        let r = 3;
                        ! function e() {
                            --r > 0 ? requestAnimationFrame(e) : function() {
                                j = T(o.element);
                                const e = S(l, o, j, k);
                                "function" == typeof t.boot && t.boot(e, E, n);
                                requestAnimationFrame(P)
                            }()
                        }()
                    }));
                    const k = new f,
                        O = " ",
                        M = Object.freeze({
                            color: o.color,
                            backgroundColor: o.backgroundColor,
                            fontWeight: o.fontWeight
                        }),
                        E = [];
                    let j;
                    let L = 0;
                    const A = 1e3 / o.fps,
                        I = l.time;
                    let D, $;

                    function P(e) {
                        const h = e - L;
                        if (h < A) return void(o.once || requestAnimationFrame(P));
                        const f = S(l, o, j, k);
                        k.update(e), L = e - h % A, l.time = e + I, l.frame++, y.store(c, l);
                        const cursor = {
                            x: Math.min(f.cols - 1, v.x / j.cellWidth),
                            y: Math.min(f.rows - 1, v.y / j.lineHeight),
                            pressed: v.pressed,
                            p: {
                                x: v.px / j.cellWidth,
                                y: v.py / j.lineHeight,
                                pressed: v.ppressed
                            }
                        };
                        if (v.px = v.x, v.py = v.y, v.ppressed = v.pressed, D != f.cols || $ != f.rows) {
                            D = f.cols, $ = f.rows, E.length = f.cols * f.rows;
                            for (let i = 0; i < E.length; i++) E[i] = { ...M,
                                char: O
                            }
                        }
                        if ("function" == typeof t.pre && t.pre(f, cursor, E, n), "function" == typeof t.main)
                            for (let e = 0; e < f.rows; e++) {
                                const r = e * f.cols;
                                for (let i = 0; i < f.cols; i++) {
                                    const o = i + r,
                                        l = t.main({
                                            x: i,
                                            y: e,
                                            index: o
                                        }, f, cursor, E, n);
                                    E[o] = "object" == typeof l && null !== l ? { ...E[o],
                                        ...l
                                    } : { ...E[o],
                                        char: l
                                    }, Boolean(E[o].char) || 0 === E[o].char || (E[o].char = O)
                                }
                            }
                        for ("function" == typeof t.post && t.post(f, cursor, E, n), d.render(f, E, o); m.length > 0;) {
                            const e = m.shift();
                            e && "function" == typeof t[e] && t[e](f, cursor, E)
                        }
                        o.once || requestAnimationFrame(P), r(f)
                    }
                }))
            }

            function S(t, e, n, r) {
                const rect = e.element.getBoundingClientRect(),
                    o = e.cols || Math.floor(rect.width / n.cellWidth),
                    l = e.rows || Math.floor(rect.height / n.lineHeight);
                return Object.freeze({
                    frame: t.frame,
                    time: t.time,
                    cols: o,
                    rows: l,
                    metrics: n,
                    width: rect.width,
                    height: rect.height,
                    settings: e,
                    runtime: Object.freeze({
                        cycle: t.cycle,
                        fps: r.fps
                    })
                })
            }

            function x(t) {
                t.style.userSelect = "none", t.style.webkitUserSelect = "none", t.style.mozUserSelect = "none", t.dataset.selectionEnabled = "false"
            }

            function T(t) {
                const style = getComputedStyle(t),
                    e = style.getPropertyValue("font-family"),
                    n = parseFloat(style.getPropertyValue("font-size")),
                    r = parseFloat(style.getPropertyValue("line-height"));
                let o;
                if ("CANVAS" == t.nodeName) {
                    const r = t.getContext("2d");
                    r.font = n + "px " + e, o = r.measureText("".padEnd(50, "X")).width / 50
                } else {
                    const span = document.createElement("span");
                    t.appendChild(span), span.innerHTML = "".padEnd(50, "X"), o = span.getBoundingClientRect().width / 50, t.removeChild(span)
                }
                return {
                    aspect: o / r,
                    cellWidth: o,
                    lineHeight: r,
                    fontFamily: e,
                    fontSize: n,
                    _update: function() {
                        const e = T(t);
                        for (var n in e) "number" != typeof e[n] && "string" != typeof e[n] || (m[n] = e[n])
                    }
                }
            }
        },
        333: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(15);

            function o(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function l(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? o(Object(n), !0).forEach((function(e) {
                        Object(r.a)(t, e, n[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : o(Object(n)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    }))
                }
                return t
            }
            var c = {
                    name: "MessagesList",
                    props: {
                        messages: {
                            type: Array,
                            required: !0
                        },
                        isLoading: {
                            type: Boolean,
                            required: !0
                        },
                        error: {
                            type: String,
                            default: null
                        }
                    },
                    computed: {
                        messagesList() {
                            return this.messages.map((t => l(l({}, t), {}, {
                                key: t.id
                            })))
                        }
                    },
                    methods: {
                        getInitial: t => t ? t.charAt(0).toUpperCase() : "?",
                        formatDate: t => new Date(t).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                        }),
                        formatTime: t => new Date(t).toLocaleTimeString("en-US", {
                            hour: "numeric",
                            minute: "2-digit",
                            hour12: !0
                        })
                    }
                },
                d = (n(336), n(29)),
                component = Object(d.a)(c, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "messages-container overflow-auto mt-auto"
                    }, [t.isLoading ? n("div", {
                        staticClass: "white tl p0 ttu f7"
                    }, [t._v("\n    Loading...\n  ")]) : t.error ? n("div", {
                        staticClass: "white tc pa3 ttu"
                    }, [t._v("\n    " + t._s(t.error) + "\n  ")]) : n("table", {
                        staticClass: "f7 w-100 collapse hidden md:table",
                        attrs: {
                            cellspacing: "0"
                        }
                    }, [n("tbody", {
                        staticClass: "lh-copy"
                    }, [t._l(t.messagesList, (function(e) {
                        return [n("tr", {
                            key: "msg-" + e.id,
                            staticClass: "track-row",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("td", {
                            staticClass: "pv1 w2 pr0"
                        }, [n("div", {
                            staticClass: "ttu flex items-center justify-center bg-white-10 text-white uppercase br-100 w1 h1 f8"
                        }, [t._v("\n              " + t._s(t.getInitial(e.random_name)) + "\n            ")])]), t._v(" "), n("td", {
                            staticClass: "ttu white-90 pv1 pl0"
                        }, [n("span", {
                            staticClass: "white-60"
                        }, [t._v(t._s(e.random_name) + ":")]), t._v("\n            " + t._s(e.message) + "\n          ")]), t._v(" "), n("td", {
                            staticClass: "ttu white f7 pv1 tr"
                        }, [t._v(t._s(t.formatDate(e.created_at)))]), t._v(" "), n("td", {
                            staticClass: "ttu white f7 pv1 tr"
                        }, [t._v(t._s(t.formatTime(e.created_at)))])]), t._v(" "), e.reply ? n("tr", {
                            key: "reply-" + e.id,
                            staticClass: "track-row reply-row",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("td"), t._v(" "), n("td", {
                            staticClass: "flex white-60 pl4 pv1 ttu"
                        }, [n("div", {
                            staticClass: "ttu flex items-center justify-center bg-white-10 text-white uppercase br-100 w1 h1 f8 mr2"
                        }, [t._v("A")]), t._v(" "), n("span", {
                            staticClass: "reply-indicator mr1"
                        }, [t._v("↳")]), t._v(" "), n("span", {
                            staticClass: "white-40 mr0"
                        }, [t._v("Admin:")]), t._v("\n            " + t._s(e.reply) + "\n          ")]), t._v(" "), n("td", {
                            staticClass: "ttu white-60 f7 pv1 tr"
                        }, [t._v(t._s(t.formatDate(e.reply_created_at || e.created_at)))]), t._v(" "), n("td", {
                            staticClass: "ttu white-60 f7 pv1 tr"
                        }, [t._v(t._s(t.formatTime(e.reply_created_at || e.created_at)))])]) : t._e()]
                    }))], 2)]), t._v(" "), n("div", {
                        staticClass: "block md:hidden"
                    }, t._l(t.messagesList, (function(e) {
                        return n("div", {
                            key: "msg-mobile-" + e.id,
                            staticClass: "track-row mobCard pb-3 mb-3",
                            style: {
                                opacity: 0,
                                transform: "translateY(20px)"
                            }
                        }, [n("div", {
                            staticClass: "flex items-center mb-2"
                        }, [n("div", {
                            staticClass: "ttu flex items-center justify-center bg-white-10 text-white uppercase br-100 w1 h1 f8 mr3"
                        }, [t._v("\n          " + t._s(t.getInitial(e.random_name)) + "\n        ")]), t._v(" "), n("div", {
                            staticClass: "flex-1"
                        }, [n("div", {
                            staticClass: "white ttu f7"
                        }, [t._v(t._s(e.random_name))]), t._v(" "), n("div", {
                            staticClass: "white ttu f7"
                        }, [t._v(t._s(e.message))])])]), t._v(" "), n("div", {
                            staticClass: "flex justify-between white ttu f7 opacity-75"
                        }, [n("span", [t._v(t._s(t.formatDate(e.created_at)))]), t._v(" "), n("span", [t._v(t._s(t.formatTime(e.created_at)))])]), t._v(" "), e.reply ? n("div", {
                            staticClass: "flex items-center mb-2 pt3 pl3"
                        }, [n("div", {
                            staticClass: "ttu flex items-center justify-center bg-white-10 text-white uppercase br-100 w1 h1 f8 mr3"
                        }, [t._v("A")]), t._v(" "), n("div", {
                            staticClass: "flex-1"
                        }, [n("div", {
                            staticClass: "white-40 ttu f7"
                        }, [t._v("Admin:")]), t._v(" "), n("div", {
                            staticClass: "white ttu f7"
                        }, [t._v(t._s(e.reply))])])]) : t._e(), t._v(" "), n("div", {
                            staticClass: "flex justify-between white ttu f7 opacity-75 pl3"
                        }, [n("span", [t._v(t._s(t.formatDate(e.reply_created_at || e.created_at)))]), t._v(" "), n("span", [t._v(t._s(t.formatTime(e.reply_created_at || e.created_at)))])])])
                    })), 0)])
                }), [], !1, null, "b3b6adae", null);
            e.default = component.exports
        },
        334: function(t, e, n) {},
        335: function(t, e, n) {},
        336: function(t, e, n) {
            "use strict";
            n(315)
        },
        337: function(t, e, n) {},
        338: function(t, e, n) {
            "use strict";
            n(316)
        },
        339: function(t, e, n) {
            "use strict";
            n(317)
        },
        340: function(t, e, n) {
            "use strict";
            n(318)
        },
        341: function(t, e, n) {
            "use strict";
            n(319)
        },
        342: function(t, e, n) {
            "use strict";
            n(320)
        },
        343: function(t, e, n) {
            "use strict";
            n(321)
        },
        344: function(t, e, n) {
            "use strict";
            n(322)
        },
        345: function(t, e, n) {
            "use strict";
            n(323)
        },
        346: function(t, e, n) {
            "use strict";
            n(324)
        },
        347: function(t, e, n) {
            "use strict";
            n(325)
        },
        353: function(t, e, n) {
            "use strict";
            n(334)
        },
        354: function(t, e, n) {
            "use strict";
            n(335)
        },
        358: function(t, e, n) {
            "use strict";
            n(337)
        },
        367: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = {};
            n.r(r), n.d(r, "settings", (function() {
                return l
            })), n.d(r, "main", (function() {
                return main
            }));
            var o = n(332);
            const l = {
                    backgroundColor: "white",
                    color: "black",
                    fontSize: "3em",
                    fontWeight: "100",
                    fontFamily: "IBMPlexMono-Light"
                },
                c = 2 * Math.PI;

            function main(t, e, cursor, n) {
                const a = .05 * e.frame,
                    r = Math.floor(10 * (1 - Math.cos(a))) + 1,
                    g = Math.floor(a / c) % 10 + 1;
                return "GUARDIAN" [t.index % (t.y * g + 1) % (r % e.cols)]
            }
            var d = {
                    mounted() {
                        var t = document.querySelectorAll("pre");
                        Object(o.a)(r, {
                            element: t[1]
                        }).catch((t => console.warn(t)))
                    }
                },
                m = (n(354), n(29)),
                component = Object(m.a)(d, (function() {
                    var t = this.$createElement;
                    return (this._self._c || t)("pre")
                }), [], !1, null, null, null);
            e.default = component.exports
        },
        368: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(332),
                o = n(372),
                l = {
                    mounted() {
                        var t = document.querySelectorAll("pre");
                        Object(r.a)(o, {
                            fps: 60,
                            element: t[0]
                        }).catch((t => console.warn(t)))
                    }
                },
                c = (n(353), n(29)),
                component = Object(c.a)(l, (function() {
                    var t = this.$createElement;
                    return (this._self._c || t)("pre")
                }), [], !1, null, "662f186f", null);
            e.default = component.exports
        },
        369: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(15),
                o = n(2),
                l = n(386);

            function c(t, e) {
                var n = Object.keys(t);
                if (Object.getOwnPropertySymbols) {
                    var r = Object.getOwnPropertySymbols(t);
                    e && (r = r.filter((function(e) {
                        return Object.getOwnPropertyDescriptor(t, e).enumerable
                    }))), n.push.apply(n, r)
                }
                return n
            }

            function d(t) {
                for (var e = 1; e < arguments.length; e++) {
                    var n = null != arguments[e] ? arguments[e] : {};
                    e % 2 ? c(Object(n), !0).forEach((function(e) {
                        Object(r.a)(t, e, n[e])
                    })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : c(Object(n)).forEach((function(e) {
                        Object.defineProperty(t, e, Object.getOwnPropertyDescriptor(n, e))
                    }))
                }
                return t
            }
            var m = {
                    components: {
                        MessagesList: n(333).default
                    },
                    data: () => ({
                        isMenuOpen: !1,
                        messages: [],
                        newMessage: "",
                        isLoading: !1,
                        isSubmitting: !1,
                        error: null,
                        supabase: null,
                        captcha: {
                            question: "",
                            answer: ""
                        },
                        captchaAnswer: "",
                        hasError: !1
                    }),
                    created() {
                        this.supabase = Object(l.a)(this.$config.SUPABASE_URL, this.$config.SUPABASE_ANON_KEY)
                    },
                    methods: {
                        formatDate: t => new Date(t).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric"
                        }),
                        fetchMessages() {
                            var t = this;
                            return Object(o.a)((function*() {
                                t.isLoading = !0, t.error = null;
                                try {
                                    var {
                                        data: data,
                                        error: e
                                    } = yield t.supabase.from("guestbook_messages").select("*").order("created_at", {
                                        ascending: !1
                                    });
                                    if (e) throw e;
                                    t.messages = data.map((t => d(d({}, t), {}, {
                                        reply: t.reply || null,
                                        reply_created_at: t.reply_created_at || null,
                                        random_name: t.random_name || "Anonymous"
                                    }))), t.isLoading = !1
                                } catch (e) {
                                    console.error("Error fetching messages:", e), t.error = "Failed to load messages"
                                } finally {
                                    t.isLoading = !1
                                }
                            }))()
                        },
                        generateCaptcha() {
                            var t = Math.floor(10 * Math.random()),
                                e = Math.floor(10 * Math.random());
                            this.captcha = {
                                question: "".concat(t, " + ").concat(e, " = "),
                                answer: String(t + e)
                            }, this.captchaAnswer = "", this.hasError = !1
                        },
                        handleMessageSubmit() {
                            var t = this;
                            return Object(o.a)((function*() {
                                if (t.isValidForm && !t.isSubmitting) {
                                    if (t.captchaAnswer !== t.captcha.answer) return t.hasError = !0, void t.generateCaptcha();
                                    t.isSubmitting = !0;
                                    var e = t.newMessage;
                                    t.newMessage = "";
                                    try {
                                        var {
                                            error: n
                                        } = yield t.supabase.from("guestbook_messages").insert([{
                                            message: e
                                        }]);
                                        if (n) throw n;
                                        yield t.fetchMessages(), t.generateCaptcha(), t.$nextTick((() => {
                                            var e = document.querySelectorAll(".track-row"),
                                                n = t.$gsap.timeline();
                                            t.$gsap.set(e, {
                                                opacity: 0,
                                                y: 20
                                            }), n.to(e, {
                                                opacity: 1,
                                                y: 0,
                                                duration: .8,
                                                stagger: .1,
                                                ease: "expo.out"
                                            })
                                        }))
                                    } catch (n) {
                                        console.error("Error submitting message:", n), t.error = "Failed to send message"
                                    } finally {
                                        t.isSubmitting = !1
                                    }
                                }
                            }))()
                        },
                        handleEscKey(t) {
                            "Escape" === t.key && (document.dispatchEvent(new CustomEvent("closeGuestBook")), this.closeMenu())
                        },
                        setOverlayAnimation() {
                            var t = this,
                                e = document.querySelector("#programToggle"),
                                n = document.querySelector(".scrollContainer");
                            e.addEventListener("click", Object(o.a)((function*() {
                                e.classList.contains("menuOpened") ? t.closeMenu() : (t.isMenuOpen = !0, yield t.fetchMessages(), document.dispatchEvent(new CustomEvent("guestBookStateChange", {
                                    detail: {
                                        isOpen: !0
                                    }
                                })), t.$nextTick((() => {
                                    var menu = document.querySelector(".main-menu"),
                                        n = document.querySelector(".main-menu__container"),
                                        r = document.querySelectorAll(".tab-btn"),
                                        o = document.querySelector(".message-input-container"),
                                        l = document.querySelectorAll(".separator"),
                                        c = document.querySelectorAll(".track-row"),
                                        d = t.$gsap.timeline();
                                    t.$gsap.set([menu, n], {
                                        opacity: 0,
                                        scale: .95
                                    }), t.$gsap.set([r, o], {
                                        opacity: 0,
                                        y: -20
                                    }), t.$gsap.set(l, {
                                        opacity: 0,
                                        scaleY: 0
                                    }), t.$gsap.set(c, {
                                        opacity: 0,
                                        y: 20
                                    }), d.to(menu, {
                                        opacity: 1,
                                        scale: 1,
                                        duration: .5,
                                        ease: "power3.out"
                                    }).to(n, {
                                        opacity: 1,
                                        scale: 1,
                                        duration: .4,
                                        ease: "power3.out"
                                    }, "-=0.3").to(r, {
                                        opacity: 1,
                                        y: 0,
                                        duration: .4,
                                        stagger: .1,
                                        ease: "power3.out"
                                    }, "-=0.2").to(l, {
                                        opacity: .4,
                                        scaleY: 1,
                                        duration: .3,
                                        ease: "power3.out"
                                    }, "-=0.3").to(o, {
                                        opacity: 1,
                                        y: 0,
                                        duration: .4,
                                        ease: "power3.out"
                                    }).to(c, {
                                        opacity: 1,
                                        y: 0,
                                        duration: .8,
                                        stagger: .1,
                                        ease: "expo.out"
                                    }, "-=0.2"), e.classList.add("menuOpened")
                                })))
                            }))), n.addEventListener("click", (() => this.closeMenu())), document.addEventListener("keydown", this.handleEscKey)
                        },
                        closeMenu() {
                            var menu = document.querySelector(".main-menu"),
                                t = document.querySelector(".main-menu__container"),
                                e = document.querySelectorAll(".tab-btn"),
                                n = document.querySelector(".message-input-container"),
                                r = document.querySelectorAll(".track-row"),
                                o = document.querySelectorAll(".separator"),
                                l = document.querySelector("#programToggle"),
                                c = this.$gsap;
                            menu && (l.classList.remove("menuOpened"), c.timeline({
                                onComplete: () => {
                                    this.isMenuOpen = !1
                                }
                            }).to(e, {
                                opacity: 0,
                                y: -20,
                                duration: .3,
                                stagger: .1,
                                ease: "power3.in"
                            }).to(o, {
                                opacity: 0,
                                scaleY: 0,
                                duration: .2,
                                ease: "power3.in"
                            }, "-=0.2").to(n, {
                                opacity: 0,
                                y: 20,
                                duration: .1,
                                ease: "power3.in"
                            }).to(r, {
                                opacity: 0,
                                y: 20,
                                duration: .2,
                                stagger: .02,
                                ease: "power3.in"
                            }, "-=0.1").to([t, menu], {
                                opacity: 0,
                                scale: .95,
                                duration: .3,
                                ease: "power3.in"
                            }, "=0.2")), document.dispatchEvent(new CustomEvent("guestBookStateChange", {
                                detail: {
                                    isOpen: !1
                                }
                            }))
                        }
                    },
                    mounted() {
                        this.setOverlayAnimation(), this.generateCaptcha()
                    },
                    beforeDestroy() {
                        document.removeEventListener("keydown", this.handleEscKey), document.removeEventListener("openGuestBook", this.setOverlayAnimation), document.removeEventListener("closeGuestBook", this.closeMenu)
                    },
                    watch: {
                        newMessage(t) {}
                    },
                    computed: {
                        isValidForm() {
                            return this.newMessage && this.captchaAnswer && this.captchaAnswer === this.captcha.answer
                        }
                    }
                },
                v = (n(358), n(29)),
                component = Object(v.a)(m, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("nav", {
                        directives: [{
                            name: "show",
                            rawName: "v-show",
                            value: t.isMenuOpen,
                            expression: "isMenuOpen"
                        }],
                        staticClass: "main-menu",
                        staticStyle: {
                            opacity: "0"
                        }
                    }, [n("div", {
                        staticClass: "main-menu__container ph3 pv3 flex flex-column justify-between"
                    }, [n("div", {
                        staticClass: "tabs mb4 vw-100 flex flex-col md:flex-row items-center md:items-start md:justify-between"
                    }, [n("div", {
                        staticClass: "tab-btn flex space-x-2 items-center"
                    }, [n("span", {
                        staticClass: "ttu f7 white"
                    }, [t._v("Guestbook")]), t._v(" "), n("div", {
                        staticClass: "w-px bg-white opacity-40 mx-1 separator md:hidden"
                    }), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb0 light-silver hover:white md:hidden",
                        attrs: {
                            "aria-label": "Close guestbook"
                        },
                        on: {
                            click: t.closeMenu
                        }
                    }, [t._v("\n          Close\n        ")])]), t._v(" "), n("button", {
                        staticClass: "tab-btn ttu f7 pb1 light-silver hover:white hidden md:block",
                        attrs: {
                            "aria-label": "Close guestbook"
                        },
                        on: {
                            click: t.closeMenu
                        }
                    }, [t._v("\n        Close\n      ")])]), t._v(" "), n("div", {
                        staticClass: "message-input-container mb4"
                    }, [n("form", {
                        staticClass: "flex flex-column",
                        on: {
                            submit: function(e) {
                                return e.preventDefault(), t.handleMessageSubmit.apply(null, arguments)
                            }
                        }
                    }, [n("input", {
                        directives: [{
                            name: "model",
                            rawName: "v-model.trim",
                            value: t.newMessage,
                            expression: "newMessage",
                            modifiers: {
                                trim: !0
                            }
                        }],
                        staticClass: "w-100 ttu f7 bg-transparent white bb b--mid-gray br0 ph0 pv1 mb2 input-reset focus:outline-none",
                        class: {
                            "o-50": t.isSubmitting
                        },
                        attrs: {
                            type: "text",
                            placeholder: "Thank you for stopping by! Leave a message if you like...",
                            disabled: t.isSubmitting
                        },
                        domProps: {
                            value: t.newMessage
                        },
                        on: {
                            input: function(e) {
                                e.target.composing || (t.newMessage = e.target.value.trim())
                            },
                            blur: function(e) {
                                return t.$forceUpdate()
                            }
                        }
                    }), t._v(" "), n("div", {
                        staticClass: "flex items-center justify-between"
                    }, [n("div", {
                        staticClass: "flex items-center mr3"
                    }, [n("span", {
                        staticClass: "white-60 f7 ttu mr2"
                    }, [t._v(t._s(t.captcha.question))]), t._v(" "), n("input", {
                        directives: [{
                            name: "model",
                            rawName: "v-model.trim",
                            value: t.captchaAnswer,
                            expression: "captchaAnswer",
                            modifiers: {
                                trim: !0
                            }
                        }],
                        staticClass: "w3 tc ttu f7 bg-transparent white bb b--light-silver br0 ph2 pv1 focus:outline-none",
                        class: {
                            "b--red": t.hasError
                        },
                        attrs: {
                            type: "text",
                            placeholder: "?"
                        },
                        domProps: {
                            value: t.captchaAnswer
                        },
                        on: {
                            input: function(e) {
                                e.target.composing || (t.captchaAnswer = e.target.value.trim())
                            },
                            blur: function(e) {
                                return t.$forceUpdate()
                            }
                        }
                    })]), t._v(" "), n("button", {
                        staticClass: "bg-transparent border-1 border-white white br2 pv1 ph2 ttu f7 pointer transition-colors",
                        class: {
                            "o-50 pointer-events-none": t.isSubmitting || !t.isValidForm
                        },
                        attrs: {
                            type: "submit",
                            "data-umami-event": "Guestbook Signing",
                            disabled: t.isSubmitting || !t.isValidForm
                        }
                    }, [t._v("\n            " + t._s(t.isSubmitting ? "Sending..." : "Send Message") + "\n          ")])])])]), t._v(" "), n("MessagesList", {
                        key: t.messages.length,
                        ref: "messagesList",
                        attrs: {
                            messages: t.messages,
                            "is-loading": t.isLoading,
                            error: t.error
                        }
                    })], 1)])
                }), [], !1, null, "9b60804c", null);
            e.default = component.exports;
            installComponents(component, {
                MessagesList: n(333).default
            })
        },
        372: function(t, e, n) {
            "use strict";
            n.r(e), n.d(e, "settings", (function() {
                return y
            })), n.d(e, "pre", (function() {
                return pre
            })), n.d(e, "main", (function() {
                return main
            }));

            function map(t, e, n, r, o) {
                return r + (t - e) / (n - e) * (o - r)
            }

            function r(t, e, n) {
                return t < e ? e : t > n ? n : t
            }

            function o(t, e, a) {
                return t * (1 - a) + e * a
            }

            function l(t, e, n) {
                const o = r((n - t) / (e - t), 0, 1);
                return o * o * (3 - 2 * o)
            }

            function c(t) {
                let e = Math.round(t.r).toString(16).padStart(2, "0"),
                    g = Math.round(t.g).toString(16).padStart(2, "0"),
                    b = Math.round(t.b).toString(16).padStart(2, "0");
                return void 0 === t.a ? "#" + e + g + b : "#" + e + g + b + Math.round(255 * t.a).toString(16).padStart(2, "0")
            }
            const d = [{
                    int: 0,
                    name: "black"
                }, {
                    int: 12632256,
                    name: "silver"
                }, {
                    int: 8421504,
                    name: "gray"
                }, {
                    int: 16777215,
                    name: "white"
                }, {
                    int: 8388608,
                    name: "maroon"
                }, {
                    int: 16711680,
                    name: "red"
                }, {
                    int: 8388736,
                    name: "purple"
                }, {
                    int: 16711935,
                    name: "fuchsia"
                }, {
                    int: 32768,
                    name: "green"
                }, {
                    int: 65280,
                    name: "lime"
                }, {
                    int: 8421376,
                    name: "olive"
                }, {
                    int: 16776960,
                    name: "yellow"
                }, {
                    int: 128,
                    name: "navy"
                }, {
                    int: 255,
                    name: "blue"
                }, {
                    int: 32896,
                    name: "teal"
                }, {
                    int: 65535,
                    name: "aqua"
                }],
                m = [...d, {
                    int: 16753920,
                    name: "orange"
                }],
                v = [...m, {
                    int: 15792383,
                    name: "aliceblue"
                }, {
                    int: 16444375,
                    name: "antiquewhite"
                }, {
                    int: 8388564,
                    name: "aquamarine"
                }, {
                    int: 15794175,
                    name: "azure"
                }, {
                    int: 16119260,
                    name: "beige"
                }, {
                    int: 16770244,
                    name: "bisque"
                }, {
                    int: 16772045,
                    name: "blanchedalmond"
                }, {
                    int: 9055202,
                    name: "blueviolet"
                }, {
                    int: 10824234,
                    name: "brown"
                }, {
                    int: 14596231,
                    name: "burlywood"
                }, {
                    int: 6266528,
                    name: "cadetblue"
                }, {
                    int: 8388352,
                    name: "chartreuse"
                }, {
                    int: 13789470,
                    name: "chocolate"
                }, {
                    int: 16744272,
                    name: "coral"
                }, {
                    int: 6591981,
                    name: "cornflowerblue"
                }, {
                    int: 16775388,
                    name: "cornsilk"
                }, {
                    int: 14423100,
                    name: "crimson"
                }, {
                    int: 65535,
                    name: "aqua"
                }, {
                    int: 139,
                    name: "darkblue"
                }, {
                    int: 35723,
                    name: "darkcyan"
                }, {
                    int: 12092939,
                    name: "darkgoldenrod"
                }, {
                    int: 11119017,
                    name: "darkgray"
                }, {
                    int: 25600,
                    name: "darkgreen"
                }, {
                    int: 11119017,
                    name: "darkgrey"
                }, {
                    int: 12433259,
                    name: "darkkhaki"
                }, {
                    int: 9109643,
                    name: "darkmagenta"
                }, {
                    int: 5597999,
                    name: "darkolivegreen"
                }, {
                    int: 16747520,
                    name: "darkorange"
                }, {
                    int: 10040012,
                    name: "darkorchid"
                }, {
                    int: 9109504,
                    name: "darkred"
                }, {
                    int: 15308410,
                    name: "darksalmon"
                }, {
                    int: 9419919,
                    name: "darkseagreen"
                }, {
                    int: 4734347,
                    name: "darkslateblue"
                }, {
                    int: 3100495,
                    name: "darkslategray"
                }, {
                    int: 3100495,
                    name: "darkslategrey"
                }, {
                    int: 52945,
                    name: "darkturquoise"
                }, {
                    int: 9699539,
                    name: "darkviolet"
                }, {
                    int: 16716947,
                    name: "deeppink"
                }, {
                    int: 49151,
                    name: "deepskyblue"
                }, {
                    int: 6908265,
                    name: "dimgray"
                }, {
                    int: 6908265,
                    name: "dimgrey"
                }, {
                    int: 2003199,
                    name: "dodgerblue"
                }, {
                    int: 11674146,
                    name: "firebrick"
                }, {
                    int: 16775920,
                    name: "floralwhite"
                }, {
                    int: 2263842,
                    name: "forestgreen"
                }, {
                    int: 14474460,
                    name: "gainsboro"
                }, {
                    int: 16316671,
                    name: "ghostwhite"
                }, {
                    int: 16766720,
                    name: "gold"
                }, {
                    int: 14329120,
                    name: "goldenrod"
                }, {
                    int: 11403055,
                    name: "greenyellow"
                }, {
                    int: 8421504,
                    name: "grey"
                }, {
                    int: 15794160,
                    name: "honeydew"
                }, {
                    int: 16738740,
                    name: "hotpink"
                }, {
                    int: 13458524,
                    name: "indianred"
                }, {
                    int: 4915330,
                    name: "indigo"
                }, {
                    int: 16777200,
                    name: "ivory"
                }, {
                    int: 15787660,
                    name: "khaki"
                }, {
                    int: 15132410,
                    name: "lavender"
                }, {
                    int: 16773365,
                    name: "lavenderblush"
                }, {
                    int: 8190976,
                    name: "lawngreen"
                }, {
                    int: 16775885,
                    name: "lemonchiffon"
                }, {
                    int: 11393254,
                    name: "lightblue"
                }, {
                    int: 15761536,
                    name: "lightcoral"
                }, {
                    int: 14745599,
                    name: "lightcyan"
                }, {
                    int: 16448210,
                    name: "lightgoldenrodyellow"
                }, {
                    int: 13882323,
                    name: "lightgray"
                }, {
                    int: 9498256,
                    name: "lightgreen"
                }, {
                    int: 13882323,
                    name: "lightgrey"
                }, {
                    int: 16758465,
                    name: "lightpink"
                }, {
                    int: 16752762,
                    name: "lightsalmon"
                }, {
                    int: 2142890,
                    name: "lightseagreen"
                }, {
                    int: 8900346,
                    name: "lightskyblue"
                }, {
                    int: 7833753,
                    name: "lightslategray"
                }, {
                    int: 7833753,
                    name: "lightslategrey"
                }, {
                    int: 11584734,
                    name: "lightsteelblue"
                }, {
                    int: 16777184,
                    name: "lightyellow"
                }, {
                    int: 3329330,
                    name: "limegreen"
                }, {
                    int: 16445670,
                    name: "linen"
                }, {
                    int: 16711935,
                    name: "fuchsia"
                }, {
                    int: 6737322,
                    name: "mediumaquamarine"
                }, {
                    int: 205,
                    name: "mediumblue"
                }, {
                    int: 12211667,
                    name: "mediumorchid"
                }, {
                    int: 9662683,
                    name: "mediumpurple"
                }, {
                    int: 3978097,
                    name: "mediumseagreen"
                }, {
                    int: 8087790,
                    name: "mediumslateblue"
                }, {
                    int: 64154,
                    name: "mediumspringgreen"
                }, {
                    int: 4772300,
                    name: "mediumturquoise"
                }, {
                    int: 13047173,
                    name: "mediumvioletred"
                }, {
                    int: 1644912,
                    name: "midnightblue"
                }, {
                    int: 16121850,
                    name: "mintcream"
                }, {
                    int: 16770273,
                    name: "mistyrose"
                }, {
                    int: 16770229,
                    name: "moccasin"
                }, {
                    int: 16768685,
                    name: "navajowhite"
                }, {
                    int: 16643558,
                    name: "oldlace"
                }, {
                    int: 7048739,
                    name: "olivedrab"
                }, {
                    int: 16729344,
                    name: "orangered"
                }, {
                    int: 14315734,
                    name: "orchid"
                }, {
                    int: 15657130,
                    name: "palegoldenrod"
                }, {
                    int: 10025880,
                    name: "palegreen"
                }, {
                    int: 11529966,
                    name: "paleturquoise"
                }, {
                    int: 14381203,
                    name: "palevioletred"
                }, {
                    int: 16773077,
                    name: "papayawhip"
                }, {
                    int: 16767673,
                    name: "peachpuff"
                }, {
                    int: 13468991,
                    name: "peru"
                }, {
                    int: 16761035,
                    name: "pink"
                }, {
                    int: 14524637,
                    name: "plum"
                }, {
                    int: 11591910,
                    name: "powderblue"
                }, {
                    int: 12357519,
                    name: "rosybrown"
                }, {
                    int: 4286945,
                    name: "royalblue"
                }, {
                    int: 9127187,
                    name: "saddlebrown"
                }, {
                    int: 16416882,
                    name: "salmon"
                }, {
                    int: 16032864,
                    name: "sandybrown"
                }, {
                    int: 3050327,
                    name: "seagreen"
                }, {
                    int: 16774638,
                    name: "seashell"
                }, {
                    int: 10506797,
                    name: "sienna"
                }, {
                    int: 8900331,
                    name: "skyblue"
                }, {
                    int: 6970061,
                    name: "slateblue"
                }, {
                    int: 7372944,
                    name: "slategray"
                }, {
                    int: 7372944,
                    name: "slategrey"
                }, {
                    int: 16775930,
                    name: "snow"
                }, {
                    int: 65407,
                    name: "springgreen"
                }, {
                    int: 4620980,
                    name: "steelblue"
                }, {
                    int: 13808780,
                    name: "tan"
                }, {
                    int: 14204888,
                    name: "thistle"
                }, {
                    int: 16737095,
                    name: "tomato"
                }, {
                    int: 4251856,
                    name: "turquoise"
                }, {
                    int: 15631086,
                    name: "violet"
                }, {
                    int: 16113331,
                    name: "wheat"
                }, {
                    int: 16119285,
                    name: "whitesmoke"
                }, {
                    int: 10145074,
                    name: "yellowgreen"
                }];

            function h(t) {
                return t.map((t => {
                    const e = {
                        a: 1,
                        r: (n = t.int) >> 16 & 255,
                        g: n >> 8 & 255,
                        b: 255 & n
                    };
                    var n;
                    const r = c(e),
                        o = function(t) {
                            return void 0 === t.a || 1 === t.a ? `rgb(${t.r},${t.g},${t.b})` : `rgba(${t.r},${t.g},${t.b},${t.a})`
                        }(e),
                        l = function(t) {
                            return Math.round(.2126 * t.r + .7152 * t.g + .0722 * t.b) / 255
                        }(e);
                    return { ...t,
                        ...e,
                        v: l,
                        hex: r,
                        css: o
                    }
                }))
            }

            function f(t) {
                const e = {};
                return t.forEach((t => {
                    e[t.name] = t
                })), e
            }
            f(h([...v, {
                int: 6697881,
                name: "rebeccapurple"
            }])), f(h(v)), f(h(m)), f(h(d)), h([{
                int: 0,
                name: "black"
            }, {
                int: 16777215,
                name: "white"
            }, {
                int: 8912896,
                name: "red"
            }, {
                int: 11206638,
                name: "cyan"
            }, {
                int: 13386956,
                name: "violet"
            }, {
                int: 52309,
                name: "green"
            }, {
                int: 170,
                name: "blue"
            }, {
                int: 15658615,
                name: "yellow"
            }, {
                int: 14518357,
                name: "orange"
            }, {
                int: 6702080,
                name: "brown"
            }, {
                int: 16742263,
                name: "lightred"
            }, {
                int: 3355443,
                name: "darkgrey"
            }, {
                int: 7829367,
                name: "grey"
            }, {
                int: 11206502,
                name: "lightgreen"
            }, {
                int: 35071,
                name: "lightblue"
            }, {
                int: 12303291,
                name: "lightgrey"
            }]), h([{
                int: 0,
                name: "black"
            }, {
                int: 170,
                name: "blue"
            }, {
                int: 43520,
                name: "green"
            }, {
                int: 43690,
                name: "cyan"
            }, {
                int: 11141120,
                name: "red"
            }, {
                int: 11141290,
                name: "magenta"
            }, {
                int: 11162880,
                name: "brown"
            }, {
                int: 11184810,
                name: "lightgray"
            }, {
                int: 5592405,
                name: "darkgray"
            }, {
                int: 5592575,
                name: "lightblue"
            }, {
                int: 5635925,
                name: "lightgreen"
            }, {
                int: 5636095,
                name: "lightcyan"
            }, {
                int: 16733525,
                name: "lightred"
            }, {
                int: 16733695,
                name: "lightmagenta"
            }, {
                int: 16777045,
                name: "yellow"
            }, {
                int: 16777215,
                name: "white"
            }]);
            const y = {
                    fps: 30,
                    backgroundColor: "white",
                    color: "black",
                    fontFamily: "IBMPlexMono-Light"
                },
                {
                    min: _,
                    max: w,
                    sin: C,
                    floor: k
                } = Math,
                S = "...::/\\/\\/\\+=*GUARDIAN#";
            let x, T;
            const O = function() {
                    const t = 256,
                        e = new Array(t),
                        n = new Array(512);
                    for (let r = 0; r < t; r++) e[r] = Math.random(), n[r] = r;
                    for (let e = 0; e < t; e++) {
                        const i = Math.floor(Math.random() * t);
                        [n[e], n[i]] = [n[i], n[e]], n[e + t] = n[e]
                    }
                    return function(r, c) {
                        const d = Math.floor(r),
                            m = Math.floor(c),
                            v = r - d,
                            h = c - m,
                            f = d % t,
                            y = (f + 1) % t,
                            _ = m % t,
                            w = (_ + 1) % t,
                            C = e[n[n[f] + _]],
                            k = e[n[n[y] + _]],
                            S = e[n[n[f] + w]],
                            x = e[n[n[y] + w]],
                            T = l(0, 1, v),
                            O = l(0, 1, h),
                            M = o(C, k, T),
                            E = o(S, x, T);
                        return o(M, E, O)
                    }
                }(),
                data = [];

            function pre(t, cursor, e) {
                if (x == t.cols && T == t.rows || (x = t.cols, T = t.rows, data.length = x * T, data.fill(0)), cursor.pressed) {
                    const t = k(cursor.x),
                        e = k(cursor.y);
                    data[t + e * x] = M(5, 50)
                } else {
                    const e = .0015 * t.time,
                        n = x * (T - 1);
                    for (let i = 0; i < x; i++) {
                        const t = k(map(O(.05 * i, e), 0, 1, 5, 40));
                        data[n + i] = _(t, data[n + i] + 2)
                    }
                }
                for (let i = 0; i < data.length; i++) {
                    const t = k(i / x),
                        col = i % x,
                        e = t * x + r(col + M(-1, 1), 0, x - 1),
                        n = _(T - 1, t + 1) * x + col;
                    data[e] = w(0, data[n] - M(0, 2))
                }
            }

            function main(t, e, cursor, n) {
                const u = data[t.index];
                if (0 !== u) return {
                    char: S[r(u, 0, S.length - 1)],
                    fontWeight: u > 20 ? 700 : 100
                }
            }

            function M(a, b = 0) {
                return a > b && ([a, b] = [b, a]), Math.floor(a + Math.random() * (b - a + 1))
            }
        },
        373: function(t, e, n) {},
        374: function(t, e, n) {},
        375: function(t, e, n) {},
        376: function(t, e, n) {},
        377: function(t, e, n) {},
        388: function(t, e, n) {
            "use strict";
            n(373)
        },
        389: function(t, e, n) {
            "use strict";
            n(374)
        },
        390: function(t, e, n) {
            "use strict";
            n(375)
        },
        391: function(t, e, n) {
            "use strict";
            n(376)
        },
        392: function(t, e, n) {
            "use strict";
            n(377)
        },
        410: function(t, e, n) {
            "use strict";
            n.r(e);
            var r = n(2),
                o = (n(202), n(351)),
                l = n.n(o),
                c = (n(10), n(17), n(30), n(203), n(12), n(37)),
                d = {
                    data: () => ({
                        browserInfo: "",
                        osInfo: "",
                        screenInfo: "",
                        ipInfo: "",
                        clickCount: 0,
                        longPressCount: 0,
                        dragCount: 0,
                        pressTimer: null,
                        isDragging: !1,
                        systemInfoItems: [],
                        activeUsers: "..."
                    }),
                    mounted() {
                        this.initClock(), this.getSystemInfo(), this.getIpInfo(), this.initClickCounter(), this.initLongPressCounter(), this.initDragCounter(), this.initializeAnimations(), this.fetchActiveUsers()
                    },
                    methods: {
                        initClock() {
                            setInterval((() => {
                                document.getElementById("clock").innerHTML = c().format("h:mm:ss a")
                            }), 1e3)
                        },
                        getSystemInfo() {
                            var t = navigator.userAgent,
                                e = t.match(/(firefox|chrome|safari|opera|edge|ie)\/([\d.]+)/i);
                            this.browserInfo = e ? "".concat(e[1], " ").concat(e[2]) : "Unknown Browser";
                            var n = t.match(/(windows|mac|linux|android|ios)\s*([\d.]+)*/i);
                            this.osInfo = n ? "".concat(n[1], " ").concat(n[2] || "") : "Unknown OS", this.screenInfo = "".concat(window.screen.width, "×").concat(window.screen.height), this.updateSystemInfoItems()
                        },
                        getIpInfo() {
                            var t = this;
                            return Object(r.a)((function*() {
                                try {
                                    var e = yield fetch("https://api.ipify.org?format=json"), data = yield e.json();
                                    t.ipInfo = data.ip, t.updateSystemInfoItems()
                                } catch (t) {
                                    console.error("Failed to fetch IP:", t)
                                }
                            }))()
                        },
                        initClickCounter() {
                            "undefined" != typeof window && window.addEventListener("click", (() => {
                                this.clickCount++
                            }))
                        },
                        initLongPressCounter() {
                            "undefined" != typeof window && (window.addEventListener("mousedown", (() => {
                                this.pressTimer = setTimeout((() => {
                                    this.longPressCount++
                                }), 500)
                            })), window.addEventListener("mouseup", (() => {
                                this.pressTimer && clearTimeout(this.pressTimer)
                            })), window.addEventListener("mousemove", (() => {
                                this.pressTimer && clearTimeout(this.pressTimer)
                            })))
                        },
                        initDragCounter() {
                            "undefined" != typeof window && (window.addEventListener("dragstart", (() => {
                                this.isDragging = !0
                            })), window.addEventListener("dragend", (() => {
                                this.isDragging && (this.dragCount++, this.isDragging = !1)
                            })), window.addEventListener("mousedown", (() => {
                                this.isDragging = !1
                            })), window.addEventListener("mousemove", (t => {
                                1 === t.buttons && (this.isDragging || (this.isDragging = !0, this.dragCount++))
                            })), window.addEventListener("mouseup", (() => {
                                this.isDragging = !1
                            })))
                        },
                        updateSystemInfoItems() {
                            var t = [this.browserInfo, this.osInfo, this.screenInfo, this.ipInfo].filter(Boolean),
                                e = ["clicks: ".concat(this.clickCount), "long press: ".concat(this.longPressCount), "drags: ".concat(this.dragCount)];
                            this.systemInfoItems = [...t, ...e]
                        },
                        initializeAnimations() {
                            var t = document.getElementById("date");
                            t && (t.style.transition = "all 0.5s ease-out", t.style.opacity = "1", t.style.transform = "translateY(0)"), document.querySelectorAll(".system-info-item").forEach(((t, e) => {
                                t.style.transition = "all 0.5s ease-out", t.style.opacity = "1", t.style.transform = "translateY(0)"
                            }))
                        },
                        fetchActiveUsers() {
                            var t = this;
                            return Object(r.a)((function*() {
                                try {
                                    var e = yield fetch("https://api.umami.is/v1/websites/".concat(t.$config.public.umamiWebsiteId, "/active"), {
                                        method: "GET",
                                        headers: {
                                            "x-umami-api-key": t.$config.public.umamiApiKey,
                                            Accept: "application/json"
                                        }
                                    });
                                    if (!e.ok) throw new Error("Failed to fetch active users");
                                    var data = yield e.json();
                                    t.activeUsers = data.x || 0
                                } catch (e) {
                                    console.error("Error fetching active users:", e), t.activeUsers = "-"
                                }
                            }))()
                        }
                    },
                    watch: {
                        clickCount() {
                            this.updateSystemInfoItems()
                        },
                        longPressCount() {
                            this.updateSystemInfoItems()
                        },
                        dragCount() {
                            this.updateSystemInfoItems()
                        }
                    },
                    beforeUnmount() {
                        document.removeEventListener("click", this.initClickCounter), document.removeEventListener("mousedown", this.initLongPressCounter), document.removeEventListener("mouseup", this.initLongPressCounter), document.removeEventListener("mousemove", this.initLongPressCounter), document.removeEventListener("dragstart", this.initDragCounter), document.removeEventListener("dragend", this.initDragCounter), document.removeEventListener("mousedown", this.initDragCounter), document.removeEventListener("mousemove", this.initDragCounter), document.removeEventListener("mouseup", this.initDragCounter), this.pressTimer && clearTimeout(this.pressTimer)
                    }
                },
                m = (n(388), n(29)),
                v = {
                    components: {
                        SvgTitle: Object(m.a)(d, (function() {
                            var t = this,
                                e = t.$createElement,
                                n = t._self._c || e;
                            return n("div", [n("div", {
                                staticClass: "mv1 ttu pb2 f7",
                                attrs: {
                                    id: "date"
                                }
                            }, [t._v("\n    " + t._s(t.$moment().format("MMM Do, YYYY")) + " "), n("span", {
                                staticClass: "hideMobile"
                            }, [t._v("•")]), t._v(" "), n("span", {
                                attrs: {
                                    id: "clock"
                                }
                            }, [t._v(t._s(t.$moment().format("h:mm:ss a")))])]), t._v(" "), n("div", {
                                staticClass: "system-info ttu",
                                attrs: {
                                    id: "systemInfo",
                                    "data-svg-title": ""
                                }
                            }, t._l(t.systemInfoItems, (function(e, r) {
                                return n("div", {
                                    key: r,
                                    staticClass: "f7 white system-info-item",
                                    class: {
                                        mt3: e.startsWith("clicks:")
                                    }
                                }, [t._v("\n      [" + t._s(e) + "]\n    ")])
                            })), 0), t._v(" "), n("div", {
                                staticClass: "f7 white mt3 ttu"
                            }, [t._v("Online now: " + t._s(t.activeUsers))])])
                        }), [], !1, null, "5210d3d1", null).exports
                    },
                    data: () => ({
                        isMenuOpen: !1,
                        isGuestBookOpen: !1
                    }),
                    mounted() {
                        this.animateHeaderItems(), document.addEventListener("menuStateChange", (t => {
                            this.isMenuOpen = t.detail.isOpen
                        })), document.addEventListener("guestBookStateChange", (t => {
                            this.isGuestBookOpen = t.detail.isOpen
                        }))
                    },
                    beforeDestroy() {
                        document.removeEventListener("menuStateChange", this.handleMenuState), document.removeEventListener("guestBookStateChange", this.handleGuestBookState)
                    },
                    methods: {
                        animateHeaderItems() {
                            document.querySelectorAll("[data-header-item]").forEach(((t, e) => {
                                setTimeout((() => {
                                    t.style.transition = "opacity 0.5s ease-out", t.style.opacity = "1"
                                }), 100 + 100 * e)
                            }))
                        }
                    }
                },
                h = (n(389), Object(m.a)(v, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("header", {
                        staticClass: "site-header fixed top-0 w-100 z-4 ph2 blend",
                        attrs: {
                            id: "masthead",
                            "data-direction": "",
                            "data-section-hero": ""
                        }
                    }, [n("div", {
                        staticClass: "flex pv2 ph2 lazyload"
                    }, [t._m(0), t._v(" "), n("div", {
                        staticClass: "w-50 w-30-l"
                    }, [n("SvgTitle", {
                        staticClass: "opacity-0 blend",
                        attrs: {
                            "data-header-item": ""
                        }
                    })], 1), t._v(" "), n("div", {
                        staticClass: "tr w-25 w-20-l opacity-0 fr",
                        attrs: {
                            "data-header-item": "",
                            "data-svg-title": ""
                        }
                    }, [n("div", {
                        staticClass: "flex justify-end items-center gap-1"
                    }, [n("p", {
                        staticClass: "ttu mv0 blend menuOpener",
                        class: {
                            "pointer-events-none opacity-50": t.isGuestBookOpen
                        },
                        attrs: {
                            id: "menuOpener",
                            "data-umami-event": "Menu Open"
                        }
                    }, [n("span", {
                        staticClass: "menu-bracket"
                    }, [t._v("[")]), t._v(" "), t._m(1), t._v(" "), n("span", {
                        staticClass: "menu-bracket"
                    }, [t._v("]")])]), t._v(" "), n("p", {
                        staticClass: "ttu mv0 blend programToggle",
                        class: {
                            "pointer-events-none opacity-50": t.isMenuOpen
                        },
                        attrs: {
                            id: "programToggle",
                            "data-umami-event": "Guestbook Open"
                        }
                    }, [n("span", {
                        staticClass: "menu-bracket"
                    }, [t._v("[")]), t._v(" "), t._m(2), t._v(" "), n("span", {
                        staticClass: "menu-bracket"
                    }, [t._v("]")])])])])])])
                }), [function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "w-25 w-50-l opacity-0",
                        attrs: {
                            "data-header-item": "",
                            "data-svg-title": ""
                        }
                    }, [n("p", {
                        staticClass: "ttu f7 tl mv0 blend"
                    }, [t._v("GUARDIAN")])])
                }, function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("span", {
                        staticClass: "menu-symbol"
                    }, [e("span", {
                        staticClass: "dot"
                    })])
                }, function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("span", {
                        staticClass: "menu-symbol"
                    }, [e("span", {
                        staticClass: "square"
                    })])
                }], !1, null, "3c49522e", null).exports),
                f = {
                    name: "SectionFooter",
                    components: {
                        NowSpotify: n(326).default
                    },
                    data: () => ({
                        stats: {
                            pageviews: 0,
                            uniques: 0,
                            sessions: 0,
                            events: 0,
                            topCountry: "",
                            totalTime: 0
                        },
                        loadTime: "0ms"
                    }),
                    computed: {
                        totalTimeInMinutes() {
                            return Math.floor(this.stats.totalTime / 60) || "..."
                        }
                    },
                    mounted() {
                        var t = this;
                        return Object(r.a)((function*() {
                            if (yield t.fetchStats(), "undefined" != typeof window) {
                                var e = window.performance.timing,
                                    n = e.loadEventEnd - e.navigationStart;
                                t.loadTime = "".concat(n, "ms")
                            }
                            t.updateClock(), setInterval(t.updateClock, 1e3)
                        }))()
                    },
                    methods: {
                        updateClock() {
                            var t = document.getElementById("footerClock");
                            t && (t.textContent = this.$moment().format("h:mm:ss a"))
                        },
                        fetchStats() {
                            var t = this;
                            return Object(r.a)((function*() {
                                try {
                                    var e = new Date,
                                        n = new Date(e.toLocaleString("en-US", {
                                            timeZone: "Europe/Rome"
                                        })),
                                        r = new Date(n);
                                    r.setHours(0, 0, 0, 0);
                                    var data = yield t.$umami.getStats(r.getTime(), e.getTime());
                                    data && (t.stats = {
                                        pageviews: data.pageviews || 0,
                                        uniques: data.uniques || 0,
                                        sessions: data.sessions || 0,
                                        events: data.events || 0,
                                        topCountry: data.topCountry || "",
                                        totalTime: data.totalTime || 0
                                    })
                                } catch (e) {
                                    console.error("Error fetching Umami stats:", e), t.stats = {
                                        pageviews: "-",
                                        uniques: "-",
                                        sessions: "-",
                                        events: "-",
                                        topCountry: "-",
                                        totalTime: "-"
                                    }
                                }
                            }))()
                        }
                    }
                },
                y = (n(390), Object(m.a)(f, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("section", {
                        staticClass: "site-footer relative z-10",
                        attrs: {
                            id: "colophon",
                            "data-scroll-section": ""
                        }
                    }, [n("div", {
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-direction": "vertical",
                            "data-scroll-speed": "0",
                            "data-scroll-position": "bottom",
                            "data-scroll-offset": "25%, 15%"
                        }
                    }, [n("article", {
                        staticClass: "site-footer dt w-100 bg-white br4 relative z-0"
                    }, [n("section", {
                        staticClass: "dtc v-top tc black ph2 pv3 footerContent f6"
                    }, [n("div", {
                        staticClass: "flex flex-wrap ph2"
                    }, [n("div", {
                        staticClass: "w-25 space-y-4"
                    }, [n("ul", {
                        staticClass: "list pl0"
                    }, [n("li", {
                        staticClass: "ttu tl mv0"
                    }, [t._v("GUARDIAN")]), t._v(" "), n("li", {
                        staticClass: "tl ttu",
                        attrs: {
                            id: "date"
                        }
                    }, [t._v("\n                " + t._s(t.$moment().format("MMM Do, YYYY")) + "\n              ")]), t._v(" "), n("li", {
                        staticClass: "tl ttu",
                        attrs: {
                            id: "footerClock"
                        }
                    }, [t._v("\n                " + t._s(t.$moment().format("h:mm:ss a")) + "\n              ")]), t._v(" "), n("li", {
                        staticClass: "ttu tl mv0 pt3"
                    }, [n("now-spotify")], 1)])]), t._v(" "), t._m(0), t._v(" "), n("div", {
                        staticClass: "w-25-l w-50 footerMenu space-y-4"
                    }, [n("p", {
                        staticClass: "modulesList tl ttu"
                    }, [t._v("\n              Elsewhere\n            ")]), t._v(" "), t._m(1), t._v(" "), t._m(2), t._v(" "), n("ul", {
                        staticClass: "ttu tl list pl0"
                    }, [n("li", {
                        staticClass: "pb3"
                    }, [t._v("Today")]), t._v(" "), n("li", [t._v(t._s(t.stats.pageviews || "...") + " views")]), t._v(" "), n("li", [t._v(t._s(t.stats.uniques || "...") + " visitors")]), t._v(" "), n("li", [t._v(t._s(t.stats.sessions || "...") + " sessions")]), t._v(" "), n("li", [t._v(t._s(t.stats.events || "...") + " events")]), t._v(" "), n("li", [t._v(t._s(t.stats.topCountry || "...") + " countries")]), t._v(" "), n("li", [t._v(t._s(t.totalTimeInMinutes) + " minutes")])])]), t._v(" "), n("div", {
                        staticClass: "w-25 pv4 pv0-l tl tr-l"
                    }, [t._m(3), t._v(" "), t._m(4), t._v(" "), n("div", {
                        staticClass: "black ttu",
                        attrs: {
                            id: "load_time"
                        }
                    }, [t._v(t._s(t.loadTime))])])])])])])])
                }), [function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("div", {
                        staticClass: "w-25"
                    }, [e("p", {
                        staticClass: "ttu tl mv0"
                    })])
                }, function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("ul", {
                        staticClass: "ttu tl list pl0"
                    }, [n("li", [n("a", {
                        staticClass: "hover:underline",
                        attrs: {
                            href: "mailto:desk@guardian.club",
                            "data-umami-event": "Email Click"
                        }
                    }, [t._v("E-Mail")])]), t._v(" "), n("li", [n("a", {
                        staticClass: "hover:underline",
                        attrs: {
                            href: "https://www.are.na/andrea-grasso/",
                            target: "_blank",
                            "data-umami-event": "Arena Click"
                        }
                    }, [t._v("Are.na")])]), t._v(" "), n("li", [n("a", {
                        staticClass: "hover:underline",
                        attrs: {
                            href: "https://github.com/feelfetch",
                            target: "_blank",
                            "data-umami-event": "Github Click"
                        }
                    }, [t._v("Github")])]), t._v(" "), n("li", [n("a", {
                        staticClass: "hover:underline",
                        attrs: {
                            href: "https://www.instagram.com/feelfetch/",
                            target: "_blank",
                            "data-umami-event": "Instagram Click"
                        }
                    }, [t._v("Instagram")])]), t._v(" "), n("li", [n("a", {
                        staticClass: "hover:underline",
                        attrs: {
                            href: "https://twitter.com/feelfetch",
                            target: "_blank",
                            "data-umami-event": "Twitter Click"
                        }
                    }, [t._v("Twitter")])])])
                }, function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("ul", {
                        staticClass: "ttu tl list pl0"
                    }, [n("li", {
                        staticClass: "pb3"
                    }, [t._v("Colophon")]), t._v(" "), n("li", [t._v("Nuxt JS")]), t._v(" "), n("li", [t._v("Prismic")]), t._v(" "), n("li", [t._v("Vercel")]), t._v(" "), n("li", [t._v("Supabase")])])
                }, function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("p", {
                        staticClass: "ttu mv0"
                    }, [e("span", {
                        staticClass: "bullet"
                    })])
                }, function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("div", {
                        staticClass: "black ttu",
                        attrs: {
                            id: "info"
                        }
                    }, [n("p", [n("span", [t._v("⌐")]), n("span", {
                        staticClass: "pl1"
                    }, [t._v("℗")]), t._v(" 2020-2025")])])
                }], !1, null, "e8d408d6", null).exports),
                _ = {
                    components: {
                        PlayCore: n(368).default
                    },
                    methods: {
                        toggleProgram() {
                            this.$refs.playCore.toggleProgram()
                        }
                    }
                },
                w = (n(391), Object(m.a)(_, (function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("article", {
                        staticClass: "vh-75 vh-100-l dt w-100 bg-white b--black relative br4",
                        attrs: {
                            id: "siteTitleSection",
                            "data-scroll-section": ""
                        }
                    }, [e("div", {
                        staticClass: "dtc v-btm tc black ph2 typeFitContainer",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-direction": "vertical",
                            "data-scroll-speed": "-8",
                            "data-scroll-position": "top"
                        }
                    }, [e("PlayCore")], 1)])
                }), [], !1, null, "6a2a810a", null)),
                C = w.exports;
            installComponents(w, {
                PlayCore: n(368).default
            });
            var k = {
                    components: {
                        PlayCore2: n(367).default
                    }
                },
                S = (n(392), Object(m.a)(k, (function() {
                    var t = this.$createElement,
                        e = this._self._c || t;
                    return e("article", {
                        staticClass: "vh-100 w-100 bg-white b--black relative br4 overflow-hidden",
                        attrs: {
                            id: "preFooterSection",
                            "data-scroll-section": ""
                        }
                    }, [e("div", {
                        staticClass: "h-100 w-100 relative",
                        attrs: {
                            "data-scroll": "",
                            "data-scroll-direction": "vertical",
                            "data-scroll-speed": "-8",
                            "data-scroll-position": "top"
                        }
                    }, [e("PlayCore2")], 1)])
                }), [], !1, null, "76e02003", null)),
                x = S.exports;
            installComponents(S, {
                PlayCore2: n(367).default
            });
            var T = n(299),
                O = n(304),
                M = n(300),
                E = n(369),
                j = n(331);
            l.a.init("euwu7d/guardianone");
            var L = {
                    components: {
                        SectionHeader: h,
                        SectionFooter: y,
                        SectionSiteTitle: C,
                        SectionPreFooter: x,
                        SmoothScroll: T.default,
                        CursorFollower: O.default,
                        OverlayMenu: M.default,
                        OverlayGuestBook: E.default
                    },
                    asyncData: t => Object(r.a)((function*() {
                        var {
                            $prismic: e,
                            params: n,
                            error: r
                        } = t, o = yield e.api.getByUID("home", "landing");
                        if (o) return {
                            document: o
                        };
                        r({
                            statusCode: 404,
                            message: "Page not found"
                        })
                    }))(),
                    data: () => ({
                        components: j.a
                    }),
                    head() {
                        return {
                            title: this.$route.name + this.$config.app.titleSeparator + this.$config.app.title + this.$config.app.titleSeparator + this.$config.app.titleTemplate,
                            meta: [{
                                hid: "description",
                                name: "description",
                                content: this.$config.app.description
                            }]
                        }
                    },
                    mounted() {
                        this.locomotiveScrollInit(), this.setHeroAnimation(), this.setScrollDirection(), window.dispatchEvent(new Event("resize"))
                    },
                    beforeDestroy() {
                        this.scroll.destroy()
                    },
                    methods: {
                        locomotiveScrollInit() {
                            this.scroll = new this.$LocomotiveScroll({
                                el: document.querySelector("[data-scroll-container]"),
                                smooth: !0,
                                lerp: .07,
                                offset: ["10%", 100],
                                getDirection: !0,
                                reloadOnContextChange: !0,
                                scrollFromAnywhere: !0,
                                multiplier: 2.5,
                                mobile: {
                                    breakpoint: 0,
                                    smooth: !0,
                                    getDirection: !0
                                },
                                tablet: {
                                    breakpoint: 0,
                                    smooth: !0,
                                    getDirection: !0
                                }
                            }), this.scroll.stop()
                        },
                        setHeroAnimation() {
                            var t = () => {
                                this.scroll.start()
                            };
                            this.$gsap.timeline({
                                defaults: {
                                    duration: 1,
                                    ease: "expo.out"
                                }
                            }).to("[data-svg-title]", {
                                y: 0,
                                opacity: 1,
                                onComplete: t
                            }).to("[data-fadein-section]", {
                                opacity: 1,
                                onComplete: t
                            }, "-=2.5")
                        },
                        setScrollDirection() {
                            this.scroll.on("scroll", (t => {
                                document.documentElement.setAttribute("data-direction", t.direction)
                            }))
                        }
                    }
                },
                A = Object(m.a)(L, (function() {
                    var t = this,
                        e = t.$createElement,
                        n = t._self._c || e;
                    return n("main", [n("OverlayMenu"), t._v(" "), n("OverlayGuestBook"), t._v(" "), n("SectionHeader"), t._v(" "), n("SmoothScroll", {
                        attrs: {
                            "data-fadein-section": ""
                        }
                    }, [n("SectionSiteTitle"), t._v(" "), n("slice-zone", {
                        attrs: {
                            components: t.components,
                            slices: t.document.data.slices
                        }
                    }), t._v(" "), n("SectionPreFooter"), t._v(" "), n("SectionFooter")], 1)], 1)
                }), [], !1, null, null, null);
            e.default = A.exports;
            installComponents(A, {
                OverlayMenu: n(300).default,
                OverlayGuestBook: n(369).default,
                SmoothScroll: n(299).default
            })
        }
    }
]);
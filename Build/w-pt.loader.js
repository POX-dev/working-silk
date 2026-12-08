function createUnityInstance(e, t, n) {
  function r(e, n) {
    if (!r.aborted && t.showBanner) {
      if (n == "error") {
        r.aborted = true;
      }
      return t.showBanner(e, n);
    }
    switch (n) {
      case "error":
        console.error(e);
        break;
      case "warning":
        console.warn(e);
        break;
      default:
        console.log(e);
    }
  }
  function a(e) {
    var t = e.reason || e.error;
    var n = t ? t.toString() : e.message || e.reason || "";
    var r = t && t.stack ? t.stack.toString() : "";
    if ((n += "\n" + (r = r.startsWith(n) ? r.substring(n.length) : r).trim()) && s.stackTraceRegExp && s.stackTraceRegExp.test(n)) {
      S(n, e.filename || t && (t.fileName || t.sourceURL) || "", e.lineno || t && (t.lineNumber || t.line) || 0);
    }
  }
  function o(e, t, n) {
    var r = e[t];
    if (r === undefined || !r) {
      console.warn("Config option \"" + t + "\" is missing or empty. Falling back to default value: \"" + n + "\". Consider updating your WebGL template to include the missing config option.");
      e[t] = n;
    }
  }
  (function () {})();
  n = n || function () {};
  var i;
  var s = {
    canvas: e,
    webglContextAttributes: {
      preserveDrawingBuffer: false,
      powerPreference: 2
    },
    wasmFileSize: 82574276,
    cacheControl: function (e) {
      if (e == s.dataUrl || e.match(/\.bundle/)) {
        return "must-revalidate";
      } else {
        return "no-store";
      }
    },
    streamingAssetsUrl: "StreamingAssets",
    downloadProgress: {},
    deinitializers: [],
    intervals: {},
    setInterval: function (e, t) {
      e = window.setInterval(e, t);
      this.intervals[e] = true;
      return e;
    },
    clearInterval: function (e) {
      delete this.intervals[e];
      window.clearInterval(e);
    },
    preRun: [],
    postRun: [],
    print: function (e) {
      console.log(e);
    },
    printErr: function (e) {
      console.error(e);
      if (typeof e == "string" && e.indexOf("wasm streaming compile failed") != -1) {
        if (e.toLowerCase().indexOf("mime") != -1) {
          r("HTTP Response Header \"Content-Type\" configured incorrectly on the server for file " + s.codeUrl + " , should be \"application/wasm\". Startup time performance will suffer.", "warning");
        } else {
          r("WebAssembly streaming compilation failed! This can happen for example if \"Content-Encoding\" HTTP header is incorrectly enabled on the server for file " + s.codeUrl + ", but the file is not pre-compressed on disk (or vice versa). Check the Network tab in browser Devtools to debug server header configuration.", "warning");
        }
      }
    },
    locateFile: function (e) {
      return e;
    },
    disabledCanvasEvents: ["contextmenu", "dragstart"]
  };
  o(t, "companyName", "Unity");
  o(t, "productName", "WebGL Player");
  o(t, "productVersion", "1.0");
  for (i in t) {
    s[i] = t[i];
  }
  s.streamingAssetsUrl = t.streamingAssetsUrl && /^https?:\/\//.test(t.streamingAssetsUrl) ? t.streamingAssetsUrl : new URL("StreamingAssets", document.querySelector("base").href).href;
  var l = s.disabledCanvasEvents.slice();
  function c(e) {
    e.preventDefault();
  }
  l.forEach(function (t) {
    e.addEventListener(t, c);
  });
  window.addEventListener("error", a);
  window.addEventListener("unhandledrejection", a);
  var d = "";
  var u = "";
  function f(t) {
    if (document.webkitCurrentFullScreenElement === e) {
      if (e.style.width) {
        d = e.style.width;
        u = e.style.height;
        e.style.width = "100%";
        e.style.height = "100%";
      }
    } else if (d) {
      e.style.width = d;
      e.style.height = u;
      u = d = "";
    }
  }
  document.addEventListener("webkitfullscreenchange", f);
  s.deinitializers.push(function () {
    s.disableAccessToMediaDevices();
    l.forEach(function (t) {
      e.removeEventListener(t, c);
    });
    window.removeEventListener("error", a);
    window.removeEventListener("unhandledrejection", a);
    document.removeEventListener("webkitfullscreenchange", f);
    for (var t in s.intervals) {
      window.clearInterval(t);
    }
    s.intervals = {};
  });
  s.QuitCleanup = function () {
    for (var e = 0; e < s.deinitializers.length; e++) {
      s.deinitializers[e]();
    }
    s.deinitializers = [];
    if (typeof s.onQuit == "function") {
      s.onQuit();
    }
  };
  var h;
  var m;
  var p;
  var b;
  var g;
  var w;
  var y;
  var v;
  var k;
  var _ = {
    Module: s,
    SetFullscreen: function () {
      if (s.SetFullscreen) {
        return s.SetFullscreen.apply(s, arguments);
      }
      s.print("Failed to set Fullscreen mode: Player not loaded yet.");
    },
    SendMessage: function () {
      if (s.SendMessage) {
        return s.SendMessage.apply(s, arguments);
      }
      s.print("Failed to execute SendMessage: Player not loaded yet.");
    },
    Quit: function () {
      return new Promise(function (e, t) {
        s.shouldQuit = true;
        s.onQuit = e;
      });
    },
    GetMetricsInfo: function () {
      var e = Number(s._getMetricsInfo()) >>> 0;
      var t = 4 + e >>> 0;
      var n = 4 + t >>> 0;
      var r = 8 + n >>> 0;
      var a = 8 + r >>> 0;
      var o = 4 + a >>> 0;
      var i = 4 + o >>> 0;
      var l = 8 + i >>> 0;
      var c = 8 + l >>> 0;
      var d = 4 + c >>> 0;
      var u = 4 + d >>> 0;
      var f = 4 + u >>> 0;
      return {
        totalWASMHeapSize: s.HEAPU32[e >>> 2],
        usedWASMHeapSize: s.HEAPU32[t >>> 2],
        totalJSHeapSize: s.HEAPF64[n >>> 3],
        usedJSHeapSize: s.HEAPF64[r >>> 3],
        pageLoadTime: s.HEAPU32[a >>> 2],
        pageLoadTimeToFrame1: s.HEAPU32[o >>> 2],
        fps: s.HEAPF64[i >>> 3],
        movingAverageFps: s.HEAPF64[l >>> 3],
        assetLoadTime: s.HEAPU32[c >>> 2],
        webAssemblyStartupTime: s.HEAPU32[d >>> 2] - (s.webAssemblyTimeStart || 0),
        codeDownloadTime: s.HEAPU32[u >>> 2],
        gameStartupTime: s.HEAPU32[f >>> 2],
        numJankedFrames: s.HEAPU32[4 + f >>> 2]
      };
    }
  };
  function S(e, t, n) {
    if (e.indexOf("fullscreen error") == -1) {
      if (s.startupErrorHandler) {
        s.startupErrorHandler(e, t, n);
      } else if (!s.errorHandler || !s.errorHandler(e, t, n)) {
        console.log("Invoking error handler due to\n" + e);
        if (typeof dump == "function") {
          dump("Invoking error handler due to\n" + e);
        }
        if (!S.didShowErrorMessage) {
          if ((e = "An error occurred running the Unity content on this page. See your browser JavaScript console for more info. The error was:\n" + e).indexOf("DISABLE_EXCEPTION_CATCHING") != -1) {
            e = "An exception has occurred, but exception handling has been disabled in this build. If you are the developer of this content, enable exceptions in your project WebGL player settings to be able to catch the exception or see the stack trace.";
          } else if (e.indexOf("Cannot enlarge memory arrays") != -1) {
            e = "Out of memory. If you are the developer of this content, try allocating more memory to your WebGL build in the WebGL player settings.";
          } else if (e.indexOf("Invalid array buffer length") != -1 || e.indexOf("Invalid typed array length") != -1 || e.indexOf("out of memory") != -1 || e.indexOf("could not allocate memory") != -1) {
            e = "The browser could not allocate enough memory for the WebGL content. If you are the developer of this content, try allocating less memory to your WebGL build in the WebGL player settings.";
          }
          alert(e);
          S.didShowErrorMessage = true;
        }
      }
    }
  }
  var x = false;
  function E(e, t) {
    if (!x && e != "symbolsUrl") {
      var r = s.downloadProgress[e];
      r = r || (s.downloadProgress[e] = {
        started: false,
        finished: false,
        lengthComputable: false,
        total: 0,
        loaded: 0
      });
      if (typeof t == "object" && (t.type == "progress" || t.type == "load")) {
        if (!r.started) {
          r.started = true;
          r.lengthComputable = t.lengthComputable;
        }
        r.total = t.total;
        r.loaded = t.loaded;
        if (t.type == "load") {
          r.finished = true;
        }
      }
      var a = 0;
      var o = 0;
      var i = 0;
      var l = 0;
      var c = 0;
      for (e in s.downloadProgress) {
        if (!(r = s.downloadProgress[e]).started) {
          return;
        }
        i++;
        if (r.lengthComputable) {
          a += r.loaded;
          o += r.total;
          l++;
        } else if (!r.finished) {
          c++;
        }
      }
      n((i ? (i - c - (o ? l * (o - a) / o : 0)) / i : 0) * 0.9);
    }
  }
  function A() {
    var e = this;
    this.isConnected = this.connect().then(function () {
      return e.cleanUpCache();
    });
    this.isConnected.catch(function (e) {
      e = "Error when initializing cache: " + e;
      console.log("[UnityCache] " + e);
    });
  }
  function B(e) {
    console.log("[UnityCache] " + e);
  }
  function U(e) {
    U.link = U.link || document.createElement("a");
    U.link.href = e;
    return U.link.href;
  }
  s.SystemInfo = function () {
    var e;
    var t;
    var n;
    var r;
    var a;
    var o;
    var i = navigator.userAgent + " ";
    var s = [["Firefox", "Firefox"], ["OPR", "Opera"], ["Edg", "Edge"], ["SamsungBrowser", "Samsung Browser"], ["Trident", "Internet Explorer"], ["MSIE", "Internet Explorer"], ["Chrome", "Chrome"], ["CriOS", "Chrome on iOS Safari"], ["FxiOS", "Firefox on iOS Safari"], ["Safari", "Safari"]];
    function l(e, t, n) {
      return (e = RegExp(e, "i").exec(t)) && e[n];
    }
    for (var c = 0; c < s.length; ++c) {
      if (t = l(s[c][0] + "[/ ](.*?)[ \\)]", i, 1)) {
        e = s[c][1];
        break;
      }
    }
    if (e == "Safari") {
      t = l("Version/(.*?) ", i, 1);
    }
    if (e == "Internet Explorer") {
      t = l("rv:(.*?)\\)? ", i, 1) || t;
    }
    for (var d = [["Windows (.*?)[;)]", "Windows"], ["Android ([0-9_.]+)", "Android"], ["iPhone OS ([0-9_.]+)", "iPhoneOS"], ["iPad.*? OS ([0-9_.]+)", "iPadOS"], ["FreeBSD( )", "FreeBSD"], ["OpenBSD( )", "OpenBSD"], ["Linux|X11()", "Linux"], ["Mac OS X ([0-9_\\.]+)", "MacOS"], ["bot|google|baidu|bing|msn|teoma|slurp|yandex", "Search Bot"]], u = 0; u < d.length; ++u) {
      if (r = l(d[u][0], i, 1)) {
        n = d[u][1];
        r = r.replace(/_/g, ".");
        break;
      }
    }
    function f() {
      try {
        if (window.WebAssembly) {
          if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 5, 3, 1, 0, 1, 10, 13, 1, 11, 0, 65, 0, 65, 0, 65, 1, 252, 11, 0, 11]))) {
            if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 11, 1, 9, 1, 1, 125, 32, 0, 252, 0, 26, 11]))) {
              if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 1, 1, 126, 32, 0, 194, 26, 11]))) {
                if (WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 9, 1, 7, 0, 65, 0, 253, 15, 26, 11]))) {
                  return !!WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 10, 10, 1, 8, 0, 6, 64, 1, 25, 1, 11, 11])) || "wasm-exceptions";
                } else {
                  return "wasm-simd128";
                }
              } else {
                return "sign-extend";
              }
            } else {
              return "non-trapping fp-to-int";
            }
          } else {
            return "bulk-memory";
          }
        } else {
          return "WebAssembly";
        }
      } catch (e) {
        return "Exception: " + e;
      }
    }
    r = {
      "NT 5.0": "2000",
      "NT 5.1": "XP",
      "NT 5.2": "Server 2003",
      "NT 6.0": "Vista",
      "NT 6.1": "7",
      "NT 6.2": "8",
      "NT 6.3": "8.1",
      "NT 10.0": "10"
    }[r] || r;
    webgpuVersion = 0;
    if (h = document.createElement("canvas")) {
      o = (m = h.getContext("webgl2")) ? 2 : 0;
      if (!m) {
        if (m = h && h.getContext("webgl")) {
          o = 1;
        }
      }
      if (m) {
        a = m.getExtension("WEBGL_debug_renderer_info") && m.getParameter(37446) || m.getParameter(7937);
      }
      webgpuVersion = navigator.gpu ? 1 : 0;
    }
    var h = typeof SharedArrayBuffer != "undefined";
    var m = typeof WebAssembly == "object" && typeof WebAssembly.compile == "function";
    var p = m && f() === true;
    return {
      width: screen.width,
      height: screen.height,
      userAgent: i.trim(),
      browser: e || "Unknown browser",
      browserVersion: t || "Unknown version",
      mobile: /Mobile|Android|iP(ad|hone)/.test(navigator.appVersion),
      os: n || "Unknown OS",
      osVersion: r || "Unknown OS Version",
      gpu: a || "Unknown GPU",
      language: navigator.userLanguage || navigator.language,
      hasWebGL: o,
      hasWebGPU: webgpuVersion,
      hasCursorLock: !!document.body.requestPointerLock,
      hasFullscreen: !!document.body.requestFullscreen || !!document.body.webkitRequestFullscreen,
      hasThreads: h,
      hasWasm: m,
      hasWasm2023: p,
      missingWasm2023Feature: p ? null : f(),
      hasWasmThreads: false
    };
  }();
  s.abortHandler = function (e) {
    S(e, "", 0);
    return true;
  };
  Error.stackTraceLimit = Math.max(Error.stackTraceLimit || 0, 50);
  s.readBodyWithProgress = function (e, t, n, r) {
    var a = !!r && !!n;
    var o = e.body ? e.body.getReader() : undefined;
    var i = e.headers.get("Content-Length") !== null && e.headers.get("Content-Length") !== undefined;
    var s = function (e, t) {
      if (!t) {
        return 0;
      }
      t = e.headers.get("Content-Encoding");
      var n = parseInt(e.headers.get("Content-Length"));
      var r = 536870912;
      switch (t) {
        case "br":
          return Math.min(Math.round(n * 2), r);
        case "gzip":
          return Math.min(Math.round(n * 1.6), r);
        default:
          return n;
      }
    }(e, i);
    var l = a ? null : new Uint8Array(s);
    var c = a ? null : [];
    var d = 0;
    var u = 0;
    if (!i) {
      console.warn("[UnityCache] Response is served without Content-Length header. Please reconfigure server to include valid Content-Length for better download performance.");
    }
    return function r() {
      if (o === undefined) {
        return e.arrayBuffer().then(function (r) {
          var o = new Uint8Array(r);
          t({
            type: "progress",
            response: e,
            total: r.length,
            loaded: 0,
            lengthComputable: i,
            chunk: n ? o : null
          });
          if (a) {
            return o.length;
          } else {
            return o;
          }
        });
      } else {
        return o.read().then(function (o) {
          if (o.done) {
            if (a) {
              return d;
            }
            if (d === s) {
              return l;
            }
            if (d < s) {
              return l.slice(0, d);
            }
            var f = new Uint8Array(d);
            f.set(l, 0);
            var h = u;
            for (var m = 0; m < c.length; ++m) {
              f.set(c[m], h);
              h += c[m].length;
            }
            return f;
          }
          if (a) {
            d += o.value.length;
            t({
              type: "progress",
              response: e,
              total: Math.max(s, d),
              loaded: d,
              lengthComputable: i,
              chunk: n ? o.value : null
            });
            return r();
          } else {
            if (d + o.value.length <= l.length) {
              l.set(o.value, d);
              u = d + o.value.length;
            } else {
              c.push(o.value);
            }
            d += o.value.length;
            t({
              type: "progress",
              response: e,
              total: Math.max(s, d),
              loaded: d,
              lengthComputable: i,
              chunk: n ? o.value : null
            });
            return r();
          }
        });
      }
    }().then(function (n) {
      if (a) {
        var r = typeof n == "number" ? n : n.length;
        t({
          type: "load",
          response: e,
          total: r,
          loaded: r,
          lengthComputable: i,
          chunk: null
        });
        e.parsedBody = null;
        e.downloadedLength = r;
        return e;
      }
      t({
        type: "load",
        response: e,
        total: n.length,
        loaded: n.length,
        lengthComputable: i,
        chunk: null
      });
      e.parsedBody = n;
      return e;
    });
  };
  s.fetchWithProgress = function () {
    var e = Object.create(null);
    var t = false;
    var n = {
      hits: 0,
      misses: 0,
      warmed: 0,
      bytes: 0,
      bundles: []
    };
    try {
      var r = typeof window != "undefined" ? window : typeof globalThis != "undefined" ? globalThis : null;
      if (r) {
        r.__ssPinnedSmallBundles = n;
      }
    } catch (e) {}
    var a = /\/(packed-(?:scenedefaultsettings|referencesdata)_assets_all_[^/?#]+\.bundle)(?:\?|$)/i;
    var o = ["packed-referencesdata_assets_all_7ba105c61085585ed53607d8abe37708.bundle", "packed-scenedefaultsettings_assets_all_022c458fc9e51cfee03ee4f87fea7d9d.bundle"];
    function i(e) {
      return Boolean(e && e.byteLength >= 32 && e[0] === 85 && e[1] === 110 && e[2] === 105 && e[3] === 116 && e[4] === 121 && e[5] === 70 && e[6] === 83 && e[7] === 0);
    }
    function l(r) {
      if (!t && typeof r == "string") {
        var a = r.indexOf("/aa/");
        if (!(a < 0)) {
          t = true;
          var i = r.slice(0, a + 4) + "WebGL/";
          for (var l = 0; l < o.length; l++) {
            (function (t) {
              if (!e[t]) {
                s.fetchWithProgress(i + t, {
                  method: "GET"
                }).then(function () {
                  if (e[t]) {
                    n.warmed++;
                  }
                }).catch(function () {});
              }
            })(o[l]);
          }
        }
      }
    }
    return function (t, r) {
      function o() {}
      if (r && r.onProgress) {
        o = r.onProgress;
      }
      var c = Boolean(r && r.enableStreamingDownload);
      var d = Boolean(r && r.skipBodyRetention);
      var u = typeof t == "string" ? t.match(a) : null;
      var f = u ? u[1] : null;
      if (f && e[f]) {
        n.hits++;
        return function (e, t, n, r) {
          var a = e.bytes.slice(0);
          var o = {
            url: e.url,
            status: 200,
            statusText: "OK",
            ok: true,
            headers: new Headers({
              "content-type": "application/octet-stream",
              "content-length": String(a.length)
            }),
            downloadedLength: a.length,
            parsedBody: r ? null : a
          };
          if (n) {
            t({
              type: "progress",
              response: o,
              total: a.length,
              loaded: a.length,
              lengthComputable: true,
              chunk: a
            });
          }
          t({
            type: "load",
            response: o,
            total: a.length,
            loaded: a.length,
            lengthComputable: true,
            chunk: null
          });
          return Promise.resolve(o);
        }(e[f], o, c, d);
      }
      var h = typeof window != "undefined" && window.__ssAssetHost || typeof globalThis != "undefined" && globalThis.__ssAssetHost || null;
      if (!Boolean(typeof t == "string" && (h && h.extractStreamingSuffix(t) || t.indexOf("/StreamingAssets/") >= 0)) || !h) {
        if (f) {
          n.misses++;
          return fetch(t, r).then(function (e) {
            if (!e || !e.ok) {
              throw new Error("HTTP " + (e ? e.status : 0) + " for " + t);
            }
            return s.readBodyWithProgress(e, function () {}, false, false);
          }).then(function (r) {
            var a = r && r.parsedBody;
            if (a && i(a)) {
              if (!e[f]) {
                e[f] = {
                  bytes: a.slice(0),
                  url: t
                };
                n.bytes += a.length;
                n.bundles.push(f);
              }
            }
            if (a) {
              if (c) {
                o({
                  type: "progress",
                  response: r,
                  total: a.length,
                  loaded: a.length,
                  lengthComputable: true,
                  chunk: a
                });
              }
              o({
                type: "load",
                response: r,
                total: a.length,
                loaded: a.length,
                lengthComputable: true,
                chunk: null
              });
              if (d) {
                r.downloadedLength = a.length;
                r.parsedBody = null;
              }
            }
            return r;
          });
        } else {
          return fetch(t, r).then(function (e) {
            return s.readBodyWithProgress(e, o, c, d);
          }).then(function (e) {
            if (typeof t == "string" && /\/catalog\.bin(?:\?|$)/i.test(t)) {
              l(t);
            }
            return e;
          });
        }
      }
      if (f) {
        n.misses++;
      }
      var m = h.candidateUrls(t, null, typeof self != "undefined" && self.location && self.location.href || undefined);
      var p = /\/(?:settings\.json|catalog\.bin|catalog\.hash)(?:\?|$)/i.test(t);
      var b = p || Boolean(f);
      return async function () {
        var a = null;
        for (var u = 0; u < m.length; u++) {
          var g = m[u];
          for (var w = g.tier === "primary" ? 1 : 2, y = 0; y < w; y++) {
            if (y > 0) {
              await new Promise(function (e) {
                setTimeout(e, 500);
              });
            }
            try {
              var v = Object.assign({}, r || {});
              delete v.onProgress;
              delete v.companyName;
              delete v.productName;
              delete v.productVersion;
              delete v.control;
              delete v.enableStreamingDownload;
              delete v.skipBodyRetention;
              if (g.crossOrigin) {
                v.mode = "cors";
                v.credentials = "omit";
                v.redirect = "follow";
                if (v.headers) {
                  var k = {};
                  var _ = false;
                  var S = v.headers;
                  if (typeof Headers != "undefined" && S instanceof Headers) {
                    S.forEach(function (e, t) {
                      if (/^(?:accept|accept-language|content-language|range)$/i.test(t)) {
                        k[t] = e;
                        _ = true;
                      }
                    });
                  } else if (S && typeof S == "object") {
                    for (var x in S) {
                      if (Object.prototype.hasOwnProperty.call(S, x) && /^(?:accept|accept-language|content-language|range)$/i.test(x)) {
                        k[x] = S[x];
                        _ = true;
                      }
                    }
                  }
                  if (_) {
                    v.headers = k;
                  } else {
                    delete v.headers;
                  }
                }
              } else {
                v.credentials = "same-origin";
                v.redirect = "follow";
              }
              var E = await fetch(g.url, v);
              var A = h.isBlockedOrInvalidResponse(E, t);
              if (A) {
                try {
                  if (E && E.body && !E.body.locked) {
                    await E.body.cancel();
                  }
                } catch (e) {}
                if (g.tier === "primary") {
                  h.markPrimaryFailed("unity_" + A);
                }
                a = new Error("HTTP " + (E ? E.status : 0) + " (" + A + ") from " + g.url);
                continue;
              }
              var B = await s.readBodyWithProgress(E, b ? function () {} : o, !b && c, !b && d);
              if (p && B && B.parsedBody && h.isHtmlBytes(B.parsedBody)) {
                if (g.tier === "primary") {
                  h.markPrimaryFailed("unity_html_body");
                }
                a = new Error("HTML block page received for " + g.url);
                continue;
              }
              if (f && B && B.parsedBody && !i(B.parsedBody)) {
                if (g.tier === "primary") {
                  h.markPrimaryFailed("unity_invalid_bundle");
                }
                a = new Error("Invalid UnityFS header for " + g.url);
                continue;
              }
              if (b && B && B.parsedBody) {
                var U = B.parsedBody;
                if (f && !e[f]) {
                  e[f] = {
                    bytes: U.slice(0),
                    url: g.url
                  };
                  n.bytes += U.length;
                  n.bundles.push(f);
                }
                if (c) {
                  o({
                    type: "progress",
                    response: B,
                    total: U.length,
                    loaded: U.length,
                    lengthComputable: true,
                    chunk: U
                  });
                }
                o({
                  type: "load",
                  response: B,
                  total: U.length,
                  loaded: U.length,
                  lengthComputable: true,
                  chunk: null
                });
                if (d) {
                  B.downloadedLength = U.length;
                  B.parsedBody = null;
                }
              }
              h.markTierSuccess(g.tier, g.url);
              if (g.tier === "oci") {
                try {
                  var C = h.fallbackBase();
                  if (C) {
                    s.streamingAssetsUrl = C;
                    var P = R(s.sceneArchiveUrl);
                    if (P) {
                      s.sceneArchiveUrl = P;
                    }
                  }
                } catch (e) {}
              }
              if (typeof t == "string" && /\/catalog\.bin(?:\?|$)/i.test(t)) {
                l(g.url || t);
              }
              return B;
            } catch (e) {
              if (r && r.signal && r.signal.aborted) {
                throw e;
              }
              a = e;
              if (g.tier === "primary") {
                h.markPrimaryFailed("unity_" + String(e && e.message || "fetch_err"));
              }
            }
          }
        }
        throw a || new Error("Failed to fetch " + t);
      }();
    };
  }();
  h = {
    name: "UnityCache",
    version: 4
  };
  m = {
    name: "RequestMetaDataStore",
    version: 1
  };
  p = "RequestStore";
  b = "WebAssembly";
  g = window.indexedDB || window.mozIndexedDB || window.webkitIndexedDB || window.msIndexedDB;
  w = null;
  A.getInstance = function () {
    return w = w || new A();
  };
  A.destroyInstance = function () {
    if (w) {
      return w.close().then(function () {
        w = null;
      });
    } else {
      return Promise.resolve();
    }
  };
  A.prototype.clearCache = function () {
    var e = this;
    return this.isConnected.then(function () {
      return e.execute(m.name, "clear", []);
    }).then(function () {
      return e.cache.keys();
    }).then(function t(n) {
      var r;
      if (n.length === 0) {
        return Promise.resolve();
      } else {
        r = n.pop();
        return e.cache.delete(r).then(function () {
          return t(n);
        });
      }
    });
  };
  A.UnityCacheDatabase = h;
  A.RequestMetaDataStore = m;
  A.MaximumCacheSize = 1073741824;
  A.prototype.loadRequest = function (e) {
    var t = this;
    return t.isConnected.then(function () {
      return Promise.all([t.cache.match(e), t.loadRequestMetaData(e)]);
    }).then(function (e) {
      if (e[0] !== undefined && e[1] !== undefined) {
        return {
          response: e[0],
          metaData: e[1]
        };
      }
    });
  };
  A.prototype.loadRequestMetaData = function (e) {
    e = typeof e == "string" ? e : e.url;
    return this.execute(m.name, "get", [e]);
  };
  A.prototype.updateRequestMetaData = function (e) {
    return this.execute(m.name, "put", [e]);
  };
  A.prototype.storeRequest = function (e, t) {
    var n = this;
    return n.isConnected.then(function () {
      return n.cache.put(e, t);
    });
  };
  A.prototype.close = function () {
    return this.isConnected.then(function () {
      if (this.database) {
        this.database.close();
        this.database = null;
      }
      this.cache &&= null;
    }.bind(this));
  };
  A.prototype.connect = function () {
    var e = this;
    if (g === undefined) {
      return Promise.reject(new Error("Could not connect to cache: IndexedDB is not supported."));
    } else if (window.caches === undefined) {
      return Promise.reject(new Error("Could not connect to cache: Cache API is not supported."));
    } else {
      return new Promise(function (t, n) {
        try {
          function r() {
            if (e.openDBTimeout) {
              clearTimeout(e.openDBTimeout);
              e.openDBTimeout = null;
            }
          }
          e.openDBTimeout = setTimeout(function () {
            if (e.database === undefined) {
              n(new Error("Could not connect to cache: Database timeout."));
            }
          }, 20000);
          var a = g.open(h.name, h.version);
          a.onupgradeneeded = e.upgradeDatabase.bind(e);
          a.onsuccess = function (n) {
            r();
            e.database = n.target.result;
            t();
          };
          a.onerror = function (t) {
            r();
            e.database = null;
            n(new Error("Could not connect to database."));
          };
        } catch (a) {
          r();
          e.database = null;
          e.cache = null;
          n(new Error("Could not connect to cache: Could not connect to database."));
        }
      }).then(function () {
        var e = h.name + "_" + s.companyName + "_" + s.productName;
        return caches.open(e);
      }).then(function (t) {
        e.cache = t;
      });
    }
  };
  A.prototype.upgradeDatabase = function (e) {
    var t;
    if (!(e = e.target.result).objectStoreNames.contains(m.name)) {
      t = e.createObjectStore(m.name, {
        keyPath: "url"
      });
      ["accessedAt", "updatedAt"].forEach(function (e) {
        t.createIndex(e, e);
      });
    }
    if (e.objectStoreNames.contains(p)) {
      e.deleteObjectStore(p);
    }
    if (e.objectStoreNames.contains(b)) {
      e.deleteObjectStore(b);
    }
  };
  A.prototype.execute = function (e, t, n) {
    return this.isConnected.then(function () {
      return new Promise(function (r, a) {
        try {
          var o;
          var i;
          var s;
          if (this.database === null) {
            a(new Error("indexedDB access denied"));
          } else {
            o = ["put", "delete", "clear"].indexOf(t) != -1 ? "readwrite" : "readonly";
            i = this.database.transaction([e], o).objectStore(e);
            if (t == "openKeyCursor") {
              i = i.index(n[0]);
              n = n.slice(1);
            }
            (s = i[t].apply(i, n)).onsuccess = function (e) {
              r(e.target.result);
            };
            s.onerror = function (e) {
              a(e);
            };
          }
        } catch (o) {
          a(o);
        }
      }.bind(this));
    }.bind(this));
  };
  A.prototype.getMetaDataEntries = function () {
    var e = this;
    var t = 0;
    var n = [];
    return new Promise(function (r, a) {
      var o = e.database.transaction([m.name], "readonly").objectStore(m.name).openCursor();
      o.onsuccess = function (e) {
        if (e = e.target.result) {
          t += e.value.size;
          n.push(e.value);
          e.continue();
        } else {
          r({
            metaDataEntries: n,
            cacheSize: t
          });
        }
      };
      o.onerror = function (e) {
        a(e);
      };
    });
  };
  A.prototype.cleanUpCache = function () {
    var e = this;
    return this.getMetaDataEntries().then(function (t) {
      for (var n = t.metaDataEntries, r = t.cacheSize, a = [], o = [], i = 0; i < n.length; ++i) {
        if (n[i].version == s.productVersion) {
          o.push(n[i]);
        } else {
          a.push(n[i]);
          r -= n[i].size;
        }
      }
      o.sort(function (e, t) {
        return e.accessedAt - t.accessedAt;
      });
      i = 0;
      for (; i < o.length && !(r < A.MaximumCacheSize); ++i) {
        a.push(o[i]);
        r -= o[i].size;
      }
      return function t() {
        var n;
        if (a.length === 0) {
          return Promise.resolve();
        } else {
          n = a.pop();
          return e.cache.delete(n.url).then(function (t) {
            if (t) {
              r = n.url;
              return new Promise(function (t, n) {
                var a = e.database.transaction([m.name], "readwrite");
                a.objectStore(m.name).delete(r);
                a.oncomplete = t;
                a.onerror = n;
              });
            }
            var r;
          }).then(t);
        }
      }();
    });
  };
  s.UnityCache = A;
  y = s.UnityCache;
  v = s.fetchWithProgress;
  k = s.readBodyWithProgress;
  s.cachedFetch = function (e, t) {
    var n;
    var r;
    var a = y.getInstance();
    var o = U(typeof e == "string" ? e : e.url);
    var i = {
      enabled: (n = o, (!(r = t) || !r.method || r.method === "GET") && (!r || ["must-revalidate", "immutable"].indexOf(r.control) != -1) && !!n.match("^https?://"))
    };
    function s(e, t) {
      return fetch(e, t).then(function (n) {
        var r;
        if (!i.enabled || i.revalidated) {
          return n;
        } else if (n.status === 304) {
          i.revalidated = true;
          a.updateRequestMetaData(i.metaData).then(function () {
            B("'" + i.metaData.url + "' successfully revalidated and served from the browser cache");
          }).catch(function (e) {
            B("'" + i.metaData.url + "' successfully revalidated but not stored in the browser cache due to the error: " + e);
          });
          return k(i.response, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
        } else if (n.status == 200) {
          i.response = n;
          i.metaData.updatedAt = i.metaData.accessedAt;
          i.revalidated = true;
          r = n.clone();
          return k(n, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention).then(function (t) {
            i.metaData.size = t.parsedBody ? t.parsedBody.length : t.downloadedLength || 0;
            Promise.all([a.storeRequest(e, r), a.updateRequestMetaData(i.metaData)]).then(function () {
              B("'" + o + "' successfully downloaded and stored in the browser cache");
            }).catch(function (e) {
              B("'" + o + "' successfully downloaded but not stored in the browser cache due to the error: " + e);
            });
            return t;
          });
        } else {
          B("'" + o + "' request failed with status: " + n.status + " " + n.statusText);
          return k(n, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
        }
      });
    }
    if (t) {
      i.control = t.control;
      i.companyName = t.companyName;
      i.productName = t.productName;
      i.productVersion = t.productVersion;
    }
    i.revalidated = false;
    i.metaData = {
      url: o,
      accessedAt: Date.now(),
      version: i.productVersion
    };
    i.response = null;
    if (i.enabled) {
      return a.loadRequest(o).then(function (n) {
        var r;
        var l;
        var c;
        if (n) {
          r = n.response;
          l = n.metaData;
          i.response = r;
          i.metaData.size = l.size;
          i.metaData.updatedAt = l.updatedAt;
          if (i.control == "immutable") {
            i.revalidated = true;
            a.updateRequestMetaData(l).then(function () {
              B("'" + i.metaData.url + "' served from the browser cache without revalidation");
            });
            return k(r, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
          } else {
            n = o;
            if ((c = window.location.href.match(/^[a-z]+:\/\/[^\/]+/)) && !n.lastIndexOf(c[0], 0) || !r.headers.get("Last-Modified") && !r.headers.get("ETag")) {
              n = (t = t || {}).headers || {};
              t.headers = n;
              if (r.headers.get("Last-Modified")) {
                n["If-Modified-Since"] = r.headers.get("Last-Modified");
                n["Cache-Control"] = "no-cache";
              } else if (r.headers.get("ETag")) {
                n["If-None-Match"] = r.headers.get("ETag");
                n["Cache-Control"] = "no-cache";
              }
              return s(e, t);
            } else {
              return fetch(o, {
                method: "HEAD"
              }).then(function (n) {
                i.revalidated = ["Last-Modified", "ETag"].every(function (e) {
                  return !r.headers.get(e) || r.headers.get(e) == n.headers.get(e);
                });
                if (i.revalidated) {
                  a.updateRequestMetaData(l).then(function () {
                    B("'" + i.metaData.url + "' successfully revalidated and served from the browser cache");
                  });
                  return k(i.response, t.onProgress, t.enableStreamingDownload, !!t && !!t.skipBodyRetention);
                } else {
                  return s(e, t);
                }
              });
            }
          }
        } else {
          return s(e, t);
        }
      }).catch(function (n) {
        B("Failed to load '" + i.metaData.url + "' from browser cache due to the error: " + n);
        return v(e, t);
      });
    } else {
      return v(e, t);
    }
  };
  var C = {
    gzip: {
      require: function (e) {
        var t;
        var n = {
          "inflate.js": function (e, t, n) {
            "use strict";

            var r = e("./zlib/inflate");
            var a = e("./utils/common");
            var o = e("./utils/strings");
            var i = e("./zlib/constants");
            var s = e("./zlib/messages");
            var l = e("./zlib/zstream");
            var c = e("./zlib/gzheader");
            var d = Object.prototype.toString;
            function u(e) {
              if (!(this instanceof u)) {
                return new u(e);
              }
              this.options = a.assign({
                chunkSize: 16384,
                windowBits: 0,
                to: ""
              }, e || {});
              var t = this.options;
              if (t.raw && t.windowBits >= 0 && t.windowBits < 16) {
                t.windowBits = -t.windowBits;
                if (t.windowBits === 0) {
                  t.windowBits = -15;
                }
              }
              if (!!(t.windowBits >= 0) && !!(t.windowBits < 16) && (!e || !e.windowBits)) {
                t.windowBits += 32;
              }
              if (t.windowBits > 15 && t.windowBits < 48 && !(t.windowBits & 15)) {
                t.windowBits |= 15;
              }
              this.err = 0;
              this.msg = "";
              this.ended = false;
              this.chunks = [];
              this.strm = new l();
              this.strm.avail_out = 0;
              if ((e = r.inflateInit2(this.strm, t.windowBits)) !== i.Z_OK) {
                throw new Error(s[e]);
              }
              this.header = new c();
              r.inflateGetHeader(this.strm, this.header);
            }
            function f(e, t) {
              (t = new u(t)).push(e, true);
              if (t.err) {
                throw t.msg || s[t.err];
              }
              return t.result;
            }
            u.prototype.push = function (e, t) {
              var n;
              var s;
              var l;
              var c;
              var u;
              var f = this.strm;
              var h = this.options.chunkSize;
              var m = this.options.dictionary;
              var p = false;
              if (this.ended) {
                return false;
              }
              s = t === ~~t ? t : t === true ? i.Z_FINISH : i.Z_NO_FLUSH;
              if (typeof e == "string") {
                f.input = o.binstring2buf(e);
              } else if (d.call(e) === "[object ArrayBuffer]") {
                f.input = new Uint8Array(e);
              } else {
                f.input = e;
              }
              f.next_in = 0;
              f.avail_in = f.input.length;
              do {
                if (f.avail_out === 0) {
                  f.output = new a.Buf8(h);
                  f.next_out = 0;
                  f.avail_out = h;
                }
                if ((n = r.inflate(f, i.Z_NO_FLUSH)) === i.Z_NEED_DICT && m) {
                  u = typeof m == "string" ? o.string2buf(m) : d.call(m) === "[object ArrayBuffer]" ? new Uint8Array(m) : m;
                  n = r.inflateSetDictionary(this.strm, u);
                }
                if (n === i.Z_BUF_ERROR && p === true) {
                  n = i.Z_OK;
                  p = false;
                }
                if (n !== i.Z_STREAM_END && n !== i.Z_OK) {
                  this.onEnd(n);
                  return !(this.ended = true);
                }
              } while (!f.next_out || f.avail_out !== 0 && n !== i.Z_STREAM_END && (f.avail_in !== 0 || s !== i.Z_FINISH && s !== i.Z_SYNC_FLUSH) || (this.options.to === "string" ? (u = o.utf8border(f.output, f.next_out), l = f.next_out - u, c = o.buf2string(f.output, u), f.next_out = l, f.avail_out = h - l, l && a.arraySet(f.output, f.output, u, l, 0), this.onData(c)) : this.onData(a.shrinkBuf(f.output, f.next_out))), f.avail_in === 0 && f.avail_out === 0 && (p = true), (f.avail_in > 0 || f.avail_out === 0) && n !== i.Z_STREAM_END);
              if ((s = n === i.Z_STREAM_END ? i.Z_FINISH : s) === i.Z_FINISH) {
                n = r.inflateEnd(this.strm);
                this.onEnd(n);
                this.ended = true;
                return n === i.Z_OK;
              } else {
                return s !== i.Z_SYNC_FLUSH || (this.onEnd(i.Z_OK), !(f.avail_out = 0));
              }
            };
            u.prototype.onData = function (e) {
              this.chunks.push(e);
            };
            u.prototype.onEnd = function (e) {
              if (e === i.Z_OK) {
                if (this.options.to === "string") {
                  this.result = this.chunks.join("");
                } else {
                  this.result = a.flattenChunks(this.chunks);
                }
              }
              this.chunks = [];
              this.err = e;
              this.msg = this.strm.msg;
            };
            n.Inflate = u;
            n.inflate = f;
            n.inflateRaw = function (e, t) {
              (t = t || {}).raw = true;
              return f(e, t);
            };
            n.ungzip = f;
          },
          "utils/common.js": function (e, t, n) {
            "use strict";

            var r = typeof Uint8Array != "undefined" && typeof Uint16Array != "undefined" && typeof Int32Array != "undefined";
            n.assign = function (e) {
              for (var t = Array.prototype.slice.call(arguments, 1); t.length;) {
                var n = t.shift();
                if (n) {
                  if (typeof n != "object") {
                    throw new TypeError(n + "must be non-object");
                  }
                  for (var r in n) {
                    if (n.hasOwnProperty(r)) {
                      e[r] = n[r];
                    }
                  }
                }
              }
              return e;
            };
            n.shrinkBuf = function (e, t) {
              if (e.length !== t) {
                if (e.subarray) {
                  return e.subarray(0, t);
                }
                e.length = t;
              }
              return e;
            };
            var a = {
              arraySet: function (e, t, n, r, a) {
                if (t.subarray && e.subarray) {
                  e.set(t.subarray(n, n + r), a);
                } else {
                  for (var o = 0; o < r; o++) {
                    e[a + o] = t[n + o];
                  }
                }
              },
              flattenChunks: function (e) {
                var t;
                var n;
                var r;
                var a = 0;
                for (var o = 0, i = e.length; o < i; o++) {
                  a += e[o].length;
                }
                r = new Uint8Array(a);
                o = t = 0;
                i = e.length;
                for (; o < i; o++) {
                  n = e[o];
                  r.set(n, t);
                  t += n.length;
                }
                return r;
              }
            };
            var o = {
              arraySet: function (e, t, n, r, a) {
                for (var o = 0; o < r; o++) {
                  e[a + o] = t[n + o];
                }
              },
              flattenChunks: function (e) {
                return [].concat.apply([], e);
              }
            };
            n.setTyped = function (e) {
              if (e) {
                n.Buf8 = Uint8Array;
                n.Buf16 = Uint16Array;
                n.Buf32 = Int32Array;
                n.assign(n, a);
              } else {
                n.Buf8 = Array;
                n.Buf16 = Array;
                n.Buf32 = Array;
                n.assign(n, o);
              }
            };
            n.setTyped(r);
          },
          "utils/strings.js": function (e, t, n) {
            "use strict";

            var r = e("./common");
            var a = true;
            var o = true;
            try {
              String.fromCharCode.apply(null, [0]);
            } catch (e) {
              a = false;
            }
            try {
              String.fromCharCode.apply(null, new Uint8Array(1));
            } catch (e) {
              o = false;
            }
            var i = new r.Buf8(256);
            for (var s = 0; s < 256; s++) {
              i[s] = s >= 252 ? 6 : s >= 248 ? 5 : s >= 240 ? 4 : s >= 224 ? 3 : s >= 192 ? 2 : 1;
            }
            function l(e, t) {
              if (t < 65537 && (e.subarray && o || !e.subarray && a)) {
                return String.fromCharCode.apply(null, r.shrinkBuf(e, t));
              }
              var n = "";
              for (var i = 0; i < t; i++) {
                n += String.fromCharCode(e[i]);
              }
              return n;
            }
            i[254] = i[254] = 1;
            n.string2buf = function (e) {
              var t;
              var n;
              var a;
              var o;
              for (var i = e.length, s = 0, l = 0; l < i; l++) {
                if (((n = e.charCodeAt(l)) & 64512) == 55296 && l + 1 < i && ((a = e.charCodeAt(l + 1)) & 64512) == 56320) {
                  n = 65536 + (n - 55296 << 10) + (a - 56320);
                  l++;
                }
                s += n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
              }
              t = new r.Buf8(s);
              l = o = 0;
              for (; o < s; l++) {
                if (((n = e.charCodeAt(l)) & 64512) == 55296 && l + 1 < i && ((a = e.charCodeAt(l + 1)) & 64512) == 56320) {
                  n = 65536 + (n - 55296 << 10) + (a - 56320);
                  l++;
                }
                if (n < 128) {
                  t[o++] = n;
                } else {
                  if (n < 2048) {
                    t[o++] = n >>> 6 | 192;
                  } else {
                    if (n < 65536) {
                      t[o++] = n >>> 12 | 224;
                    } else {
                      t[o++] = n >>> 18 | 240;
                      t[o++] = n >>> 12 & 63 | 128;
                    }
                    t[o++] = n >>> 6 & 63 | 128;
                  }
                  t[o++] = n & 63 | 128;
                }
              }
              return t;
            };
            n.buf2binstring = function (e) {
              return l(e, e.length);
            };
            n.binstring2buf = function (e) {
              var t = new r.Buf8(e.length);
              for (var n = 0, a = t.length; n < a; n++) {
                t[n] = e.charCodeAt(n);
              }
              return t;
            };
            n.buf2string = function (e, t) {
              for (var n, r, a = t || e.length, o = new Array(a * 2), s = 0, c = 0; c < a;) {
                if ((n = e[c++]) < 128) {
                  o[s++] = n;
                } else if ((r = i[n]) > 4) {
                  o[s++] = 65533;
                  c += r - 1;
                } else {
                  for (n &= r === 2 ? 31 : r === 3 ? 15 : 7; r > 1 && c < a;) {
                    n = n << 6 | e[c++] & 63;
                    r--;
                  }
                  if (r > 1) {
                    o[s++] = 65533;
                  } else if (n < 65536) {
                    o[s++] = n;
                  } else {
                    n -= 65536;
                    o[s++] = n >> 10 & 1023 | 55296;
                    o[s++] = n & 1023 | 56320;
                  }
                }
              }
              return l(o, s);
            };
            n.utf8border = function (e, t) {
              for (var n = (t = (t = t || e.length) > e.length ? e.length : t) - 1; n >= 0 && (e[n] & 192) == 128;) {
                n--;
              }
              if (!(n < 0) && n !== 0 && n + i[e[n]] > t) {
                return n;
              } else {
                return t;
              }
            };
          },
          "zlib/inflate.js": function (e, t, n) {
            "use strict";

            var r = e("../utils/common");
            var a = e("./adler32");
            var o = e("./crc32");
            var i = e("./inffast");
            var s = e("./inftrees");
            var l = -2;
            function c(e) {
              return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
            }
            function d() {
              this.mode = 0;
              this.last = false;
              this.wrap = 0;
              this.havedict = false;
              this.flags = 0;
              this.dmax = 0;
              this.check = 0;
              this.total = 0;
              this.head = null;
              this.wbits = 0;
              this.wsize = 0;
              this.whave = 0;
              this.wnext = 0;
              this.window = null;
              this.hold = 0;
              this.bits = 0;
              this.length = 0;
              this.offset = 0;
              this.extra = 0;
              this.lencode = null;
              this.distcode = null;
              this.lenbits = 0;
              this.distbits = 0;
              this.ncode = 0;
              this.nlen = 0;
              this.ndist = 0;
              this.have = 0;
              this.next = null;
              this.lens = new r.Buf16(320);
              this.work = new r.Buf16(288);
              this.lendyn = null;
              this.distdyn = null;
              this.sane = 0;
              this.back = 0;
              this.was = 0;
            }
            function u(e) {
              var t;
              if (e && e.state) {
                t = e.state;
                e.total_in = e.total_out = t.total = 0;
                e.msg = "";
                if (t.wrap) {
                  e.adler = t.wrap & 1;
                }
                t.mode = 1;
                t.last = 0;
                t.havedict = 0;
                t.dmax = 32768;
                t.head = null;
                t.hold = 0;
                t.bits = 0;
                t.lencode = t.lendyn = new r.Buf32(852);
                t.distcode = t.distdyn = new r.Buf32(592);
                t.sane = 1;
                t.back = -1;
                return 0;
              } else {
                return l;
              }
            }
            function f(e) {
              var t;
              if (e && e.state) {
                (t = e.state).wsize = 0;
                t.whave = 0;
                t.wnext = 0;
                return u(e);
              } else {
                return l;
              }
            }
            function h(e, t) {
              var n;
              var r;
              if (!e || !e.state || (r = e.state, t < 0 ? (n = 0, t = -t) : (n = 1 + (t >> 4), t < 48 && (t &= 15)), t && (t < 8 || t > 15))) {
                return l;
              } else {
                if (r.window !== null && r.wbits !== t) {
                  r.window = null;
                }
                r.wrap = n;
                r.wbits = t;
                return f(e);
              }
            }
            function m(e, t) {
              var n;
              if (e) {
                n = new d();
                (e.state = n).window = null;
                if ((n = h(e, t)) !== 0) {
                  e.state = null;
                }
                return n;
              } else {
                return l;
              }
            }
            var p;
            var b;
            var g = true;
            function w(e, t, n, a) {
              var o;
              if ((e = e.state).window === null) {
                e.wsize = 1 << e.wbits;
                e.wnext = 0;
                e.whave = 0;
                e.window = new r.Buf8(e.wsize);
              }
              if (a >= e.wsize) {
                r.arraySet(e.window, t, n - e.wsize, e.wsize, 0);
                e.wnext = 0;
                e.whave = e.wsize;
              } else {
                if (a < (o = e.wsize - e.wnext)) {
                  o = a;
                }
                r.arraySet(e.window, t, n - a, o, e.wnext);
                if (a -= o) {
                  r.arraySet(e.window, t, n - a, a, 0);
                  e.wnext = a;
                  e.whave = e.wsize;
                } else {
                  e.wnext += o;
                  if (e.wnext === e.wsize) {
                    e.wnext = 0;
                  }
                  if (e.whave < e.wsize) {
                    e.whave += o;
                  }
                }
              }
              return 0;
            }
            n.inflateReset = f;
            n.inflateReset2 = h;
            n.inflateResetKeep = u;
            n.inflateInit = function (e) {
              return m(e, 15);
            };
            n.inflateInit2 = m;
            n.inflate = function (e, t) {
              var n;
              var d;
              var u;
              var f;
              var h;
              var m;
              var y;
              var v;
              var k;
              var _;
              var S;
              var x;
              var E;
              var A;
              var B;
              var U;
              var C;
              var P;
              var T;
              var L;
              var R;
              var O;
              var D;
              var I;
              var z = 0;
              var F = new r.Buf8(4);
              var H = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
              if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) {
                return l;
              }
              if ((n = e.state).mode === 12) {
                n.mode = 13;
              }
              h = e.next_out;
              u = e.output;
              y = e.avail_out;
              f = e.next_in;
              d = e.input;
              m = e.avail_in;
              v = n.hold;
              k = n.bits;
              _ = m;
              S = y;
              O = 0;
              e: while (true) {
                switch (n.mode) {
                  case 1:
                    if (n.wrap === 0) {
                      n.mode = 13;
                    } else {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      if (n.wrap & 2 && v === 35615) {
                        F[n.check = 0] = v & 255;
                        F[1] = v >>> 8 & 255;
                        n.check = o(n.check, F, 2, 0);
                        k = v = 0;
                        n.mode = 2;
                      } else {
                        n.flags = 0;
                        if (n.head) {
                          n.head.done = false;
                        }
                        if (!(n.wrap & 1) || (((v & 255) << 8) + (v >> 8)) % 31) {
                          e.msg = "incorrect header check";
                          n.mode = 30;
                        } else if ((v & 15) != 8) {
                          e.msg = "unknown compression method";
                          n.mode = 30;
                        } else {
                          k -= 4;
                          R = 8 + ((v >>>= 4) & 15);
                          if (n.wbits === 0) {
                            n.wbits = R;
                          } else if (R > n.wbits) {
                            e.msg = "invalid window size";
                            n.mode = 30;
                            break;
                          }
                          n.dmax = 1 << R;
                          e.adler = n.check = 1;
                          n.mode = v & 512 ? 10 : 12;
                          k = v = 0;
                        }
                      }
                    }
                    break;
                  case 2:
                    while (k < 16) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    n.flags = v;
                    if ((n.flags & 255) != 8) {
                      e.msg = "unknown compression method";
                      n.mode = 30;
                      break;
                    }
                    if (n.flags & 57344) {
                      e.msg = "unknown header flags set";
                      n.mode = 30;
                      break;
                    }
                    if (n.head) {
                      n.head.text = v >> 8 & 1;
                    }
                    if (n.flags & 512) {
                      F[0] = v & 255;
                      F[1] = v >>> 8 & 255;
                      n.check = o(n.check, F, 2, 0);
                    }
                    k = v = 0;
                    n.mode = 3;
                  case 3:
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    if (n.head) {
                      n.head.time = v;
                    }
                    if (n.flags & 512) {
                      F[0] = v & 255;
                      F[1] = v >>> 8 & 255;
                      F[2] = v >>> 16 & 255;
                      F[3] = v >>> 24 & 255;
                      n.check = o(n.check, F, 4, 0);
                    }
                    k = v = 0;
                    n.mode = 4;
                  case 4:
                    while (k < 16) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    if (n.head) {
                      n.head.xflags = v & 255;
                      n.head.os = v >> 8;
                    }
                    if (n.flags & 512) {
                      F[0] = v & 255;
                      F[1] = v >>> 8 & 255;
                      n.check = o(n.check, F, 2, 0);
                    }
                    k = v = 0;
                    n.mode = 5;
                  case 5:
                    if (n.flags & 1024) {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      n.length = v;
                      if (n.head) {
                        n.head.extra_len = v;
                      }
                      if (n.flags & 512) {
                        F[0] = v & 255;
                        F[1] = v >>> 8 & 255;
                        n.check = o(n.check, F, 2, 0);
                      }
                      k = v = 0;
                    } else if (n.head) {
                      n.head.extra = null;
                    }
                    n.mode = 6;
                  case 6:
                    if (n.flags & 1024 && ((x = m < (x = n.length) ? m : x) && (n.head && (R = n.head.extra_len - n.length, n.head.extra ||= new Array(n.head.extra_len), r.arraySet(n.head.extra, d, f, x, R)), n.flags & 512 && (n.check = o(n.check, d, x, f)), m -= x, f += x, n.length -= x), n.length)) {
                      break e;
                    }
                    n.length = 0;
                    n.mode = 7;
                  case 7:
                    if (n.flags & 2048) {
                      if (m === 0) {
                        break e;
                      }
                      for (x = 0; R = d[f + x++], n.head && R && n.length < 65536 && (n.head.name += String.fromCharCode(R)), R && x < m;);
                      if (n.flags & 512) {
                        n.check = o(n.check, d, x, f);
                      }
                      m -= x;
                      f += x;
                      if (R) {
                        break e;
                      }
                    } else if (n.head) {
                      n.head.name = null;
                    }
                    n.length = 0;
                    n.mode = 8;
                  case 8:
                    if (n.flags & 4096) {
                      if (m === 0) {
                        break e;
                      }
                      for (x = 0; R = d[f + x++], n.head && R && n.length < 65536 && (n.head.comment += String.fromCharCode(R)), R && x < m;);
                      if (n.flags & 512) {
                        n.check = o(n.check, d, x, f);
                      }
                      m -= x;
                      f += x;
                      if (R) {
                        break e;
                      }
                    } else if (n.head) {
                      n.head.comment = null;
                    }
                    n.mode = 9;
                  case 9:
                    if (n.flags & 512) {
                      while (k < 16) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      if (v !== (n.check & 65535)) {
                        e.msg = "header crc mismatch";
                        n.mode = 30;
                        break;
                      }
                      k = v = 0;
                    }
                    if (n.head) {
                      n.head.hcrc = n.flags >> 9 & 1;
                      n.head.done = true;
                    }
                    e.adler = n.check = 0;
                    n.mode = 12;
                    break;
                  case 10:
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    e.adler = n.check = c(v);
                    k = v = 0;
                    n.mode = 11;
                  case 11:
                    if (n.havedict === 0) {
                      e.next_out = h;
                      e.avail_out = y;
                      e.next_in = f;
                      e.avail_in = m;
                      n.hold = v;
                      n.bits = k;
                      return 2;
                    }
                    e.adler = n.check = 1;
                    n.mode = 12;
                  case 12:
                    if (t === 5 || t === 6) {
                      break e;
                    }
                  case 13:
                    if (n.last) {
                      v >>>= k & 7;
                      k -= k & 7;
                      n.mode = 27;
                    } else {
                      while (k < 3) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      n.last = v & 1;
                      --k;
                      switch ((v >>>= 1) & 3) {
                        case 0:
                          n.mode = 14;
                          break;
                        case 1:
                          var N = M = undefined;
                          var M = n;
                          if (g) {
                            p = new r.Buf32(512);
                            b = new r.Buf32(32);
                            N = 0;
                            while (N < 144) {
                              M.lens[N++] = 8;
                            }
                            while (N < 256) {
                              M.lens[N++] = 9;
                            }
                            while (N < 280) {
                              M.lens[N++] = 7;
                            }
                            while (N < 288) {
                              M.lens[N++] = 8;
                            }
                            s(1, M.lens, 0, 288, p, 0, M.work, {
                              bits: 9
                            });
                            N = 0;
                            while (N < 32) {
                              M.lens[N++] = 5;
                            }
                            s(2, M.lens, 0, 32, b, 0, M.work, {
                              bits: 5
                            });
                            g = false;
                          }
                          M.lencode = p;
                          M.lenbits = 9;
                          M.distcode = b;
                          M.distbits = 5;
                          n.mode = 20;
                          if (t !== 6) {
                            break;
                          }
                          v >>>= 2;
                          k -= 2;
                          break e;
                        case 2:
                          n.mode = 17;
                          break;
                        case 3:
                          e.msg = "invalid block type";
                          n.mode = 30;
                      }
                      v >>>= 2;
                      k -= 2;
                    }
                    break;
                  case 14:
                    v >>>= k & 7;
                    k -= k & 7;
                    while (k < 32) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    if ((v & 65535) != (v >>> 16 ^ 65535)) {
                      e.msg = "invalid stored block lengths";
                      n.mode = 30;
                      break;
                    }
                    n.length = v & 65535;
                    k = v = 0;
                    n.mode = 15;
                    if (t === 6) {
                      break e;
                    }
                  case 15:
                    n.mode = 16;
                  case 16:
                    if (x = n.length) {
                      if ((x = y < (x = m < x ? m : x) ? y : x) === 0) {
                        break e;
                      }
                      r.arraySet(u, d, f, x, h);
                      m -= x;
                      f += x;
                      y -= x;
                      h += x;
                      n.length -= x;
                    } else {
                      n.mode = 12;
                    }
                    break;
                  case 17:
                    while (k < 14) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    n.nlen = 257 + (v & 31);
                    v >>>= 5;
                    k -= 5;
                    n.ndist = 1 + (v & 31);
                    v >>>= 5;
                    k -= 5;
                    n.ncode = 4 + (v & 15);
                    v >>>= 4;
                    k -= 4;
                    if (n.nlen > 286 || n.ndist > 30) {
                      e.msg = "too many length or distance symbols";
                      n.mode = 30;
                      break;
                    }
                    n.have = 0;
                    n.mode = 18;
                  case 18:
                    while (n.have < n.ncode) {
                      while (k < 3) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      n.lens[H[n.have++]] = v & 7;
                      v >>>= 3;
                      k -= 3;
                    }
                    while (n.have < 19) {
                      n.lens[H[n.have++]] = 0;
                    }
                    n.lencode = n.lendyn;
                    n.lenbits = 7;
                    D = {
                      bits: n.lenbits
                    };
                    O = s(0, n.lens, 0, 19, n.lencode, 0, n.work, D);
                    n.lenbits = D.bits;
                    if (O) {
                      e.msg = "invalid code lengths set";
                      n.mode = 30;
                      break;
                    }
                    n.have = 0;
                    n.mode = 19;
                  case 19:
                    while (n.have < n.nlen + n.ndist) {
                      while (U = (z = n.lencode[v & (1 << n.lenbits) - 1]) >>> 16 & 255, C = z & 65535, !((B = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      if (C < 16) {
                        v >>>= B;
                        k -= B;
                        n.lens[n.have++] = C;
                      } else {
                        if (C === 16) {
                          for (I = B + 2; k < I;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            v += d[f++] << k;
                            k += 8;
                          }
                          v >>>= B;
                          k -= B;
                          if (n.have === 0) {
                            e.msg = "invalid bit length repeat";
                            n.mode = 30;
                            break;
                          }
                          R = n.lens[n.have - 1];
                          x = 3 + (v & 3);
                          v >>>= 2;
                          k -= 2;
                        } else if (C === 17) {
                          for (I = B + 3; k < I;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            v += d[f++] << k;
                            k += 8;
                          }
                          R = 0;
                          x = 3 + ((v >>>= B) & 7);
                          v >>>= 3;
                          k = k - B - 3;
                        } else {
                          for (I = B + 7; k < I;) {
                            if (m === 0) {
                              break e;
                            }
                            m--;
                            v += d[f++] << k;
                            k += 8;
                          }
                          R = 0;
                          x = 11 + ((v >>>= B) & 127);
                          v >>>= 7;
                          k = k - B - 7;
                        }
                        if (n.have + x > n.nlen + n.ndist) {
                          e.msg = "invalid bit length repeat";
                          n.mode = 30;
                          break;
                        }
                        while (x--) {
                          n.lens[n.have++] = R;
                        }
                      }
                    }
                    if (n.mode === 30) {
                      break;
                    }
                    if (n.lens[256] === 0) {
                      e.msg = "invalid code -- missing end-of-block";
                      n.mode = 30;
                      break;
                    }
                    n.lenbits = 9;
                    D = {
                      bits: n.lenbits
                    };
                    O = s(1, n.lens, 0, n.nlen, n.lencode, 0, n.work, D);
                    n.lenbits = D.bits;
                    if (O) {
                      e.msg = "invalid literal/lengths set";
                      n.mode = 30;
                      break;
                    }
                    n.distbits = 6;
                    n.distcode = n.distdyn;
                    D = {
                      bits: n.distbits
                    };
                    O = s(2, n.lens, n.nlen, n.ndist, n.distcode, 0, n.work, D);
                    n.distbits = D.bits;
                    if (O) {
                      e.msg = "invalid distances set";
                      n.mode = 30;
                      break;
                    }
                    n.mode = 20;
                    if (t === 6) {
                      break e;
                    }
                  case 20:
                    n.mode = 21;
                  case 21:
                    if (m >= 6 && y >= 258) {
                      e.next_out = h;
                      e.avail_out = y;
                      e.next_in = f;
                      e.avail_in = m;
                      n.hold = v;
                      n.bits = k;
                      i(e, S);
                      h = e.next_out;
                      u = e.output;
                      y = e.avail_out;
                      f = e.next_in;
                      d = e.input;
                      m = e.avail_in;
                      v = n.hold;
                      k = n.bits;
                      if (n.mode === 12) {
                        n.back = -1;
                      }
                      break;
                    }
                    for (n.back = 0; U = (z = n.lencode[v & (1 << n.lenbits) - 1]) >>> 16 & 255, C = z & 65535, !((B = z >>> 24) <= k);) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    if (U && !(U & 240)) {
                      P = B;
                      T = U;
                      L = C;
                      while (U = (z = n.lencode[L + ((v & (1 << P + T) - 1) >> P)]) >>> 16 & 255, C = z & 65535, !(P + (B = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      v >>>= P;
                      k -= P;
                      n.back += P;
                    }
                    v >>>= B;
                    k -= B;
                    n.back += B;
                    n.length = C;
                    if (U === 0) {
                      n.mode = 26;
                      break;
                    }
                    if (U & 32) {
                      n.back = -1;
                      n.mode = 12;
                      break;
                    }
                    if (U & 64) {
                      e.msg = "invalid literal/length code";
                      n.mode = 30;
                      break;
                    }
                    n.extra = U & 15;
                    n.mode = 22;
                  case 22:
                    if (n.extra) {
                      for (I = n.extra; k < I;) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      n.length += v & (1 << n.extra) - 1;
                      v >>>= n.extra;
                      k -= n.extra;
                      n.back += n.extra;
                    }
                    n.was = n.length;
                    n.mode = 23;
                  case 23:
                    while (U = (z = n.distcode[v & (1 << n.distbits) - 1]) >>> 16 & 255, C = z & 65535, !((B = z >>> 24) <= k)) {
                      if (m === 0) {
                        break e;
                      }
                      m--;
                      v += d[f++] << k;
                      k += 8;
                    }
                    if (!(U & 240)) {
                      P = B;
                      T = U;
                      L = C;
                      while (U = (z = n.distcode[L + ((v & (1 << P + T) - 1) >> P)]) >>> 16 & 255, C = z & 65535, !(P + (B = z >>> 24) <= k)) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      v >>>= P;
                      k -= P;
                      n.back += P;
                    }
                    v >>>= B;
                    k -= B;
                    n.back += B;
                    if (U & 64) {
                      e.msg = "invalid distance code";
                      n.mode = 30;
                      break;
                    }
                    n.offset = C;
                    n.extra = U & 15;
                    n.mode = 24;
                  case 24:
                    if (n.extra) {
                      for (I = n.extra; k < I;) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      n.offset += v & (1 << n.extra) - 1;
                      v >>>= n.extra;
                      k -= n.extra;
                      n.back += n.extra;
                    }
                    if (n.offset > n.dmax) {
                      e.msg = "invalid distance too far back";
                      n.mode = 30;
                      break;
                    }
                    n.mode = 25;
                  case 25:
                    if (y === 0) {
                      break e;
                    }
                    if (n.offset > (x = S - y)) {
                      if ((x = n.offset - x) > n.whave && n.sane) {
                        e.msg = "invalid distance too far back";
                        n.mode = 30;
                        break;
                      }
                      E = x > n.wnext ? (x -= n.wnext, n.wsize - x) : n.wnext - x;
                      if (x > n.length) {
                        x = n.length;
                      }
                      A = n.window;
                    } else {
                      A = u;
                      E = h - n.offset;
                      x = n.length;
                    }
                    y -= x = y < x ? y : x;
                    n.length -= x;
                    while (u[h++] = A[E++], --x);
                    if (n.length === 0) {
                      n.mode = 21;
                    }
                    break;
                  case 26:
                    if (y === 0) {
                      break e;
                    }
                    u[h++] = n.length;
                    y--;
                    n.mode = 21;
                    break;
                  case 27:
                    if (n.wrap) {
                      while (k < 32) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v |= d[f++] << k;
                        k += 8;
                      }
                      S -= y;
                      e.total_out += S;
                      n.total += S;
                      if (S) {
                        e.adler = n.check = (n.flags ? o : a)(n.check, u, S, h - S);
                      }
                      S = y;
                      if ((n.flags ? v : c(v)) !== n.check) {
                        e.msg = "incorrect data check";
                        n.mode = 30;
                        break;
                      }
                      k = v = 0;
                    }
                    n.mode = 28;
                  case 28:
                    if (n.wrap && n.flags) {
                      while (k < 32) {
                        if (m === 0) {
                          break e;
                        }
                        m--;
                        v += d[f++] << k;
                        k += 8;
                      }
                      if (v !== (n.total & -1)) {
                        e.msg = "incorrect length check";
                        n.mode = 30;
                        break;
                      }
                      k = v = 0;
                    }
                    n.mode = 29;
                  case 29:
                    O = 1;
                    break e;
                  case 30:
                    O = -3;
                    break e;
                  case 31:
                    return -4;
                  default:
                    return l;
                }
              }
              e.next_out = h;
              e.avail_out = y;
              e.next_in = f;
              e.avail_in = m;
              n.hold = v;
              n.bits = k;
              if ((n.wsize || S !== e.avail_out && n.mode < 30 && (n.mode < 27 || t !== 4)) && w(e, e.output, e.next_out, S - e.avail_out)) {
                n.mode = 31;
                return -4;
              } else {
                _ -= e.avail_in;
                S -= e.avail_out;
                e.total_in += _;
                e.total_out += S;
                n.total += S;
                if (n.wrap && S) {
                  e.adler = n.check = (n.flags ? o : a)(n.check, u, S, e.next_out - S);
                }
                e.data_type = n.bits + (n.last ? 64 : 0) + (n.mode === 12 ? 128 : 0) + (n.mode === 20 || n.mode === 15 ? 256 : 0);
                if ((_ == 0 && S === 0 || t === 4) && O === 0) {
                  return -5;
                } else {
                  return O;
                }
              }
            };
            n.inflateEnd = function (e) {
              if (e && e.state) {
                e.state.window &&= null;
                e.state = null;
                return 0;
              } else {
                return l;
              }
            };
            n.inflateGetHeader = function (e, t) {
              if (e && e.state && (e = e.state).wrap & 2) {
                (e.head = t).done = false;
                return 0;
              } else {
                return l;
              }
            };
            n.inflateSetDictionary = function (e, t) {
              var n;
              var r = t.length;
              if (!e || !e.state || (n = e.state).wrap !== 0 && n.mode !== 11) {
                return l;
              } else if (n.mode === 11 && a(1, t, r, 0) !== n.check) {
                return -3;
              } else if (w(e, t, r, r)) {
                n.mode = 31;
                return -4;
              } else {
                n.havedict = 1;
                return 0;
              }
            };
            n.inflateInfo = "pako inflate (from Nodeca project)";
          },
          "zlib/constants.js": function (e, t, n) {
            "use strict";

            t.exports = {
              Z_NO_FLUSH: 0,
              Z_PARTIAL_FLUSH: 1,
              Z_SYNC_FLUSH: 2,
              Z_FULL_FLUSH: 3,
              Z_FINISH: 4,
              Z_BLOCK: 5,
              Z_TREES: 6,
              Z_OK: 0,
              Z_STREAM_END: 1,
              Z_NEED_DICT: 2,
              Z_ERRNO: -1,
              Z_STREAM_ERROR: -2,
              Z_DATA_ERROR: -3,
              Z_BUF_ERROR: -5,
              Z_NO_COMPRESSION: 0,
              Z_BEST_SPEED: 1,
              Z_BEST_COMPRESSION: 9,
              Z_DEFAULT_COMPRESSION: -1,
              Z_FILTERED: 1,
              Z_HUFFMAN_ONLY: 2,
              Z_RLE: 3,
              Z_FIXED: 4,
              Z_DEFAULT_STRATEGY: 0,
              Z_BINARY: 0,
              Z_TEXT: 1,
              Z_UNKNOWN: 2,
              Z_DEFLATED: 8
            };
          },
          "zlib/messages.js": function (e, t, n) {
            "use strict";

            t.exports = {
              2: "need dictionary",
              1: "stream end",
              0: "",
              "-1": "file error",
              "-2": "stream error",
              "-3": "data error",
              "-4": "insufficient memory",
              "-5": "buffer error",
              "-6": "incompatible version"
            };
          },
          "zlib/zstream.js": function (e, t, n) {
            "use strict";

            t.exports = function () {
              this.input = null;
              this.next_in = 0;
              this.avail_in = 0;
              this.total_in = 0;
              this.output = null;
              this.next_out = 0;
              this.avail_out = 0;
              this.total_out = 0;
              this.msg = "";
              this.state = null;
              this.data_type = 2;
              this.adler = 0;
            };
          },
          "zlib/gzheader.js": function (e, t, n) {
            "use strict";

            t.exports = function () {
              this.text = 0;
              this.time = 0;
              this.xflags = 0;
              this.os = 0;
              this.extra = null;
              this.extra_len = 0;
              this.name = "";
              this.comment = "";
              this.hcrc = 0;
              this.done = false;
            };
          },
          "zlib/adler32.js": function (e, t, n) {
            "use strict";

            t.exports = function (e, t, n, r) {
              var a = e & 65535;
              var o = e >>> 16 & 65535;
              var i = 0;
              for (; n !== 0;) {
                for (n -= i = n > 2000 ? 2000 : n; o = o + (a = a + t[r++] | 0) | 0, --i;);
                a %= 65521;
                o %= 65521;
              }
              return a | o << 16;
            };
          },
          "zlib/crc32.js": function (e, t, n) {
            "use strict";

            var r = function () {
              var e = [];
              for (var t = 0; t < 256; t++) {
                var n = t;
                for (var r = 0; r < 8; r++) {
                  n = n & 1 ? n >>> 1 ^ -306674912 : n >>> 1;
                }
                e[t] = n;
              }
              return e;
            }();
            t.exports = function (e, t, n, a) {
              var o = r;
              var i = a + n;
              e ^= -1;
              for (var s = a; s < i; s++) {
                e = e >>> 8 ^ o[(e ^ t[s]) & 255];
              }
              return e ^ -1;
            };
          },
          "zlib/inffast.js": function (e, t, n) {
            "use strict";

            t.exports = function (e, t) {
              var n;
              var r;
              var a;
              var o;
              var i;
              var s;
              var l = e.state;
              var c = e.next_in;
              var d = e.input;
              var u = c + (e.avail_in - 5);
              var f = e.next_out;
              var h = e.output;
              var m = f - (t - e.avail_out);
              var p = f + (e.avail_out - 257);
              var b = l.dmax;
              var g = l.wsize;
              var w = l.whave;
              var y = l.wnext;
              var v = l.window;
              var k = l.hold;
              var _ = l.bits;
              var S = l.lencode;
              var x = l.distcode;
              var E = (1 << l.lenbits) - 1;
              var A = (1 << l.distbits) - 1;
              e: do {
                if (_ < 15) {
                  k += d[c++] << _;
                  _ += 8;
                  k += d[c++] << _;
                  _ += 8;
                }
                n = S[k & E];
                while (true) {
                  k >>>= r = n >>> 24;
                  _ -= r;
                  if ((r = n >>> 16 & 255) == 0) {
                    h[f++] = n & 65535;
                  } else {
                    if (!(r & 16)) {
                      if (!(r & 64)) {
                        n = S[(n & 65535) + (k & (1 << r) - 1)];
                        continue;
                      }
                      if (r & 32) {
                        l.mode = 12;
                        break e;
                      }
                      e.msg = "invalid literal/length code";
                      l.mode = 30;
                      break e;
                    }
                    a = n & 65535;
                    if (r &= 15) {
                      if (_ < r) {
                        k += d[c++] << _;
                        _ += 8;
                      }
                      a += k & (1 << r) - 1;
                      k >>>= r;
                      _ -= r;
                    }
                    if (_ < 15) {
                      k += d[c++] << _;
                      _ += 8;
                      k += d[c++] << _;
                      _ += 8;
                    }
                    n = x[k & A];
                    while (true) {
                      k >>>= r = n >>> 24;
                      _ -= r;
                      if (!((r = n >>> 16 & 255) & 16)) {
                        if (!(r & 64)) {
                          n = x[(n & 65535) + (k & (1 << r) - 1)];
                          continue;
                        }
                        e.msg = "invalid distance code";
                        l.mode = 30;
                        break e;
                      }
                      o = n & 65535;
                      if (_ < (r &= 15)) {
                        k += d[c++] << _;
                        if ((_ += 8) < r) {
                          k += d[c++] << _;
                          _ += 8;
                        }
                      }
                      if (b < (o += k & (1 << r) - 1)) {
                        e.msg = "invalid distance too far back";
                        l.mode = 30;
                        break e;
                      }
                      k >>>= r;
                      _ -= r;
                      if ((r = f - m) < o) {
                        if (w < (r = o - r) && l.sane) {
                          e.msg = "invalid distance too far back";
                          l.mode = 30;
                          break e;
                        }
                        s = v;
                        if ((i = 0) === y) {
                          i += g - r;
                          if (r < a) {
                            for (a -= r; h[f++] = v[i++], --r;);
                            i = f - o;
                            s = h;
                          }
                        } else if (y < r) {
                          i += g + y - r;
                          if ((r -= y) < a) {
                            for (a -= r; h[f++] = v[i++], --r;);
                            i = 0;
                            if (y < a) {
                              for (a -= r = y; h[f++] = v[i++], --r;);
                              i = f - o;
                              s = h;
                            }
                          }
                        } else {
                          i += y - r;
                          if (r < a) {
                            for (a -= r; h[f++] = v[i++], --r;);
                            i = f - o;
                            s = h;
                          }
                        }
                        while (a > 2) {
                          h[f++] = s[i++];
                          h[f++] = s[i++];
                          h[f++] = s[i++];
                          a -= 3;
                        }
                        if (a) {
                          h[f++] = s[i++];
                          if (a > 1) {
                            h[f++] = s[i++];
                          }
                        }
                      } else {
                        for (i = f - o; h[f++] = h[i++], h[f++] = h[i++], h[f++] = h[i++], (a -= 3) > 2;);
                        if (a) {
                          h[f++] = h[i++];
                          if (a > 1) {
                            h[f++] = h[i++];
                          }
                        }
                      }
                      break;
                    }
                  }
                  break;
                }
              } while (c < u && f < p);
              k &= (1 << (_ -= (a = _ >> 3) << 3)) - 1;
              e.next_in = c -= a;
              e.next_out = f;
              e.avail_in = c < u ? u - c + 5 : 5 - (c - u);
              e.avail_out = f < p ? p - f + 257 : 257 - (f - p);
              l.hold = k;
              l.bits = _;
            };
          },
          "zlib/inftrees.js": function (e, t, n) {
            "use strict";

            var r = e("../utils/common");
            var a = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0];
            var o = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78];
            var i = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0];
            var s = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
            t.exports = function (e, t, n, l, c, d, u, f) {
              var h;
              var m;
              var p;
              var b;
              var g;
              var w;
              var y;
              var v;
              var k;
              var _ = f.bits;
              var S = 0;
              var x = 0;
              var E = 0;
              var A = 0;
              var B = 0;
              var U = 0;
              var C = 0;
              var P = 0;
              var T = 0;
              var L = 0;
              var R = null;
              var O = 0;
              var D = new r.Buf16(16);
              var I = new r.Buf16(16);
              var z = null;
              var F = 0;
              for (S = 0; S <= 15; S++) {
                D[S] = 0;
              }
              for (x = 0; x < l; x++) {
                D[t[n + x]]++;
              }
              B = _;
              A = 15;
              for (; A >= 1 && D[A] === 0; A--);
              if (A < B) {
                B = A;
              }
              if (A === 0) {
                c[d++] = 20971520;
                c[d++] = 20971520;
                f.bits = 1;
              } else {
                for (E = 1; E < A && D[E] === 0; E++);
                if (B < E) {
                  B = E;
                }
                S = P = 1;
                for (; S <= 15; S++) {
                  if ((P = (P <<= 1) - D[S]) < 0) {
                    return -1;
                  }
                }
                if (P > 0 && (e === 0 || A !== 1)) {
                  return -1;
                }
                I[1] = 0;
                S = 1;
                for (; S < 15; S++) {
                  I[S + 1] = I[S] + D[S];
                }
                for (x = 0; x < l; x++) {
                  if (t[n + x] !== 0) {
                    u[I[t[n + x]]++] = x;
                  }
                }
                w = e === 0 ? (R = z = u, 19) : e === 1 ? (R = a, O -= 257, z = o, F -= 257, 256) : (R = i, z = s, -1);
                S = E;
                g = d;
                C = x = L = 0;
                p = -1;
                b = (T = 1 << (U = B)) - 1;
                if (e === 1 && T > 852 || e === 2 && T > 592) {
                  return 1;
                }
                while (true) {
                  k = u[x] < w ? (v = 0, u[x]) : u[x] > w ? (v = z[F + u[x]], R[O + u[x]]) : (v = 96, 0);
                  h = 1 << (y = S - C);
                  E = m = 1 << U;
                  while (c[g + (L >> C) + (m -= h)] = y << 24 | v << 16 | k, m !== 0);
                  for (h = 1 << S - 1; L & h;) {
                    h >>= 1;
                  }
                  L = h !== 0 ? (L & h - 1) + h : 0;
                  x++;
                  if (--D[S] == 0) {
                    if (S === A) {
                      break;
                    }
                    S = t[n + u[x]];
                  }
                  if (B < S && (L & b) !== p) {
                    g += E;
                    P = 1 << (U = S - (C = C === 0 ? B : C));
                    while (U + C < A && !((P -= D[U + C]) <= 0)) {
                      U++;
                      P <<= 1;
                    }
                    T += 1 << U;
                    if (e === 1 && T > 852 || e === 2 && T > 592) {
                      return 1;
                    }
                    c[p = L & b] = B << 24 | U << 16 | g - d;
                  }
                }
                if (L !== 0) {
                  c[g + L] = S - C << 24 | 4194304;
                }
                f.bits = B;
              }
              return 0;
            };
          }
        };
        for (t in n) {
          n[t].folder = t.substring(0, t.lastIndexOf("/") + 1);
        }
        function r(e) {
          var t = [];
          if (e = e.split("/").every(function (e) {
            if (e == "..") {
              return t.pop();
            } else {
              return e == "." || e == "" || t.push(e);
            }
          }) ? t.join("/") : null) {
            return n[e] || n[e + ".js"] || n[e + "/index.js"];
          } else {
            return null;
          }
        }
        function a(e, t) {
          if (e) {
            return r(e.folder + "node_modules/" + t) || a(e.parent, t);
          } else {
            return null;
          }
        }
        return function e(t, n) {
          var o = n.match(/^\//) ? null : t ? n.match(/^\.\.?\//) ? r(t.folder + n) : a(t, n) : r(n);
          if (o) {
            if (!o.exports) {
              o.parent = t;
              o(e.bind(null, o), o, o.exports = {});
            }
            return o.exports;
          }
          throw "module not found: " + n;
        }(null, e);
      },
      decompress: function (e) {
        this.exports ||= this.require("inflate.js");
        try {
          return this.exports.inflate(e);
        } catch (e) {}
      },
      hasUnityMarker: function (e) {
        return e.length >= 3 && e[0] === 31 && e[1] === 139 && e[2] === 8;
      }
    },
    br: {
      hasUnityMarker: function (e) {
        var t = "UnityWeb Compressed Content (brotli)";
        if (!e.length) {
          return false;
        }
        var n = e[0] & 1 ? e[0] & 14 ? 4 : 7 : 1;
        var r = e[0] & (1 << n) - 1;
        var a = 1 + (Math.log(35) / Math.log(2) >> 3);
        commentOffset = 1 + n + 2 + 1 + 2 + (a << 3) + 7 >> 3;
        if (r == 17 || commentOffset > e.length) {
          return false;
        }
        for (var o = r + (6 + (a << 4) + 2240 << n), i = 0; i < commentOffset; i++, o >>>= 8) {
          if (e[i] != (o & 255)) {
            return false;
          }
        }
        return String.fromCharCode.apply(null, e.subarray(commentOffset, commentOffset + 36)) == t;
      }
    }
  };
  function P(e) {
    E(e);
    var t = s.cacheControl(s[e]);
    var n = s.companyName && s.productName ? s.cachedFetch : s.fetchWithProgress;
    var r = s[e];
    var a = /file:\/\//.exec(r) ? "same-origin" : undefined;
    return n(s[e], {
      method: "GET",
      companyName: s.companyName,
      productName: s.productName,
      productVersion: s.productVersion,
      control: t,
      mode: a,
      onProgress: function (t) {
        E(e, t);
      }
    }).then(function (t) {
      if (!t.ok) {
        throw new Error("HTTP " + t.status + " " + t.statusText);
      }
      n = t.parsedBody;
      r = s[e];
      return new Promise(function (e, t) {
        try {
          for (var a in C) {
            var o;
            var i;
            var s;
            let l = C[a];
            if (C[a].hasUnityMarker(n)) {
              if (r) {
                console.log("You can reduce startup time if you configure your web server to add \"Content-Encoding: " + a + "\" response header when serving \"" + r + "\" file.");
              }
              if (!(o = C[a]).worker) {
                i = URL.createObjectURL(new Blob(["this.require = ", o.require.toString(), "; this.decompress = ", o.decompress.toString(), "; this.onmessage = ", function (e) {
                  e = {
                    id: e.data.id,
                    decompressed: this.decompress(e.data.compressed)
                  };
                  postMessage(e, e.decompressed ? [e.decompressed.buffer] : []);
                }.toString(), "; postMessage({ ready: true });"], {
                  type: "application/javascript"
                }));
                o.worker = new Worker(i);
                o.worker.onmessage = function (e) {
                  if (e.data.ready) {
                    URL.revokeObjectURL(i);
                  } else {
                    var t = this.callbacks[e.data.id];
                    if (t) {
                      delete this.callbacks[e.data.id];
                      t(e.data.decompressed);
                    }
                  }
                };
                o.worker.onerror = function (e) {
                  e.preventDefault();
                  URL.revokeObjectURL(i);
                  var t = this.callbacks;
                  this.callbacks = {};
                  this.terminate();
                  l.worker = null;
                  Object.values(t).forEach(function (e) {
                    e(null);
                  });
                };
                o.worker.callbacks = {};
                o.worker.nextCallbackId = 0;
              }
              s = o.worker.nextCallbackId++;
              o.worker.callbacks[s] = function (n) {
                if (n && n.byteLength) {
                  e(n);
                } else {
                  t(new Error("Could not decompress the " + a + " asset"));
                }
              };
              o.worker.postMessage({
                id: s,
                compressed: n
              }, [n.buffer]);
              return;
            }
          }
          e(n);
        } catch (e) {
          t(e);
        }
      });
      var n;
      var r;
    }).catch(function (e) {
      throw new Error("Failed to download " + r + ": " + (e?.message || e), {
        cause: e
      });
    });
  }
  var T = "ss-paged-bundles-v1";
  var L = "https://objectstorage.uk-london-1.oraclecloud.com/n/lrrntbkpcfy3/b/silksong-assets/o/StreamingAssets";
  function R(e) {
    if (!L || !e) {
      return null;
    }
    try {
      var t = new URL(e, self.location.href);
      var n = t.pathname.indexOf("/StreamingAssets/");
      if (n < 0) {
        return null;
      }
      var r = L.replace(/\/+$/, "") + t.pathname.slice(n + 16);
      if (r !== e) {
        return r;
      } else {
        return null;
      }
    } catch (e) {
      return null;
    }
  }
  function O(e) {
    return e && e.byteLength >= 8 && e[0] === 85 && e[1] === 110 && e[2] === 105 && e[3] === 116 && e[4] === 121 && e[5] === 70 && e[6] === 83 && e[7] === 0;
  }
  async function D(e, t) {
    if (!e || !(e.size >= 32)) {
      return false;
    }
    if (t > 0 && e.size !== t) {
      return false;
    }
    try {
      var n = function (e) {
        if (!O(e) || e.byteLength < 32) {
          return 0;
        }
        var t = 12;
        for (var n = 0; n < 2; n++) {
          while (t < e.byteLength && e[t] !== 0) {
            t++;
          }
          if (t >= e.byteLength) {
            return 0;
          }
          t++;
        }
        if (t + 8 > e.byteLength) {
          return 0;
        }
        var r = ((e[t] << 24 | e[t + 1] << 16 | e[t + 2] << 8 | e[t + 3]) >>> 0) * 4294967296 + ((e[t + 4] << 24 | e[t + 5] << 16 | e[t + 6] << 8 | e[t + 7]) >>> 0);
        if (Number.isSafeInteger(r) && r >= 32) {
          return r;
        } else {
          return 0;
        }
      }(new Uint8Array(await e.slice(0, Math.min(96, e.size)).arrayBuffer()));
      if (!n || e.size !== n) {
        return false;
      }
      var r = await e.slice(e.size - 16, e.size).arrayBuffer();
      return Boolean(r && r.byteLength === 16);
    } catch (e) {
      return false;
    }
  }
  async function I(e, t, n, r) {
    if (typeof URL == "undefined" || typeof URL.createObjectURL != "function") {
      return null;
    }
    try {
      var a = typeof window != "undefined" && window.__ssAssetHost || typeof globalThis != "undefined" && globalThis.__ssAssetHost || null;
      var o = Boolean(r);
      var i = false;
      var s = [e];
      var l = R(e) || (a && a.candidateUrls ? (a.candidateUrls(e).find(function (e) {
        return e.tier === "oci";
      }) || {}).url : null);
      try {
        var c = new URL(e, self.location.href);
        i = c.origin !== self.location.origin;
        var d = c.pathname.indexOf("/StreamingAssets/");
        if (i && d >= 0) {
          var u = new URL(c.pathname.slice(d), self.location.origin).href;
          if (u !== e && s.indexOf(u) < 0) {
            s.push(u);
          }
        }
        if (l && s.indexOf(l) < 0) {
          s.push(l);
        }
      } catch (e) {}
      var f = Boolean(typeof caches != "undefined" && caches && typeof caches.open == "function");
      if (f && !r) {
        try {
          var h = await caches.open("ss-offline-content-v1");
          for (var m = 0; m < s.length; m++) {
            var p = s[m];
            var b = await h.matchAll(p, {
              ignoreSearch: true,
              ignoreVary: true
            });
            for (var g = b.length - 1; g >= 0; g--) {
              var w = b[g];
              if (w && w.status === 200 && w.headers.get("X-SS-Offline-Verified") === "sha256-v1") {
                var y = Number(w.headers.get("X-SS-Offline-Bytes") || 0);
                if (t > 0 && y > 0 && y !== t) {
                  await h.delete(w.url || p).catch(function () {});
                } else {
                  var v = await w.blob();
                  if (await D(v, t)) {
                    caches.open(T).then(function (t) {
                      return t.delete(e);
                    }).catch(function () {});
                    if (typeof n == "function") {
                      n({
                        type: "load",
                        loaded: v.size,
                        total: v.size,
                        lengthComputable: true
                      });
                    }
                    return {
                      blob: v,
                      source: "offline-cache"
                    };
                  }
                  await h.delete(w.url || p).catch(function () {});
                  o = true;
                }
              }
            }
          }
        } catch (e) {}
      }
      var k = null;
      if (f) {
        try {
          k = await caches.open(T);
          if (r) {
            await k.delete(e).catch(function () {});
          } else {
            for (var _ = 0; _ < s.length; _++) {
              var S = s[_];
              var x = await k.match(S, {
                ignoreVary: true
              });
              if (x && x.status === 200) {
                var E = Number(x.headers.get("Content-Length") || 0);
                var A = await x.blob();
                if ((!(E > 0) || A.size === E) && (await D(A, t))) {
                  if (typeof n == "function") {
                    n({
                      type: "load",
                      loaded: A.size,
                      total: A.size,
                      lengthComputable: true
                    });
                  }
                  return {
                    blob: A,
                    source: "paged-cache"
                  };
                }
                await k.delete(S).catch(function () {});
                o = true;
              }
            }
          }
        } catch (e) {
          k = null;
        }
      }
      var B = Boolean(l && a && a.isPreferringFallback());
      var U = B ? l : e;
      var C = B;
      for (var P = l ? 4 : 3, L = 0; L < P; L++) {
        try {
          if (L > 0) {
            await new Promise(function (e) {
              setTimeout(e, L === 1 ? 300 : 1000);
            });
          }
          var O;
          var I = Boolean(r || o || L > 0);
          O = i || U !== e ? I ? {
            mode: "cors",
            credentials: "omit",
            cache: "reload",
            redirect: "follow"
          } : {
            mode: "cors",
            credentials: "omit",
            redirect: "follow"
          } : I ? {
            credentials: "same-origin",
            cache: "reload",
            headers: {
              "X-SS-Offline-Bypass": "1"
            }
          } : {
            credentials: "same-origin"
          };
          var z = await fetch(U, O);
          var F = a && typeof a.isBlockedOrInvalidResponse == "function" ? a.isBlockedOrInvalidResponse(z, U) : z && z.ok ? null : "http_" + (z ? z.status : 0);
          if (F) {
            try {
              if (z && z.body && !z.body.locked) {
                await z.body.cancel();
              }
            } catch (e) {}
            throw new Error("Blocked/HTTP " + F);
          }
          var H = Number(z.headers.get("Content-Length") || t || 0);
          var N = null;
          if (k) {
            try {
              var M = z;
              if (z.body && typeof TransformStream == "function" && typeof n == "function") {
                var W = 0;
                var j = 0;
                var Z = new TransformStream({
                  transform: function (e, t) {
                    W += e ? e.byteLength : 0;
                    var r = performance.now();
                    if (r - j >= 80 || H > 0 && W >= H) {
                      j = r;
                      try {
                        n({
                          type: "progress",
                          loaded: W,
                          total: H || W,
                          lengthComputable: H > 0
                        });
                      } catch (e) {}
                    }
                    t.enqueue(e);
                  }
                });
                var G = new Headers();
                G.set("Content-Type", "application/octet-stream");
                if (H > 0) {
                  G.set("Content-Length", String(H));
                }
                M = new Response(z.body.pipeThrough(Z), {
                  status: 200,
                  headers: G
                });
              }
              await k.put(e, M);
              var q = await k.match(e, {
                ignoreVary: true
              });
              if (q) {
                N = await q.blob();
              }
            } catch (t) {
              try {
                await k.delete(e);
              } catch (e) {}
              k = null;
              throw t;
            }
          } else {
            var V = [];
            var K = 0;
            var Y = 0;
            if (z.body && typeof z.body.getReader == "function") {
              var X = z.body.getReader();
              for (;;) {
                var $ = await X.read();
                if ($.done) {
                  break;
                }
                if ($.value && $.value.byteLength) {
                  V.push($.value);
                  K += $.value.byteLength;
                  var Q = performance.now();
                  if (typeof n == "function" && (Q - Y >= 80 || H > 0 && K >= H)) {
                    Y = Q;
                    try {
                      n({
                        type: "progress",
                        loaded: K,
                        total: H || K,
                        lengthComputable: H > 0
                      });
                    } catch (e) {}
                  }
                }
              }
              N = new Blob(V, {
                type: "application/octet-stream"
              });
              V = null;
            } else {
              N = await z.blob();
            }
          }
          if (!N || H > 0 && N.size !== H || !(await D(N, t))) {
            if (k) {
              await k.delete(e).catch(function () {});
            }
            if (!C && l) {
              C = true;
              U = l;
              if (a) {
                a.markPrimaryFailed("bundle_invalid_header");
              }
            }
            continue;
          }
          if (U === l && a) {
            a.markTierSuccess("oci", U);
          } else if (a) {
            a.markTierSuccess("primary", U);
          }
          if (typeof n == "function") {
            n({
              type: "load",
              loaded: N.size,
              total: N.size,
              lengthComputable: true
            });
          }
          return {
            blob: N,
            source: k ? I ? "paged-cache-healed" : "paged-cache-fresh" : "memory-blob-fallback"
          };
        } catch (t) {
          if (k) {
            await k.delete(e).catch(function () {});
          }
          if (!C && l) {
            C = true;
            U = l;
            if (a) {
              a.markPrimaryFailed("bundle_blob_" + String(t && t.message || "err"));
            }
            try {
              if (typeof sessionStorage != "undefined") {
                sessionStorage.setItem("ss_asset_host_fb", "1");
              }
            } catch (e) {}
          }
        }
      }
      return null;
    } catch (e) {
      return null;
    }
  }
  try {
    (typeof window != "undefined" ? window : globalThis).__ssResolveBundleBlob = I;
  } catch (_) {}
  function z() {
    var e = performance.now();
    var t = Promise.all([P("frameworkUrl").then(function (e) {
      var t = URL.createObjectURL(new Blob([e], {
        type: "application/javascript"
      }));
      return new Promise(function (e, n) {
        var r = document.createElement("script");
        r.src = t;
        r.onload = function () {
          URL.revokeObjectURL(t);
          if (typeof unityFramework == "function") {
            var r = unityFramework;
            unityFramework = null;
            e(r);
          } else {
            n(new Error("Invalid Unity framework: " + s.frameworkUrl));
          }
        };
        r.onerror = function () {
          URL.revokeObjectURL(t);
          n(new Error("Failed to load Unity framework: " + s.frameworkUrl));
        };
        document.body.appendChild(r);
        s.deinitializers.push(function () {
          document.body.removeChild(r);
        });
      });
    }), P("codeUrl")]).then(function (t) {
      if (!x) {
        s.wasmBinary = t[1];
        t[0](s);
        s.codeDownloadTimeEnd = performance.now() - e;
      }
    });
    var n = performance.now();
    var a = P("dataUrl");
    a.catch(s.startupErrorHandler);
    s.sceneArchiveUrl = new URL("aa/WebGL/packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle", s.streamingAssetsUrl.replace(/\/?$/, "/")).href;
    s.preRun.push(function () {
      var e;
      var t;
      var n;
      var a;
      (e = s, t = function () {
        return P("sceneArchiveUrl");
      }, n = "ss-full-scene-archive", a = 506548830, e.addRunDependency(n), e.__ssSceneArchiveStatus = {
        state: "loading"
      }, async function () {
        if (typeof e.FS_createPagedBlobFile == "function" && e.sceneArchiveUrl) {
          try {
            E("sceneArchiveUrl");
            var r = await I(e.sceneArchiveUrl, a, function (e) {
              E("sceneArchiveUrl", e);
            });
            if (r && r.blob) {
              e.FS_createPath("/", "ss-area-cache", true, true);
              var o = e.FS_createPagedBlobFile("/ss-area-cache", "hornet-scenes.bundle", r.blob, true, false);
              if (o && O(o.header)) {
                e.__ssSceneArchiveStatus = {
                  state: "ready",
                  bytes: 0,
                  diskBytes: r.blob.size,
                  storage: "paged-disk-blob",
                  source: r.source
                };
                e.removeRunDependency(n);
                return;
              }
            }
          } catch (e) {}
        }
        var i = await Promise.resolve().then(t);
        if (!(i instanceof Uint8Array) || i.byteLength !== a) {
          throw new Error("The full scene archive download is incomplete.");
        }
        if (!O(i)) {
          throw new Error("The scene archive has an invalid header.");
        }
        e.FS_createPath("/", "ss-area-cache", true, true);
        e.FS_createDataFile("/ss-area-cache", "hornet-scenes.bundle", i, true, false, true);
        e.__ssSceneArchiveStatus = {
          state: "ready",
          bytes: i.byteLength,
          diskBytes: i.byteLength,
          storage: "file-backed"
        };
        e.removeRunDependency(n);
      }().catch(function (t) {
        e.__ssSceneArchiveStatus = {
          state: "failed"
        };
        throw t;
      })).catch(function (e) {
        var t = "Failed to prepare the scene archive: " + e.message;
        if (s.startupErrorHandler) {
          s.startupErrorHandler(t);
        } else {
          r(t, "error");
        }
      });
    });
    s.preRun.push(function () {
      s.addRunDependency("dataUrl");
      a.then(function (e) {
        var t = new TextDecoder("utf-8");
        var r = 0;
        function a() {
          var t = (e[r] | e[r + 1] << 8 | e[r + 2] << 16 | e[r + 3] << 24) >>> 0;
          r += 4;
          return t;
        }
        function o(t) {
          if (C.gzip.hasUnityMarker(e)) {
            throw t + ". Failed to parse binary data file, because it is still gzip-compressed and should have been uncompressed by the browser. Web server has likely provided gzip-compressed data without specifying the HTTP Response Header \"Content-Encoding: gzip\" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.";
          }
          if (C.br.hasUnityMarker(e)) {
            throw t + ". Failed to parse binary data file, because it is still brotli-compressed and should have been uncompressed by the browser. Web server has likely provided brotli-compressed data without specifying the HTTP Response Header \"Content-Encoding: br\" with it to instruct the browser to decompress it. Please verify your web server hosting configuration.";
          }
          throw t;
        }
        var i = "UnityWebData1.0\0";
        var l = t.decode(e.subarray(0, 16));
        if (l != i) {
          o("Unknown data format (id=\"" + l + "\")");
        }
        r += 16;
        var c = a();
        for ((c < r || c > e.length) && o("Invalid binary data file header!"); r < c;) {
          if (r + 12 > c) {
            o("Incomplete binary data file entry!");
          }
          var d = a();
          var u = a();
          if (d < c || d + u > e.length) {
            o("Invalid binary data file size! (offset=" + d + ", size=" + u + ", file length=" + e.length + ")");
          }
          var f = a();
          if (r + f > c) {
            o("Invalid binary data file path name! (pos=" + r + ", length=" + f + ", file length=" + e.length + ")");
          }
          var h = t.decode(e.subarray(r, r + f));
          r += f;
          for (var m = 0, p = h.indexOf("/", m) + 1; p > 0; m = p, p = h.indexOf("/", m) + 1) {
            s.FS_createPath(h.substring(0, m), h.substring(m, p - 1), true, true);
          }
          s.FS_createDataFile(h, null, e.slice(d, d + u), true, true, true);
        }
        e = null;
        for (var b in C) {
          if (C[b] && C[b].worker && Object.keys(C[b].worker.callbacks || {}).length === 0) {
            C[b].worker.terminate();
            C[b].worker = null;
          }
        }
        s.removeRunDependency("dataUrl");
        s.dataUrlLoadEndTime = performance.now() - n;
      }).catch(s.startupErrorHandler);
    });
    return t;
  }
  return new Promise(function (e, t) {
    var r;
    function a(e) {
      if (!x) {
        x = true;
        t(e);
      }
    }
    if (s.SystemInfo.hasWebGL) {
      if (s.SystemInfo.hasWebGL == 1) {
        r = "Your browser does not support graphics API \"WebGL 2\" which is required for this content.";
        if (s.SystemInfo.browser == "Safari" && parseInt(s.SystemInfo.browserVersion) < 15) {
          if (s.SystemInfo.mobile || navigator.maxTouchPoints > 1) {
            r += "\nUpgrade to iOS 15 or later.";
          } else {
            r += "\nUpgrade to Safari 15 or later.";
          }
        }
        t(r);
      } else if (s.SystemInfo.hasWasm) {
        s.startupErrorHandler = a;
        n(0);
        s.postRun.push(function () {
          n(1);
          s.WebPlayer.WaitForInitialization().then(function () {
            if (!x) {
              delete s.startupErrorHandler;
              e(_);
              s.pageStartupTime = performance.now();
            }
          }).catch(a);
        });
        Promise.resolve().then(function () {
          return navigator.gpu?.requestAdapter();
        }).then(function (e) {
          s.SystemInfo.hasWebGPU = Boolean(e);
        }, function (e) {
          s.SystemInfo.hasWebGPU = false;
          console.warn("[Unity] WebGPU adapter check failed:", e);
        }).then(z).catch(a);
      } else {
        t("Your browser does not support WebAssembly.");
      }
    } else {
      t("Your browser does not support WebGL.");
    }
  });
}
(function () {
  var _0x487122 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x3f8ff9 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x487122 || _0x3f8ff9.indexOf(_0x487122) === -1) {}
})();
(function (_0x44b4e6, _0x497a54) {
  const _0x32274e = _0x497a54(_0x44b4e6);
  if (typeof module === "object" && module.exports) {
    module.exports = _0x32274e;
  }
  if (_0x44b4e6 && typeof _0x44b4e6 === "object") {
    _0x44b4e6.OomQuit2ReleaseHarness851 = _0x32274e;
    _0x44b4e6.createOomQuit2ReleaseHarness851 = _0x32274e.createOomQuit2ReleaseHarness851;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (_0x9a61c) {
  'use strict';

  const _0x101e7c = Object.freeze({
    QUIT_TO_MENU_MOVE_NEXT: 61519,
    RETURN_TO_MAIN_MENU_MOVE_NEXT: 53156,
    GM_UNLOAD_SCENE: 52716,
    ADDRESSABLES_UNLOAD_SCENE_ASYNC: 30934,
    ADDRESSABLES_ON_SCENE_UNLOADED: 138294,
    RESOURCE_MANAGER_REMOVE_OP_CACHE: 162441,
    RESOURCE_MANAGER_RELEASE: 162445,
    ASYNC_OP_HANDLE_RELEASE: 162895,
    ADDRESSABLES_IMPL_RELEASE: 138328,
    ASSET_BUNDLE_PROVIDER_PROVIDE: 162698,
    ASSET_BUNDLE_PROVIDER_RELEASE: 162700,
    ASSET_BUNDLE_PROVIDER_RELEASE_B0: 162706,
    ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD: 162683,
    ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE: 162684,
    ASSET_BUNDLE_RESOURCE_UNLOAD: 162685,
    LOCATION_GET_INTERNAL_ID_A: 162831,
    LOCATION_GET_INTERNAL_ID_B: 138586
  });
  const _0x4d5740 = Object.freeze({
    COROUTINE_STATE: 8,
    COROUTINE_CURRENT: 12,
    COROUTINE_THIS: 16,
    GM_SCENE_NAME: 20,
    GM_NEXT_SCENE_NAME: 28,
    GM_SCENE_LOAD: 284,
    GM_LAST_SCENE_LOAD: 384,
    SCENE_LOAD_INFO_PTR: 8,
    SCENE_LOAD_INFO_SCENE_NAME: 12,
    SCENE_LOAD_OP_HANDLE: 12,
    SCENE_LOAD_OP_INTERNAL_OP: 12,
    SCENE_LOAD_OP_VERSION_OR_TARGET_NAME: 16,
    SCENE_LOAD_OP_LOCATION_NAME_OR_VERSION: 20,
    INTERNAL_OP_RESULT: 32,
    INTERNAL_OP_REF_COUNT_OR_VERSION: 36,
    ASSET_BUNDLE_RESOURCE_BUNDLE: 8,
    ASSET_BUNDLE_RESOURCE_REQUEST_OP: 12,
    ASSET_BUNDLE_RESOURCE_LOAD_HANDLE: 32,
    RESOURCE_LOCATION_INTERNAL_ID: 12,
    RESOURCE_LOCATION_PROVIDER_ID: 16,
    RESOURCE_LOCATION_PRIMARY_KEY: 24,
    IL2CPP_STRING_LENGTH: 8,
    IL2CPP_STRING_CHARS: 12
  });
  const _0x520682 = Object.freeze(["packed-core_assets_all", "packed-foundations_assets_all", "packed-localisation_assets_all", "packed-ui_assets_all", "packed-shaders_unitybuiltinshaders", "packed-materials_assets_all", "packed-fonts_assets_all", "packed-audio-master_assets_all", "packed-audio-sfx_assets_all", "packed-audio-voices_assets_all", "packed-audio-hornetvoices_assets_all", "packed-audio-hornetmusic_assets_all", "packed-audio-atmos_assets_all", "packed-audio-music_assets_all", "packed-audio-ui_assets_all", "packed-audio-soundoptions_assets_all", "packed-audio-musicoptions_assets_all", "packed-audio-vibrationfiles_assets_all", "unitydefaultresources_assets_all"]);
  const _0x4dd0ef = Object.freeze(["packed-scenes-menu_title_", "packed-scenes-quit_to_menu_", "scenes_scenes_scenes/menu_title", "scenes_scenes_scenes/quit_to_menu"]);
  const _0x1bc73b = Object.freeze(["packed-animations-belltownhouseanim_assets_all_1e8d4e735b275f12537f0aa3ae7c9ff8.bundle", "packed-animations-clockworkdancersanim_assets_all_c3d6f32dc6421dfedbfd5d644d1dc36d.bundle", "packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf5d644d1dc36d.bundle", "packed-animations-fleagamedodgeplat_assets_all_3e9e89f39031abc9057ddf528291c722.bundle", "packed-animations-hornetstrungupanim_assets_all_c6e684363608e2c9a1e5bad1734435ca.bundle", "packed-animations-join_ring_animator_assets_all_6dc1b31454a73c287f124bf397cbb98c.bundle", "packed-animations-lantern_glow_019_assets_all_cee6af70e5e2b51e9f719ee4c9c88533.bundle", "packed-animations-lavahaze(1)_assets_all_f8726fb95e3781a387648029b1c00c94.bundle", "packed-animations-npc_assets_all_a4fa06d517093202691ef61fdc5379bb.bundle", "packed-animations-slabcloaksceneanim_assets_all_c7ecc4fedd0e7666ab38f88e6f89a479.bundle", "packed-animations-strumstringanim_assets_all_5c781f6fceaca2b9f0d90c64f73555fe.bundle", "packed-animations-weaverwebshotsceneanim_assets_all_5f0d6609c413da1742b8a5399f4f0720.bundle", "packed-audio-atmoscues_assets_all_555a6d36d8c2af7076dbd02bf0a2eeda.bundle", "packed-audio-audioplayeractor2dnoreverb_assets_all_28e5be14762a99c85fe808b6c0cea41c.bundle", "packed-audio-audioplayeractordistantv3_assets_all_4c6e86839cca8cea61601652e5d19596.bundle", "packed-audio-audioplayeractorinfiniterange_assets_all_ddf4622b7f42780a24712bbd2fe13e2e.bundle", "packed-audio-audioplayergreyroot_assets_all_05d77bd6f3d5dd6b193a606439b6633d.bundle", "packed-audio-cinematics_assets_all_0e913cdd2d9e2cc715f27d82f5cc397a.bundle", "packed-audio-diegeticmusic_assets_all_416c70b5bbfc903ea065c4914a1f0d94.bundle", "packed-cinematics_assets_all_5ec2ac5cfb98b69438cb91f6e253bbbc.bundle", "packed-pieces_assets_all_1266ff9ae9e61f5a30431fe007d76c01.bundle", "packed-scenes-hornet_scenes_all_c907e217c56bc36e9412cc713b6511b0.bundle", "packed-sprites-anticring_assets_all_18a78b9f68eca3c989a850b1fece1cbb.bundle", "packed-sprites-masks_assets_all_ee221219d3e5897142ba21b5be0ab368.bundle", "packed-tilemapdata_assets_all_ed498d76f233cf7607e0dc3487cf1745.bundle"]);
  function _0x421804(_0x5bf4d9) {
    return _0x5bf4d9 >>> 0;
  }
  function _0x43a66b(_0x42eae2) {
    return "0x" + (_0x42eae2 >>> 0).toString(16).padStart(8, "0");
  }
  function _0x5c068b(_0xf77ca3, _0x42204a, _0x153d39) {
    if (!_0xf77ca3 || !_0xf77ca3.buffer || _0xf77ca3.buffer.detached || typeof _0xf77ca3.byteLength !== "number") {
      return false;
    }
    const _0x666df1 = _0x42204a >>> 0;
    if (_0x666df1 === 0) {
      return false;
    }
    const _0x1be32e = _0x153d39 >>> 0;
    return _0x666df1 + _0x1be32e <= _0xf77ca3.byteLength;
  }
  function _0x39209f(_0x5e0709, _0x2fadca) {
    const _0x26b80f = _0x2fadca >>> 0;
    if (!_0x5c068b(_0x5e0709, _0x26b80f, 4)) {
      return 0;
    }
    return _0x5e0709.getUint32(_0x26b80f, true) >>> 0;
  }
  function _0x22ac59(_0x13bed3, _0x3a835d) {
    const _0x34aac4 = _0x3a835d >>> 0;
    if (!_0x5c068b(_0x13bed3, _0x34aac4, 4)) {
      return 0;
    }
    return _0x13bed3.getInt32(_0x34aac4, true) | 0;
  }
  function _0x3c6fb1(_0x1a9119, _0x42cfb4, _0x482fbe) {
    const _0x52c71b = _0x42cfb4 >>> 0;
    if (!_0x5c068b(_0x1a9119, _0x52c71b, 4)) {
      return false;
    }
    _0x1a9119.setUint32(_0x52c71b, _0x482fbe >>> 0, true);
    return true;
  }
  function _0x57afe9(_0x19e9fa, _0x2cc950, _0x18e551) {
    const _0x1edd0c = _0x2cc950 >>> 0;
    if (!_0x5c068b(_0x19e9fa, _0x1edd0c, 4)) {
      return false;
    }
    _0x19e9fa.setInt32(_0x1edd0c, _0x18e551 | 0, true);
    return true;
  }
  function _0x4f8579(_0x583902, _0x15e8f3, _0x226112 = 1024) {
    const _0x3bc2e1 = _0x15e8f3 >>> 0;
    if (!_0x583902 || _0x3bc2e1 === 0) {
      return null;
    }
    if (!_0x5c068b(_0x583902, _0x3bc2e1, _0x4d5740.IL2CPP_STRING_CHARS)) {
      return null;
    }
    const _0x3b133f = _0x583902.getInt32(_0x3bc2e1 + _0x4d5740.IL2CPP_STRING_LENGTH >>> 0, true);
    if (_0x3b133f <= 0 || _0x3b133f > _0x226112) {
      return null;
    }
    const _0x213f66 = _0x3bc2e1 + _0x4d5740.IL2CPP_STRING_CHARS >>> 0;
    const _0x31c601 = _0x3b133f * 2 >>> 0;
    if (!_0x5c068b(_0x583902, _0x213f66, _0x31c601)) {
      return null;
    }
    const _0x1d39fc = new Array(_0x3b133f);
    for (let _0x1acea6 = 0; _0x1acea6 < _0x3b133f; _0x1acea6++) {
      const _0x10a035 = _0x583902.getUint16(_0x213f66 + _0x1acea6 * 2 >>> 0, true);
      if (_0x10a035 === 0) {
        return null;
      }
      _0x1d39fc[_0x1acea6] = _0x10a035;
    }
    return String.fromCharCode.apply(null, _0x1d39fc);
  }
  function _0x5409ea(_0x28fe9e, _0x4080df) {
    if (!_0x28fe9e || typeof _0x28fe9e !== "string") {
      return "gameplay";
    }
    const _0x55506f = _0x28fe9e.toLowerCase();
    for (let _0xdd93f2 = 0; _0xdd93f2 < _0x4dd0ef.length; _0xdd93f2++) {
      if (_0x55506f.includes(_0x4dd0ef[_0xdd93f2])) {
        return "menu";
      }
    }
    for (let _0x4248c7 = 0; _0x4248c7 < _0x520682.length; _0x4248c7++) {
      if (_0x55506f.includes(_0x520682[_0x4248c7])) {
        return "core";
      }
    }
    if (Array.isArray(_0x4080df)) {
      for (let _0x45a9 = 0; _0x45a9 < _0x4080df.length; _0x45a9++) {
        const _0x2bede4 = String(_0x4080df[_0x45a9] || "").toLowerCase();
        if (_0x2bede4 && _0x55506f.includes(_0x2bede4)) {
          return "core";
        }
      }
    }
    for (let _0x527c38 = 0; _0x527c38 < _0x1bc73b.length; _0x527c38++) {
      const _0x50115c = _0x1bc73b[_0x527c38].toLowerCase().replace(/\.bundle$/, "");
      if (_0x55506f.includes(_0x50115c)) {
        return "gameplay";
      }
    }
    if (_0x55506f.includes("packed-") || _0x55506f.includes("unitybuiltinassets") || _0x55506f.includes("monoscripts") || _0x55506f.includes("unitydefaultresources") || _0x55506f.startsWith("loc_0x")) {
      return "core";
    }
    return "gameplay";
  }
  const _0xd629bb = Object.freeze({
    i32: 127,
    i64: 126,
    f32: 125,
    f64: 124
  });
  function _0x290d29(_0x2c1c50) {
    const _0x4936bc = [];
    let _0x137a62 = _0x2c1c50 >>> 0;
    do {
      let _0x1a596d = _0x137a62 & 127;
      _0x137a62 >>>= 7;
      if (_0x137a62 !== 0) {
        _0x1a596d |= 128;
      }
      _0x4936bc.push(_0x1a596d);
    } while (_0x137a62 !== 0);
    return _0x4936bc;
  }
  function _0x10d016(_0x4e688c, _0x50d815 = ["i32", "i32"], _0x355dd1 = ["i32"]) {
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: _0x50d815,
          results: _0x355dd1
        }, _0x4e688c);
      } catch (_0x1b47bb) {}
    }
    if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
      return _0x4e688c;
    }
    const _0x319f7b = _0x50d815.map(_0x363ca0 => _0xd629bb[_0x363ca0] || 127);
    const _0x45bd9c = _0x355dd1.map(_0x90e6af => _0xd629bb[_0x90e6af] || 127);
    const _0x42f1ea = [1, 96, ..._0x290d29(_0x319f7b.length), ..._0x319f7b, ..._0x290d29(_0x45bd9c.length), ..._0x45bd9c];
    const _0x3995d3 = [1, 1, 101, 1, 102, 0, 0];
    const _0x5c770e = [1, 0];
    const _0x4a0e12 = [1, 1, 119, 0, 1];
    const _0x4a274c = [0];
    for (let _0x2f53aa = 0; _0x2f53aa < _0x319f7b.length; _0x2f53aa++) {
      _0x4a274c.push(32, ..._0x290d29(_0x2f53aa));
    }
    _0x4a274c.push(16, 0, 11);
    const _0x25b981 = [1, ..._0x290d29(_0x4a274c.length), ..._0x4a274c];
    function _0x41c4b2(_0x4c6501, _0x212873) {
      return [_0x4c6501, ..._0x290d29(_0x212873.length), ..._0x212873];
    }
    const _0x4e4f72 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, ..._0x41c4b2(1, _0x42f1ea), ..._0x41c4b2(2, _0x3995d3), ..._0x41c4b2(3, _0x5c770e), ..._0x41c4b2(7, _0x4a0e12), ..._0x41c4b2(10, _0x25b981)]);
    const _0x548bd3 = new WebAssembly.Module(_0x4e4f72);
    const _0x5a4fe4 = new WebAssembly.Instance(_0x548bd3, {
      e: {
        f: _0x4e688c
      }
    });
    return _0x5a4fe4.exports.w;
  }
  function _0x13c981(_0x5ee89b, _0x21feda) {
    const _0x45e29b = _0x421804(_0x21feda);
    if (!_0x5ee89b || _0x45e29b === 0 || !_0x5c068b(_0x5ee89b, _0x45e29b, 24)) {
      return {
        sceneLoadPtr: _0x45e29b,
        sceneLoadHex: _0x43a66b(_0x45e29b),
        exists: false,
        targetSceneName: null,
        sceneNameStrPtr: 0,
        handleAddr: 0,
        m_InternalOp: 0,
        m_InternalOpHex: _0x43a66b(0),
        m_Version: 0,
        m_ReferenceCount: 0,
        isValid: false
      };
    }
    const _0xece79e = _0x39209f(_0x5ee89b, _0x45e29b + _0x4d5740.SCENE_LOAD_INFO_PTR >>> 0);
    let _0x55e370 = 0;
    let _0x4f2b1b = null;
    if (_0xece79e !== 0 && _0x5c068b(_0x5ee89b, _0xece79e, 16)) {
      const _0x33f281 = _0x39209f(_0x5ee89b, _0xece79e + _0x4d5740.SCENE_LOAD_INFO_SCENE_NAME >>> 0);
      const _0x4ad3d3 = _0x4f8579(_0x5ee89b, _0x33f281);
      if (_0x4ad3d3) {
        _0x55e370 = _0x33f281;
        _0x4f2b1b = _0x4ad3d3;
      }
    }
    const _0x3e6b2e = _0x39209f(_0x5ee89b, _0x45e29b + 16 >>> 0);
    const _0x3d5977 = _0x4f8579(_0x5ee89b, _0x3e6b2e);
    const _0x3eefb9 = _0x39209f(_0x5ee89b, _0x45e29b + 20 >>> 0);
    const _0x204b72 = _0x4f8579(_0x5ee89b, _0x3eefb9);
    let _0xcbb15a = 0;
    if (_0x3d5977) {
      if (!_0x4f2b1b) {
        _0x4f2b1b = _0x3d5977;
        _0x55e370 = _0x3e6b2e;
      }
      _0xcbb15a = _0x22ac59(_0x5ee89b, _0x45e29b + 20 >>> 0);
    } else {
      _0xcbb15a = _0x22ac59(_0x5ee89b, _0x45e29b + 16 >>> 0);
      if (!_0x4f2b1b && _0x204b72) {
        _0x4f2b1b = _0x204b72;
        _0x55e370 = _0x3eefb9;
      }
    }
    const _0x229f1b = _0x45e29b + _0x4d5740.SCENE_LOAD_OP_HANDLE >>> 0;
    const _0x34899a = _0x39209f(_0x5ee89b, _0x45e29b + _0x4d5740.SCENE_LOAD_OP_INTERNAL_OP >>> 0);
    let _0x3cf9 = 0;
    if (_0x34899a !== 0 && _0x5c068b(_0x5ee89b, _0x34899a, 44)) {
      _0x3cf9 = _0x22ac59(_0x5ee89b, _0x34899a + _0x4d5740.INTERNAL_OP_REF_COUNT_OR_VERSION >>> 0);
    }
    const _0x305c78 = _0x45e29b >= 1048576 && Boolean(_0x4f2b1b) && _0x34899a !== 0 && _0x3cf9 > 0;
    return {
      sceneLoadPtr: _0x45e29b,
      sceneLoadHex: _0x43a66b(_0x45e29b),
      exists: true,
      sceneLoadInfoPtr: _0xece79e,
      targetSceneName: _0x4f2b1b,
      sceneNameStrPtr: _0x55e370,
      handleAddr: _0x229f1b,
      m_InternalOp: _0x34899a,
      m_InternalOpHex: _0x43a66b(_0x34899a),
      m_Version: _0xcbb15a,
      m_ReferenceCount: _0x3cf9,
      isValid: _0x305c78
    };
  }
  function _0xa6ee31(_0x4ec4aa, _0xaca49d) {
    const _0x230b79 = _0x421804(_0xaca49d);
    if (!_0x4ec4aa || _0x230b79 === 0 || !_0x5c068b(_0x4ec4aa, _0x230b79, 388)) {
      return {
        gmPtr: _0x230b79,
        gmHex: _0x43a66b(_0x230b79),
        exists: false,
        sceneName: null,
        nextSceneName: null,
        sceneLoadPtr: 0,
        lastSceneLoadPtr: 0,
        sceneLoad: _0x13c981(_0x4ec4aa, 0),
        lastSceneLoad: _0x13c981(_0x4ec4aa, 0)
      };
    }
    const _0x29d00c = _0x39209f(_0x4ec4aa, _0x230b79 + _0x4d5740.GM_SCENE_NAME >>> 0);
    const _0x5b1da7 = _0x39209f(_0x4ec4aa, _0x230b79 + _0x4d5740.GM_NEXT_SCENE_NAME >>> 0);
    const _0x3dfca1 = _0x39209f(_0x4ec4aa, _0x230b79 + _0x4d5740.GM_SCENE_LOAD >>> 0);
    const _0x2cb176 = _0x39209f(_0x4ec4aa, _0x230b79 + _0x4d5740.GM_LAST_SCENE_LOAD >>> 0);
    return {
      gmPtr: _0x230b79,
      gmHex: _0x43a66b(_0x230b79),
      exists: true,
      sceneName: _0x4f8579(_0x4ec4aa, _0x29d00c),
      nextSceneName: _0x4f8579(_0x4ec4aa, _0x5b1da7),
      sceneLoadPtr: _0x3dfca1,
      lastSceneLoadPtr: _0x2cb176,
      sceneLoad: _0x13c981(_0x4ec4aa, _0x3dfca1),
      lastSceneLoad: _0x13c981(_0x4ec4aa, _0x2cb176)
    };
  }
  function _0x4f01f3(_0xe31f4b, _0x238e7e, _0x3d69be) {
    const _0x1557c3 = _0x421804(_0x238e7e);
    if (_0x1557c3 === 0) {
      return null;
    }
    if (_0x3d69be && _0x3d69be.has(_0x1557c3)) {
      return _0x3d69be.get(_0x1557c3);
    }
    if (!_0xe31f4b || !_0x5c068b(_0xe31f4b, _0x1557c3, 16)) {
      return null;
    }
    const _0x4d1c5e = _0x39209f(_0xe31f4b, _0x1557c3 + _0x4d5740.RESOURCE_LOCATION_INTERNAL_ID >>> 0);
    const _0x2bfffa = _0x4f8579(_0xe31f4b, _0x4d1c5e);
    if (_0x2bfffa) {
      if (_0x3d69be) {
        _0x3d69be.set(_0x1557c3, _0x2bfffa);
      }
      return _0x2bfffa;
    }
    const _0x197b57 = _0x39209f(_0xe31f4b, _0x1557c3 + _0x4d5740.RESOURCE_LOCATION_PRIMARY_KEY >>> 0);
    const _0x393955 = _0x4f8579(_0xe31f4b, _0x197b57);
    if (_0x393955) {
      if (_0x3d69be) {
        _0x3d69be.set(_0x1557c3, _0x393955);
      }
      return _0x393955;
    }
    return null;
  }
  function _0x3f5c8c(_0x1429ab, _0x18b45a) {
    const _0x2cffb8 = _0x421804(_0x18b45a);
    if (!_0x1429ab || _0x2cffb8 === 0 || !_0x5c068b(_0x1429ab, _0x2cffb8, 16)) {
      return {
        assetObjPtr: _0x2cffb8,
        assetObjHex: _0x43a66b(_0x2cffb8),
        exists: false,
        m_AssetBundle: 0,
        m_RequestOperation: 0
      };
    }
    return {
      assetObjPtr: _0x2cffb8,
      assetObjHex: _0x43a66b(_0x2cffb8),
      exists: true,
      m_AssetBundle: _0x39209f(_0x1429ab, _0x2cffb8 + _0x4d5740.ASSET_BUNDLE_RESOURCE_BUNDLE >>> 0),
      m_RequestOperation: _0x39209f(_0x1429ab, _0x2cffb8 + _0x4d5740.ASSET_BUNDLE_RESOURCE_REQUEST_OP >>> 0)
    };
  }
  function _0x1314ca(_0x494e96 = {}) {
    let _0x5652b0 = _0x494e96.mode === "repair" ? "repair" : "observe";
    let _0x5cdc31 = _0x494e96.enableGuardA !== false;
    const _0x44f0c9 = _0x494e96.enableGuardB !== false;
    const _0x2003b6 = typeof _0x494e96.guardBMinCycle === "number" ? _0x494e96.guardBMinCycle : 2;
    const _0x1bb07b = Array.isArray(_0x494e96.extraCorePatterns) ? _0x494e96.extraCorePatterns.slice() : [];
    let _0x25701a = null;
    let _0x49574f = null;
    function _0x3124fb() {
      if (typeof _0x494e96.getDataView === "function") {
        const _0x47934a = _0x494e96.getDataView();
        if (_0x47934a && _0x47934a.buffer && !_0x47934a.buffer.detached) {
          return _0x47934a;
        }
      }
      if (_0x494e96.memory && _0x494e96.memory.buffer instanceof ArrayBuffer && !_0x494e96.memory.buffer.detached) {
        if (_0x25701a !== _0x494e96.memory.buffer) {
          _0x25701a = _0x494e96.memory.buffer;
          _0x49574f = new DataView(_0x25701a);
        }
        return _0x49574f;
      }
      const _0xe0c4e5 = _0x9a61c || {};
      const _0x15e437 = _0x494e96.Module || _0xe0c4e5.Module || _0xe0c4e5.unityInstance?.Module;
      const _0x151926 = _0x15e437?.asm?.Kk?.buffer || _0x15e437?.asm?.il?.buffer || _0x15e437?.HEAPU8?.buffer || _0x15e437?.wasmMemory?.buffer || _0x15e437?.asm?.memory?.buffer || null;
      if (_0x151926 instanceof ArrayBuffer && !_0x151926.detached) {
        if (_0x25701a !== _0x151926) {
          _0x25701a = _0x151926;
          _0x49574f = new DataView(_0x151926);
        }
        return _0x49574f;
      }
      return null;
    }
    function _0xc5131a() {
      if (typeof _0x494e96.getTable === "function") {
        return _0x494e96.getTable();
      }
      if (_0x494e96.table) {
        return _0x494e96.table;
      }
      const _0x51e9f5 = _0x9a61c || {};
      const _0x33148c = _0x494e96.Module || _0x51e9f5.Module || _0x51e9f5.unityInstance?.Module;
      return _0x33148c?.asm?.kl || _0x33148c?.wasmTable || null;
    }
    const _0x3760a6 = new Map();
    let _0x5ec8ed = false;
    let _0x258e55 = _0x421804(_0x494e96.initialGmPtr || 0);
    let _0x581cf0 = 0;
    let _0x582a92 = null;
    const _0x33f1fe = [];
    const _0x425022 = new Map();
    const _0x5c9c61 = new Map();
    const _0x5366e8 = new Set();
    const _0x459b34 = new Set();
    const _0x225efe = [];
    const _0x2d5703 = [];
    const _0x3d542f = [];
    const _0x20b7c2 = 256;
    let _0xf51639 = 0;
    const _0x2c59d7 = [];
    const _0x83c480 = [];
    let _0x5cac8c = false;
    let _0x4a0700 = false;
    let _0x3c3206 = 0;
    let _0x23a092 = 0;
    let _0x432101 = 0;
    const _0x54d7fe = new Map();
    function _0x326082(_0x2891dc, _0x16f6f1) {
      const _0x9bc020 = _0x2891dc.cycleIndex;
      _0x2891dc.modeAtStart = _0x5652b0;
      _0x2891dc.triggerSource = _0x16f6f1;
      _0x2891dc.gmPtr = _0x258e55;
      _0x2891dc.gmHex = _0x43a66b(_0x258e55);
      _0x2891dc.returnToMainMenuStates = [];
      _0x2891dc.quitToMenuStates = [];
      _0x2891dc.gmSnapshots = [];
      _0x2891dc.onSceneUnloadedCount = 0;
      _0x2891dc.nativeProviderReleases = 0;
      _0x2891dc.guardBProviderReleases = 0;
      _0x2891dc.totalProviderReleases = 0;
      _0x2891dc.gameplayBundlesReleased = 0;
      _0x2891dc.menuBundlesReleased = 0;
      _0x2891dc.coreBundlesReleased = 0;
      _0x2891dc.resourceUnloads = 0;
      _0x2891dc.guardATriggered = false;
      _0x2891dc.guardAUnloadedSceneLoads = [];
      _0x2891dc.guardBTriggered = false;
      _0x2891dc.guardBDrainedBundles = [];
      _0x2891dc.releasedBundleNames = [];
      _0x2891dc.bundleAfterNonZeroCount = 0;
      _0x2891dc.quitToMenuFinished = false;
      const _0x54aa18 = _0x9bc020 + ":";
      for (const _0x32d995 of Array.from(_0x459b34)) {
        if (_0x32d995.startsWith(_0x54aa18)) {
          _0x459b34.delete(_0x32d995);
        }
      }
      for (const _0x50bc4c of Array.from(_0x5366e8)) {
        if (_0x50bc4c.startsWith(_0x54aa18)) {
          _0x5366e8.delete(_0x50bc4c);
        }
      }
      for (let _0x22a2ab = _0x225efe.length - 1; _0x22a2ab >= 0; _0x22a2ab--) {
        if (_0x225efe[_0x22a2ab].cycleIndex === _0x9bc020) {
          _0x225efe.splice(_0x22a2ab, 1);
        }
      }
      for (let _0x51f475 = _0x2d5703.length - 1; _0x51f475 >= 0; _0x51f475--) {
        if (_0x2d5703[_0x51f475].cycleIndex === _0x9bc020) {
          _0x2d5703.splice(_0x51f475, 1);
        }
      }
      for (let _0x1ddb76 = _0x3d542f.length - 1; _0x1ddb76 >= 0; _0x1ddb76--) {
        if (_0x3d542f[_0x1ddb76].cycleIndex === _0x9bc020) {
          _0x3d542f.splice(_0x1ddb76, 1);
        }
      }
    }
    function _0x4d0d41(_0x1f9b2b) {
      if (!_0x582a92) {
        _0x581cf0 += 1;
        _0x582a92 = {
          cycleIndex: _0x581cf0,
          label: "Quit-" + _0x581cf0,
          modeAtStart: _0x5652b0,
          triggerSource: _0x1f9b2b,
          gmPtr: _0x258e55,
          gmHex: _0x43a66b(_0x258e55),
          returnToMainMenuStates: [],
          quitToMenuStates: [],
          gmSnapshots: [],
          onSceneUnloadedCount: 0,
          nativeProviderReleases: 0,
          guardBProviderReleases: 0,
          totalProviderReleases: 0,
          gameplayBundlesReleased: 0,
          menuBundlesReleased: 0,
          coreBundlesReleased: 0,
          resourceUnloads: 0,
          guardATriggered: false,
          guardAUnloadedSceneLoads: [],
          guardBTriggered: false,
          guardBDrainedBundles: [],
          releasedBundleNames: [],
          bundleAfterNonZeroCount: 0
        };
        _0x33f1fe.push(_0x582a92);
      }
      return _0x582a92;
    }
    function _0x19efc4(_0x23d7d4, _0x382317) {
      const _0x21e743 = _0x421804(_0x23d7d4);
      if (_0x21e743 !== 0 && typeof _0x382317 === "string" && _0x382317.length > 0) {
        _0x425022.set(_0x21e743, _0x382317);
      }
      return _0x21e743;
    }
    function _0xd3ba59(_0x42f698) {
      const _0x2ef8c5 = _0x421804(_0x42f698);
      if (_0x2ef8c5 !== 0) {
        _0x258e55 = _0x2ef8c5;
        if (_0x582a92 && _0x582a92.gmPtr === 0) {
          _0x582a92.gmPtr = _0x2ef8c5;
          _0x582a92.gmHex = _0x43a66b(_0x2ef8c5);
        }
      }
      return _0x2ef8c5;
    }
    function _0x2e33a1(_0x2bbc32, _0x528a1c, _0x326960, _0x26bebb) {
      let _0x2d44b9 = _0x421804(_0x2bbc32);
      const _0x555800 = _0x421804(_0x528a1c);
      const _0x407000 = _0x421804(_0x326960);
      if (_0x555800 === 0 || _0x407000 === 0) {
        return null;
      }
      if (_0x2d44b9 !== 0) {
        _0x23a092 = _0x2d44b9;
      }
      const _0x26e3a3 = _0x3124fb();
      if (_0x26bebb && typeof _0x26bebb === "string") {
        _0x425022.set(_0x555800, _0x26bebb);
      }
      const _0xe37920 = _0x26bebb || _0x4f01f3(_0x26e3a3, _0x555800, _0x425022) || "loc_" + _0x43a66b(_0x555800);
      const _0x552546 = _0x5409ea(_0xe37920, _0x1bb07b);
      const _0x504201 = _0x3f5c8c(_0x26e3a3, _0x407000);
      const _0xd6d4f3 = _0x555800 + ":" + _0x407000;
      const _0xe31a63 = _0x5c9c61.get(_0xd6d4f3);
      if (_0x2d44b9 === 0) {
        _0x2d44b9 = _0xe31a63 && _0xe31a63.providerPtr || _0x23a092 || 0;
      }
      for (const [_0x317530, _0x29533f] of Array.from(_0x5c9c61.entries())) {
        if (_0x29533f.locationPtr === _0x555800 && _0x29533f.assetObjPtr !== _0x407000) {
          if (_0x2d44b9 === 0 && _0x29533f.providerPtr !== 0) {
            _0x2d44b9 = _0x29533f.providerPtr;
          }
          const _0x176437 = _0x3f5c8c(_0x26e3a3, _0x29533f.assetObjPtr);
          const _0x3124e9 = !_0x29533f.currentlyLoaded || _0x176437.exists && _0x176437.m_AssetBundle === 0;
          if (_0x3124e9) {
            _0x5c9c61.delete(_0x317530);
          }
        }
      }
      const _0x576d2c = {
        tupleKey: _0xd6d4f3,
        providerPtr: _0x2d44b9,
        providerHex: _0x43a66b(_0x2d44b9),
        locationPtr: _0x555800,
        locationHex: _0x43a66b(_0x555800),
        assetObjPtr: _0x407000,
        assetObjHex: _0x43a66b(_0x407000),
        locationKey: _0xe37920,
        category: _0x552546,
        lastSeenBundlePtr: _0x504201.m_AssetBundle || (_0xe31a63 ? _0xe31a63.lastSeenBundlePtr : 0),
        currentlyLoaded: _0x504201.exists ? _0x504201.m_AssetBundle !== 0 : true,
        releasedInCycle: _0xe31a63 ? _0xe31a63.releasedInCycle : 0,
        releaseCount: _0xe31a63 ? _0xe31a63.releaseCount : 0
      };
      _0x5c9c61.set(_0xd6d4f3, _0x576d2c);
      return _0x576d2c;
    }
    function _0x11c8d3(_0x145216) {
      if (_0x3760a6.has(_0x145216)) {
        return _0x3760a6.get(_0x145216);
      }
      const _0x554402 = _0xc5131a();
      if (!_0x554402) {
        return null;
      }
      if (typeof _0x554402.get === "function") {
        try {
          return _0x554402.get(_0x145216) || null;
        } catch (_0x4b292b) {
          return null;
        }
      }
      return _0x554402[_0x145216] || null;
    }
    function _0x2aaf11(_0x4a27c1, _0x42d868) {
      if (_0x5652b0 !== "repair" || !_0x5cdc31 || _0x5cac8c) {
        return;
      }
      const _0x15e283 = _0x3124fb();
      const _0x2b177c = _0x421804((typeof _0x494e96.getGmPtr === "function" ? _0x494e96.getGmPtr() : 0) || _0x258e55);
      if (!_0x15e283 || _0x2b177c === 0) {
        return;
      }
      const _0x365b12 = _0xa6ee31(_0x15e283, _0x2b177c);
      _0x4a27c1.gmSnapshots.push({
        stage: "quitToMenu_state0_before_guardA",
        snapshot: _0x365b12
      });
      if (!_0x365b12.exists) {
        return;
      }
      const _0x574859 = [];
      if (_0x365b12.lastSceneLoadPtr !== 0) {
        _0x574859.push({
          field: "lastSceneLoad",
          offset: _0x4d5740.GM_LAST_SCENE_LOAD,
          info: _0x365b12.lastSceneLoad
        });
      }
      if (_0x365b12.sceneLoadPtr !== 0 && _0x365b12.sceneLoadPtr !== _0x365b12.lastSceneLoadPtr) {
        _0x574859.push({
          field: "sceneLoad",
          offset: _0x4d5740.GM_SCENE_LOAD,
          info: _0x365b12.sceneLoad
        });
      }
      _0x5cac8c = true;
      try {
        for (let _0x211d36 = 0; _0x211d36 < _0x574859.length; _0x211d36++) {
          const _0x4b8f33 = _0x574859[_0x211d36];
          const _0x2c54ff = _0x4b8f33.info;
          const _0x2c6e4f = _0x2c54ff.sceneLoadPtr;
          const _0x318462 = _0x4a27c1.cycleIndex + ":" + _0x2c6e4f;
          if (!_0x2c54ff.exists || !_0x2c54ff.isValid || _0x5366e8.has(_0x318462)) {
            continue;
          }
          let _0x5a494c = null;
          let _0x1085ee = false;
          const _0x4573de = _0x11c8d3(_0x101e7c.GM_UNLOAD_SCENE);
          const _0x3e054f = _0x11c8d3(_0x101e7c.ASYNC_OP_HANDLE_RELEASE);
          const _0x2190d8 = _0x11c8d3(_0x101e7c.RESOURCE_MANAGER_RELEASE);
          if (typeof _0x4573de === "function") {
            _0x5a494c = "GameManager::UnloadScene(slot=52716)";
            try {
              _0x4573de(_0x2b177c | 0, (_0x2c54ff.sceneNameStrPtr || 0) | 0, _0x2c6e4f | 0, 0);
            } catch (_0x28ad86) {}
            _0x1085ee = true;
          } else {
            const _0x1f5a81 = _0x13c981(_0x15e283, _0x2c6e4f);
            if (_0x1f5a81.isValid && typeof _0x3e054f === "function") {
              _0x5a494c = "AsyncOperationHandle::Release(slot=162895)";
              _0x3e054f(_0x2c54ff.handleAddr | 0, 0);
              _0x1085ee = true;
            } else if (_0x1f5a81.isValid && typeof _0x2190d8 === "function") {
              const _0x5c5638 = _0xc5131a();
              const _0x4b4eb7 = _0x5c5638 && typeof _0x5c5638.get === "function" && (typeof _0x5c5638.length !== "number" || _0x5c5638.length > 138209) ? _0x5c5638.get(138209) : null;
              const _0x11118e = typeof _0x4b4eb7 === "function" ? _0x421804(_0x4b4eb7(0)) : 0;
              if (_0x11118e !== 0) {
                _0x5a494c = "ResourceManager::Release(slot=162445)";
                _0x2190d8(_0x11118e | 0, _0x2c54ff.handleAddr | 0, 0);
                _0x1085ee = true;
              }
            }
          }
          if (_0x1085ee) {
            _0x5366e8.add(_0x318462);
            _0x4a27c1.guardATriggered = true;
            const _0x49fedc = _0x13c981(_0x3124fb(), _0x2c6e4f);
            const _0x1b41c3 = {
              guard: "GuardA",
              cycleIndex: _0x4a27c1.cycleIndex,
              quitToMenuCoroutinePtr: _0x421804(_0x42d868),
              gmPtr: _0x2b177c,
              gmHex: _0x43a66b(_0x2b177c),
              field: _0x4b8f33.field,
              sceneLoadPtr: _0x2c6e4f,
              sceneLoadHex: _0x43a66b(_0x2c6e4f),
              targetSceneName: _0x2c54ff.targetSceneName,
              methodUsed: _0x5a494c,
              before: {
                m_InternalOp: _0x2c54ff.m_InternalOp,
                m_InternalOpHex: _0x2c54ff.m_InternalOpHex,
                m_Version: _0x2c54ff.m_Version,
                m_ReferenceCount: _0x2c54ff.m_ReferenceCount,
                isValid: _0x2c54ff.isValid
              },
              after: {
                m_InternalOp: _0x49fedc.m_InternalOp,
                m_InternalOpHex: _0x49fedc.m_InternalOpHex,
                m_Version: _0x49fedc.m_Version,
                m_ReferenceCount: _0x49fedc.m_ReferenceCount,
                isValid: _0x49fedc.isValid
              }
            };
            _0x4a27c1.guardAUnloadedSceneLoads.push(_0x1b41c3);
            _0x2c59d7.push(_0x1b41c3);
          }
        }
      } catch (_0x55e96f) {
        _0x83c480.push({
          phase: "GuardA",
          cycleIndex: _0x4a27c1.cycleIndex,
          message: String(_0x55e96f && _0x55e96f.message ? _0x55e96f.message : _0x55e96f)
        });
      } finally {
        _0x5cac8c = false;
      }
    }
    function _0x1246b3(_0x3a2911, _0x2532bc) {
      if (_0x5652b0 !== "repair" || !_0x44f0c9 || _0x4a0700) {
        return;
      }
      if (_0x3a2911.cycleIndex < _0x2003b6) {
        return;
      }
      const _0x489b4f = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_PROVIDER_RELEASE);
      if (typeof _0x489b4f !== "function") {
        return;
      }
      const _0x3f89ae = _0x3124fb();
      _0x4a0700 = true;
      try {
        for (const [_0x1e17cc, _0x21392e] of _0x5c9c61.entries()) {
          if (_0x21392e.category !== "gameplay") {
            continue;
          }
          const _0x219d29 = _0x3a2911.cycleIndex + ":" + _0x1e17cc;
          if (_0x459b34.has(_0x219d29)) {
            continue;
          }
          const _0x13583b = _0x3f5c8c(_0x3124fb(), _0x21392e.assetObjPtr);
          const _0x36401a = _0x13583b.exists ? _0x13583b.m_AssetBundle !== 0 : _0x21392e.currentlyLoaded;
          if (!_0x36401a) {
            continue;
          }
          _0x3a2911.guardBTriggered = true;
          try {
            _0x4b622a(_0x21392e.providerPtr, _0x21392e.locationPtr, _0x21392e.assetObjPtr, 0, "GuardB");
            const _0x5c7d1f = _0x3f5c8c(_0x3124fb(), _0x21392e.assetObjPtr);
            const _0x4781d8 = {
              guard: "GuardB",
              cycleIndex: _0x3a2911.cycleIndex,
              quitToMenuCoroutinePtr: _0x421804(_0x2532bc),
              providerPtr: _0x21392e.providerPtr,
              providerHex: _0x21392e.providerHex,
              locationPtr: _0x21392e.locationPtr,
              locationHex: _0x21392e.locationHex,
              assetObjPtr: _0x21392e.assetObjPtr,
              assetObjHex: _0x21392e.assetObjHex,
              locationKey: _0x21392e.locationKey,
              bundleBefore: _0x13583b.m_AssetBundle,
              bundleAfter: _0x5c7d1f.m_AssetBundle,
              requestAfter: _0x5c7d1f.m_RequestOperation
            };
            _0x3a2911.guardBDrainedBundles.push(_0x4781d8);
            _0x2c59d7.push(_0x4781d8);
          } catch (_0x16c7ff) {
            _0x83c480.push({
              phase: "GuardB_item",
              cycleIndex: _0x3a2911.cycleIndex,
              tupleKey: _0x1e17cc,
              locationKey: _0x21392e.locationKey,
              message: String(_0x16c7ff && _0x16c7ff.message ? _0x16c7ff.message : _0x16c7ff)
            });
          }
        }
      } finally {
        _0x4a0700 = false;
      }
    }
    function _0x4b622a(_0x218e4a, _0x33850b, _0x1c7668, _0x1a82c2, _0x26dc7d) {
      const _0x5aacda = _0x421804(_0x218e4a);
      const _0x3aa654 = _0x421804(_0x33850b);
      const _0x3026d6 = _0x421804(_0x1c7668);
      const _0x1d7fad = _0x421804(_0x1a82c2);
      if (_0x582a92 && _0x582a92.quitToMenuFinished) {
        _0x582a92 = null;
      }
      const _0x2cd682 = _0x4d0d41(_0x26dc7d || "AssetBundleProvider::Release");
      const _0x364798 = _0x3aa654 + ":" + _0x3026d6;
      const _0xc393a = _0x2cd682.cycleIndex + ":" + _0x364798;
      const _0x4d72b5 = _0x3124fb();
      const _0x52f85f = _0x3f5c8c(_0x4d72b5, _0x3026d6);
      if (_0x459b34.has(_0xc393a) && (!_0x52f85f.exists || _0x52f85f.m_AssetBundle === 0)) {
        return;
      }
      const _0x19f83f = _0x2e33a1(_0x5aacda, _0x3aa654, _0x3026d6, null);
      const _0x5200b8 = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_PROVIDER_RELEASE);
      let _0x229b65 = false;
      _0x3c3206 += 1;
      try {
        if (typeof _0x5200b8 === "function") {
          _0x5200b8(_0x5aacda | 0, _0x3aa654 | 0, _0x3026d6 | 0, _0x1d7fad | 0);
        }
      } catch (_0x5ef4d0) {
        _0x229b65 = true;
        _0x83c480.push({
          phase: "AssetBundleProvider::Release",
          message: String(_0x5ef4d0 && _0x5ef4d0.message ? _0x5ef4d0.message : _0x5ef4d0)
        });
        throw _0x5ef4d0;
      } finally {
        _0x3c3206 -= 1;
      }
      const _0x334349 = _0x3124fb();
      const _0x13d0cd = _0x3f5c8c(_0x334349, _0x3026d6);
      _0x459b34.add(_0xc393a);
      if (_0x19f83f) {
        _0x19f83f.currentlyLoaded = _0x13d0cd.exists ? _0x13d0cd.m_AssetBundle !== 0 : false;
        _0x19f83f.releasedInCycle = _0x2cd682.cycleIndex;
        _0x19f83f.releaseCount += 1;
      }
      const _0x229661 = _0x19f83f ? _0x19f83f.category : _0x5409ea(_0x4f01f3(_0x334349, _0x3aa654, _0x425022), _0x1bb07b);
      const _0x54d88e = _0x19f83f ? _0x19f83f.locationKey : _0x4f01f3(_0x334349, _0x3aa654, _0x425022) || "loc_" + _0x43a66b(_0x3aa654);
      _0x2cd682.totalProviderReleases += 1;
      if (_0x26dc7d === "GuardB") {
        _0x2cd682.guardBProviderReleases += 1;
      } else {
        _0x2cd682.nativeProviderReleases += 1;
      }
      if (_0x229661 === "gameplay") {
        _0x2cd682.gameplayBundlesReleased += 1;
      } else if (_0x229661 === "menu") {
        _0x2cd682.menuBundlesReleased += 1;
      } else {
        _0x2cd682.coreBundlesReleased += 1;
      }
      if (_0x13d0cd.m_AssetBundle !== 0) {
        _0x2cd682.bundleAfterNonZeroCount += 1;
      }
      _0x2cd682.releasedBundleNames.push(_0x54d88e);
      if (_0x229661 === "menu" && _0x54d88e.toLowerCase().includes("packed-scenes-quit_to_menu_") && _0x2cd682.quitToMenuStates.includes(8)) {
        _0x2cd682.quitToMenuFinished = true;
      }
      _0x225efe.push({
        cycleIndex: _0x2cd682.cycleIndex,
        origin: _0x26dc7d || "native",
        providerPtr: _0x5aacda,
        providerHex: _0x43a66b(_0x5aacda),
        locationPtr: _0x3aa654,
        locationHex: _0x43a66b(_0x3aa654),
        assetObjPtr: _0x3026d6,
        assetObjHex: _0x43a66b(_0x3026d6),
        locationKey: _0x54d88e,
        category: _0x229661,
        bundleBefore: _0x52f85f.m_AssetBundle,
        requestBefore: _0x52f85f.m_RequestOperation,
        bundleAfter: _0x13d0cd.m_AssetBundle,
        requestAfter: _0x13d0cd.m_RequestOperation,
        threw: _0x229b65
      });
    }
    function _0xf9cd04(_0x6fd074, _0x570bf2) {
      const _0x1ca6ea = _0x421804(_0x6fd074);
      const _0x2f1863 = _0x421804(_0x570bf2);
      const _0x2bb927 = _0x3124fb();
      const _0x3bf2db = _0x2bb927 ? _0x22ac59(_0x2bb927, _0x1ca6ea + _0x4d5740.COROUTINE_STATE >>> 0) : -1;
      const _0x19d5a8 = _0x2bb927 ? _0x39209f(_0x2bb927, _0x1ca6ea + _0x4d5740.COROUTINE_THIS >>> 0) : 0;
      if (_0x3bf2db === 0) {
        if (_0x582a92 && _0x582a92.returnToMainMenuStates.length === 0 && _0x582a92.quitToMenuStates.length === 0) {
          _0x326082(_0x582a92, "ReturnToMainMenu::MoveNext");
        } else {
          _0x582a92 = null;
        }
      }
      if (_0x19d5a8 !== 0) {
        _0xd3ba59(_0x19d5a8);
      }
      const _0xb9945f = _0x4d0d41("ReturnToMainMenu::MoveNext");
      _0xb9945f.returnToMainMenuStates.push(_0x3bf2db);
      if (_0x2bb927 && _0x19d5a8 !== 0 && _0x3bf2db === 0) {
        _0xb9945f.gmSnapshots.push({
          stage: "returnToMainMenu_state0",
          snapshot: _0xa6ee31(_0x2bb927, _0x19d5a8)
        });
      }
      const _0x37e9ae = _0x11c8d3(_0x101e7c.RETURN_TO_MAIN_MENU_MOVE_NEXT);
      const _0x3c4b33 = typeof _0x37e9ae === "function" ? _0x37e9ae(_0x1ca6ea | 0, _0x2f1863 | 0) | 0 : 0;
      return _0x3c4b33;
    }
    function _0x51a98f(_0x44843c, _0x5cd208) {
      const _0x26197f = _0x421804(_0x44843c);
      const _0x3dfe9a = _0x421804(_0x5cd208);
      const _0x22d653 = _0x3124fb();
      const _0x1266f5 = _0x22d653 ? _0x22ac59(_0x22d653, _0x26197f + _0x4d5740.COROUTINE_STATE >>> 0) : -1;
      if (_0x1266f5 === 0 && _0x582a92) {
        if (_0x582a92.quitToMenuStates.includes(0)) {
          _0x582a92 = null;
        } else if (_0x582a92.returnToMainMenuStates.length === 0 && _0x582a92.quitToMenuStates.length === 0 && _0x582a92.gameplayBundlesReleased === 0) {
          _0x326082(_0x582a92, "QuitToMenu::MoveNext");
        }
      }
      const _0x15c9e8 = _0x4d0d41("QuitToMenu::MoveNext");
      _0x15c9e8.quitToMenuStates.push(_0x1266f5);
      if (_0x1266f5 === 0) {
        _0x2aaf11(_0x15c9e8, _0x26197f);
      } else if (_0x1266f5 === 2) {
        _0x1246b3(_0x15c9e8, _0x26197f);
      }
      const _0x145e34 = _0x11c8d3(_0x101e7c.QUIT_TO_MENU_MOVE_NEXT);
      const _0x50eaea = typeof _0x145e34 === "function" ? _0x145e34(_0x26197f | 0, _0x3dfe9a | 0) | 0 : 0;
      const _0x9a00ac = _0x3124fb();
      const _0x269de2 = _0x9a00ac ? _0x22ac59(_0x9a00ac, _0x26197f + _0x4d5740.COROUTINE_STATE >>> 0) : -1;
      if (_0x1266f5 !== 2 && _0x269de2 === 2) {
        _0x1246b3(_0x15c9e8, _0x26197f);
      }
      if (_0x1266f5 >= 9 && _0x50eaea === 0) {
        _0x15c9e8.quitToMenuFinished = true;
      }
      return _0x50eaea;
    }
    function _0x3b0a4d(_0x1dd592, _0xcc7066, _0x385db2, _0x371af6) {
      const _0xc115ab = _0x421804(_0x1dd592);
      const _0xbf6fcd = _0x421804(_0xcc7066);
      const _0x6a2519 = _0x421804(_0x385db2);
      const _0x4eeeb0 = _0x421804(_0x371af6);
      _0xd3ba59(_0xc115ab);
      if (_0x582a92 && _0x6a2519 !== 0) {
        _0x5366e8.add(_0x582a92.cycleIndex + ":" + _0x6a2519);
      }
      const _0x35fbc3 = _0x11c8d3(_0x101e7c.GM_UNLOAD_SCENE);
      if (typeof _0x35fbc3 === "function") {
        _0x35fbc3(_0xc115ab | 0, _0xbf6fcd | 0, _0x6a2519 | 0, _0x4eeeb0 | 0);
      }
    }
    function _0x5ac274(_0x340ed2, _0x37561f, _0x2033eb) {
      const _0x529b41 = _0x421804(_0x340ed2);
      const _0x2da43e = _0x421804(_0x37561f);
      const _0x1a5034 = _0x421804(_0x2033eb);
      if (_0x582a92 && _0x582a92.quitToMenuFinished) {
        _0x582a92 = null;
      }
      const _0x1ba5a3 = _0x4d0d41("AddressablesImpl::OnSceneUnloaded");
      _0x1ba5a3.onSceneUnloadedCount += 1;
      _0xf51639 += 1;
      if (_0x3d542f.length === _0x20b7c2) {
        _0x3d542f.shift();
      }
      _0x3d542f.push({
        cycleIndex: _0x1ba5a3.cycleIndex,
        addressablesImplPtr: _0x529b41,
        addressablesImplHex: _0x43a66b(_0x529b41),
        sceneStructVal: _0x2da43e
      });
      const _0x4c6205 = _0x11c8d3(_0x101e7c.ADDRESSABLES_ON_SCENE_UNLOADED);
      if (typeof _0x4c6205 === "function") {
        _0x4c6205(_0x529b41 | 0, _0x2da43e | 0, _0x1a5034 | 0);
      }
    }
    const _0x2821c1 = "/ss-bundle-cache/";
    const _0x313691 = _0x9a61c.__ssBundleCache1004 = _0x9a61c.__ssBundleCache1004 || {
      materialized: Object.create(null),
      pagedFiles: Object.create(null),
      inFlight: Object.create(null),
      queue: [],
      activeFetches: 0,
      maxConcurrent: 2,
      dirCreated: false,
      hits: 0,
      deferred: 0,
      completed: 0,
      failed: 0,
      totalBytes: 0,
      diskBackedBytes: 0,
      errors: []
    };
    function _0x220aef() {
      while (_0x313691.activeFetches < _0x313691.maxConcurrent && _0x313691.queue.length > 0) {
        const _0x453e2d = _0x313691.queue.shift();
        _0x313691.activeFetches += 1;
        (async function _0x1f2ff2() {
          let _0x12ac4f = null;
          for (let _0x5673bc = 0; _0x5673bc < 3; _0x5673bc++) {
            try {
              if (!_0x313691.dirCreated) {
                _0x453e2d.mod.FS_createPath("/", "ss-bundle-cache", true, true);
                _0x313691.dirCreated = true;
              }
              if (!_0x313691.materialized[_0x453e2d.filename] && typeof _0x453e2d.mod.FS_createPagedBlobFile === "function" && typeof _0x9a61c.__ssResolveBundleBlob === "function") {
                try {
                  const _0x43b8e1 = await _0x9a61c.__ssResolveBundleBlob(_0x453e2d.url, 0, null, _0x5673bc > 0);
                  if (_0x43b8e1 && _0x43b8e1.blob) {
                    const _0x5dba85 = _0x453e2d.mod.FS_createPagedBlobFile("/ss-bundle-cache", _0x453e2d.filename, _0x43b8e1.blob, true, false);
                    const _0x1d6638 = _0x5dba85 && _0x5dba85.header;
                    if (_0x1d6638 && _0x1d6638.byteLength >= 8 && _0x1d6638[0] === 85 && _0x1d6638[1] === 110 && _0x1d6638[2] === 105 && _0x1d6638[3] === 116 && _0x1d6638[4] === 121 && _0x1d6638[5] === 70 && _0x1d6638[6] === 83 && _0x1d6638[7] === 0) {
                      _0x313691.materialized[_0x453e2d.filename] = _0x43b8e1.blob.size;
                      _0x313691.pagedFiles[_0x453e2d.filename] = _0x43b8e1.blob.size;
                      _0x313691.diskBackedBytes = (_0x313691.diskBackedBytes || 0) + _0x43b8e1.blob.size;
                      _0x313691.completed += 1;
                      return true;
                    }
                    try {
                      if (typeof _0x453e2d.mod.FS_unlink === "function") {
                        _0x453e2d.mod.FS_unlink("/ss-bundle-cache/" + _0x453e2d.filename);
                      }
                    } catch (_0x3fdbdf) {}
                  }
                } catch (_0x5bb8ca) {}
              }
              const _0x3432c5 = _0x9a61c.__ssAssetHost || _0x9a61c.SSOfflineCore && _0x9a61c.SSOfflineCore.assetHost || null;
              const _0x2dd53b = _0x3432c5 ? _0x3432c5.candidateUrls(_0x453e2d.url, null, _0x9a61c.location && _0x9a61c.location.href || undefined) : [{
                url: _0x453e2d.url,
                tier: "primary",
                crossOrigin: true
              }];
              let _0x585f25 = null;
              let _0x4fcdc6 = _0x2dd53b[0];
              for (let _0x4560a4 = 0; _0x4560a4 < _0x2dd53b.length; _0x4560a4++) {
                _0x4fcdc6 = _0x2dd53b[_0x4560a4];
                const _0x311aa8 = _0x4fcdc6.crossOrigin ? _0x5673bc > 0 ? {
                  mode: "cors",
                  credentials: "omit",
                  cache: "reload",
                  redirect: "follow"
                } : {
                  mode: "cors",
                  credentials: "omit",
                  redirect: "follow"
                } : _0x5673bc > 0 ? {
                  credentials: "same-origin",
                  cache: "reload",
                  headers: {
                    "X-SS-Offline-Bypass": "1"
                  }
                } : {
                  credentials: "same-origin"
                };
                try {
                  const _0x59675b = await fetch(_0x4fcdc6.url, _0x311aa8);
                  const _0x56d04b = _0x3432c5 && typeof _0x3432c5.isBlockedOrInvalidResponse === "function" ? _0x3432c5.isBlockedOrInvalidResponse(_0x59675b, _0x4fcdc6.url) : !_0x59675b || !_0x59675b.ok ? "http_" + (_0x59675b ? _0x59675b.status : 0) : null;
                  if (_0x56d04b) {
                    try {
                      if (_0x59675b && _0x59675b.body && !_0x59675b.body.locked) {
                        await _0x59675b.body.cancel();
                      }
                    } catch (_0x33b3e4) {}
                    if (_0x4fcdc6.tier === "primary" && _0x3432c5) {
                      _0x3432c5.markPrimaryFailed("bc1004_" + _0x56d04b);
                    }
                    continue;
                  }
                  _0x585f25 = _0x59675b;
                  break;
                } catch (_0x7d4eac) {
                  if (_0x4fcdc6.tier === "primary" && _0x3432c5) {
                    _0x3432c5.markPrimaryFailed("bc1004_fetch_err");
                  }
                  _0x12ac4f = _0x7d4eac;
                }
              }
              if (!_0x585f25 || !_0x585f25.ok) {
                throw _0x12ac4f || new Error("HTTP " + (_0x585f25 ? _0x585f25.status : "0"));
              }
              const _0x1508e8 = await _0x585f25.arrayBuffer();
              const _0x22edd9 = new Uint8Array(_0x1508e8);
              const _0x1b71d9 = typeof parseUnityFsHeaderSize === "function" ? parseUnityFsHeaderSize(_0x22edd9) : 0;
              if (_0x22edd9.byteLength < 32 || _0x22edd9[0] !== 85 || _0x22edd9[1] !== 110 || _0x22edd9[2] !== 105 || _0x22edd9[3] !== 116 || _0x22edd9[4] !== 121 || _0x22edd9[5] !== 70 || _0x22edd9[6] !== 83 || _0x22edd9[7] !== 0 || _0x1b71d9 > 0 && _0x22edd9.byteLength !== _0x1b71d9) {
                if (_0x4fcdc6 && _0x4fcdc6.tier === "primary" && _0x3432c5) {
                  _0x3432c5.markPrimaryFailed("bc1004_invalid_header");
                }
                throw new Error("Invalid UnityFS bundle " + _0x453e2d.filename + " (" + _0x22edd9.byteLength + "/" + _0x1b71d9 + " B)");
              }
              if (_0x4fcdc6 && _0x3432c5) {
                _0x3432c5.markTierSuccess(_0x4fcdc6.tier, _0x4fcdc6.url);
              }
              if (!_0x313691.materialized[_0x453e2d.filename]) {
                _0x453e2d.mod.FS_createDataFile("/ss-bundle-cache", _0x453e2d.filename, _0x22edd9, true, false, true);
                _0x313691.materialized[_0x453e2d.filename] = _0x22edd9.byteLength;
                _0x313691.totalBytes += _0x22edd9.byteLength;
              }
              _0x313691.completed += 1;
              return true;
            } catch (_0x29c0c7) {
              _0x12ac4f = _0x29c0c7;
              if (_0x5673bc < 2) {
                await new Promise(function (_0x5e2988) {
                  setTimeout(_0x5e2988, (_0x5673bc + 1) * 250);
                });
              }
            }
          }
          _0x313691.failed += 1;
          if (_0x313691.errors.length < 32) {
            _0x313691.errors.push(_0x453e2d.filename + ": " + String(_0x12ac4f && _0x12ac4f.message ? _0x12ac4f.message : _0x12ac4f));
          }
          return false;
        })().then(function (_0x4353b8) {
          _0x313691.activeFetches -= 1;
          delete _0x313691.inFlight[_0x453e2d.filename];
          _0x453e2d.resolve(_0x4353b8);
          _0x220aef();
        });
      }
    }
    function _0x517c4e(_0x1e0276, _0x434a96, _0x50373c) {
      if (_0x313691.materialized[_0x434a96]) {
        return Promise.resolve(true);
      }
      if (_0x313691.inFlight[_0x434a96]) {
        return _0x313691.inFlight[_0x434a96];
      }
      const _0x1bf134 = new Promise(function (_0x4a5f85) {
        _0x313691.queue.push({
          mod: _0x1e0276,
          filename: _0x434a96,
          url: _0x50373c,
          resolve: _0x4a5f85
        });
        _0x220aef();
      });
      _0x313691.inFlight[_0x434a96] = _0x1bf134;
      return _0x1bf134;
    }
    function _0x11dbca(_0x53ae8e, _0x2e2f7d, _0xfa2ffd) {
      const _0x20426b = _0x421804(_0x53ae8e);
      const _0x47a503 = _0x421804(_0x2e2f7d);
      const _0x2faf87 = _0x421804(_0xfa2ffd);
      if (_0x20426b !== 0) {
        _0x23a092 = _0x20426b;
      }
      const _0xe8d625 = _0x3124fb();
      const _0x1e1e18 = _0xe8d625 && _0x47a503 !== 0 ? _0x39209f(_0xe8d625, _0x47a503 + 4 >>> 0) : 0;
      if (_0x1e1e18 !== 0 && _0x20426b !== 0) {
        const _0x282dfa = _0x54d7fe.get(_0x1e1e18);
        _0x54d7fe.set(_0x1e1e18, {
          providerPtr: _0x20426b,
          locationPtr: _0x282dfa ? _0x282dfa.locationPtr : 0
        });
      }
      try {
        const _0x346e1a = _0x9a61c || {};
        const _0x4fceca = _0x494e96.Module || _0x346e1a.Module || _0x346e1a.unityInstance && _0x346e1a.unityInstance.Module || null;
        const _0x567b8f = _0xc5131a();
        if (_0x4fceca && typeof _0x4fceca.FS_createDataFile === "function" && _0x4fceca.asm && typeof _0x4fceca.asm.dl === "function" && _0x567b8f && typeof _0x567b8f.get === "function" && _0x47a503 !== 0 && _0xe8d625) {
          const _0x3a9c15 = _0x567b8f.get(36044);
          if (typeof _0x3a9c15 === "function") {
            const _0x3c86a0 = _0x421804(_0x3a9c15(_0x47a503 | 0, 0));
            if (_0x3c86a0 !== 0) {
              const _0x4c0173 = _0x3124fb();
              const _0x57755c = _0x39209f(_0x4c0173, _0x3c86a0 + 12 >>> 0);
              const _0x3694a2 = _0x4f8579(_0x4c0173, _0x57755c);
              if (_0x3694a2 && _0x3694a2.indexOf(_0x2821c1) === 0) {
                const _0xdc1b72 = _0x3694a2.slice(_0x2821c1.length);
                if (_0x313691.materialized[_0xdc1b72]) {
                  _0x313691.hits += 1;
                } else {
                  _0x313691.deferred += 1;
                  const _0x562384 = _0x39209f(_0x4c0173, _0x47a503);
                  const _0x1873a0 = _0x39209f(_0x4c0173, _0x47a503 + 4 >>> 0);
                  const _0x55990c = _0x39209f(_0x4c0173, _0x47a503 + 8 >>> 0);
                  if (_0x1873a0 !== 0) {
                    _0x54d7fe.set(_0x1873a0, {
                      providerPtr: _0x20426b || _0x23a092,
                      locationPtr: _0x3c86a0
                    });
                  }
                  const _0x354234 = _0x567b8f.get(177161);
                  const _0x5302a4 = _0x567b8f.get(177168);
                  const _0x3219ec = _0x1873a0 !== 0 && typeof _0x354234 === "function" ? _0x421804(_0x354234(_0x1873a0 | 0, 0)) : 0;
                  const _0x96c78d = _0x4fceca.sceneArchiveUrl && _0x4fceca.sceneArchiveUrl.replace(/[^/]+$/, "") || new URL("aa/WebGL/", new URL((_0x4fceca.streamingAssetsUrl || "StreamingAssets").replace(/\/?$/, "/"), _0x9a61c.location && _0x9a61c.location.href || "http://localhost/").href).href;
                  const _0x4ba01e = _0x9a61c.__ssAssetHost && typeof _0x9a61c.__ssAssetHost.resolveUrl === "function" ? _0x9a61c.__ssAssetHost.resolveUrl(_0x96c78d + _0xdc1b72) : _0x96c78d + _0xdc1b72;
                  _0x517c4e(_0x4fceca, _0xdc1b72, _0x4ba01e).then(function () {
                    const _0x37e435 = _0x4fceca.asm;
                    const _0x56fc3c = _0x37e435.dl() >>> 0;
                    const _0x534db6 = _0x37e435.fl(16) >>> 0;
                    try {
                      const _0x27c5db = _0x3124fb();
                      _0x3c6fb1(_0x27c5db, _0x534db6, _0x562384);
                      _0x3c6fb1(_0x27c5db, _0x534db6 + 4 >>> 0, _0x1873a0);
                      _0x3c6fb1(_0x27c5db, _0x534db6 + 8 >>> 0, _0x55990c);
                      _0x3c6fb1(_0x27c5db, _0x534db6 + 12 >>> 0, 0);
                      _0x432101 = 0;
                      const _0x244856 = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_PROVIDER_PROVIDE);
                      if (typeof _0x244856 === "function") {
                        _0x244856(_0x20426b | 0, _0x534db6 | 0, _0x2faf87 | 0);
                      }
                      const _0x4ab51d = _0x432101 || _0x3c86a0;
                      if (_0x1873a0 !== 0 && (_0x20426b !== 0 || _0x4ab51d !== 0)) {
                        const _0x356601 = _0x54d7fe.get(_0x1873a0);
                        _0x54d7fe.set(_0x1873a0, {
                          providerPtr: _0x20426b || (_0x356601 ? _0x356601.providerPtr : _0x23a092),
                          locationPtr: _0x4ab51d || (_0x356601 ? _0x356601.locationPtr : 0)
                        });
                      }
                    } finally {
                      _0x37e435.el(_0x56fc3c);
                      if (_0x3219ec && typeof _0x5302a4 === "function") {
                        try {
                          _0x5302a4(_0x3219ec | 0, 0);
                        } catch (_0x15fc2d) {}
                      }
                    }
                  });
                  return;
                }
              }
            }
          }
        }
      } catch (_0x34b7f6) {
        if (_0x313691.errors.length < 32) {
          _0x313691.errors.push("hook: " + String(_0x34b7f6 && _0x34b7f6.message ? _0x34b7f6.message : _0x34b7f6));
        }
      }
      _0x432101 = 0;
      const _0x19e4ea = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_PROVIDER_PROVIDE);
      if (typeof _0x19e4ea === "function") {
        _0x19e4ea(_0x20426b | 0, _0x47a503 | 0, _0x2faf87 | 0);
      }
      const _0x5f0588 = _0x3124fb();
      const _0x4d176f = _0x1e1e18 || (_0x5f0588 && _0x47a503 !== 0 ? _0x39209f(_0x5f0588, _0x47a503 + 4 >>> 0) : 0);
      const _0x1aec80 = _0x432101;
      if (_0x4d176f !== 0 && (_0x20426b !== 0 || _0x1aec80 !== 0)) {
        const _0x5436c0 = _0x54d7fe.get(_0x4d176f);
        _0x54d7fe.set(_0x4d176f, {
          providerPtr: _0x20426b || (_0x5436c0 ? _0x5436c0.providerPtr : _0x23a092),
          locationPtr: _0x1aec80 || (_0x5436c0 ? _0x5436c0.locationPtr : 0)
        });
      }
    }
    function _0x3f1fd2(_0x1bc9bc, _0xc5b9fc, _0x1936cd, _0x3b463b) {
      _0x4b622a(_0x1bc9bc, _0xc5b9fc, _0x1936cd, _0x3b463b, _0x4a0700 ? "GuardB" : "native");
    }
    function _0x4553d6(_0x3ae9bb, _0x5c0258, _0x2101a1) {
      const _0x16bb29 = _0x421804(_0x3ae9bb);
      const _0xd580f2 = _0x421804(_0x5c0258);
      const _0x4a12d5 = _0x421804(_0x2101a1);
      const _0x41775 = _0x3124fb();
      const _0x13b8fc = _0x3f5c8c(_0x41775, _0x16bb29);
      const _0x78f834 = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_RESOURCE_UNLOAD);
      const _0x1275da = typeof _0x78f834 === "function" ? _0x78f834(_0x16bb29 | 0, _0xd580f2 | 0, _0x4a12d5 | 0) | 0 : 0;
      const _0x119fc0 = _0x3f5c8c(_0x3124fb(), _0x16bb29);
      if (_0x582a92) {
        _0x582a92.resourceUnloads += 1;
      }
      _0x2d5703.push({
        cycleIndex: _0x582a92 ? _0x582a92.cycleIndex : _0x581cf0,
        slot: _0x101e7c.ASSET_BUNDLE_RESOURCE_UNLOAD,
        assetObjPtr: _0x16bb29,
        assetObjHex: _0x43a66b(_0x16bb29),
        outUnloadOpPtr: _0xd580f2,
        bundleBefore: _0x13b8fc.m_AssetBundle,
        bundleAfter: _0x119fc0.m_AssetBundle,
        requestAfter: _0x119fc0.m_RequestOperation,
        returned: _0x1275da
      });
      return _0x1275da;
    }
    function _0x1a49fb(_0x4dc365, _0x2a9557) {
      if (_0x4dc365 === 0) {
        return;
      }
      const _0x390933 = _0x3124fb();
      const _0x1159b5 = _0x390933 ? _0x39209f(_0x390933, _0x4dc365 + 24 >>> 0) : 0;
      const _0x2e9bb6 = _0x1159b5 !== 0 ? _0x54d7fe.get(_0x1159b5) : null;
      const _0x59decb = _0x2e9bb6 && _0x2e9bb6.locationPtr || _0x432101 || _0x2a9557 || 0;
      const _0xde4735 = _0x2e9bb6 && _0x2e9bb6.providerPtr || _0x23a092 || 0;
      if (_0x1159b5 !== 0 && _0x59decb !== 0) {
        _0x54d7fe.set(_0x1159b5, {
          providerPtr: _0xde4735,
          locationPtr: _0x59decb
        });
      }
      if (_0x59decb !== 0) {
        const _0x8f4a91 = _0x4f01f3(_0x390933, _0x59decb, _0x425022) || "";
        const _0x290751 = _0x8f4a91 ? _0x5409ea(_0x8f4a91, _0x1bb07b) : "core";
        let _0x35d6c3 = _0x290751 === "gameplay";
        if (!_0x35d6c3) {
          for (const _0x8c5f85 of _0x5c9c61.values()) {
            if (_0x8c5f85.locationPtr === _0x59decb && _0x8c5f85.category === "gameplay") {
              _0x35d6c3 = true;
              break;
            }
          }
        }
        if (_0x35d6c3) {
          _0x2e33a1(_0xde4735, _0x59decb, _0x4dc365, null);
        }
      }
    }
    function _0x44e1cd(_0x15ef1e, _0x396a5d, _0x3a7107) {
      const _0x1f4448 = _0x421804(_0x15ef1e);
      const _0x4e4e16 = _0x421804(_0x396a5d);
      const _0x4d2f58 = _0x421804(_0x3a7107);
      const _0xf9d304 = _0x432101;
      const _0xc188c8 = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD);
      let _0x50c296 = 0;
      if (typeof _0xc188c8 === "function") {
        _0x50c296 = _0xc188c8(_0x1f4448 | 0, _0x4e4e16 | 0, _0x4d2f58 | 0) | 0;
      }
      _0x1a49fb(_0x1f4448, _0xf9d304);
      return _0x50c296;
    }
    function _0x45bb55(_0x50936a, _0xa2831, _0xe4f4d3) {
      const _0x46a852 = _0x421804(_0x50936a);
      const _0x2f81c5 = _0x421804(_0xa2831);
      const _0x4aa8c0 = _0x421804(_0xe4f4d3);
      const _0x1c76d0 = _0x432101;
      _0x432101 = 0;
      const _0x5881e4 = _0x11c8d3(_0x101e7c.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE);
      if (typeof _0x5881e4 === "function") {
        _0x5881e4(_0x46a852 | 0, _0x2f81c5 | 0, _0x4aa8c0 | 0);
      }
      _0x1a49fb(_0x46a852, _0x1c76d0);
    }
    function _0x44f8d5(_0x21099f) {
      return function _0x10d6d4(_0x3a7523, _0x55dc6d) {
        const _0x460fde = _0x421804(_0x3a7523);
        const _0x39836d = _0x421804(_0x55dc6d);
        if (_0x460fde !== 0) {
          _0x432101 = _0x460fde;
        }
        const _0x494196 = _0x11c8d3(_0x21099f);
        let _0x48b01e = 0;
        if (typeof _0x494196 === "function") {
          _0x48b01e = _0x421804(_0x494196(_0x460fde | 0, _0x39836d | 0));
        } else {
          const _0x3689f8 = _0x3124fb();
          if (_0x3689f8 && _0x460fde !== 0) {
            _0x48b01e = _0x39209f(_0x3689f8, _0x460fde + _0x4d5740.RESOURCE_LOCATION_INTERNAL_ID >>> 0);
          }
        }
        const _0x24ed16 = _0x3124fb();
        const _0x12992f = _0x4f8579(_0x24ed16, _0x48b01e);
        if (_0x12992f) {
          _0x425022.set(_0x460fde, _0x12992f);
        }
        return _0x48b01e | 0;
      };
    }
    function _0x5b9464(_0x2f9caf, _0xa67eb6, _0x589f98, _0x305975, _0x123989) {
      if (!_0x2f9caf) {
        return false;
      }
      if (typeof _0x2f9caf.get === "function" && typeof _0x2f9caf.set === "function") {
        let _0x3075bc = null;
        try {
          _0x3075bc = _0x2f9caf.get(_0xa67eb6);
        } catch (_0x3781e4) {
          return false;
        }
        if (typeof _0x3075bc !== "function") {
          return false;
        }
        if (!_0x3760a6.has(_0xa67eb6)) {
          _0x3760a6.set(_0xa67eb6, _0x3075bc);
        }
        try {
          const _0x2e424b = _0x10d016(_0x589f98, _0x305975, _0x123989);
          _0x2f9caf.set(_0xa67eb6, _0x2e424b);
          return true;
        } catch (_0x447451) {
          if (_0x123989.length > 0) {
            try {
              const _0x4f6885 = _0x10d016(_0x589f98, _0x305975, []);
              _0x2f9caf.set(_0xa67eb6, _0x4f6885);
              return true;
            } catch (_0x1ddb4b) {
              return false;
            }
          }
          return false;
        }
      } else if (typeof _0x2f9caf === "object") {
        const _0x9ab03e = _0x2f9caf[_0xa67eb6];
        if (typeof _0x9ab03e !== "function") {
          return false;
        }
        if (!_0x3760a6.has(_0xa67eb6)) {
          _0x3760a6.set(_0xa67eb6, _0x9ab03e);
        }
        _0x2f9caf[_0xa67eb6] = _0x589f98;
        return true;
      }
      return false;
    }
    function _0x11d682() {
      const _0x2ff171 = _0xc5131a();
      if (!_0x2ff171) {
        return {
          installed: false,
          reason: "no_table"
        };
      }
      const _0x2a5a10 = [];
      const _0xbfe059 = [{
        slot: _0x101e7c.RETURN_TO_MAIN_MENU_MOVE_NEXT,
        fn: _0xf9cd04,
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x101e7c.QUIT_TO_MENU_MOVE_NEXT,
        fn: _0x51a98f,
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x101e7c.GM_UNLOAD_SCENE,
        fn: _0x3b0a4d,
        params: ["i32", "i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.ADDRESSABLES_ON_SCENE_UNLOADED,
        fn: _0x5ac274,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.ASSET_BUNDLE_PROVIDER_PROVIDE,
        fn: _0x11dbca,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.ASSET_BUNDLE_PROVIDER_RELEASE,
        fn: _0x3f1fd2,
        params: ["i32", "i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.ASSET_BUNDLE_RESOURCE_UNLOAD,
        fn: _0x4553d6,
        params: ["i32", "i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x101e7c.ASSET_BUNDLE_RESOURCE_COMPLETE_LOAD,
        fn: _0x44e1cd,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.ASSET_BUNDLE_RESOURCE_WEB_REQ_COMPLETE,
        fn: _0x45bb55,
        params: ["i32", "i32", "i32"],
        results: []
      }, {
        slot: _0x101e7c.LOCATION_GET_INTERNAL_ID_A,
        fn: _0x44f8d5(_0x101e7c.LOCATION_GET_INTERNAL_ID_A),
        params: ["i32", "i32"],
        results: ["i32"]
      }, {
        slot: _0x101e7c.LOCATION_GET_INTERNAL_ID_B,
        fn: _0x44f8d5(_0x101e7c.LOCATION_GET_INTERNAL_ID_B),
        params: ["i32", "i32"],
        results: ["i32"]
      }];
      for (let _0x2f2830 = 0; _0x2f2830 < _0xbfe059.length; _0x2f2830++) {
        const _0x50d23a = _0xbfe059[_0x2f2830];
        if (_0x5b9464(_0x2ff171, _0x50d23a.slot, _0x50d23a.fn, _0x50d23a.params, _0x50d23a.results)) {
          _0x2a5a10.push(_0x50d23a.slot);
        }
      }
      _0x5ec8ed = _0x2a5a10.length > 0;
      return {
        installed: _0x5ec8ed,
        hookedSlots: _0x2a5a10
      };
    }
    function _0x240324() {
      const _0x142bf6 = _0xc5131a();
      if (!_0x142bf6) {
        return false;
      }
      for (const [_0x5e319a, _0x2e4759] of _0x3760a6.entries()) {
        if (typeof _0x142bf6.set === "function") {
          _0x142bf6.set(_0x5e319a, _0x2e4759);
        } else {
          _0x142bf6[_0x5e319a] = _0x2e4759;
        }
      }
      _0x3760a6.clear();
      _0x5ec8ed = false;
      return true;
    }
    function _0x1570df(_0x4ae43e) {
      _0x5652b0 = _0x4ae43e === "repair" ? "repair" : "observe";
      return _0x5652b0;
    }
    function _0x52f77f() {
      const _0x29060b = [];
      for (const _0xe03a2d of _0x5c9c61.values()) {
        if (_0xe03a2d.category === "gameplay" && _0xe03a2d.currentlyLoaded) {
          _0x29060b.push(_0xe03a2d);
        }
      }
      return {
        mode: _0x5652b0,
        installed: _0x5ec8ed,
        lastKnownGmPtr: _0x258e55,
        lastKnownGmHex: _0x43a66b(_0x258e55),
        cycleCount: _0x33f1fe.length,
        cycles: _0x33f1fe.slice(),
        trackedBundlesCount: _0x5c9c61.size,
        activeGameplayBundleCount: _0x29060b.length,
        activeGameplayBundles: _0x29060b,
        releaseEventsCount: _0x225efe.length,
        releaseEvents: _0x225efe.slice(),
        unloadEventsCount: _0x2d5703.length,
        unloadEvents: _0x2d5703.slice(),
        onSceneUnloadedEventsTotal: _0xf51639,
        onSceneUnloadedEvents: _0x3d542f.slice(),
        guardActions: _0x2c59d7.slice(),
        errors: _0x83c480.slice()
      };
    }
    return {
      WASM_SLOTS_851: _0x101e7c,
      STRUCT_OFFSETS_851: _0x4d5740,
      install: _0x11d682,
      uninstall: _0x240324,
      setMode: _0x1570df,
      setGuardAEnabled: _0x54b482 => {
        _0x5cdc31 = Boolean(_0x54b482);
      },
      getMode: () => _0x5652b0,
      registerGameManager: _0xd3ba59,
      registerLocationKey: _0x19efc4,
      registerBundle: _0x2e33a1,
      inspectGameManager: _0x3a3cc0 => _0xa6ee31(_0x3124fb(), _0x3a3cc0),
      inspectSceneLoad: _0x1bd84e => _0x13c981(_0x3124fb(), _0x1bd84e),
      inspectAssetBundleResource: _0x2224c3 => _0x3f5c8c(_0x3124fb(), _0x2224c3),
      getReport: _0x52f77f
    };
  }
  return {
    WASM_SLOTS_851: _0x101e7c,
    STRUCT_OFFSETS_851: _0x4d5740,
    CORE_BUNDLE_PATTERNS_851: _0x520682,
    MENU_TRANSITION_BUNDLE_PATTERNS_851: _0x4dd0ef,
    KNOWN_24_GAMEPLAY_BUNDLE_STEMS_851: _0x1bc73b,
    toU32: _0x421804,
    toHexU32: _0x43a66b,
    canReadRange851: _0x5c068b,
    readU32: _0x39209f,
    readI32: _0x22ac59,
    writeU32: _0x3c6fb1,
    writeI32: _0x57afe9,
    decodeIl2CppString851: _0x4f8579,
    classifyBundleKey851: _0x5409ea,
    inspectSceneLoad851: _0x13c981,
    inspectGameManager851: _0xa6ee31,
    inspectAssetBundleResource851: _0x3f5c8c,
    resolveLocationKey851: _0x4f01f3,
    wrapJsAsWasmTableFunction851: _0x10d016,
    createOomQuit2ReleaseHarness851: _0x1314ca
  };
});
(function (_0x26f105, _0x231ccc) {
  var _0x40d064 = _0x231ccc(_0x26f105);
  if (typeof module === "object" && module.exports) {
    module.exports = _0x40d064;
  }
  if (_0x26f105 && typeof _0x26f105 === "object") {
    _0x26f105.createOomQuit2AutoBootstrap860 = _0x40d064.createOomQuit2AutoBootstrap860;
    if (!_0x26f105.__ssOom851AutoBootstrap860) {
      try {
        var _0x4c6bd6 = typeof _0x26f105.document !== "undefined";
        _0x26f105.__ssOom851AutoBootstrap860 = _0x40d064.createOomQuit2AutoBootstrap860({
          root: _0x26f105,
          autoStart: _0x4c6bd6
        });
      } catch (_0x34089f) {
        try {
          _0x26f105.__ssOom851AutoBootstrap860 = {
            error: String(_0x34089f && _0x34089f.message || _0x34089f)
          };
        } catch (_0x317c67) {}
      }
    }
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function (_0x98a93c) {
  'use strict';

  var _0x14e188 = "860.1";
  var _0x1273a8 = 61519;
  var _0x51bbcc = 52716;
  var _0x27da31 = 500;
  function _0x3d745a(_0x42e218) {
    return typeof _0x42e218 === "function";
  }
  function _0x3270c3(_0xe77e61) {
    try {
      if (_0xe77e61 && _0xe77e61.WebAssembly) {
        return _0xe77e61.WebAssembly;
      }
    } catch (_0x3eb24a) {}
    try {
      if (typeof WebAssembly !== "undefined") {
        return WebAssembly;
      }
    } catch (_0x2e0bd8) {}
    return null;
  }
  function _0x3c660f(_0x581013) {
    _0x581013 = _0x581013 || {};
    var _0x4359d8 = _0x581013.root || _0x98a93c || {};
    var _0x4ff349 = typeof _0x581013.pollIntervalMs === "number" && _0x581013.pollIntervalMs > 0 ? _0x581013.pollIntervalMs : _0x27da31;
    var _0xdc3788 = typeof _0x581013.maxAttempts === "number" && _0x581013.maxAttempts > 0 ? _0x581013.maxAttempts : 0;
    var _0x4dc92c = {
      mode: "repair",
      enableGuardA: true,
      enableGuardB: true
    };
    var _0x3529f8 = null;
    var _0x1ea943 = false;
    var _0xe1e643 = 0;
    var _0xaecc1e = 0;
    var _0x53bb64 = null;
    var _0x77dde6 = null;
    var _0x50073 = "not-started";
    var _0x5306b5 = null;
    var _0x4b5e91 = null;
    var _0x6ed2fb = [];
    var _0x2c9bed = false;
    function _0x424230() {
      try {
        var _0x33b9db = _0x4359d8.__ssOom851;
        return !!_0x33b9db && (!!_0x3d745a(_0x33b9db.install) || !!_0x3d745a(_0x33b9db.getReport));
      } catch (_0x3d6dcc) {
        return false;
      }
    }
    function _0x4bbfd7() {
      try {
        return _0x3d745a(_0x4359d8.createOomQuit2ReleaseHarness851);
      } catch (_0x261fd7) {
        return false;
      }
    }
    function _0x93bc5e() {
      if (_0x3d745a(_0x581013.getTable)) {
        try {
          var _0x54c5bf = _0x581013.getTable();
          if (_0x54c5bf) {
            return _0x54c5bf;
          }
        } catch (_0x2cdb33) {}
      }
      var _0x206e89 = [];
      try {
        if (_0x4359d8.Module) {
          _0x206e89.push(_0x4359d8.Module);
        }
      } catch (_0x335674) {}
      try {
        if (_0x4359d8.unityInstance && _0x4359d8.unityInstance.Module) {
          _0x206e89.push(_0x4359d8.unityInstance.Module);
        }
      } catch (_0x61dbea) {}
      var _0x492fa4 = _0x3270c3(_0x4359d8);
      for (var _0x1ea1bf = 0; _0x1ea1bf < _0x206e89.length; _0x1ea1bf++) {
        var _0x4b898c = _0x206e89[_0x1ea1bf];
        if (!_0x4b898c || typeof _0x4b898c !== "object" && typeof _0x4b898c !== "function") {
          continue;
        }
        try {
          if (_0x4b898c.asm && _0x4b898c.asm.kl) {
            return _0x4b898c.asm.kl;
          }
        } catch (_0x4ac88f) {}
        try {
          if (_0x4b898c.wasmTable) {
            return _0x4b898c.wasmTable;
          }
        } catch (_0x3581b1) {}
        if (_0x492fa4 && _0x492fa4.Table) {
          try {
            for (var _0x27be92 in _0x4b898c) {
              try {
                if (_0x4b898c[_0x27be92] instanceof _0x492fa4.Table) {
                  return _0x4b898c[_0x27be92];
                }
              } catch (_0x11ec31) {}
            }
          } catch (_0x472845) {}
        }
      }
      if (_0x4b5e91) {
        return _0x4b5e91;
      }
      return null;
    }
    function _0x5a8a00(_0x19e947, _0x1e1ceb) {
      try {
        var _0x83e546 = _0x19e947 && _0x3d745a(_0x19e947.get) ? _0x19e947.get(_0x1e1ceb) : _0x19e947 ? _0x19e947[_0x1e1ceb] : null;
        if (_0x3d745a(_0x83e546)) {
          return _0x83e546;
        } else {
          return null;
        }
      } catch (_0x2d22be) {
        return null;
      }
    }
    function _0x1e24dc(_0x89c76f) {
      if (!_0x89c76f) {
        return false;
      }
      return !!_0x5a8a00(_0x89c76f, _0x1273a8) && !!_0x5a8a00(_0x89c76f, _0x51bbcc);
    }
    function _0x54e59a(_0x325d7a) {
      try {
        var _0x7f25df = _0x3270c3(_0x4359d8);
        if (!_0x7f25df || !_0x7f25df.Table) {
          return;
        }
        var _0x24deee = _0x325d7a && (_0x325d7a.instance || _0x325d7a);
        if (!_0x24deee || !_0x24deee.exports) {
          return;
        }
        var _0x9ec0e3 = _0x24deee.exports;
        for (var _0x2d061f in _0x9ec0e3) {
          try {
            if (_0x9ec0e3[_0x2d061f] instanceof _0x7f25df.Table) {
              _0x4b5e91 = _0x9ec0e3[_0x2d061f];
              break;
            }
          } catch (_0x5ecd4e) {}
        }
      } catch (_0x59b7b6) {}
    }
    function _0x2f5297() {
      if (_0x2c9bed) {
        return;
      }
      _0x2c9bed = true;
      var _0x3d1363 = null;
      try {
        _0x3d1363 = _0x4359d8.WebAssembly || null;
      } catch (_0x3f5149) {
        _0x3d1363 = null;
      }
      if (!_0x3d1363) {
        try {
          _0x3d1363 = typeof WebAssembly !== "undefined" ? WebAssembly : null;
        } catch (_0x853a8a) {
          _0x3d1363 = null;
        }
      }
      if (!_0x3d1363) {
        return;
      }
      var _0x4a92f0 = ["instantiate", "instantiateStreaming"];
      for (var _0x7f72a = 0; _0x7f72a < _0x4a92f0.length; _0x7f72a++) {
        (function (_0x399995) {
          var _0x3b889d = null;
          try {
            _0x3b889d = _0x3d1363[_0x399995];
          } catch (_0x16962b) {
            _0x3b889d = null;
          }
          if (!_0x3d745a(_0x3b889d) || _0x3b889d.__ssOom860Wrapped) {
            return;
          }
          function _0x4ae49d() {
            var _0x5bb4c4 = null;
            try {
              _0x5bb4c4 = _0x3b889d.apply(this, arguments);
            } catch (_0x3c5292) {
              throw _0x3c5292;
            }
            if (_0x5bb4c4 && typeof _0x5bb4c4.then === "function") {
              _0x5bb4c4.then(function (_0x538755) {
                _0x54e59a(_0x538755);
              }, function () {});
            } else if (_0x5bb4c4 && typeof _0x5bb4c4 === "object") {
              _0x54e59a(_0x5bb4c4);
            }
            return _0x5bb4c4;
          }
          _0x4ae49d.__ssOom860Wrapped = true;
          _0x4ae49d.__ssOom860Original = _0x3b889d;
          _0x6ed2fb.push({
            obj: _0x3d1363,
            key: _0x399995,
            original: _0x3b889d
          });
          try {
            _0x3d1363[_0x399995] = _0x4ae49d;
          } catch (_0x2fb825) {}
        })(_0x4a92f0[_0x7f72a]);
      }
    }
    function _0x2d89ac() {
      for (var _0x27d53e = 0; _0x27d53e < _0x6ed2fb.length; _0x27d53e++) {
        var _0x47bf2d = _0x6ed2fb[_0x27d53e];
        try {
          if (_0x47bf2d.obj[_0x47bf2d.key] && _0x47bf2d.obj[_0x47bf2d.key].__ssOom860Wrapped) {
            _0x47bf2d.obj[_0x47bf2d.key] = _0x47bf2d.original;
          }
        } catch (_0x2bda40) {}
      }
      _0x6ed2fb = [];
      _0x2c9bed = false;
    }
    function _0x184744() {
      _0xe1e643 += 1;
      _0x5306b5 = Date.now();
      if (_0x424230()) {
        if (!_0x53bb64) {
          _0x53bb64 = "external";
        }
        _0x50073 = "already-installed";
        return {
          installed: false,
          reason: "already-installed",
          installedBy: _0x53bb64,
          attempts: _0xe1e643
        };
      }
      if (!_0x4bbfd7()) {
        _0x50073 = "no-factory";
        return {
          installed: false,
          reason: "no-factory",
          attempts: _0xe1e643
        };
      }
      var _0x7db02a = _0x93bc5e();
      if (!_0x1e24dc(_0x7db02a)) {
        _0x50073 = _0x7db02a ? "slots-not-ready" : "no-table";
        return {
          installed: false,
          reason: _0x50073,
          attempts: _0xe1e643
        };
      }
      var _0x1dcc70 = null;
      try {
        var _0x3694f6 = Object.assign({}, _0x4dc92c, {
          enableGuardA: _0x4dc92c.enableGuardA !== false && !_0x4359d8.__ssOomHarness954 && !_0x4359d8.__ssOomHarness948 && !_0x4359d8.__ssOomHarness886
        });
        _0x1dcc70 = _0x4359d8.createOomQuit2ReleaseHarness851(_0x3694f6);
      } catch (_0x51b78f) {
        _0x50073 = "factory-threw";
        return {
          installed: false,
          reason: "factory-threw",
          detail: String(_0x51b78f && _0x51b78f.message || _0x51b78f),
          attempts: _0xe1e643
        };
      }
      if (!_0x1dcc70 || !_0x3d745a(_0x1dcc70.install)) {
        _0x50073 = "bad-instance";
        return {
          installed: false,
          reason: "bad-instance",
          attempts: _0xe1e643
        };
      }
      _0x4359d8.__ssOom851 = _0x1dcc70;
      var _0x2fb876 = null;
      try {
        _0x2fb876 = _0x1dcc70.install();
      } catch (_0x5bcb83) {
        _0x50073 = "install-threw";
        return {
          installed: false,
          reason: "install-threw",
          detail: String(_0x5bcb83 && _0x5bcb83.message || _0x5bcb83),
          attempts: _0xe1e643
        };
      }
      _0xaecc1e += 1;
      _0x53bb64 = "auto";
      _0x77dde6 = _0x2fb876 || null;
      _0x50073 = "installed";
      _0x5f282c();
      return {
        installed: true,
        reason: "installed",
        installedBy: "auto",
        installResult: _0x2fb876,
        attempts: _0xe1e643
      };
    }
    function _0x11c76e() {
      var _0x12c14f = null;
      try {
        _0x12c14f = _0x184744();
      } catch (_0x135fa8) {
        _0x50073 = "tick-threw";
        return;
      }
      if (_0x12c14f && _0x12c14f.installed) {
        return;
      }
      if (_0xdc3788 > 0 && _0xe1e643 >= _0xdc3788) {
        _0x5f282c();
      }
    }
    function _0x3f7ea0(_0x3b9c3e) {
      if (_0x1ea943) {
        return _0x205d48();
      }
      _0x1ea943 = true;
      _0x50073 = "started";
      try {
        _0x2f5297();
      } catch (_0x3cac71) {}
      if (_0x3b9c3e && typeof _0x3b9c3e.pollIntervalMs === "number" && _0x3b9c3e.pollIntervalMs > 0) {
        _0x4ff349 = _0x3b9c3e.pollIntervalMs;
      }
      try {
        var _0x438508 = _0x184744();
        if (_0x438508 && _0x438508.installed) {
          return _0x205d48();
        }
      } catch (_0x4fc6d4) {}
      try {
        if (typeof setInterval === "function") {
          _0x3529f8 = setInterval(_0x11c76e, _0x4ff349);
        }
      } catch (_0x2f2083) {
        _0x3529f8 = null;
      }
      return _0x205d48();
    }
    function _0x5f282c() {
      try {
        if (_0x3529f8 !== null && typeof clearInterval === "function") {
          clearInterval(_0x3529f8);
        }
      } catch (_0x29683a) {}
      _0x3529f8 = null;
      _0x1ea943 = false;
      try {
        _0x2d89ac();
      } catch (_0x20b300) {}
      if (_0x50073 === "started") {
        _0x50073 = "stopped";
      }
      return _0x205d48();
    }
    function _0x205d48() {
      var _0x4110ac = null;
      var _0x4e84c4 = false;
      var _0x3f585c = false;
      try {
        _0x4110ac = _0x93bc5e();
        _0x4e84c4 = !!_0x4110ac;
        _0x3f585c = _0x1e24dc(_0x4110ac);
      } catch (_0x4324f5) {}
      return {
        version: _0x14e188,
        started: _0x1ea943,
        attempts: _0xe1e643,
        successfulInstalls: _0xaecc1e,
        installed: _0x424230(),
        installedBy: _0x53bb64,
        factoryPresent: _0x4bbfd7(),
        tableFound: _0x4e84c4,
        slotsReady: _0x3f585c,
        quitToMenuSlot: _0x1273a8,
        gmUnloadSceneSlot: _0x51bbcc,
        lastReason: _0x50073,
        lastCheckAt: _0x5306b5,
        createOptions: {
          mode: _0x4dc92c.mode,
          enableGuardA: _0x4dc92c.enableGuardA,
          enableGuardB: _0x4dc92c.enableGuardB
        }
      };
    }
    var _0x321c36 = {
      start: _0x3f7ea0,
      stop: _0x5f282c,
      tryInstallOnce: _0x184744,
      getStatus: _0x205d48
    };
    if (_0x581013.autoStart) {
      try {
        _0x3f7ea0();
      } catch (_0x184c05) {}
    }
    return _0x321c36;
  }
  return {
    VERSION_860: _0x14e188,
    QUIT_TO_MENU_MOVE_NEXT_860: _0x1273a8,
    GM_UNLOAD_SCENE_860: _0x51bbcc,
    DEFAULT_POLL_MS_860: _0x27da31,
    createOomQuit2AutoBootstrap860: _0x3c660f
  };
});
(function (_0x539808) {
  'use strict';

  if (!_0x539808 || _0x539808.__ssOom919Loaded) {
    return;
  }
  _0x539808.__ssOom919Loaded = true;
  _0x539808.__ssOom948Loaded = true;
  _0x539808.__ssOom954Loaded = true;
  var _0xd328e2 = "954-2gb-grow-and-gc-safe-v7";
  var _0x56286f = {
    "61519": {
      fi: 71412,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "53156": {
      fi: 172483,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52916": {
      fi: 163619,
      params: ["i32", "i32", "i32", "i32", "i32", "i32"],
      results: ["i32"]
    },
    "52931": {
      fi: 163673,
      params: ["i32", "i32"],
      results: []
    },
    "52716": {
      fi: 33393,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "30934": {
      fi: 25954,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "138294": {
      fi: 68830,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162441": {
      fi: 9389,
      params: ["i32", "i32", "i32"],
      results: ["i32"]
    },
    "162445": {
      fi: 16492,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162895": {
      fi: 3493,
      params: ["i32", "i32"],
      results: []
    },
    "138328": {
      fi: 68816,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162698": {
      fi: 161173,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162700": {
      fi: 161171,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "162706": {
      fi: 161168,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162683": {
      fi: 57576,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162684": {
      fi: 32290,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "162685": {
      fi: 57575,
      params: ["i32", "i32", "i32"],
      results: ["i32"]
    },
    "162831": {
      fi: 671,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "138586": {
      fi: 671,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "30929": {
      fi: 92345,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "30920": {
      fi: 41736,
      params: ["i32"],
      results: ["i32"]
    },
    "59350": {
      fi: 171010,
      params: ["i32", "i32"],
      results: []
    },
    "52884": {
      fi: 4966,
      params: ["i32", "i32", "i32", "i32", "i32", "i32"],
      results: []
    },
    "62467": {
      fi: 25955,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "30931": {
      fi: 92434,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "52891": {
      fi: 163594,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "38927": {
      fi: 33387,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "138209": {
      fi: 18123,
      params: ["i32"],
      results: ["i32"]
    },
    "62658": {
      fi: 92331,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "62671": {
      fi: 92320,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "53071": {
      fi: 172519,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52971": {
      fi: 172573,
      params: ["i32", "i32"],
      results: []
    },
    "62622": {
      fi: 92344,
      params: ["i32", "i32"],
      results: []
    },
    "33851": {
      fi: 1104,
      params: ["i32", "i32", "i32", "i32"],
      results: []
    },
    "52726": {
      fi: 58234,
      params: ["i32", "i32"],
      results: []
    },
    "111457": {
      fi: 188236,
      params: ["i32"],
      results: ["i32"]
    },
    "120931": {
      fi: 56827,
      params: ["i32"],
      results: []
    },
    "62466": {
      fi: 92435,
      params: ["i32", "i32"],
      results: []
    },
    "62482": {
      fi: 92425,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "56207": {
      fi: 171796,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "56208": {
      fi: 171800,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "56195": {
      fi: 33332,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "66302": {
      fi: 169922,
      params: ["i32", "i32"],
      results: []
    },
    "112389": {
      fi: 180789,
      params: ["i32", "i32"],
      results: []
    },
    "112394": {
      fi: 180784,
      params: ["i32", "i32"],
      results: []
    },
    "112334": {
      fi: 180815,
      params: ["i32", "i32"],
      results: []
    },
    "112338": {
      fi: 180813,
      params: ["i32", "i32"],
      results: []
    },
    "112368": {
      fi: 180801,
      params: ["i32", "i32"],
      results: []
    },
    "112375": {
      fi: 180795,
      params: ["i32", "i32"],
      results: []
    },
    "112667": {
      fi: 181116,
      params: ["i32", "i32"],
      results: []
    },
    "112670": {
      fi: 181114,
      params: ["i32", "i32"],
      results: []
    },
    "57380": {
      fi: 187494,
      params: ["i32", "i32"],
      results: []
    },
    "62714": {
      fi: 92296,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "52976": {
      fi: 172567,
      params: ["i32", "i32"],
      results: []
    },
    "52974": {
      fi: 172569,
      params: ["i32", "i32"],
      results: []
    },
    "60216": {
      fi: 171360,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "60282": {
      fi: 36654,
      params: ["i32", "i32", "i32"],
      results: []
    },
    "60284": {
      fi: 36653,
      params: ["i32", "i32"],
      results: ["i32"]
    },
    "56972": {
      fi: 187774,
      params: ["i32", "i32"],
      results: []
    },
    "56966": {
      fi: 63865,
      params: ["i32", "i32"],
      results: []
    },
    "56923": {
      fi: 187797,
      params: ["i32", "i32"],
      results: []
    },
    "56541": {
      fi: 63921,
      params: ["i32", "i32"],
      results: []
    },
    "56534": {
      fi: 188043,
      params: ["i32", "i32"],
      results: []
    },
    "48283": {
      fi: 96785,
      params: ["i32", "i32"],
      results: []
    },
    "48284": {
      fi: 96784,
      params: ["i32", "i32"],
      results: []
    },
    "48287": {
      params: ["i32", "i32"],
      results: []
    },
    "48297": {
      params: ["i32", "i32"],
      results: []
    },
    "48352": {
      fi: 96750,
      params: ["i32", "i32"],
      results: []
    },
    "48353": {
      fi: 96749,
      params: ["i32", "i32"],
      results: []
    },
    "48354": {
      params: ["i32", "i32"],
      results: []
    },
    "48358": {
      params: ["i32", "i32"],
      results: []
    }
  };
  var _0x524c9e = 61519;
  var _0x98712b = 53156;
  var _0xa5b73c = 52916;
  var _0x2b5d56 = 52891;
  var _0x318d14 = 38927;
  var _0x18e037 = 52931;
  var _0x3c67e3 = 52716;
  var _0x32457e = 30934;
  var _0xf4abd9 = 138294;
  var _0x1b22e4 = 162441;
  var _0x36ab19 = 162445;
  var _0x7be758 = 162895;
  var _0x19336e = 138328;
  var _0x214e22 = 162698;
  var _0x45e137 = 162700;
  var _0x43ddbe = 162706;
  var _0x484bfc = 162683;
  var _0x3da5be = 162684;
  var _0x30b8d9 = 162685;
  var _0x56cfef = 162831;
  var _0x2543c0 = 138586;
  var _0x3f1e17 = 30929;
  var _0x33e4af = 30920;
  var _0x85a4b4 = 59350;
  var _0xc38d19 = 52884;
  var _0x535ddb = 62467;
  var _0x75c1ed = 30931;
  var _0x59203b = 138209;
  var _0x5ddf63 = 62658;
  var _0x2fd787 = 62671;
  var _0x5c49b9 = 53071;
  var _0x49db92 = 52971;
  var _0x5b1d3e = 284;
  var _0x42de54 = 384;
  var _0x1f8aaf = 12;
  var _0x5f1066 = 64;
  var _0x294e6e = 80;
  var _0x5782b9 = 72;
  var _0x3b8ab8 = 76;
  var _0x40b089 = 51;
  var _0x483cd5 = 52;
  var _0x32d99d = 56;
  var _0x4d2c10 = 6;
  var _0x42c7df = 7;
  var _0x13b384 = _0x539808.__ssOomConfig954 = _0x539808.__ssOomConfig948 = _0x539808.__ssOomConfig886 = _0x539808.__ssOomConfig876 = Object.assign({
    enableGuardA: true,
    enableGuardB: true,
    enableGuardC_ClearMemory: true,
    enableGuardC_ClampCameraNoise: true,
    enableGuardC_AdditiveInFlightUnload: true,
    enableGuardD_PreSaveRelease: true,
    cameraNoisePlaceholderSize: 4
  }, _0x539808.__ssOomConfig954 || _0x539808.__ssOomConfig948 || _0x539808.__ssOomConfig886 || _0x539808.__ssOomConfig876 || {});
  var _0x6be5f5 = {
    version: _0xd328e2,
    installed: false,
    installing: false,
    rollbackFailed: false,
    installTimestamp: 0,
    gmPtr: 0,
    rmPtr: 0,
    activeSceneLoadPtr: 0,
    pendingOutgoingSceneLoad: 0,
    currentTransitionActivated: true,
    preFetchReleasesDeferred: 0,
    destroyedAdditivePruned: 0,
    knownAdditiveScenes: Object.create(null),
    pendingAdditiveCleanup: [],
    orphanScenesUnloaded: [],
    salcOnDisableCalls: 0,
    salcLoadRoutineCalls: 0,
    salcLateOrphanSweeps: 0,
    gamepadPlatformScopeHits: 0,
    optionalHooksInstalled: [],
    unloadSceneCalls: 0,
    onSceneUnloadedCalls: 0,
    beginRoutineMoveNextCalls: 0,
    beginSceneTransitionMoveNextCalls: 0,
    activationCompleteCalls: 0,
    returnToMainMenuCalls: 0,
    setLoadedGameDataCalls: 0,
    timePassesCheckCalls: 0,
    recordEndTimeCalls: 0,
    isClearMemoryCalls: 0,
    cameraNoiseClampedCount: 0,
    saveGameCalls: 0,
    additiveUnloadCalls: 0,
    additiveInFlightUnloadedCount: 0,
    getRmCalls: 0,
    trackedReleaseCalls: 0,
    abiReleases: 0,
    c64Releases: 0,
    releasedCount: 0,
    releaseFailedCount: 0,
    quitReleaseCount: 0,
    transitionReleaseCount: 0,
    preSaveReleaseCount: 0,
    gateSaveBridges: {
      count: 0,
      lastBridgedScene: "",
      lastBridgedGate: "",
      lastBridgedAt: "",
      lastLayout: ""
    },
    gateSaveReads: [],
    skippedNullCount: 0,
    skippedSameHandleCount: 0,
    typeErrors: 0,
    errors: [],
    releaseLog: [],
    originals: {},
    wrappedSlots: {},
    hookedSlots: [],
    synthSkipped: [33851, 52726, 111457, 120931],
    oqm851Installed: false,
    oqm851InstallResult: null,
    loaderStats: {
      wasmBinaryCleared: false,
      gzipWorkersTerminated: 0,
      uwrPayloadsCleared: 0
    }
  };
  function _0x59eb9b(_0x3010d0) {
    if (_0x6be5f5.errors.length >= 200) {
      _0x6be5f5.errors.splice(0, _0x6be5f5.errors.length - 199);
    }
    _0x6be5f5.errors.push(String(_0x3010d0));
  }
  function _0x346b76() {
    try {
      if (_0x539808.OomQuit2ReleaseHarness851 && typeof _0x539808.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851 === "function") {
        return _0x539808.OomQuit2ReleaseHarness851.wrapJsAsWasmTableFunction851;
      }
    } catch (_0x56650b) {}
    return _0x3e5750;
  }
  var _0x35da1f = {
    i32: 127,
    i64: 126,
    f32: 125,
    f64: 124
  };
  function _0x504dce(_0x243ea9) {
    var _0xb93bd4 = [];
    _0x243ea9 >>>= 0;
    do {
      var _0x3db256 = _0x243ea9 & 127;
      _0x243ea9 >>>= 7;
      if (_0x243ea9 !== 0) {
        _0x3db256 |= 128;
      }
      _0xb93bd4.push(_0x3db256);
    } while (_0x243ea9 !== 0);
    return _0xb93bd4;
  }
  function _0x3e5750(_0x482499, _0xdc6758, _0x363fa3) {
    _0xdc6758 = _0xdc6758 || [];
    _0x363fa3 = _0x363fa3 || [];
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: _0xdc6758,
          results: _0x363fa3
        }, _0x482499);
      } catch (_0x159d7a) {}
    }
    if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
      return _0x482499;
    }
    var _0x2e6d04 = _0xdc6758.map(function (_0x9a9903) {
      return _0x35da1f[_0x9a9903] || 127;
    });
    var _0x4e1e5f = _0x363fa3.map(function (_0x4b5b7d) {
      return _0x35da1f[_0x4b5b7d] || 127;
    });
    var _0x2af90a = [1, 96].concat(_0x504dce(_0x2e6d04.length), _0x2e6d04, _0x504dce(_0x4e1e5f.length), _0x4e1e5f);
    var _0xd6bdb9 = [1, 1, 101, 1, 102, 0, 0];
    var _0x58cf51 = [1, 0];
    var _0x1442bb = [1, 1, 119, 0, 1];
    var _0x18ca34 = [0];
    for (var _0x112096 = 0; _0x112096 < _0x2e6d04.length; _0x112096++) {
      _0x18ca34 = _0x18ca34.concat([32], _0x504dce(_0x112096));
    }
    _0x18ca34.push(16, 0, 11);
    var _0x4fbfe7 = [1].concat(_0x504dce(_0x18ca34.length), _0x18ca34);
    function _0x25e527(_0x167e37, _0x54ab12) {
      return [_0x167e37].concat(_0x504dce(_0x54ab12.length), _0x54ab12);
    }
    var _0x3d1cd8 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x25e527(1, _0x2af90a), _0x25e527(2, _0xd6bdb9), _0x25e527(3, _0x58cf51), _0x25e527(7, _0x1442bb), _0x25e527(10, _0x4fbfe7)));
    return new WebAssembly.Instance(new WebAssembly.Module(_0x3d1cd8), {
      e: {
        f: _0x482499
      }
    }).exports.w;
  }
  function _0x4efeb4(_0x9dfb97) {
    var _0x4b5e99 = _0x56286f[String(_0x9dfb97)];
    if (_0x4b5e99) {
      return {
        params: _0x4b5e99.params.slice(),
        results: _0x4b5e99.results.slice()
      };
    } else {
      return null;
    }
  }
  function _0x4bb664(_0x670aaf) {
    if (!_0x670aaf) {
      return null;
    }
    if (_0x670aaf.wasmTable && typeof _0x670aaf.wasmTable.get === "function") {
      return _0x670aaf.wasmTable;
    }
    if (_0x670aaf.asm && _0x670aaf.asm.kl && typeof _0x670aaf.asm.kl.get === "function") {
      return _0x670aaf.asm.kl;
    }
    return null;
  }
  function _0x103134(_0x1e42e4, _0x4775da) {
    return typeof WebAssembly !== "undefined" && !!WebAssembly.Table && !!(_0x4775da instanceof WebAssembly.Table) || !!_0x1e42e4 && !!_0x1e42e4.asm && typeof _0x1e42e4.asm.dl === "function" && typeof _0x1e42e4.asm.fl === "function" && typeof _0x1e42e4.asm.el === "function";
  }
  var _0xd0ab29 = null;
  var _0x395f6b = null;
  function _0x532945(_0xfca58f) {
    if (!_0xfca58f) {
      return null;
    }
    var _0x8c10c7 = [_0xfca58f.asm && _0xfca58f.asm.Kk, _0xfca58f.asm && _0xfca58f.asm.il, _0xfca58f.wasmMemory, _0xfca58f.HEAPU8, _0xfca58f.HEAPU32, _0xfca58f.HEAP32];
    for (var _0x1546a0 = 0; _0x1546a0 < _0x8c10c7.length; _0x1546a0++) {
      var _0x559ce1 = _0x8c10c7[_0x1546a0];
      if (_0x559ce1 && _0x559ce1.buffer && !_0x559ce1.buffer.detached && _0x559ce1.buffer.byteLength > 0) {
        return _0x559ce1.buffer;
      }
    }
    return null;
  }
  function _0xb3c410(_0x156b71) {
    if (_0xd0ab29 !== _0x156b71) {
      _0xd0ab29 = _0x156b71;
      _0x395f6b = new Uint32Array(_0x156b71);
    }
    return _0x395f6b;
  }
  function _0x76e32d(_0x289b2f, _0x3c13f5, _0x530368) {
    if (!_0x289b2f || _0x289b2f.detached) {
      return false;
    }
    var _0x189a98 = _0x3c13f5 >>> 0;
    var _0x48c2ab = _0x530368 == null ? 88 : _0x530368;
    return _0x189a98 >= 1024 && (_0x189a98 & 3) === 0 && Number.isFinite(_0x48c2ab) && _0x48c2ab >= 0 && _0x189a98 + _0x48c2ab <= _0x289b2f.byteLength;
  }
  function _0x4df9c8(_0x4bb11d, _0x177b99) {
    return _0xb3c410(_0x4bb11d)[_0x177b99 >>> 0 >>> 2] >>> 0;
  }
  function _0x39ddbc(_0x536e83, _0x4233c9, _0x424b8d) {
    _0xb3c410(_0x536e83)[_0x4233c9 >>> 0 >>> 2] = _0x424b8d >>> 0;
  }
  var _0x4e9306 = 0;
  function _0x58b2cd(_0x52a33a, _0x366b36, _0x3fbd60) {
    var _0x4c2d3a = _0x366b36 >>> 0;
    if (!_0x52a33a || _0x52a33a.detached || _0x4c2d3a < 1024 || _0x4c2d3a >= _0x52a33a.byteLength) {
      return "";
    }
    var _0x172f33 = new Uint8Array(_0x52a33a);
    var _0x59dc6b = Math.min(_0x52a33a.byteLength, _0x4c2d3a + (_0x3fbd60 || 64));
    var _0x443d3c = "";
    for (var _0x5a3151 = _0x4c2d3a; _0x5a3151 < _0x59dc6b; _0x5a3151++) {
      var _0x5217e8 = _0x172f33[_0x5a3151];
      if (_0x5217e8 === 0) {
        break;
      }
      if (_0x5217e8 < 32 || _0x5217e8 > 126) {
        return "";
      }
      _0x443d3c += String.fromCharCode(_0x5217e8);
    }
    return _0x443d3c;
  }
  function _0x414ada(_0xcb2b8f, _0x482704) {
    var _0x5ed565 = _0x482704 >>> 0;
    if (!_0x76e32d(_0xcb2b8f, _0x5ed565, 24)) {
      return false;
    }
    var _0x2a16b5 = _0x4df9c8(_0xcb2b8f, _0x5ed565);
    if (_0x4e9306 !== 0) {
      return _0x2a16b5 === _0x4e9306;
    }
    if (!_0x76e32d(_0xcb2b8f, _0x2a16b5, 16)) {
      return false;
    }
    var _0x2042c4 = _0x4df9c8(_0xcb2b8f, _0x2a16b5 + 8);
    if (_0x58b2cd(_0xcb2b8f, _0x2042c4, 32) === "SceneLoad") {
      _0x4e9306 = _0x2a16b5;
      return true;
    }
    return false;
  }
  function _0x4c74ac(_0xd61d0e, _0x4f6a20) {
    var _0x2e1601 = _0x4f6a20 >>> 0;
    if (!_0x76e32d(_0xd61d0e, _0x2e1601, 40)) {
      return false;
    }
    var _0x2a580d = _0x4df9c8(_0xd61d0e, _0x2e1601);
    if (!_0x76e32d(_0xd61d0e, _0x2a580d, 16)) {
      return false;
    }
    var _0x10d015 = _0x58b2cd(_0xd61d0e, _0x4df9c8(_0xd61d0e, _0x2a580d + 8), 48);
    if (_0x10d015 && _0x10d015.indexOf("Operation") !== -1) {
      return true;
    }
    if (_0x76e32d(_0xd61d0e, _0x2a580d, 32)) {
      var _0x269e8d = _0x4df9c8(_0xd61d0e, _0x2a580d + 28);
      if (_0x76e32d(_0xd61d0e, _0x269e8d, 16)) {
        var _0x37dee1 = _0x58b2cd(_0xd61d0e, _0x4df9c8(_0xd61d0e, _0x269e8d + 8), 48);
        if (_0x37dee1 && _0x37dee1.indexOf("Operation") !== -1) {
          return true;
        }
      }
    }
    return false;
  }
  function _0xfef47e(_0x21c198, _0x4f5530) {
    return _0x4df9c8(_0x21c198, _0x4f5530) !== 0 || _0x4df9c8(_0x21c198, _0x4f5530 + 4) !== 0 || _0x4df9c8(_0x21c198, _0x4f5530 + 8) !== 0;
  }
  function _0x5aac94(_0x35d62c, _0x4d5997, _0x3285c2, _0x42d4b9, _0x4778ad) {
    return _0x4df9c8(_0x35d62c, _0x4d5997) === _0x3285c2 && _0x4df9c8(_0x35d62c, _0x4d5997 + 4) === _0x42d4b9 && _0x4df9c8(_0x35d62c, _0x4d5997 + 8) === _0x4778ad;
  }
  function _0x829dc6(_0x4a7aec, _0x5e160f) {
    return _0x76e32d(_0x4a7aec, _0x5e160f, 24) && _0xfef47e(_0x4a7aec, (_0x5e160f >>> 0) + _0x1f8aaf);
  }
  function _0x2058ce(_0x4fccae, _0xef6667, _0x4c4707, _0x3e39ae) {
    if (_0x103134(_0x4c4707, _0x3e39ae)) {
      return false;
    }
    return _0x76e32d(_0x4fccae, _0xef6667, _0x294e6e + 16) && _0xfef47e(_0x4fccae, (_0xef6667 >>> 0) + _0x5f1066);
  }
  function _0x3ec291(_0x4d8c29, _0x3ae2ea, _0x21cd74) {
    var _0x26a8c9 = _0x532945(_0x4d8c29);
    var _0x446a40 = _0x21cd74 >>> 0;
    if (!_0x76e32d(_0x26a8c9, _0x446a40, 24) || _0x829dc6(_0x26a8c9, _0x446a40)) {
      return false;
    }
    if (_0x103134(_0x4d8c29, _0x3ae2ea)) {
      return true;
    }
    if (!_0x76e32d(_0x26a8c9, _0x446a40, _0x294e6e + 16)) {
      return false;
    }
    return !_0x2058ce(_0x26a8c9, _0x446a40, _0x4d8c29, _0x3ae2ea);
  }
  function _0x15d2b7(_0x1a78d9, _0x543eda, _0xb392d, _0x472541) {
    if (_0x76e32d(_0xb392d, _0x472541, _0x42de54 + 4)) {
      return _0x4df9c8(_0xb392d, (_0x472541 >>> 0) + _0x42de54);
    }
    return 0;
  }
  function _0x362608(_0x346bb9, _0x77891b) {
    if (_0x76e32d(_0x346bb9, _0x77891b, _0x5b1d3e + 4)) {
      return _0x4df9c8(_0x346bb9, (_0x77891b >>> 0) + _0x5b1d3e);
    } else {
      return 0;
    }
  }
  function _0x571ade(_0x56ec3a, _0x2d93ab, _0x2807de, _0x575929, _0x1707a1, _0x36d34d) {
    if (!_0x56ec3a || _0x2d93ab < 0) {
      return false;
    }
    try {
      if (typeof _0x56ec3a.length === "number" && _0x2d93ab >= _0x56ec3a.length) {
        return false;
      }
      var _0x5bd66a = _0x56ec3a.get(_0x2d93ab);
      if (typeof _0x5bd66a !== "function") {
        return false;
      }
      var _0x608935 = _0x575929 && _0x1707a1 ? {
        params: _0x575929,
        results: _0x1707a1
      } : _0x4efeb4(_0x2d93ab);
      if (!_0x608935) {
        return false;
      }
      var _0x599ac9 = _0x2807de(_0x5bd66a);
      var _0x5532d4 = _0x599ac9;
      if (typeof WebAssembly !== "undefined") {
        _0x5532d4 = _0x346b76()(_0x599ac9, _0x608935.params, _0x608935.results);
      }
      try {
        _0x5532d4.__ssWrapped886 = true;
        _0x5532d4.__ssWrapped876 = true;
        _0x5532d4.__ssOrig886 = _0x5bd66a;
        _0x5532d4.__ssOrig876 = _0x5bd66a;
        _0x599ac9.__ssWrapped886 = true;
        _0x599ac9.__ssWrapped876 = true;
        _0x599ac9.__ssOrig886 = _0x5bd66a;
      } catch (_0xf13a0) {}
      _0x36d34d.push({
        slot: _0x2d93ab,
        before: _0x5bd66a,
        after: _0x5532d4
      });
      return true;
    } catch (_0x5c2385) {
      if (_0x5c2385 && _0x5c2385.name === "TypeError") {
        _0x6be5f5.typeErrors++;
      }
      _0x59eb9b("wrapSlot886(" + _0x2d93ab + "): " + (_0x5c2385 && _0x5c2385.message ? _0x5c2385.message : String(_0x5c2385)));
      return false;
    }
  }
  var _0x3f4038 = null;
  var _0x1095d2 = null;
  function _0x3ee239(_0x284bf7) {
    var _0x1b7cc4 = _0x532945(_0x284bf7);
    if (!(_0x1b7cc4 instanceof ArrayBuffer)) {
      return null;
    }
    if (_0x3f4038 !== _0x1b7cc4) {
      _0x3f4038 = _0x1b7cc4;
      try {
        _0x1095d2 = new DataView(_0x1b7cc4);
      } catch (_0x39a370) {
        return null;
      }
    }
    return _0x1095d2;
  }
  function _0x3abe33(_0x1dec40) {
    if (_0x6be5f5.rmPtr !== 0) {
      return _0x6be5f5.rmPtr;
    }
    try {
      var _0x7b3bad = _0x1dec40.get(_0x59203b);
      if (typeof _0x7b3bad === "function") {
        var _0x167c5e = _0x7b3bad(0) >>> 0;
        if (_0x167c5e !== 0) {
          _0x6be5f5.rmPtr = _0x167c5e;
        }
      }
    } catch (_0x2e4ec1) {}
    return _0x6be5f5.rmPtr;
  }
  var _0x1ff142 = false;
  var _0x3f4337 = new Map();
  function _0xc71c6e(_0xb82ec1) {
    _0x3f4337.set(_0xb82ec1, true);
    while (_0x3f4337.size > 512) {
      _0x3f4337.delete(_0x3f4337.keys().next().value);
    }
  }
  function _0x179f48(_0x160a71, _0x417fa1, _0x181248, _0x314198, _0x8b37eb) {
    _0x181248 >>>= 0;
    var _0x461885 = _0x532945(_0x160a71);
    if (!_0x76e32d(_0x461885, _0x181248, _0x314198 + 12)) {
      _0x6be5f5.skippedNullCount++;
      return false;
    }
    if (_0x314198 === _0x5f1066 && _0x103134(_0x160a71, _0x417fa1)) {
      return false;
    }
    var _0x588194 = _0x181248 + _0x314198;
    var _0x11036f = _0x4df9c8(_0x461885, _0x588194);
    var _0x485d04 = _0x4df9c8(_0x461885, _0x588194 + 4);
    var _0x230155 = _0x4df9c8(_0x461885, _0x588194 + 8);
    if (_0x11036f === 0 && _0x485d04 === 0 && _0x230155 === 0) {
      _0x6be5f5.skippedNullCount++;
      return false;
    }
    var _0x472def = _0x11036f + ":" + _0x485d04 + ":" + _0x230155;
    if (_0x1ff142) {
      _0x6be5f5.skippedSameHandleCount++;
      return false;
    }
    var _0x2178d5 = _0x314198 === _0x1f8aaf && _0x103134(_0x160a71, _0x417fa1) && _0x160a71 && _0x160a71.asm && typeof _0x160a71.asm.Kk === "object";
    if (_0x2178d5 && !_0x414ada(_0x461885, _0x181248)) {
      _0x6be5f5.skippedNullCount++;
      return false;
    }
    if (_0x3f4337.has(_0x472def)) {
      _0x6be5f5.skippedSameHandleCount++;
      if (_0x2178d5 && _0x414ada(_0x461885, _0x181248) && _0x5aac94(_0x461885, _0x588194, _0x11036f, _0x485d04, _0x230155)) {
        _0x39ddbc(_0x461885, _0x588194, 0);
        _0x39ddbc(_0x461885, _0x588194 + 4, 0);
        _0x39ddbc(_0x461885, _0x588194 + 8, 0);
        return true;
      }
      return false;
    }
    if (_0x2178d5) {
      if (!_0x4c74ac(_0x461885, _0x11036f)) {
        _0xc71c6e(_0x472def);
        if (_0x414ada(_0x461885, _0x181248) && _0x5aac94(_0x461885, _0x588194, _0x11036f, _0x485d04, _0x230155)) {
          _0x39ddbc(_0x461885, _0x588194, 0);
          _0x39ddbc(_0x461885, _0x588194 + 4, 0);
          _0x39ddbc(_0x461885, _0x588194 + 8, 0);
        }
        _0x6be5f5.skippedSameHandleCount++;
        return true;
      }
      var _0x472229 = _0x4df9c8(_0x461885, _0x11036f + 20) | 0;
      var _0x46bb28 = _0x4df9c8(_0x461885, _0x11036f + 36) | 0;
      if (_0x472229 <= 0 || _0x472229 > 4096 || _0x46bb28 !== (_0x485d04 | 0)) {
        _0xc71c6e(_0x472def);
        if (_0x414ada(_0x461885, _0x181248) && _0x5aac94(_0x461885, _0x588194, _0x11036f, _0x485d04, _0x230155)) {
          _0x39ddbc(_0x461885, _0x588194, 0);
          _0x39ddbc(_0x461885, _0x588194 + 4, 0);
          _0x39ddbc(_0x461885, _0x588194 + 8, 0);
        }
        _0x6be5f5.skippedSameHandleCount++;
        return true;
      }
    }
    _0x1ff142 = true;
    try {
      var _0x22e586 = !!_0x160a71 && !!_0x160a71.asm && typeof _0x160a71.asm.fl === "function";
      var _0x4396ae = !!_0x160a71 && !!_0x160a71.asm && typeof _0x160a71.asm.dl === "function" && typeof _0x160a71.asm.fl === "function" && typeof _0x160a71.asm.el === "function";
      var _0x2dba3b = 0;
      var _0x14b9a6 = 0;
      var _0x44fd3e = false;
      var _0x2e1a6c = false;
      var _0x1b9ca7 = 0;
      var _0x56516c = 0;
      var _0x1f9d92 = 0;
      var _0x542f2f = false;
      var _0x15db98 = false;
      try {
        if (_0x4396ae) {
          _0x2dba3b = _0x160a71.asm.dl() >>> 0;
          _0x44fd3e = true;
          _0x14b9a6 = _0x160a71.asm.fl(16) >>> 0;
          _0x461885 = _0x532945(_0x160a71);
          if (!_0x76e32d(_0x461885, _0x14b9a6, 16)) {
            throw new Error("invalid C shadow-stack handle scratch");
          }
          _0x39ddbc(_0x461885, _0x14b9a6, _0x11036f);
          _0x39ddbc(_0x461885, _0x14b9a6 + 4, _0x485d04);
          _0x39ddbc(_0x461885, _0x14b9a6 + 8, _0x230155);
          _0x39ddbc(_0x461885, _0x14b9a6 + 12, _0x181248);
        } else {
          if (_0x22e586 || _0x103134(_0x160a71, _0x417fa1)) {
            throw new Error("C shadow-stack exports unavailable for live release");
          }
          _0x461885 = _0x532945(_0x160a71);
          if (!_0x76e32d(_0x461885, _0x181248, _0x294e6e + 16)) {
            throw new Error("invalid synthetic handle scratch");
          }
          _0x14b9a6 = _0x181248 + _0x294e6e;
          _0x1b9ca7 = _0x4df9c8(_0x461885, _0x14b9a6);
          _0x56516c = _0x4df9c8(_0x461885, _0x14b9a6 + 4);
          _0x1f9d92 = _0x4df9c8(_0x461885, _0x14b9a6 + 8);
          _0x2e1a6c = true;
          _0x39ddbc(_0x461885, _0x14b9a6, _0x11036f);
          _0x39ddbc(_0x461885, _0x14b9a6 + 4, _0x485d04);
          _0x39ddbc(_0x461885, _0x14b9a6 + 8, _0x230155);
        }
        var _0x40ecb5 = _0x3abe33(_0x417fa1);
        var _0xd061d = null;
        if (_0x40ecb5 !== 0) {
          try {
            _0xd061d = _0x417fa1.get(_0x36ab19);
          } catch (_0x3c3c1e) {}
        }
        if (_0x40ecb5 !== 0 && typeof _0xd061d === "function") {
          _0xc71c6e(_0x472def);
          _0xd061d(_0x40ecb5, _0x14b9a6, 0);
          _0x542f2f = true;
        } else {
          var _0x24f64f = null;
          try {
            _0x24f64f = _0x417fa1.get(_0x7be758);
          } catch (_0x393c1e) {}
          if (typeof _0x24f64f === "function") {
            _0xc71c6e(_0x472def);
            _0x24f64f(_0x14b9a6, 0);
            _0x542f2f = true;
          }
        }
      } catch (_0x4880e1) {
        if (typeof _0x4880e1 === "number") {
          _0x15db98 = true;
        } else {
          _0x59eb9b("release(" + _0x8b37eb + "@" + _0x314198 + "): " + (_0x4880e1 && _0x4880e1.message ? _0x4880e1.message : String(_0x4880e1)));
        }
      } finally {
        if (_0x44fd3e) {
          try {
            _0x160a71.asm.el(_0x2dba3b);
          } catch (_0x214ba5) {
            _0x59eb9b("stackRestore(" + _0x8b37eb + "): " + (_0x214ba5 && _0x214ba5.message ? _0x214ba5.message : String(_0x214ba5)));
          }
        } else if (_0x2e1a6c) {
          try {
            _0x461885 = _0x532945(_0x160a71);
            if (!_0x76e32d(_0x461885, _0x14b9a6, 12)) {
              throw new Error("memory unavailable");
            }
            _0x39ddbc(_0x461885, _0x14b9a6, _0x1b9ca7);
            _0x39ddbc(_0x461885, _0x14b9a6 + 4, _0x56516c);
            _0x39ddbc(_0x461885, _0x14b9a6 + 8, _0x1f9d92);
          } catch (_0x13e9ca) {
            _0x59eb9b("scratchRestore(" + _0x8b37eb + "): " + (_0x13e9ca && _0x13e9ca.message ? _0x13e9ca.message : String(_0x13e9ca)));
          }
        }
      }
      if (!_0x542f2f) {
        if (_0x15db98) {
          _0x461885 = _0x532945(_0x160a71);
          if ((!_0x2178d5 || _0x414ada(_0x461885, _0x181248)) && _0x76e32d(_0x461885, _0x181248, _0x314198 + 12) && _0x5aac94(_0x461885, _0x588194, _0x11036f, _0x485d04, _0x230155)) {
            _0x39ddbc(_0x461885, _0x588194, 0);
            _0x39ddbc(_0x461885, _0x588194 + 4, 0);
            _0x39ddbc(_0x461885, _0x588194 + 8, 0);
          }
          _0x6be5f5.skippedSameHandleCount++;
          return true;
        }
        _0x6be5f5.releaseFailedCount++;
        return false;
      }
      _0x461885 = _0x532945(_0x160a71);
      if (!_0x76e32d(_0x461885, _0x181248, _0x314198 + 12)) {
        _0x6be5f5.releaseFailedCount++;
        _0x59eb9b("release(" + _0x8b37eb + "@" + _0x314198 + "): source unavailable after release");
        return false;
      }
      if ((!_0x2178d5 || _0x414ada(_0x461885, _0x181248)) && _0x5aac94(_0x461885, _0x588194, _0x11036f, _0x485d04, _0x230155)) {
        _0x39ddbc(_0x461885, _0x588194, 0);
        _0x39ddbc(_0x461885, _0x588194 + 4, 0);
        _0x39ddbc(_0x461885, _0x588194 + 8, 0);
      }
      _0x6be5f5.releasedCount++;
      if (_0x314198 === _0x1f8aaf) {
        _0x6be5f5.abiReleases++;
      } else {
        _0x6be5f5.c64Releases++;
      }
      var _0x2686da = String(_0x8b37eb);
      if (_0x2686da.indexOf("quit") === 0 || _0x2686da.indexOf("ReturnToMainMenu") >= 0) {
        _0x6be5f5.quitReleaseCount++;
      } else if (_0x2686da.indexOf("presave") === 0) {
        _0x6be5f5.preSaveReleaseCount++;
      } else {
        _0x6be5f5.transitionReleaseCount++;
      }
      if (_0x6be5f5.releaseLog.length < 64) {
        _0x6be5f5.releaseLog.push({
          reason: _0x8b37eb,
          sceneLoadPtr: _0x181248,
          internalOp: _0x11036f,
          version: _0x485d04,
          srcOff: _0x314198
        });
      }
      return true;
    } finally {
      _0x1ff142 = false;
    }
  }
  function _0x42b623(_0x435318, _0x18c0b9, _0x1d57ef, _0x277af6) {
    var _0x50c7f8 = _0x1d57ef >>> 0;
    var _0x464113 = _0x532945(_0x435318);
    if (!_0x76e32d(_0x464113, _0x50c7f8, 24)) {
      _0x6be5f5.skippedNullCount++;
      return false;
    }
    var _0x54dfd6 = _0x829dc6(_0x464113, _0x50c7f8);
    var _0x427eb9 = _0x2058ce(_0x464113, _0x50c7f8, _0x435318, _0x18c0b9);
    if (!_0x54dfd6 && !_0x427eb9) {
      _0x6be5f5.skippedNullCount++;
      return false;
    }
    if (_0x54dfd6 && _0x427eb9 && !_0x103134(_0x435318, _0x18c0b9)) {
      var _0x58855c = _0x50c7f8 + _0x1f8aaf;
      var _0x7ef829 = _0x50c7f8 + _0x5f1066;
      var _0x4aa319 = _0x4df9c8(_0x464113, _0x58855c);
      var _0x2eeed1 = _0x4df9c8(_0x464113, _0x58855c + 4);
      var _0x25fb40 = _0x4df9c8(_0x464113, _0x58855c + 8);
      if (_0x5aac94(_0x464113, _0x7ef829, _0x4aa319, _0x2eeed1, _0x25fb40)) {
        _0x6be5f5.skippedSameHandleCount++;
        if (!_0x179f48(_0x435318, _0x18c0b9, _0x50c7f8, _0x1f8aaf, _0x277af6)) {
          return false;
        }
        _0x464113 = _0x532945(_0x435318);
        if (!_0x103134(_0x435318, _0x18c0b9) && _0x76e32d(_0x464113, _0x50c7f8, _0x5f1066 + 12) && _0x5aac94(_0x464113, _0x7ef829, _0x4aa319, _0x2eeed1, _0x25fb40)) {
          _0x39ddbc(_0x464113, _0x7ef829, 0);
          _0x39ddbc(_0x464113, _0x7ef829 + 4, 0);
          _0x39ddbc(_0x464113, _0x7ef829 + 8, 0);
        }
        return _0x3ec291(_0x435318, _0x18c0b9, _0x50c7f8);
      }
    }
    if (_0x54dfd6 && !_0x179f48(_0x435318, _0x18c0b9, _0x50c7f8, _0x1f8aaf, _0x277af6)) {
      return false;
    }
    if (_0x427eb9 && !_0x103134(_0x435318, _0x18c0b9) && !_0x179f48(_0x435318, _0x18c0b9, _0x50c7f8, _0x5f1066, _0x277af6)) {
      return false;
    }
    return _0x3ec291(_0x435318, _0x18c0b9, _0x50c7f8);
  }
  var _0x34bb6d = ["left", "right", "top", "bot", "door"];
  function _0x1f86f2(_0x28979d) {
    if (!_0x28979d || typeof _0x28979d !== "string") {
      return false;
    }
    for (var _0xcbff26 = 0; _0xcbff26 < _0x34bb6d.length; _0xcbff26++) {
      var _0x3f272e = _0x34bb6d[_0xcbff26];
      if (_0x28979d.length > _0x3f272e.length && _0x28979d.indexOf(_0x3f272e) === 0) {
        return true;
      }
    }
    return false;
  }
  function _0xf193bb(_0x55aa99, _0x33a024, _0x4d707a) {
    var _0x2fff86 = _0x4d707a >>> 0;
    if (_0x2fff86 < 1024 || (_0x2fff86 & 3) !== 0 || _0x2fff86 + 12 > _0x55aa99.byteLength) {
      return "";
    }
    var _0x4e2b37;
    try {
      _0x4e2b37 = _0x33a024.getUint32(_0x2fff86 + 8, true) | 0;
    } catch (_0xbf17f1) {
      return "";
    }
    if (_0x4e2b37 <= 0 || _0x4e2b37 > 64 || _0x2fff86 + 12 + _0x4e2b37 * 2 > _0x55aa99.byteLength) {
      return "";
    }
    var _0x507239 = "";
    try {
      for (var _0x262079 = 0; _0x262079 < _0x4e2b37; _0x262079++) {
        _0x507239 += String.fromCharCode(_0x33a024.getUint16(_0x2fff86 + 12 + _0x262079 * 2, true));
      }
    } catch (_0x53a165) {
      return "";
    }
    return _0x507239;
  }
  function _0x37dd5d(_0x4961f4) {
    if (_0x6be5f5.gateSaveReads.length < 24) {
      _0x6be5f5.gateSaveReads.push(_0x4961f4);
    }
  }
  function _0x1b4bbd(_0x172843, _0x12171d, _0x1487bc, _0x21d52b, _0x6dbb7, _0x1aa94c, _0x3ff16e, _0x2b5e90, _0x289fdc, _0x29ee21, _0x1339c6, _0x2671cb) {
    try {
      _0x1487bc >>>= 0;
      _0x29ee21 >>>= 0;
      if (!_0x172843 || _0x172843.detached || _0x29ee21 < 1024 || _0x29ee21 + 381 > _0x172843.byteLength || _0x1487bc < 1024 || _0x1487bc + 40 > _0x172843.byteLength) {
        return false;
      }
      _0x12171d.setUint32(_0x1487bc + _0x21d52b, _0x1aa94c >>> 0, true);
      _0x12171d.setUint32(_0x1487bc + _0x6dbb7, _0x3ff16e >>> 0, true);
      if (_0x2671cb) {
        _0x12171d.setUint32(_0x1487bc + _0x2671cb, 0, true);
      }
      var _0x2f8a90 = new Uint8Array(_0x172843);
      _0x2f8a90[_0x29ee21 + 380] = 0;
      _0x2f8a90[_0x29ee21 + 145] = 0;
    } catch (_0x644a9a) {
      return false;
    }
    _0x6be5f5.gateSaveBridges.count++;
    _0x6be5f5.gateSaveBridges.lastBridgedScene = _0x2b5e90;
    _0x6be5f5.gateSaveBridges.lastBridgedGate = _0x289fdc;
    _0x6be5f5.gateSaveBridges.lastBridgedAt = new Date().toISOString();
    _0x6be5f5.gateSaveBridges.lastLayout = _0x1339c6;
    if (_0x6be5f5.releaseLog.length < 64) {
      _0x6be5f5.releaseLog.push({
        reason: "gateSaveBridge:" + _0x1339c6,
        sceneLoadPtr: 0,
        internalOp: 0,
        version: 0,
        srcOff: -1,
        scene: _0x2b5e90,
        gate: _0x289fdc
      });
    }
    return true;
  }
  function _0x1f362b(_0x3b08ac, _0x44dd52) {
    var _0x56eba9 = _0x532945(_0x3b08ac);
    var _0x3ca6cf = _0x44dd52 >>> 0;
    if (!(_0x56eba9 instanceof ArrayBuffer) || !_0x76e32d(_0x56eba9, _0x3ca6cf, 24)) {
      return false;
    }
    var _0x4610f6;
    try {
      _0x4610f6 = new DataView(_0x56eba9);
    } catch (_0x49f520) {
      return false;
    }
    function _0x40f90f(_0x1df20c, _0x259490) {
      _0x1df20c >>>= 0;
      return _0x1df20c >= 1024 && _0x1df20c + _0x259490 <= _0x56eba9.byteLength;
    }
    var _0x569675 = 0;
    var _0x4272bc = 0;
    try {
      _0x569675 = _0x4610f6.getUint32(_0x3ca6cf + 16, true) >>> 0;
      _0x4272bc = _0x4610f6.getUint32(_0x3ca6cf + 20, true) >>> 0;
    } catch (_0x2a63a7) {
      return false;
    }
    if (_0x40f90f(_0x569675, 384) && _0x40f90f(_0x4272bc, 40)) {
      var _0x48f5dd = new Uint8Array(_0x56eba9)[_0x4272bc + 8] | 0;
      if (_0x48f5dd === 1) {
        var _0x3ff1d1 = _0xf193bb(_0x56eba9, _0x4610f6, _0x4610f6.getUint32(_0x4272bc + 12, true));
        var _0x27d664 = _0xf193bb(_0x56eba9, _0x4610f6, _0x4610f6.getUint32(_0x4272bc + 32, true));
        var _0x4331f4 = _0x4610f6.getUint32(_0x569675 + 108, true) >>> 0;
        if (_0x40f90f(_0x4331f4, 192)) {
          var _0x4852ac = _0x4610f6.getUint32(_0x4331f4 + 136, true) >>> 0;
          var _0x12c3d4 = _0x4610f6.getUint32(_0x4331f4 + 148, true) >>> 0;
          var _0x4c402c = _0x4610f6.getUint32(_0x4331f4 + 156, true) >>> 0;
          var _0x2ef689 = _0xf193bb(_0x56eba9, _0x4610f6, _0x4852ac);
          var _0x264a98 = _0xf193bb(_0x56eba9, _0x4610f6, _0x12c3d4);
          var _0x2af6fc = _0xf193bb(_0x56eba9, _0x4610f6, _0x4c402c);
          _0x37dd5d({
            layout: "P",
            scene: _0x3ff1d1,
            gate: _0x27d664,
            rs: _0x2ef689,
            rm: _0x264a98
          });
          var _0xad1aac = _0x3ff1d1 === "Tut_01" && (_0x27d664 === "Death Respawn Marker Init" || _0x27d664 === "") && _0x2af6fc === "";
          if (_0xad1aac && _0x2ef689 !== "" && _0x2ef689 !== "Tut_01" && _0x1f86f2(_0x264a98) && _0x4852ac > 1024 && _0x12c3d4 > 1024) {
            return _0x1b4bbd(_0x56eba9, _0x4610f6, _0x4272bc, 12, 32, _0x4852ac, _0x12c3d4, _0x2ef689, _0x264a98, _0x569675, "P-tut01", 0);
          }
          if (_0x3ff1d1 !== "" && _0x2ef689 !== "") {
            return false;
          }
          return _0x5780cd(_0x56eba9, _0x4610f6, _0x569675, _0x4272bc);
        }
        _0x37dd5d({
          layout: "P",
          scene: _0x3ff1d1,
          gate: _0x27d664,
          rs: "",
          rm: "",
          note: "pd-invalid"
        });
      }
    }
    return _0x5780cd(_0x56eba9, _0x4610f6, _0x569675, _0x4272bc);
  }
  function _0x5780cd(_0xc63918, _0x376fb6, _0x5291dc, _0xaf1622) {
    function _0xf7e587(_0x35cb1b, _0x13cf5f) {
      _0x35cb1b >>>= 0;
      return _0x35cb1b >= 1024 && _0x35cb1b + _0x13cf5f <= _0xc63918.byteLength;
    }
    if (!_0xf7e587(_0xaf1622, 384) || !_0xf7e587(_0x5291dc, 40)) {
      return false;
    }
    if ((new Uint8Array(_0xc63918)[_0x5291dc + 8] | 0) !== 1) {
      return false;
    }
    var _0x57d5ec = _0xf193bb(_0xc63918, _0x376fb6, _0x376fb6.getUint32(_0x5291dc + 16, true));
    var _0x22a4e3 = _0xf193bb(_0xc63918, _0x376fb6, _0x376fb6.getUint32(_0x5291dc + 20, true));
    var _0x4bfa0d = _0x376fb6.getUint32(_0xaf1622 + 116, true) >>> 0;
    if (!_0xf7e587(_0x4bfa0d, 192)) {
      _0x37dd5d({
        layout: "T",
        scene: _0x57d5ec,
        gate: _0x22a4e3,
        rs: "",
        rm: "",
        note: "pd-invalid"
      });
      return false;
    }
    var _0x53301d = _0x376fb6.getUint32(_0x4bfa0d + 136, true) >>> 0;
    var _0x1c6e71 = _0x376fb6.getUint32(_0x4bfa0d + 148, true) >>> 0;
    var _0x35ca9d = _0x376fb6.getUint32(_0x4bfa0d + 156, true) >>> 0;
    var _0x5cf379 = _0xf193bb(_0xc63918, _0x376fb6, _0x53301d);
    var _0x202d62 = _0xf193bb(_0xc63918, _0x376fb6, _0x1c6e71);
    var _0x346a05 = _0xf193bb(_0xc63918, _0x376fb6, _0x35ca9d);
    _0x37dd5d({
      layout: "T",
      scene: _0x57d5ec,
      gate: _0x22a4e3,
      rs: _0x5cf379,
      rm: _0x202d62
    });
    var _0x541b9b = _0x57d5ec === "Tut_01" && (_0x22a4e3 === "Death Respawn Marker Init" || _0x22a4e3 === "") && _0x346a05 === "";
    if (_0x541b9b && _0x5cf379 !== "" && _0x5cf379 !== "Tut_01" && _0x1f86f2(_0x202d62) && _0x53301d > 1024 && _0x1c6e71 > 1024) {
      return _0x1b4bbd(_0xc63918, _0x376fb6, _0x5291dc, 16, 20, _0x53301d, _0x1c6e71, _0x5cf379, _0x202d62, _0xaf1622, "T-tut01", 32);
    }
    return false;
  }
  function _0xb61422(_0x591952, _0x1126bb, _0x24ebc9, _0x2bafdc, _0x1b695b) {
    if (!_0x13b384.enableGuardA) {
      return;
    }
    var _0x18c945 = _0x24ebc9 >>> 0;
    var _0x1a3ab3 = _0x532945(_0x591952);
    if (!_0x76e32d(_0x1a3ab3, _0x18c945, 24)) {
      return;
    }
    if (_0x6be5f5.pendingOutgoingSceneLoad !== 0 && _0x6be5f5.pendingOutgoingSceneLoad !== _0x18c945 && !_0x1ff142) {
      var _0x1cea7c = _0x6be5f5.pendingOutgoingSceneLoad >>> 0;
      _0x6be5f5.pendingOutgoingSceneLoad = 0;
      _0x42b623(_0x591952, _0x1126bb, _0x1cea7c, _0x1b695b + ":pendingOutgoing");
      _0x1a3ab3 = _0x532945(_0x591952);
    }
    var _0x2e65fb = _0x15d2b7(_0x591952, _0x1126bb, _0x1a3ab3, _0x6be5f5.gmPtr);
    if (_0x2e65fb !== 0 && _0x2e65fb !== _0x18c945) {
      if (_0x829dc6(_0x1a3ab3, _0x2e65fb) || _0x2058ce(_0x1a3ab3, _0x2e65fb, _0x591952, _0x1126bb)) {
        _0x42b623(_0x591952, _0x1126bb, _0x2e65fb, _0x1b695b + ":outgoingGmLast");
        _0x1a3ab3 = _0x532945(_0x591952);
      }
      if (!_0x103134(_0x591952, _0x1126bb) && _0x76e32d(_0x1a3ab3, _0x6be5f5.gmPtr, _0x42de54 + 4)) {
        _0x39ddbc(_0x1a3ab3, _0x6be5f5.gmPtr + _0x42de54, _0x18c945);
      }
    }
    if (_0x6be5f5.activeSceneLoadPtr !== 0 && _0x6be5f5.activeSceneLoadPtr !== _0x18c945) {
      var _0x3423cd = _0x6be5f5.activeSceneLoadPtr >>> 0;
      _0x6be5f5.activeSceneLoadPtr = _0x18c945;
      if (_0x829dc6(_0x1a3ab3, _0x3423cd) || _0x2058ce(_0x1a3ab3, _0x3423cd, _0x591952, _0x1126bb)) {
        _0x42b623(_0x591952, _0x1126bb, _0x3423cd, _0x1b695b + ":prevActive");
      }
      return;
    }
    _0x6be5f5.activeSceneLoadPtr = _0x18c945;
  }
  function _0x2bd814(_0x51b2a6, _0x16ea89, _0x1196a7, _0x1b63d7, _0x5749be) {
    _0x5749be = _0x5749be !== false;
    if (!_0x13b384.enableGuardB) {
      return;
    }
    var _0x76d5a6 = _0x532945(_0x51b2a6);
    if (!_0x76d5a6) {
      return;
    }
    var _0x3beb6e = _0x1196a7 >>> 0 || _0x6be5f5.gmPtr >>> 0;
    var _0xec0a64 = 0;
    var _0x31e8cd = 0;
    var _0x3d1fdf = 0;
    var _0x1f0236 = Object.create(null);
    function _0x380a8d(_0x5b35bd, _0x4c0c95) {
      _0x5b35bd >>>= 0;
      if (!_0x5b35bd || _0x5b35bd === _0x3d1fdf) {
        return false;
      }
      var _0x27335a = String(_0x5b35bd);
      if (Object.prototype.hasOwnProperty.call(_0x1f0236, _0x27335a)) {
        return _0x1f0236[_0x27335a];
      }
      _0x1f0236[_0x27335a] = false;
      var _0x22d2a3 = _0x3ec291(_0x51b2a6, _0x16ea89, _0x5b35bd) || _0x42b623(_0x51b2a6, _0x16ea89, _0x5b35bd, _0x4c0c95);
      _0x1f0236[_0x27335a] = !!_0x22d2a3 && !!_0x3ec291(_0x51b2a6, _0x16ea89, _0x5b35bd);
      return _0x1f0236[_0x27335a];
    }
    if (_0x76e32d(_0x76d5a6, _0x3beb6e, _0x5b1d3e + 4)) {
      _0x6be5f5.gmPtr = _0x3beb6e;
      _0xec0a64 = _0x15d2b7(_0x51b2a6, _0x16ea89, _0x76d5a6, _0x3beb6e);
      _0x31e8cd = _0x362608(_0x76d5a6, _0x3beb6e);
      if (!_0x5749be && _0x31e8cd !== 0) {
        _0x3d1fdf = _0x31e8cd;
      }
      if (_0xec0a64 !== 0 && _0x380a8d(_0xec0a64, _0x1b63d7)) {
        _0x76d5a6 = _0x532945(_0x51b2a6);
        if (!_0x103134(_0x51b2a6, _0x16ea89) && _0x76e32d(_0x76d5a6, _0x3beb6e, _0x42de54 + 4) && _0x4df9c8(_0x76d5a6, _0x3beb6e + _0x42de54) === _0xec0a64) {
          _0x39ddbc(_0x76d5a6, _0x3beb6e + _0x42de54, 0);
        }
      }
      if (_0x5749be && _0x31e8cd !== 0 && _0x380a8d(_0x31e8cd, _0x1b63d7 + ":next")) {
        _0x76d5a6 = _0x532945(_0x51b2a6);
        if (_0x76e32d(_0x76d5a6, _0x3beb6e, _0x5b1d3e + 4) && _0x4df9c8(_0x76d5a6, _0x3beb6e + _0x5b1d3e) === _0x31e8cd) {
          _0x39ddbc(_0x76d5a6, _0x3beb6e + _0x5b1d3e, 0);
        }
      }
    }
    var _0x4f9ca8 = _0x6be5f5.activeSceneLoadPtr >>> 0;
    if (_0x4f9ca8 && _0x380a8d(_0x4f9ca8, _0x1b63d7 + ":active") && _0x6be5f5.activeSceneLoadPtr === _0x4f9ca8) {
      _0x6be5f5.activeSceneLoadPtr = 0;
    }
    var _0x4295f9 = _0x6be5f5.pendingOutgoingSceneLoad >>> 0;
    if (_0x4295f9 && _0x380a8d(_0x4295f9, _0x1b63d7 + ":pending") && _0x6be5f5.pendingOutgoingSceneLoad === _0x4295f9) {
      _0x6be5f5.pendingOutgoingSceneLoad = 0;
    }
    if (typeof _0x6be5f5._sweepOrphans === "function") {
      try {
        _0x6be5f5._sweepOrphans("QuitToMenu:" + _0x1b63d7);
      } catch (_0x2ea9b6) {}
    }
  }
  function _0x5bf044(_0x393426, _0x5cef52) {
    if (_0x6be5f5.oqm851Installed && _0x6be5f5.oqm851) {
      return true;
    }
    try {
      var _0x3bb16c = _0x539808.__ssOom851;
      if (_0x3bb16c && _0x3bb16c !== _0x5da191 && typeof _0x3bb16c.getReport === "function") {
        var _0x3d8a37 = _0x3bb16c.getReport();
        if (_0x3d8a37 && _0x3d8a37.installed) {
          if (typeof _0x3bb16c.setGuardAEnabled === "function") {
            _0x3bb16c.setGuardAEnabled(false);
          }
          _0x6be5f5.oqm851 = _0x3bb16c;
          _0x6be5f5.oqm851InstallResult = {
            installed: true,
            reused: true
          };
          return true;
        }
      }
      var _0x1e98a6 = _0x539808.createOomQuit2ReleaseHarness851;
      if (typeof _0x1e98a6 !== "function") {
        return false;
      }
      var _0x515f3b = _0x1e98a6({
        mode: "repair",
        enableGuardA: false,
        enableGuardB: true,
        getDataView: function () {
          return _0x3ee239(_0x5cef52);
        },
        getTable: function () {
          return _0x393426;
        }
      });
      if (!_0x515f3b || typeof _0x515f3b.install !== "function") {
        return false;
      }
      var _0x3bd76f = _0x515f3b.install();
      _0x6be5f5.oqm851 = _0x515f3b;
      _0x6be5f5.oqm851InstallResult = _0x3bd76f || null;
      if (!_0x539808.__ssOom851) {
        _0x539808.__ssOom851 = _0x515f3b;
      }
      return !!_0x3bd76f && !!_0x3bd76f.installed;
    } catch (_0x59678e) {
      _0x59eb9b("ensure851: " + (_0x59678e && _0x59678e.message ? _0x59678e.message : String(_0x59678e)));
      return false;
    }
  }
  var _0x281a57 = [52716, 30929, 30920, 62658, 53071, 52971, 53156, 52916, 61519, 52891, 38927, 52931, 30934, 138294, 162441, 162445, 162895, 138328, 162698, 162700, 162706, 162683, 162684, 162685, 162831, 138586, 138209, 59350, 52884, 62467, 30931];
  function _0x424d97(_0x2c9099) {
    var _0xfd1405 = _0x2c9099 && _0x2c9099.Module ? _0x2c9099.Module : _0x2c9099;
    var _0x37bb18 = _0x4bb664(_0xfd1405);
    var _0xaa8b29 = _0x532945(_0xfd1405);
    if (!_0x37bb18 || !_0xaa8b29 || _0x6be5f5.installing || _0x6be5f5.rollbackFailed) {
      return false;
    }
    if (_0x6be5f5.installed && _0x6be5f5.lastTable === _0x37bb18) {
      return true;
    }
    try {
      for (var _0x1f95c2 = 0; _0x1f95c2 < _0x281a57.length; _0x1f95c2++) {
        var _0x422895 = _0x281a57[_0x1f95c2];
        if (typeof _0x37bb18.length === "number" && _0x422895 >= _0x37bb18.length || typeof _0x37bb18.get(_0x422895) !== "function") {
          return false;
        }
      }
    } catch (_0x58a7cb) {
      return false;
    }
    _0x6be5f5.installing = true;
    try {
      _0x6be5f5.oqm851Installed = Boolean(_0x5bf044(_0x37bb18, _0xfd1405));
      var _0x1e19e2 = [];
      var _0x5b9be2 = 0;
      var _0x38bdb2 = true;
      function _0x3fbc66(_0x230d13, _0x51416c) {
        _0x5b9be2++;
        var _0xabd9a7 = _0x571ade(_0x37bb18, _0x230d13, _0x51416c, null, null, _0x1e19e2);
        _0x38bdb2 = _0xabd9a7 && _0x38bdb2;
      }
      var _0x40cc25 = _0x539808.__ssStage1005 = _0x539808.__ssStage1005 || {
        scenePreloaderInstalled: false,
        scenePreloaderShortCircuits: 0,
        physics2dGuardInstalled: false,
        physics2dPauses: 0,
        physics2dRestores: 0,
        physics2dFailsafeRestores: 0,
        physics2dRestoreReasons: [],
        errors: []
      };
      var _0x3fd1e2 = {
        paused: false,
        savedMode: 0,
        activationComplete: false,
        preActivateScenes: Object.create(null),
        trackedOutgoingScenes: Object.create(null),
        trackedCount: 0,
        timer: null
      };
      function _0x266b98(_0x40e6b3) {
        if (!_0x40e6b3 || typeof _0x40e6b3 !== "string") {
          return "";
        }
        var _0x534476 = _0x40e6b3.lastIndexOf("/");
        var _0x36379c = _0x534476 >= 0 ? _0x40e6b3.slice(_0x534476 + 1) : _0x40e6b3;
        if (_0x36379c.length > 6 && _0x36379c.slice(-6).toLowerCase() === ".unity") {
          _0x36379c = _0x36379c.slice(0, -6);
        }
        return _0x36379c;
      }
      function _0xc84c46(_0x1a6b0a, _0x48adec) {
        if (_0x40cc25.errors.length < 32) {
          _0x40cc25.errors.push(_0x1a6b0a + ": " + (_0x48adec && _0x48adec.message ? _0x48adec.message : String(_0x48adec)));
        }
      }
      function _0x5d41ae() {
        if (_0x3fd1e2.timer !== null) {
          try {
            clearTimeout(_0x3fd1e2.timer);
          } catch (_0x18a078) {}
          _0x3fd1e2.timer = null;
        }
      }
      function _0x1ef58a(_0x44925b) {
        var _0xb8a1ce = Object.create(null);
        var _0xc028f = 0;
        try {
          var _0x9a0fef = _0x37bb18.get(118913);
          var _0x5c7666 = _0x37bb18.get(118917);
          var _0x1c9195 = _0x37bb18.get(118878);
          var _0x17f454 = _0x37bb18.get(118879);
          if (typeof _0x9a0fef !== "function" || typeof _0x5c7666 !== "function" || typeof _0x1c9195 !== "function" || typeof _0x17f454 !== "function") {
            return {
              found: _0xb8a1ce,
              count: 0
            };
          }
          var _0x5cf66d = _0x9a0fef(0) | 0;
          for (var _0x375686 = 0; _0x375686 < _0x5cf66d && _0x375686 < 32; _0x375686++) {
            var _0x3d78bb = _0x5c7666(_0x375686, 0) >>> 0;
            if (!_0x3d78bb) {
              continue;
            }
            if (_0x44925b && (_0x17f454(_0x3d78bb | 0, 0) | 0) !== 0) {
              continue;
            }
            var _0x17e800 = _0x1c9195(_0x3d78bb | 0, 0) >>> 0;
            var _0x4e6df5 = _0x532945(_0xfd1405);
            var _0xe8f877 = _0x4e6df5 && _0x17e800 ? _0x266b98(_0xf193bb(_0x4e6df5, new DataView(_0x4e6df5), _0x17e800)) : "";
            var _0x5d1010 = _0xe8f877 || "#" + _0x3d78bb;
            if (!_0xb8a1ce[_0x5d1010]) {
              _0xb8a1ce[_0x5d1010] = true;
              _0xc028f++;
            }
          }
        } catch (_0x837648) {
          _0xc84c46("scanScenes1005", _0x837648);
        }
        return {
          found: _0xb8a1ce,
          count: _0xc028f
        };
      }
      function _0x4e0c1e(_0xa32dce) {
        _0x5d41ae();
        _0x3fd1e2.activationComplete = false;
        _0x3fd1e2.preActivateScenes = Object.create(null);
        _0x3fd1e2.trackedOutgoingScenes = Object.create(null);
        _0x3fd1e2.trackedCount = 0;
        if (!_0x3fd1e2.paused) {
          return;
        }
        try {
          var _0x48a392 = _0x37bb18.get(122647);
          if (typeof _0x48a392 === "function") {
            _0x48a392(_0x3fd1e2.savedMode | 0, 0);
            _0x3fd1e2.paused = false;
            _0x40cc25.physics2dRestores++;
            if (_0xa32dce === "failsafe_1500ms") {
              _0x40cc25.physics2dFailsafeRestores++;
            }
            if (_0x40cc25.physics2dRestoreReasons.length < 64) {
              _0x40cc25.physics2dRestoreReasons.push(_0xa32dce);
            }
          }
        } catch (_0x1f7016) {
          _0xc84c46("restorePhysics2d(" + _0xa32dce + ")", _0x1f7016);
        }
      }
      function _0x49034d(_0x463c3e) {
        if (!_0x103134(_0xfd1405, _0x37bb18)) {
          return;
        }
        try {
          var _0xd32333 = _0x37bb18.get(122646);
          var _0x2bbe78 = _0x37bb18.get(122647);
          if (typeof _0xd32333 !== "function" || typeof _0x2bbe78 !== "function") {
            return;
          }
          _0x3fd1e2.activationComplete = false;
          _0x3fd1e2.preActivateScenes = _0x1ef58a(false).found;
          _0x3fd1e2.trackedOutgoingScenes = Object.create(null);
          _0x3fd1e2.trackedCount = 0;
          if (!_0x3fd1e2.paused) {
            var _0x1705ed = _0xd32333(0) | 0;
            if (_0x1705ed === 2) {
              return;
            }
            _0x3fd1e2.savedMode = _0x1705ed;
            _0x2bbe78(2, 0);
            _0x3fd1e2.paused = true;
            _0x40cc25.physics2dPauses++;
          }
          _0x5d41ae();
          _0x3fd1e2.timer = setTimeout(function () {
            _0x3fd1e2.timer = null;
            _0x4e0c1e("failsafe_1500ms");
          }, 1500);
        } catch (_0xfbbafc) {
          _0xc84c46("pausePhysics2d(" + _0x463c3e + ")", _0xfbbafc);
        }
      }
      function _0x516365(_0x4b1b7c) {
        if (!_0x3fd1e2.paused || !_0x3fd1e2.activationComplete) {
          return;
        }
        try {
          var _0xc8753b = "";
          var _0x324a3c = _0x37bb18.get(118878);
          if (typeof _0x324a3c === "function" && _0x4b1b7c) {
            var _0x233b39 = _0x324a3c(_0x4b1b7c | 0, 0) >>> 0;
            var _0x54d364 = _0x532945(_0xfd1405);
            if (_0x54d364 && _0x233b39) {
              _0xc8753b = _0x266b98(_0xf193bb(_0x54d364, new DataView(_0x54d364), _0x233b39));
            }
          }
          var _0x176041 = Object.keys(_0x3fd1e2.trackedOutgoingScenes);
          for (var _0x2d63f1 = 0; _0x2d63f1 < _0x176041.length; _0x2d63f1++) {
            var _0x33252d = _0x176041[_0x2d63f1];
            if (_0xc8753b && _0xc8753b === _0x33252d || _0x33252d === "#" + _0x4b1b7c) {
              delete _0x3fd1e2.trackedOutgoingScenes[_0x33252d];
              _0x3fd1e2.trackedCount--;
            }
          }
          var _0x49651a = Object.keys(_0x3fd1e2.trackedOutgoingScenes);
          if (_0x49651a.length > 0) {
            var _0x553ecc = _0x1ef58a(false).found;
            for (var _0x1f1b0f = 0; _0x1f1b0f < _0x49651a.length; _0x1f1b0f++) {
              if (!_0x553ecc[_0x49651a[_0x1f1b0f]]) {
                delete _0x3fd1e2.trackedOutgoingScenes[_0x49651a[_0x1f1b0f]];
                _0x3fd1e2.trackedCount--;
              }
            }
          }
          if (_0x3fd1e2.trackedCount <= 0) {
            _0x4e0c1e("OnSceneUnloaded:" + (_0xc8753b || "done"));
          }
        } catch (_0x56b1e2) {
          _0xc84c46("checkSceneUnloaded", _0x56b1e2);
        }
      }
      var _0x3bf7e8 = _0x539808.__ssStage1007 = _0x539808.__ssStage1007 || {
        installed: false,
        isolateCalls: 0,
        scenesIsolated: 0,
        additiveScenesIsolated: 0,
        collidersDisabled: 0,
        rigidbodiesDisabled: 0,
        blurPlanesDisabled: 0,
        gradeMarkersDisabled: 0,
        pooledSkipped: 0,
        syncCalls: 0,
        lastElapsedMs: 0,
        maxElapsedMs: 0,
        recentScenes: [],
        errors: []
      };
      var _0x482d5c = Object.create(null);
      var _0x1dd718 = {
        Collider2D: true,
        BoxCollider2D: true,
        CircleCollider2D: true,
        CapsuleCollider2D: true,
        EdgeCollider2D: true,
        PolygonCollider2D: true,
        CompositeCollider2D: true,
        TilemapCollider2D: true,
        CustomCollider2D: true
      };
      var _0x43d757 = {
        AutoRecycleSelf: true,
        PlayAudioAndRecycle: true,
        RecycleResetHandler: true,
        ActiveRecycler: true
      };
      function _0x516d4b(_0x428566, _0x43edd4) {
        if (_0x3bf7e8.errors.length < 32) {
          _0x3bf7e8.errors.push(_0x428566 + ": " + (_0x43edd4 && _0x43edd4.message ? _0x43edd4.message : String(_0x43edd4)));
        }
      }
      function _0x4237e9(_0x18ced9, _0x54db81) {
        var _0x54835a = _0x54db81 >>> 0;
        if (!_0x18ced9 || _0x18ced9.detached || _0x54835a < 1024 || _0x54835a >= _0x18ced9.byteLength) {
          return "";
        }
        var _0x4e730b = new Uint8Array(_0x18ced9);
        var _0x4e0109 = "";
        var _0x33880b = _0x54835a + 64;
        if (_0x33880b > _0x4e730b.length) {
          _0x33880b = _0x4e730b.length;
        }
        for (var _0xef514 = _0x54835a; _0xef514 < _0x33880b; _0xef514++) {
          var _0x29460c = _0x4e730b[_0xef514];
          if (_0x29460c === 0) {
            break;
          }
          _0x4e0109 += String.fromCharCode(_0x29460c);
        }
        return _0x4e0109;
      }
      function _0x1c0acf(_0x2cadc9, _0x97533e) {
        if (!_0x76e32d(_0x2cadc9, _0x97533e, 12)) {
          return 0;
        }
        var _0x4b7820 = _0x4df9c8(_0x2cadc9, _0x97533e);
        if (!_0x4b7820) {
          return 0;
        }
        var _0x365847 = _0x482d5c[_0x4b7820];
        if (_0x365847 !== undefined) {
          return _0x365847;
        }
        var _0x456119 = 0;
        if (_0x76e32d(_0x2cadc9, _0x4b7820, 16)) {
          var _0x238004 = _0x4237e9(_0x2cadc9, _0x4df9c8(_0x2cadc9, _0x4b7820 + 8));
          if (_0x238004) {
            if (_0x43d757[_0x238004]) {
              _0x456119 = 3;
            } else if (_0x238004 === "Rigidbody2D" || _0x1dd718[_0x238004]) {
              var _0x11da11 = _0x4237e9(_0x2cadc9, _0x4df9c8(_0x2cadc9, _0x4b7820 + 12));
              if (_0x11da11 === "UnityEngine" || _0x11da11 === "UnityEngine.Tilemaps") {
                _0x456119 = _0x238004 === "Rigidbody2D" ? 2 : 1;
              }
            } else if (_0x238004 === "BlurPlane" || _0x238004 === "GradeMarker") {
              var _0x242217 = _0x4237e9(_0x2cadc9, _0x4df9c8(_0x2cadc9, _0x4b7820 + 12));
              if (!_0x242217) {
                _0x456119 = _0x238004 === "BlurPlane" ? 4 : 5;
              }
            }
          }
        }
        _0x482d5c[_0x4b7820] = _0x456119;
        return _0x456119;
      }
      function _0x32b28c(_0x17760f, _0x5393be, _0x4e81eb) {
        if (!_0x17760f || !_0x103134(_0xfd1405, _0x37bb18)) {
          return 0;
        }
        if (!_0xfd1405 || !_0xfd1405.asm || typeof _0xfd1405.asm.dl !== "function" || typeof _0xfd1405.asm.fl !== "function" || typeof _0xfd1405.asm.el !== "function") {
          return 0;
        }
        if (_0x5393be === "DontDestroyOnLoad") {
          return 0;
        }
        var _0x20f1f8 = _0x37bb18.get(118879);
        var _0x22394b = _0x37bb18.get(118892);
        var _0x2123a1 = _0x37bb18.get(118170);
        var _0x421a40 = _0x37bb18.get(118200);
        var _0x4820b5 = _0x37bb18.get(29799);
        var _0x39116f = _0x37bb18.get(118161);
        var _0x5021d2 = _0x37bb18.get(118163);
        var _0x1ea512 = _0x37bb18.get(35908);
        var _0x12c5fa = _0x37bb18.get(35909);
        var _0x48b1e5 = _0x37bb18.get(28128);
        var _0x578bc0 = _0x37bb18.get(118049);
        var _0x51f133 = _0x37bb18.get(118050);
        var _0x2a4b1a = _0x37bb18.get(122835);
        var _0x5bc65b = _0x37bb18.get(122836);
        if (typeof _0x20f1f8 !== "function" || typeof _0x22394b !== "function" || typeof _0x2123a1 !== "function" || typeof _0x421a40 !== "function" || typeof _0x4820b5 !== "function" || typeof _0x39116f !== "function" || typeof _0x5021d2 !== "function" || typeof _0x1ea512 !== "function" || typeof _0x12c5fa !== "function" || typeof _0x48b1e5 !== "function" || typeof _0x578bc0 !== "function" || typeof _0x51f133 !== "function" || typeof _0x2a4b1a !== "function" || typeof _0x5bc65b !== "function") {
          return 0;
        }
        if ((_0x20f1f8(_0x17760f | 0, 0) | 0) === 0) {
          return 0;
        }
        var _0x3dc1e1 = 0;
        var _0x21d6cb = _0xfd1405.asm.dl();
        try {
          var _0x58b9c0 = _0xfd1405.asm.fl(16) >>> 0;
          var _0x12ce6c = _0x532945(_0xfd1405);
          if (!_0x76e32d(_0x12ce6c, _0x58b9c0, 4)) {
            return 0;
          }
          _0x39ddbc(_0x12ce6c, _0x58b9c0, _0x17760f >>> 0);
          _0x3dc1e1 = _0x22394b(_0x58b9c0 | 0, 0) >>> 0;
        } finally {
          _0xfd1405.asm.el(_0x21d6cb);
        }
        var _0x537f92 = _0x532945(_0xfd1405);
        if (!_0x3dc1e1 || !_0x76e32d(_0x537f92, _0x3dc1e1, 16)) {
          return 0;
        }
        var _0x2da90b = _0x4df9c8(_0x537f92, _0x3dc1e1 + 12) | 0;
        if (_0x2da90b <= 0 || _0x2da90b > 8192) {
          return 0;
        }
        if (!_0x76e32d(_0x537f92, _0x3dc1e1, 16 + _0x2da90b * 4)) {
          return 0;
        }
        var _0x4f186d = [];
        for (var _0x492c6e = 0; _0x492c6e < _0x2da90b; _0x492c6e++) {
          var _0xa893a7 = _0x4df9c8(_0x537f92, _0x3dc1e1 + 16 + _0x492c6e * 4);
          if (_0xa893a7) {
            _0x4f186d.push(_0xa893a7);
          }
        }
        var _0x15c7e1 = 0;
        var _0x5ad5dd = 0;
        var _0x5e603b = 0;
        var _0x40acaa = 0;
        var _0x4255c0 = 0;
        var _0x30e546 = [];
        var _0x31491e = [];
        var _0x4ffe21 = [];
        var _0x3c5469 = [];
        while (_0x4f186d.length > 0 && _0x4255c0 < 24576) {
          var _0x4cd93 = _0x4f186d.pop() >>> 0;
          _0x4255c0++;
          _0x537f92 = _0x532945(_0xfd1405);
          if (!_0x76e32d(_0x537f92, _0x4cd93, 12) || _0x4df9c8(_0x537f92, _0x4cd93 + 8) === 0) {
            continue;
          }
          if ((_0x2123a1(_0x4cd93 | 0, 0) | 0) === 0) {
            continue;
          }
          if (_0x421a40(_0x4cd93 | 0, 0) >>> 0 !== _0x17760f >>> 0) {
            continue;
          }
          var _0x3c03df = _0x39116f(_0x4cd93 | 0, 0) | 0;
          if (_0x3c03df > 64) {
            _0x3c03df = 64;
          }
          _0x30e546.length = 0;
          _0x31491e.length = 0;
          _0x4ffe21.length = 0;
          _0x3c5469.length = 0;
          var _0x526bfe = false;
          for (var _0x295092 = 0; _0x295092 < _0x3c03df; _0x295092++) {
            var _0x74da63 = _0x5021d2(_0x4cd93 | 0, _0x295092 | 0, 0) >>> 0;
            if (!_0x74da63) {
              continue;
            }
            _0x537f92 = _0x532945(_0xfd1405);
            if (!_0x76e32d(_0x537f92, _0x74da63, 12) || _0x4df9c8(_0x537f92, _0x74da63 + 8) === 0) {
              continue;
            }
            var _0x2dbcd7 = _0x1c0acf(_0x537f92, _0x74da63);
            if (_0x2dbcd7 === 3) {
              _0x526bfe = true;
              break;
            } else if (_0x2dbcd7 === 1) {
              _0x30e546.push(_0x74da63);
            } else if (_0x2dbcd7 === 2) {
              _0x31491e.push(_0x74da63);
            } else if (_0x2dbcd7 === 4) {
              _0x4ffe21.push(_0x74da63);
            } else if (_0x2dbcd7 === 5) {
              _0x3c5469.push(_0x74da63);
            }
          }
          if (_0x526bfe) {
            _0x3bf7e8.pooledSkipped++;
            continue;
          }
          for (var _0x4ee948 = 0; _0x4ee948 < _0x30e546.length; _0x4ee948++) {
            var _0x525d84 = _0x30e546[_0x4ee948];
            if ((_0x578bc0(_0x525d84 | 0, 0) | 0) !== 0) {
              _0x51f133(_0x525d84 | 0, 0, 0);
              _0x15c7e1++;
            }
          }
          for (var _0x142531 = 0; _0x142531 < _0x31491e.length; _0x142531++) {
            var _0x3acf80 = _0x31491e[_0x142531];
            if ((_0x2a4b1a(_0x3acf80 | 0, 0) | 0) !== 0) {
              _0x5bc65b(_0x3acf80 | 0, 0, 0);
              _0x5ad5dd++;
            }
          }
          for (var _0x41cd6a = 0; _0x41cd6a < _0x4ffe21.length; _0x41cd6a++) {
            var _0x5bcb18 = _0x4ffe21[_0x41cd6a];
            if ((_0x578bc0(_0x5bcb18 | 0, 0) | 0) !== 0) {
              _0x51f133(_0x5bcb18 | 0, 0, 0);
              _0x5e603b++;
            }
          }
          for (var _0x7f3e15 = 0; _0x7f3e15 < _0x3c5469.length; _0x7f3e15++) {
            var _0x4f9a3b = _0x3c5469[_0x7f3e15];
            if ((_0x578bc0(_0x4f9a3b | 0, 0) | 0) !== 0) {
              _0x51f133(_0x4f9a3b | 0, 0, 0);
              _0x40acaa++;
            }
          }
          var _0x1374b0 = _0x4820b5(_0x4cd93 | 0, 0) >>> 0;
          if (!_0x1374b0) {
            continue;
          }
          var _0x2ece66 = _0x1ea512(_0x1374b0 | 0, 0) | 0;
          if (_0x2ece66 > 512) {
            _0x2ece66 = 512;
          }
          for (var _0x37171b = 0; _0x37171b < _0x2ece66; _0x37171b++) {
            var _0x5716f7 = _0x12c5fa(_0x1374b0 | 0, _0x37171b | 0, 0) >>> 0;
            if (!_0x5716f7) {
              continue;
            }
            var _0x3e16e5 = _0x48b1e5(_0x5716f7 | 0, 0) >>> 0;
            if (_0x3e16e5) {
              _0x4f186d.push(_0x3e16e5);
            }
          }
        }
        _0x3bf7e8.scenesIsolated++;
        if (_0x4e81eb === "SALC_Unload") {
          _0x3bf7e8.additiveScenesIsolated++;
        }
        _0x3bf7e8.collidersDisabled += _0x15c7e1;
        _0x3bf7e8.rigidbodiesDisabled += _0x5ad5dd;
        _0x3bf7e8.blurPlanesDisabled = (_0x3bf7e8.blurPlanesDisabled || 0) + _0x5e603b;
        _0x3bf7e8.gradeMarkersDisabled = (_0x3bf7e8.gradeMarkersDisabled || 0) + _0x40acaa;
        if (_0x3bf7e8.recentScenes.length >= 32) {
          _0x3bf7e8.recentScenes.shift();
        }
        _0x3bf7e8.recentScenes.push({
          reason: _0x4e81eb,
          scene: _0x5393be || "#" + _0x17760f,
          cols: _0x15c7e1,
          rbs: _0x5ad5dd,
          bps: _0x5e603b,
          gms: _0x40acaa,
          nodes: _0x4255c0
        });
        return _0x15c7e1 + _0x5ad5dd;
      }
      function _0x4df279() {
        try {
          var _0xd4c90 = _0x37bb18.get(122651);
          if (typeof _0xd4c90 === "function") {
            _0xd4c90(0);
            _0x3bf7e8.syncCalls++;
          }
        } catch (_0x57f944) {
          _0x516d4b("SyncTransforms", _0x57f944);
        }
      }
      function _0x28d8a5(_0x2180c4, _0x98dd43, _0x5b599a) {
        if (!_0x103134(_0xfd1405, _0x37bb18)) {
          return;
        }
        var _0x27c656 = typeof performance === "object" && performance && typeof performance.now === "function" ? performance.now() : 0;
        _0x3bf7e8.isolateCalls++;
        try {
          var _0x401082 = _0x37bb18.get(118913);
          var _0x5d2a3e = _0x37bb18.get(118917);
          var _0x3bcf3a = _0x37bb18.get(118878);
          var _0x2c9776 = _0x37bb18.get(118879);
          if (typeof _0x401082 !== "function" || typeof _0x5d2a3e !== "function" || typeof _0x3bcf3a !== "function" || typeof _0x2c9776 !== "function") {
            return;
          }
          var _0x3dd907 = _0x401082(0) | 0;
          var _0xaa63e0 = [];
          for (var _0x22bc6c = 0; _0x22bc6c < _0x3dd907 && _0x22bc6c < 32; _0x22bc6c++) {
            var _0x1b24a2 = _0x5d2a3e(_0x22bc6c, 0) >>> 0;
            if (!_0x1b24a2 || _0x5b599a && _0x1b24a2 === _0x5b599a >>> 0) {
              continue;
            }
            if ((_0x2c9776(_0x1b24a2 | 0, 0) | 0) === 0) {
              continue;
            }
            var _0x5a5a5b = _0x3bcf3a(_0x1b24a2 | 0, 0) >>> 0;
            var _0x526dbf = _0x532945(_0xfd1405);
            var _0x509e69 = _0x526dbf && _0x5a5a5b ? _0x266b98(_0xf193bb(_0x526dbf, new DataView(_0x526dbf), _0x5a5a5b)) : "";
            if (_0x509e69 === "DontDestroyOnLoad") {
              continue;
            }
            if (_0x98dd43 && !_0x98dd43[_0x509e69]) {
              continue;
            }
            _0xaa63e0.push({
              h: _0x1b24a2,
              sn: _0x509e69
            });
          }
          var _0x1ab4c4 = 0;
          for (var _0x76a2d4 = 0; _0x76a2d4 < _0xaa63e0.length; _0x76a2d4++) {
            try {
              _0x1ab4c4 += _0x32b28c(_0xaa63e0[_0x76a2d4].h, _0xaa63e0[_0x76a2d4].sn, _0x2180c4);
            } catch (_0x892247) {
              _0x516d4b("isolateScene(" + (_0xaa63e0[_0x76a2d4].sn || _0xaa63e0[_0x76a2d4].h) + ")", _0x892247);
            }
          }
          if (_0x1ab4c4 > 0) {
            _0x4df279();
          }
        } catch (_0x5b5f1c) {
          _0x516d4b("isolateOutgoingScenes(" + _0x2180c4 + ")", _0x5b5f1c);
        } finally {
          if (_0x27c656 > 0) {
            var _0x476864 = +(performance.now() - _0x27c656).toFixed(2);
            _0x3bf7e8.lastElapsedMs = _0x476864;
            if (_0x476864 > _0x3bf7e8.maxElapsedMs) {
              _0x3bf7e8.maxElapsedMs = _0x476864;
            }
          }
        }
      }
      _0x3fbc66(_0x3c67e3, function (_0x129e94) {
        return function (_0x38dec6, _0x19d8cc, _0x516a8f, _0x553a76) {
          _0x6be5f5.unloadSceneCalls++;
          var _0x15e01f = _0x38dec6 >>> 0;
          var _0x5fef59 = _0x532945(_0xfd1405);
          if (_0x3fd1e2.paused && _0x5fef59) {
            try {
              var _0x2ab3ca = _0x266b98(_0xf193bb(_0x5fef59, new DataView(_0x5fef59), _0x19d8cc >>> 0));
              if (_0x2ab3ca && !_0x3fd1e2.trackedOutgoingScenes[_0x2ab3ca]) {
                _0x3fd1e2.trackedOutgoingScenes[_0x2ab3ca] = true;
                _0x3fd1e2.trackedCount++;
              }
            } catch (_0x500ace) {}
          }
          if (_0x76e32d(_0x5fef59, _0x15e01f, _0x5b1d3e + 4)) {
            _0x6be5f5.gmPtr = _0x15e01f;
            var _0x1a770b = _0x15d2b7(_0xfd1405, _0x37bb18, _0x5fef59, _0x15e01f);
            if (_0x1a770b && (_0x829dc6(_0x5fef59, _0x1a770b) || _0x2058ce(_0x5fef59, _0x1a770b, _0xfd1405, _0x37bb18))) {
              _0x6be5f5.pendingOutgoingSceneLoad = _0x1a770b;
            }
          }
          return _0x129e94(_0x38dec6, _0x19d8cc, _0x516a8f, _0x553a76);
        };
      });
      _0x3fbc66(_0x3f1e17, function (_0x890695) {
        return function (_0x201c14, _0xa07afa, _0x50faaf) {
          _0x6be5f5.recordEndTimeCalls++;
          var _0x2d599f = _0x890695(_0x201c14, _0xa07afa, _0x50faaf);
          var _0x11a6e4 = _0xa07afa | 0;
          if (_0x11a6e4 >= 4) {
            _0x6be5f5.currentTransitionActivated = true;
          }
          if (_0x11a6e4 === _0x42c7df || _0x11a6e4 === _0x4d2c10) {
            _0xb61422(_0xfd1405, _0x37bb18, _0x201c14 >>> 0, _0x11a6e4, "RecordEndTime_30929");
          }
          return _0x2d599f;
        };
      });
      _0x3fbc66(_0x33e4af, function (_0x6ca111) {
        return function (_0x22712d) {
          _0x6be5f5.isClearMemoryCalls++;
          var _0x3f7c74 = _0x532945(_0xfd1405);
          var _0x315ed8 = false;
          var _0x400895 = _0x103134(_0xfd1405, _0x37bb18);
          var _0x131d9e = false;
          if (_0x13b384.enableGuardA && _0x3f7c74) {
            var _0x5b4c70 = 0;
            if (_0x6be5f5.gmPtr !== 0 && _0x76e32d(_0x3f7c74, _0x6be5f5.gmPtr, _0x5b1d3e + 4)) {
              var _0x4fd050 = _0x15d2b7(_0xfd1405, _0x37bb18, _0x3f7c74, _0x6be5f5.gmPtr);
              var _0x55370f = _0x362608(_0x3f7c74, _0x6be5f5.gmPtr);
              _0x5b4c70 = (_0x400895 ? _0x55370f || _0x4fd050 : _0x4fd050 || _0x55370f) >>> 0;
              var _0x50dd6f = !_0x400895 || _0x6be5f5.currentTransitionActivated;
              if (!_0x50dd6f) {
                _0x131d9e = true;
                _0x6be5f5.preFetchReleasesDeferred++;
              } else {
                var _0x75ffb7 = _0x6be5f5.pendingOutgoingSceneLoad >>> 0;
                if (_0x75ffb7 !== 0 && _0x75ffb7 !== _0x5b4c70 && !_0x1ff142) {
                  _0x6be5f5.pendingOutgoingSceneLoad = 0;
                  if (_0x42b623(_0xfd1405, _0x37bb18, _0x75ffb7, "IsClearMemoryRequired:outgoing_30920")) {
                    _0x315ed8 = true;
                  }
                  _0x3f7c74 = _0x532945(_0xfd1405);
                }
                if (_0x6be5f5.activeSceneLoadPtr !== 0 && _0x6be5f5.activeSceneLoadPtr !== _0x5b4c70) {
                  var _0x1a1d30 = _0x6be5f5.activeSceneLoadPtr >>> 0;
                  _0x6be5f5.activeSceneLoadPtr = _0x5b4c70;
                  if (_0x1a1d30 !== _0x75ffb7 && (_0x829dc6(_0x3f7c74, _0x1a1d30) || _0x2058ce(_0x3f7c74, _0x1a1d30, _0xfd1405, _0x37bb18))) {
                    if (_0x42b623(_0xfd1405, _0x37bb18, _0x1a1d30, "IsClearMemoryRequired:prevActive_30920")) {
                      _0x315ed8 = true;
                    }
                    _0x3f7c74 = _0x532945(_0xfd1405);
                  }
                } else if (_0x5b4c70 !== 0) {
                  _0x6be5f5.activeSceneLoadPtr = _0x5b4c70;
                }
              }
            } else if (!_0x400895) {
              var _0x2ee251 = _0x22712d >>> 0;
              _0x5b4c70 = _0x76e32d(_0x3f7c74, _0x2ee251, 24) ? _0x2ee251 : 0;
              if (_0x5b4c70 !== 0) {
                var _0x580ed8 = _0x6be5f5.releasedCount;
                _0xb61422(_0xfd1405, _0x37bb18, _0x5b4c70, _0x4d2c10, "IsClearMemoryRequired_30920");
                if (_0x6be5f5.releasedCount > _0x580ed8) {
                  _0x315ed8 = true;
                }
                _0x3f7c74 = _0x532945(_0xfd1405);
              }
            }
          }
          var _0x3cb901 = _0x539808.__ssStage1016 = _0x539808.__ssStage1016 || {
            roomsSinceClear: 0,
            lastClearWasmBytes: 0,
            lastClearGpuMB: 0,
            fullClears: 0,
            fastSkips: 0,
            preFetchSkips: 0,
            asyncWarms: 0,
            asyncWarmPagesQueued: 0,
            idleNeighborWarms: 0,
            idleNeighborPagesQueued: 0,
            pendingFastSkip: false,
            fastSkipYields: 0
          };
          if (_0x131d9e) {
            _0x3cb901.preFetchSkips++;
            _0x3cb901.pendingFastSkip = false;
            return 0;
          }
          _0x3f7c74 = _0x532945(_0xfd1405);
          var _0x5d53a1 = _0x3f7c74 ? _0x3f7c74.byteLength : 0;
          if (!_0x3cb901.lastClearWasmBytes && _0x5d53a1) {
            _0x3cb901.lastClearWasmBytes = _0x5d53a1;
          }
          var _0x586689 = typeof navigator !== "undefined" && navigator.deviceMemory || 0;
          var _0x41c5cb = typeof navigator !== "undefined" && /CrOS/i.test(navigator.userAgent || "");
          var _0x48dfd4 = Boolean(_0x539808.__ssNonS3tcDownsample && _0x539808.__ssNonS3tcDownsample.active);
          var _0x296608 = Boolean(_0x586689 && _0x586689 <= 4);
          var _0x18654c = Boolean(_0x296608 || _0x48dfd4 || _0x41c5cb && _0x586689 && _0x586689 <= 8);
          var _0x33e0c0 = _0x296608 ? 2 : _0x18654c ? 4 : 12;
          var _0x49ad20 = _0x296608 ? 1835008000 : _0x18654c ? 1992294400 : 2202009600;
          var _0x22af50 = _0x296608 ? 50331648 : _0x18654c ? 100663296 : 134217728;
          var _0x12f363 = _0x296608 ? 96 : _0x18654c ? 140 : 256;
          var _0xb60cdd = _0x296608 ? 650 : _0x18654c ? 950 : 1500;
          var _0x208687 = _0x296608 ? 2400 : _0x18654c ? 3400 : 0;
          var _0x265a00 = _0x539808.__ssOomMetrics && typeof _0x539808.__ssOomMetrics.latest === "function" ? _0x539808.__ssOomMetrics.latest() : null;
          var _0x3fba36 = _0x265a00 && Number.isFinite(_0x265a00.gpuTexMB) ? _0x265a00.gpuTexMB : 0;
          if (_0x3fba36 > 0 && (!_0x3cb901.lastClearGpuMB || _0x3fba36 < _0x3cb901.lastClearGpuMB)) {
            _0x3cb901.lastClearGpuMB = _0x3fba36;
          }
          var _0x51a5f6 = _0x3fba36 > 0 && _0x3cb901.lastClearGpuMB > 0 ? _0x3fba36 - _0x3cb901.lastClearGpuMB : 0;
          var _0x4c186d = Boolean(_0x265a00 && (Number.isFinite(_0x265a00.wasmHeadroomPct) && _0x265a00.wasmHeadroomPct < 35 || _0x51a5f6 >= _0x12f363 || _0x3fba36 >= _0xb60cdd && _0x3cb901.roomsSinceClear >= 1 || _0x208687 > 0 && Number.isFinite(_0x265a00.estChromeTotalMB) && _0x265a00.estChromeTotalMB >= _0x208687 && _0x3cb901.roomsSinceClear >= 1 || _0x18654c && Number.isFinite(_0x265a00.oomLeftPct) && _0x265a00.oomLeftPct < 25 && _0x3cb901.roomsSinceClear >= 1 || _0x18654c && _0x265a00.level === "critical" && _0x3cb901.roomsSinceClear >= 1));
          var _0x3ba646 = !_0x13b384.enableGuardC_ClearMemory || _0x6be5f5.gmPtr === 0 || _0x4c186d || _0x3cb901.roomsSinceClear >= _0x33e0c0 || _0x5d53a1 - _0x3cb901.lastClearWasmBytes >= _0x22af50 || _0x5d53a1 >= _0x49ad20 && _0x3cb901.roomsSinceClear >= 2;
          if (!_0x3ba646) {
            _0x3cb901.roomsSinceClear++;
            _0x3cb901.fastSkips++;
            _0x3cb901.pendingFastSkip = true;
            return 1;
          }
          _0x3cb901.pendingFastSkip = false;
          _0x3cb901.roomsSinceClear = 0;
          _0x3cb901.lastClearWasmBytes = _0x5d53a1;
          if (_0x3fba36 > 0) {
            _0x3cb901.lastClearGpuMB = _0x3fba36;
          }
          _0x3cb901.fullClears++;
          var _0x2f0c45 = _0x6ca111(_0x22712d);
          _0x3f7c74 = _0x532945(_0xfd1405);
          try {
            if (_0xfd1405 && typeof _0xfd1405.__ssTrimAudioCache === "function") {
              _0xfd1405.__ssTrimAudioCache(_0x296608 ? 8388608 : _0x18654c ? 16777216 : 33554432);
            }
          } catch (_0x52030f) {}
          try {
            if (_0xfd1405 && typeof _0xfd1405.__ssTrimPagedCache === "function") {
              var _0x32c45c = _0xfd1405.__ssPagedCache && typeof _0xfd1405.__ssPagedCache.getStats === "function" ? _0xfd1405.__ssPagedCache.getStats().maxBytes || 0 : 0;
              var _0x506ed4 = _0x296608 ? 20971520 : _0x18654c ? 50331648 : Math.max(134217728, Math.round(_0x32c45c * 0.75));
              _0xfd1405.__ssTrimPagedCache(_0x506ed4);
            }
          } catch (_0x188964) {}
          if (_0x13b384.enableGuardC_ClearMemory && (_0x315ed8 || _0x6be5f5.transitionReleaseCount > 0 || _0x6be5f5.gmPtr === 0 || _0x3f7c74 && _0x3f7c74.byteLength >= 805306368)) {
            return 1;
          }
          return _0x2f0c45;
        };
      });
      var _0x2e3684 = 8631756;
      var _0x4be80e = {
        "": true,
        DontDestroyOnLoad: true,
        Menu_Title: true,
        Quit_To_Menu: true,
        Pre_Menu_Intro: true,
        Opening_Sequence: true,
        Opening_Sequence_Act3: true
      };
      var _0x50e054 = ["Aqueduct_05_caravan", "Aqueduct_05_festival", "Aqueduct_05_pre", "Belltown_cutscene", "Bellway_01_boss", "Bellway_02_boss", "Bellway_03_boss", "Bellway_04_boss", "Bellway_Centipede_additive", "Bone_05_bellway", "Bone_05_boss", "Bone_East_08_boss_beastfly", "Bone_East_08_boss_golem", "Bone_East_08_boss_golem_rest", "Bonetown_boss", "City_Lace_cutscene", "Cog_Dancers_boss", "Greymoor_05_boss", "Greymoor_08_boss", "Greymoor_08_caravan", "Greymoor_08_mapper", "Hang_04_boss", "Ward_02_boss"];
      for (var _0xb59a70 = 0; _0xb59a70 < _0x50e054.length; _0xb59a70++) {
        _0x6be5f5.knownAdditiveScenes[_0x50e054[_0xb59a70]] = true;
      }
      var _0x146cb1 = ["_boss_defeated", "_boss", "_preload", "_bellway", "_mapper", "_boss_golem", "_boss_golem_rest", "_boss_beastfly", "_additive", "_pre", "_caravan", "_festival"];
      function _0x964559(_0x460bdc) {
        if (!_0x460bdc) {
          return false;
        }
        if (_0x6be5f5.knownAdditiveScenes[_0x460bdc]) {
          return true;
        }
        var _0x57a4fa = _0x460bdc.toLowerCase();
        for (var _0x543517 = 0; _0x543517 < _0x146cb1.length; _0x543517++) {
          var _0xea6836 = _0x146cb1[_0x543517];
          if (_0x57a4fa.length > _0xea6836.length && _0x57a4fa.slice(-_0xea6836.length) === _0xea6836) {
            return true;
          }
        }
        return false;
      }
      function _0x2caa77(_0x2e71ae) {
        if (!_0x76e32d(_0x2e71ae, _0x2e3684, 4)) {
          return null;
        }
        var _0x1c99e2 = _0x4df9c8(_0x2e71ae, _0x2e3684);
        if (!_0x76e32d(_0x2e71ae, _0x1c99e2, 96)) {
          return null;
        }
        var _0x3a8028 = _0x4df9c8(_0x2e71ae, _0x1c99e2 + 92);
        if (!_0x76e32d(_0x2e71ae, _0x3a8028, 8)) {
          return null;
        }
        var _0xf4836a = _0x4df9c8(_0x2e71ae, _0x3a8028);
        if (!_0x76e32d(_0x2e71ae, _0xf4836a, 20)) {
          return null;
        }
        var _0x517dd9 = _0x4df9c8(_0x2e71ae, _0xf4836a + 8);
        var _0x317d9a = _0x4df9c8(_0x2e71ae, _0xf4836a + 12) | 0;
        if (_0x317d9a < 0 || _0x317d9a > 256 || !_0x76e32d(_0x2e71ae, _0x517dd9, 16 + _0x317d9a * 4)) {
          return null;
        }
        return {
          lp: _0xf4836a,
          arr: _0x517dd9,
          cnt: _0x317d9a
        };
      }
      function _0x55a928(_0x3c0aab, _0x3ab3ec) {
        if (!_0x76e32d(_0x3c0aab, _0x3ab3ec, 56)) {
          return "";
        }
        var _0x53f2eb = new DataView(_0x3c0aab);
        var _0x2ab927 = _0xf193bb(_0x3c0aab, _0x53f2eb, _0x4df9c8(_0x3c0aab, _0x3ab3ec + 16));
        var _0xaabc7 = _0xf193bb(_0x3c0aab, _0x53f2eb, _0x4df9c8(_0x3c0aab, _0x3ab3ec + 20));
        if (_0x2ab927) {
          _0x6be5f5.knownAdditiveScenes[_0x2ab927] = true;
        }
        if (_0xaabc7) {
          _0x6be5f5.knownAdditiveScenes[_0xaabc7] = true;
        }
        var _0x3205e1 = new Uint8Array(_0x3c0aab)[_0x3ab3ec + 50] | 0;
        if (_0x3205e1) {
          return _0xaabc7;
        } else {
          return _0x2ab927;
        }
      }
      function _0x488e93(_0x3fd102) {
        try {
          var _0x478509 = _0x37bb18.get(28128);
          var _0x10f328 = _0x37bb18.get(118200);
          if (typeof _0x478509 !== "function" || typeof _0x10f328 !== "function") {
            return 0;
          }
          var _0x362cb9 = _0x478509(_0x3fd102, 0) >>> 0;
          var _0x24ff0a = _0x532945(_0xfd1405);
          if (!_0x362cb9 || !_0x76e32d(_0x24ff0a, _0x362cb9, 12) || _0x4df9c8(_0x24ff0a, _0x362cb9 + 8) === 0) {
            return 0;
          }
          return _0x10f328(_0x362cb9, 0) >>> 0;
        } catch (_0x15cf4f) {
          return 0;
        }
      }
      function _0x1614a3(_0x3edebd) {
        if (!_0x103134(_0xfd1405, _0x37bb18)) {
          return;
        }
        try {
          var _0x1f6069 = _0x37bb18.get(118913);
          var _0x3f38aa = _0x37bb18.get(118915);
          var _0x39ddfd = _0x37bb18.get(118917);
          var _0x5d9817 = _0x37bb18.get(118878);
          var _0x573a49 = _0x37bb18.get(118879);
          var _0x3f5773 = _0x37bb18.get(118920);
          if (typeof _0x1f6069 !== "function" || typeof _0x3f38aa !== "function" || typeof _0x39ddfd !== "function" || typeof _0x5d9817 !== "function" || typeof _0x573a49 !== "function" || typeof _0x3f5773 !== "function") {
            return;
          }
          var _0x44c04b = _0x1f6069(0) | 0;
          if (_0x44c04b <= 1 || _0x44c04b > 32) {
            return;
          }
          var _0x453c93 = _0x3f38aa(0) >>> 0;
          if (!_0x453c93) {
            return;
          }
          var _0x28b6fa = _0x5d9817(_0x453c93, 0) >>> 0;
          var _0x1a3d81 = _0x532945(_0xfd1405);
          if (!_0x1a3d81) {
            return;
          }
          var _0x53a211 = _0xf193bb(_0x1a3d81, new DataView(_0x1a3d81), _0x28b6fa);
          if (!_0x53a211) {
            return;
          }
          var _0x2f2709 = Object.create(null);
          _0x2f2709[_0x53a211] = true;
          var _0x2dae6d = _0x2caa77(_0x1a3d81);
          if (_0x2dae6d) {
            for (var _0x18092d = 0; _0x18092d < _0x2dae6d.cnt; _0x18092d++) {
              _0x1a3d81 = _0x532945(_0xfd1405);
              if (!_0x1a3d81) {
                break;
              }
              var _0x2f8937 = _0x4df9c8(_0x1a3d81, _0x2dae6d.arr + 16 + _0x18092d * 4);
              if (!_0x76e32d(_0x1a3d81, _0x2f8937, 72)) {
                continue;
              }
              _0x55a928(_0x1a3d81, _0x2f8937);
              if (_0x4df9c8(_0x1a3d81, _0x2f8937 + 8) === 0) {
                continue;
              }
              var _0x5bc300 = _0x488e93(_0x2f8937);
              _0x1a3d81 = _0x532945(_0xfd1405);
              if (!_0x1a3d81) {
                break;
              }
              if (_0x5bc300 === _0x453c93) {
                var _0x4242db = new DataView(_0x1a3d81);
                var _0x318075 = _0xf193bb(_0x1a3d81, _0x4242db, _0x4df9c8(_0x1a3d81, _0x2f8937 + 16));
                var _0x2981bb = _0xf193bb(_0x1a3d81, _0x4242db, _0x4df9c8(_0x1a3d81, _0x2f8937 + 20));
                if (_0x318075) {
                  _0x2f2709[_0x318075] = true;
                }
                if (_0x2981bb) {
                  _0x2f2709[_0x2981bb] = true;
                }
              }
            }
          }
          for (var _0xc1d9b2 = _0x44c04b - 1; _0xc1d9b2 >= 0; _0xc1d9b2--) {
            var _0x37fdbd = _0x39ddfd(_0xc1d9b2, 0) >>> 0;
            if (!_0x37fdbd || _0x37fdbd === _0x453c93) {
              continue;
            }
            if ((_0x573a49(_0x37fdbd, 0) | 0) === 0) {
              continue;
            }
            var _0x4ffbb2 = _0x5d9817(_0x37fdbd, 0) >>> 0;
            _0x1a3d81 = _0x532945(_0xfd1405);
            if (!_0x1a3d81) {
              break;
            }
            var _0x1c71cb = _0xf193bb(_0x1a3d81, new DataView(_0x1a3d81), _0x4ffbb2);
            if (!_0x1c71cb || _0x4be80e[_0x1c71cb] || _0x2f2709[_0x1c71cb]) {
              continue;
            }
            if (!_0x964559(_0x1c71cb)) {
              continue;
            }
            _0x3f5773(_0x37fdbd, 0, 0);
            if (_0x6be5f5.orphanScenesUnloaded.length < 32) {
              _0x6be5f5.orphanScenesUnloaded.push({
                reason: _0x3edebd,
                active: _0x53a211,
                unloaded: _0x1c71cb,
                handle: _0x37fdbd,
                at: Date.now()
              });
            }
          }
        } catch (_0x1826cf) {
          _0x59eb9b("orphanSweep(" + _0x3edebd + "): " + (_0x1826cf && _0x1826cf.message ? _0x1826cf.message : String(_0x1826cf)));
        }
      }
      _0x3fbc66(_0x5ddf63, function (_0x1e8a59) {
        return function (_0x1938ee, _0x14bc09) {
          _0x6be5f5.beginRoutineMoveNextCalls++;
          var _0x52d9fd = _0x1938ee >>> 0;
          var _0x2247b7 = _0x532945(_0xfd1405);
          if (_0x76e32d(_0x2247b7, _0x52d9fd, 24) && (_0x4df9c8(_0x2247b7, _0x52d9fd + 8) | 0) === 0) {
            _0x6be5f5.currentTransitionActivated = false;
          }
          var _0x540908 = _0x76e32d(_0x2247b7, _0x52d9fd, 24) ? _0x4df9c8(_0x2247b7, _0x52d9fd + 16) : 0;
          var _0x5127ce = _0x1e8a59(_0x1938ee, _0x14bc09);
          if (_0x5127ce === 0) {
            _0x4e0c1e("BeginRoutine_Complete");
            _0x6be5f5.currentTransitionActivated = true;
            _0x2247b7 = _0x532945(_0xfd1405);
            if (_0x76e32d(_0x2247b7, _0x52d9fd, 24)) {
              if (!_0x540908) {
                _0x540908 = _0x4df9c8(_0x2247b7, _0x52d9fd + 16);
              }
              if (_0x76e32d(_0x2247b7, _0x540908, 24)) {
                _0xb61422(_0xfd1405, _0x37bb18, _0x540908, _0x42c7df, "BeginRoutine_MoveNext_62658");
              }
            }
            _0x1614a3("BeginRoutine_Complete");
            if (_0x6be5f5.pendingAdditiveCleanup.length > 0) {
              _0x6be5f5.pendingAdditiveCleanup.length = 0;
              setTimeout(function () {
                _0x1614a3("Delayed_500ms");
              }, 500);
              setTimeout(function () {
                _0x1614a3("Delayed_1500ms");
              }, 1500);
            }
          }
          return _0x5127ce;
        };
      });
      _0x3fbc66(_0x5c49b9, function (_0x1cb761) {
        return function (_0x163822, _0x1aff5a) {
          _0x6be5f5.beginSceneTransitionMoveNextCalls++;
          var _0xd3bccd = _0x163822 >>> 0;
          var _0x35ba35 = _0x532945(_0xfd1405);
          if (_0x76e32d(_0x35ba35, _0xd3bccd, 32)) {
            var _0x48a6b5 = _0x4df9c8(_0x35ba35, _0xd3bccd + 8) | 0;
            var _0x1fa72d = _0x4df9c8(_0x35ba35, _0xd3bccd + 16);
            if (_0x76e32d(_0x35ba35, _0x1fa72d, _0x5b1d3e + 4)) {
              _0x6be5f5.gmPtr = _0x1fa72d;
              if (_0x48a6b5 === 0) {
                _0x6be5f5.currentTransitionActivated = false;
                var _0x3553ae = _0x15d2b7(_0xfd1405, _0x37bb18, _0x35ba35, _0x1fa72d);
                if (_0x3553ae && (_0x829dc6(_0x35ba35, _0x3553ae) || _0x2058ce(_0x35ba35, _0x3553ae, _0xfd1405, _0x37bb18))) {
                  _0x6be5f5.pendingOutgoingSceneLoad = _0x3553ae;
                  if (!_0x6be5f5.activeSceneLoadPtr) {
                    _0x6be5f5.activeSceneLoadPtr = _0x3553ae;
                  }
                }
              }
            }
            if (_0x48a6b5 === 0) {
              try {
                _0x1f362b(_0xfd1405, _0xd3bccd);
              } catch (_0x3a21d6) {}
              try {
                if (_0x6be5f5.idleWarmTimer1016) {
                  clearTimeout(_0x6be5f5.idleWarmTimer1016);
                  _0x6be5f5.idleWarmTimer1016 = null;
                }
                var _0x517430 = _0x4df9c8(_0x35ba35, _0xd3bccd + 20);
                if (_0x76e32d(_0x35ba35, _0x517430, 20)) {
                  var _0x23da3e = new Uint8Array(_0x35ba35)[_0x517430 + 8] !== 0;
                  var _0x32bd38 = _0xf193bb(_0x35ba35, new DataView(_0x35ba35), _0x4df9c8(_0x35ba35, _0x517430 + 12));
                  if (_0x32bd38) {
                    if (_0xfd1405 && typeof _0xfd1405.__ssWarmRoomAsync === "function") {
                      var _0x504c3d = _0xfd1405.__ssWarmRoomAsync(_0x32bd38) | 0;
                      if (_0x504c3d > 0 && _0x539808.__ssStage1016) {
                        _0x539808.__ssStage1016.asyncWarms++;
                        _0x539808.__ssStage1016.asyncWarmPagesQueued += _0x504c3d;
                      }
                    }
                    if (!_0x23da3e && _0xfd1405 && typeof _0xfd1405.__ssBeginRoomTrace === "function") {
                      _0xfd1405.__ssBeginRoomTrace(_0x32bd38);
                    }
                  }
                }
              } catch (_0x5dbe84) {}
            }
          }
          return _0x1cb761(_0x163822, _0x1aff5a);
        };
      });
      function _0x5f24e2(_0x1cfe5c) {
        var _0x14d70a = _0x1cfe5c >>> 0;
        if (!_0x14d70a || !_0x103134(_0xfd1405, _0x37bb18)) {
          return;
        }
        var _0x238e6d = _0x532945(_0xfd1405);
        if (!_0x76e32d(_0x238e6d, _0x14d70a, 360)) {
          return;
        }
        if (!_0xfd1405 || !_0xfd1405.asm || typeof _0xfd1405.asm.dl !== "function" || typeof _0xfd1405.asm.fl !== "function" || typeof _0xfd1405.asm.el !== "function") {
          return;
        }
        var _0x27445c = _0x37bb18.get(118915);
        var _0xdb9e7a = _0x37bb18.get(118892);
        var _0x3bde52 = _0x37bb18.get(118161);
        var _0x1a08d3 = _0x37bb18.get(118163);
        var _0x1c26dc = _0x37bb18.get(29799);
        var _0x584dfe = _0x37bb18.get(35908);
        var _0x20aa02 = _0x37bb18.get(35909);
        var _0x386455 = _0x37bb18.get(28128);
        var _0x398d3f = _0x37bb18.get(52852);
        var _0x49cf42 = _0x37bb18.get(50171);
        if (typeof _0x27445c !== "function" || typeof _0xdb9e7a !== "function" || typeof _0x3bde52 !== "function" || typeof _0x1a08d3 !== "function" || typeof _0x1c26dc !== "function" || typeof _0x584dfe !== "function" || typeof _0x20aa02 !== "function" || typeof _0x386455 !== "function" || typeof _0x398d3f !== "function") {
          return;
        }
        try {
          new Uint8Array(_0x238e6d)[_0x14d70a + 200 >>> 0] = 0;
          var _0x488ac3 = _0x27445c(0) >>> 0;
          var _0x4be139 = 0;
          if (_0x488ac3) {
            var _0x26c622 = 0;
            var _0x18aa17 = _0xfd1405.asm.dl();
            try {
              var _0x3f4a61 = _0xfd1405.asm.fl(16) >>> 0;
              _0x238e6d = _0x532945(_0xfd1405);
              if (_0x76e32d(_0x238e6d, _0x3f4a61, 4)) {
                _0x39ddbc(_0x238e6d, _0x3f4a61, _0x488ac3);
                _0x26c622 = _0xdb9e7a(_0x3f4a61 | 0, 0) >>> 0;
              }
            } finally {
              _0xfd1405.asm.el(_0x18aa17);
            }
            _0x238e6d = _0x532945(_0xfd1405);
            if (_0x26c622 && _0x76e32d(_0x238e6d, _0x26c622, 16)) {
              var _0x16ef29 = _0x4df9c8(_0x238e6d, _0x26c622 + 12) | 0;
              if (_0x16ef29 > 0 && _0x16ef29 <= 8192 && _0x76e32d(_0x238e6d, _0x26c622, 16 + _0x16ef29 * 4)) {
                var _0x3dd1be = [];
                for (var _0x52dae2 = 0; _0x52dae2 < _0x16ef29; _0x52dae2++) {
                  var _0x3d4edb = _0x4df9c8(_0x238e6d, _0x26c622 + 16 + _0x52dae2 * 4);
                  if (_0x3d4edb) {
                    _0x3dd1be.push(_0x3d4edb);
                  }
                }
                function _0x427887(_0x3560ec) {
                  var _0x95209f = _0x532945(_0xfd1405);
                  if (!_0x76e32d(_0x95209f, _0x3560ec, 12) || _0x4df9c8(_0x95209f, _0x3560ec + 8) === 0) {
                    return 0;
                  }
                  var _0x23be42 = _0x3bde52(_0x3560ec | 0, 0) | 0;
                  if (_0x23be42 > 64) {
                    _0x23be42 = 64;
                  }
                  for (var _0x422beb = 0; _0x422beb < _0x23be42; _0x422beb++) {
                    var _0x3e138f = _0x1a08d3(_0x3560ec | 0, _0x422beb | 0, 0) >>> 0;
                    if (!_0x3e138f) {
                      continue;
                    }
                    _0x95209f = _0x532945(_0xfd1405);
                    if (!_0x76e32d(_0x95209f, _0x3e138f, 12) || _0x4df9c8(_0x95209f, _0x3e138f + 8) === 0) {
                      continue;
                    }
                    var _0x418f69 = _0x4df9c8(_0x95209f, _0x3e138f);
                    if (_0x418f69 && _0x76e32d(_0x95209f, _0x418f69, 12)) {
                      var _0x41d12f = _0x4237e9(_0x95209f, _0x4df9c8(_0x95209f, _0x418f69 + 8));
                      if (_0x41d12f === "CustomSceneManager") {
                        return _0x3e138f;
                      }
                    }
                  }
                  return 0;
                }
                for (var _0x3e411c = 0; _0x3e411c < _0x3dd1be.length && !_0x4be139; _0x3e411c++) {
                  _0x4be139 = _0x427887(_0x3dd1be[_0x3e411c]);
                }
                if (!_0x4be139) {
                  var _0x43338d = _0x3dd1be.slice();
                  var _0x52b8a0 = 0;
                  var _0x232ab3 = 0;
                  while (_0x52b8a0 < _0x43338d.length && _0x232ab3 < 4096 && !_0x4be139) {
                    var _0x534601 = _0x43338d[_0x52b8a0++] >>> 0;
                    _0x232ab3++;
                    if (_0x232ab3 > _0x3dd1be.length) {
                      _0x4be139 = _0x427887(_0x534601);
                      if (_0x4be139) {
                        break;
                      }
                    }
                    var _0x3014f1 = _0x1c26dc(_0x534601 | 0, 0) >>> 0;
                    if (!_0x3014f1) {
                      continue;
                    }
                    var _0x193e75 = _0x584dfe(_0x3014f1 | 0, 0) | 0;
                    if (_0x193e75 > 512) {
                      _0x193e75 = 512;
                    }
                    for (var _0x34e34b = 0; _0x34e34b < _0x193e75; _0x34e34b++) {
                      var _0xdfba03 = _0x20aa02(_0x3014f1 | 0, _0x34e34b | 0, 0) >>> 0;
                      if (!_0xdfba03) {
                        continue;
                      }
                      var _0x20b517 = _0x386455(_0xdfba03 | 0, 0) >>> 0;
                      if (_0x20b517) {
                        _0x43338d.push(_0x20b517);
                      }
                    }
                  }
                }
              }
            }
          }
          _0x238e6d = _0x532945(_0xfd1405);
          if (_0x76e32d(_0x238e6d, _0x14d70a, 360)) {
            _0x39ddbc(_0x238e6d, _0x14d70a + 352 >>> 0, _0x4be139 >>> 0);
          }
          _0x398d3f(_0x14d70a | 0, 0);
          if (_0x4be139 && typeof _0x49cf42 === "function") {
            _0x49cf42(0);
          }
          _0x6be5f5.sceneRefSyncs1012 = (_0x6be5f5.sceneRefSyncs1012 || 0) + 1;
          if (_0x4be139) {
            _0x6be5f5.sceneRefSyncFoundSm = (_0x6be5f5.sceneRefSyncFoundSm || 0) + 1;
          }
        } catch (_0x2ca6d0) {
          _0x59eb9b("syncIncomingSceneRefs1012: " + (_0x2ca6d0 && _0x2ca6d0.message ? _0x2ca6d0.message : String(_0x2ca6d0)));
        }
      }
      _0x3fbc66(_0x49db92, function (_0x409193) {
        return function (_0x376d0f, _0x572a0c) {
          _0x6be5f5.activationCompleteCalls++;
          _0x6be5f5.currentTransitionActivated = true;
          var _0x321e3e = _0x376d0f >>> 0;
          var _0x1c55aa = _0x532945(_0xfd1405);
          if (_0x76e32d(_0x1c55aa, _0x321e3e, 28)) {
            var _0x20d8c5 = _0x4df9c8(_0x1c55aa, _0x321e3e + 16);
            var _0x30f6d5 = _0x4df9c8(_0x1c55aa, _0x321e3e + 24);
            if (_0x76e32d(_0x1c55aa, _0x30f6d5, _0x5b1d3e + 4)) {
              _0x6be5f5.gmPtr = _0x30f6d5;
            }
            if (_0x20d8c5 && (_0x829dc6(_0x1c55aa, _0x20d8c5) || _0x2058ce(_0x1c55aa, _0x20d8c5, _0xfd1405, _0x37bb18))) {
              _0x6be5f5.pendingOutgoingSceneLoad = _0x20d8c5;
            }
          }
          var _0x4102d1 = _0x409193(_0x376d0f, _0x572a0c);
          _0x5f24e2(_0x6be5f5.gmPtr);
          if (_0x3fd1e2.paused) {
            var _0x4a4f0b = _0x1ef58a(true);
            var _0x31954c = Object.keys(_0x4a4f0b.found);
            for (var _0xe7c86 = 0; _0xe7c86 < _0x31954c.length; _0xe7c86++) {
              if (_0x3fd1e2.preActivateScenes[_0x31954c[_0xe7c86]] && !_0x3fd1e2.trackedOutgoingScenes[_0x31954c[_0xe7c86]]) {
                _0x3fd1e2.trackedOutgoingScenes[_0x31954c[_0xe7c86]] = true;
                _0x3fd1e2.trackedCount++;
              }
            }
            _0x3fd1e2.activationComplete = true;
            if (_0x3fd1e2.trackedCount <= 0) {
              _0x4e0c1e("ActivationComplete_noUnload");
            }
          }
          return _0x4102d1;
        };
      });
      _0x3fbc66(_0x98712b, function (_0x1cff91) {
        return function (_0x156296, _0x1dab3a) {
          _0x6be5f5.returnToMainMenuCalls++;
          var _0x3d92ab = _0x532945(_0xfd1405);
          var _0x51ae0d = _0x6be5f5.gmPtr >>> 0;
          if (_0x76e32d(_0x3d92ab, _0x156296 >>> 0, 24)) {
            var _0x3e8757 = _0x4df9c8(_0x3d92ab, (_0x156296 >>> 0) + 16);
            if (_0x76e32d(_0x3d92ab, _0x3e8757, _0x5b1d3e + 4)) {
              _0x51ae0d = _0x3e8757;
              _0x6be5f5.gmPtr = _0x3e8757;
            }
          }
          var _0x3da18d = _0x1cff91(_0x156296, _0x1dab3a);
          if ((_0x3da18d | 0) === 0) {
            _0x4e0c1e("ReturnToMainMenu_53156");
            _0x2bd814(_0xfd1405, _0x37bb18, _0x51ae0d, "quit:ReturnToMainMenu_MoveNext_53156", false);
          }
          return _0x3da18d;
        };
      });
      _0x3fbc66(_0xa5b73c, function (_0x32b239) {
        return function (_0x2c95ba, _0x141b29, _0x218b34, _0x89ac2c, _0x1b5c8a, _0x51d89a) {
          _0x6be5f5.returnToMainMenuCalls++;
          var _0xaece8c = _0x2c95ba >>> 0;
          var _0x19f13f = _0x532945(_0xfd1405);
          if (_0x76e32d(_0x19f13f, _0xaece8c, _0x5b1d3e + 4)) {
            _0x6be5f5.gmPtr = _0xaece8c;
          }
          return _0x32b239(_0x2c95ba, _0x141b29, _0x218b34, _0x89ac2c, _0x1b5c8a, _0x51d89a);
        };
      });
      _0x3fbc66(_0x524c9e, function (_0x46f322) {
        return function (_0x416540, _0x645f84) {
          var _0x503308 = _0x46f322(_0x416540, _0x645f84);
          if ((_0x503308 | 0) === 0) {
            _0x4e0c1e("QuitToMenu_61519");
            _0x2bd814(_0xfd1405, _0x37bb18, _0x6be5f5.gmPtr, "quit:QuitToMenu_61519", true);
          }
          return _0x503308;
        };
      });
      function _0x44ac05(_0x543df5) {
        return function (_0x4d12bb) {
          return function (_0x354d12, _0xb78afb, _0x1c82f5, _0x784319) {
            _0x6be5f5.setLoadedGameDataCalls++;
            var _0x21a4e6 = _0x354d12 >>> 0;
            var _0x5c90f3 = _0x532945(_0xfd1405);
            if (_0x76e32d(_0x5c90f3, _0x21a4e6, _0x5b1d3e + 4)) {
              _0x6be5f5.gmPtr = _0x21a4e6;
              _0x2bd814(_0xfd1405, _0x37bb18, _0x21a4e6, "quit:SetLoadedGameData_" + _0x543df5, true);
            }
            return _0x4d12bb(_0x354d12, _0xb78afb, _0x1c82f5, _0x784319);
          };
        };
      }
      _0x3fbc66(_0x2b5d56, _0x44ac05("52891"));
      _0x3fbc66(_0x318d14, _0x44ac05("38927"));
      _0x3fbc66(_0x18e037, function (_0x3cdac7) {
        return function (_0x2409ae, _0x7e82f8) {
          _0x6be5f5.timePassesCheckCalls++;
          return _0x3cdac7(_0x2409ae, _0x7e82f8);
        };
      });
      _0x3fbc66(_0x32457e, function (_0x64849) {
        return function (_0x29786a, _0x141d82, _0x1cfc54, _0x59490a) {
          _0x6be5f5.trackedReleaseCalls++;
          return _0x64849(_0x29786a, _0x141d82, _0x1cfc54, _0x59490a);
        };
      });
      _0x3fbc66(_0xf4abd9, function (_0x459444) {
        return function (_0x4d8f5d, _0x447977, _0x68fdb1) {
          _0x6be5f5.trackedReleaseCalls++;
          _0x6be5f5.onSceneUnloadedCalls++;
          if (_0x13b384.enableGuardA && _0x6be5f5.activeSceneLoadPtr !== 0 && _0x6be5f5.pendingOutgoingSceneLoad === 0) {
            var _0x1539f2 = _0x532945(_0xfd1405);
            var _0x2a83bc = _0x103134(_0xfd1405, _0x37bb18) ? _0x362608(_0x1539f2, _0x6be5f5.gmPtr) : 0;
            var _0x4389a3 = _0x15d2b7(_0xfd1405, _0x37bb18, _0x1539f2, _0x6be5f5.gmPtr);
            if (_0x6be5f5.activeSceneLoadPtr !== _0x2a83bc && _0x6be5f5.activeSceneLoadPtr !== _0x4389a3) {
              _0x6be5f5.pendingOutgoingSceneLoad = _0x6be5f5.activeSceneLoadPtr;
            }
          }
          var _0x21a8e4 = _0x459444(_0x4d8f5d, _0x447977, _0x68fdb1);
          _0x516365(_0x447977 >>> 0);
          return _0x21a8e4;
        };
      });
      function _0x322adc(_0x25da52) {
        return function () {
          _0x6be5f5.trackedReleaseCalls++;
          return _0x25da52.apply(null, arguments);
        };
      }
      [_0x1b22e4, _0x36ab19, _0x7be758, _0x19336e, _0x214e22, _0x45e137, _0x43ddbe, _0x484bfc, _0x3da5be, _0x30b8d9, _0x56cfef, _0x2543c0].forEach(function (_0x201467) {
        _0x3fbc66(_0x201467, _0x322adc);
      });
      _0x3fbc66(_0x59203b, function (_0x290932) {
        return function (_0x41d98a) {
          _0x6be5f5.getRmCalls++;
          return _0x290932(_0x41d98a);
        };
      });
      _0x3fbc66(_0x85a4b4, function (_0xc2b8cf) {
        return function (_0x8ed82d, _0x2ed702) {
          if (_0x13b384.enableGuardC_ClampCameraNoise) {
            var _0x49af0a = _0x8ed82d >>> 0;
            var _0x55c7ab = _0x532945(_0xfd1405);
            if (_0x76e32d(_0x55c7ab, _0x49af0a, 88)) {
              var _0x1992d4 = _0x4df9c8(_0x55c7ab, _0x49af0a + _0x5782b9);
              var _0x6b5f12 = _0x4df9c8(_0x55c7ab, _0x49af0a + _0x3b8ab8);
              var _0x39c881 = (_0x13b384.cameraNoisePlaceholderSize || 4) >>> 0;
              if (_0x1992d4 > 16 || _0x6b5f12 > 16) {
                _0x39ddbc(_0x55c7ab, _0x49af0a + _0x5782b9, _0x39c881);
                _0x39ddbc(_0x55c7ab, _0x49af0a + _0x3b8ab8, _0x39c881);
                _0x6be5f5.cameraNoiseClampedCount++;
              }
            }
          }
          return _0xc2b8cf(_0x8ed82d, _0x2ed702);
        };
      });
      _0x3fbc66(_0xc38d19, function (_0x2a3a4b) {
        return function (_0xc5af5d, _0x1e1f77, _0x3610c3, _0x3be5d2, _0x1f6ecd, _0x5dedeb) {
          _0x6be5f5.saveGameCalls++;
          if (_0x13b384.enableGuardD_PreSaveRelease && _0x6be5f5.pendingOutgoingSceneLoad !== 0) {
            var _0x4c4847 = _0xc5af5d >>> 0;
            var _0x1cf275 = _0x532945(_0xfd1405);
            if (_0x76e32d(_0x1cf275, _0x4c4847, _0x5b1d3e + 4)) {
              _0x6be5f5.gmPtr = _0x4c4847;
            }
            var _0x51da64 = _0x103134(_0xfd1405, _0x37bb18);
            var _0x251fb2 = _0x51da64 ? _0x362608(_0x1cf275, _0x6be5f5.gmPtr) : 0;
            var _0x2985a0 = _0x15d2b7(_0xfd1405, _0x37bb18, _0x1cf275, _0x6be5f5.gmPtr);
            var _0xe450be = (!_0x51da64 || _0x6be5f5.currentTransitionActivated) && _0x6be5f5.pendingOutgoingSceneLoad !== _0x251fb2 && _0x6be5f5.pendingOutgoingSceneLoad !== _0x2985a0;
            if (_0xe450be && !_0x1ff142) {
              var _0x483076 = _0x6be5f5.pendingOutgoingSceneLoad >>> 0;
              _0x6be5f5.pendingOutgoingSceneLoad = 0;
              _0x42b623(_0xfd1405, _0x37bb18, _0x483076, "presave:pendingOutgoing_52884");
            }
          }
          return _0x2a3a4b(_0xc5af5d, _0x1e1f77, _0x3610c3, _0x3be5d2, _0x1f6ecd, _0x5dedeb);
        };
      });
      function _0x25d904(_0x743058, _0x308304) {
        if (!_0x76e32d(_0x743058, _0x308304, 72)) {
          return false;
        }
        if (_0x4df9c8(_0x743058, _0x308304 + 8) === 0) {
          return false;
        }
        var _0x5e9329 = _0x55a928(_0x743058, _0x308304);
        var _0x5d1daf = new Uint8Array(_0x743058);
        var _0x3ad749 = _0x5d1daf[_0x308304 + _0x40b089] | 0;
        var _0x28b952 = _0x5d1daf[_0x308304 + _0x483cd5] | 0;
        var _0xf15bbb = _0x4df9c8(_0x743058, _0x308304 + _0x32d99d);
        if (_0x3ad749 === 0 && _0x28b952 !== 0 && _0xf15bbb !== 0) {
          _0x5d1daf[_0x308304 + _0x40b089] = 1;
          _0x6be5f5.additiveInFlightUnloadedCount++;
          if (_0x5e9329 && _0x6be5f5.pendingAdditiveCleanup.length < 16) {
            _0x6be5f5.pendingAdditiveCleanup.push(_0x5e9329);
          }
          return true;
        }
        return false;
      }
      _0x3fbc66(_0x535ddb, function (_0x19beff) {
        return function (_0x4db73c, _0x3dc44a, _0x18a3d4) {
          _0x6be5f5.additiveUnloadCalls++;
          if (_0x13b384.enableGuardC_AdditiveInFlightUnload !== false) {
            var _0x16c52d = _0x532945(_0xfd1405);
            if (_0x16c52d) {
              _0x25d904(_0x16c52d, _0x3dc44a >>> 0);
            }
          }
          return _0x19beff(_0x4db73c, _0x3dc44a, _0x18a3d4);
        };
      });
      _0x3fbc66(_0x75c1ed, function (_0x518f9b) {
        return function (_0x4e8f3b, _0x307699, _0x1d3da3) {
          _0x6be5f5.additiveUnloadCalls++;
          if (_0x13b384.enableGuardC_AdditiveInFlightUnload !== false && _0x103134(_0xfd1405, _0x37bb18)) {
            try {
              var _0x3f60ba = _0x4e8f3b >>> 0;
              var _0x14658f = _0x532945(_0xfd1405);
              var _0x38ef09 = _0x14658f ? _0x2caa77(_0x14658f) : null;
              if (_0x38ef09 && _0x38ef09.cnt > 0) {
                var _0x37c26e = 0;
                var _0x381902 = null;
                for (var _0x789f1b = 0; _0x789f1b < _0x38ef09.cnt; _0x789f1b++) {
                  _0x14658f = _0x532945(_0xfd1405);
                  if (!_0x14658f) {
                    break;
                  }
                  var _0x3eca3f = _0x4df9c8(_0x14658f, _0x38ef09.arr + 16 + _0x789f1b * 4);
                  if (_0x76e32d(_0x14658f, _0x3eca3f, 72)) {
                    _0x55a928(_0x14658f, _0x3eca3f);
                  }
                  if (!_0x76e32d(_0x14658f, _0x3eca3f, 72) || _0x4df9c8(_0x14658f, _0x3eca3f + 8) === 0) {
                    _0x6be5f5.destroyedAdditivePruned++;
                    continue;
                  }
                  if (_0x37c26e !== _0x789f1b) {
                    _0x39ddbc(_0x14658f, _0x38ef09.arr + 16 + _0x37c26e * 4, _0x3eca3f);
                  }
                  _0x37c26e++;
                  var _0x362642 = _0x488e93(_0x3eca3f);
                  _0x14658f = _0x532945(_0xfd1405);
                  if (_0x14658f && (_0x362642 === _0x3f60ba || _0x362642 === 0)) {
                    var _0x58ebc6 = _0x266b98(_0x55a928(_0x14658f, _0x3eca3f));
                    var _0x2f78d3 = new Uint8Array(_0x14658f)[_0x3eca3f + _0x40b089] | 0;
                    if (_0x58ebc6 && _0x2f78d3 !== 0) {
                      _0x381902 = _0x381902 || Object.create(null);
                      _0x381902[_0x58ebc6] = true;
                    }
                    _0x25d904(_0x14658f, _0x3eca3f);
                  }
                }
                _0x14658f = _0x532945(_0xfd1405);
                if (_0x14658f && _0x37c26e !== _0x38ef09.cnt) {
                  for (var _0x3ed769 = _0x37c26e; _0x3ed769 < _0x38ef09.cnt; _0x3ed769++) {
                    _0x39ddbc(_0x14658f, _0x38ef09.arr + 16 + _0x3ed769 * 4, 0);
                  }
                  _0x39ddbc(_0x14658f, _0x38ef09.lp + 12, _0x37c26e);
                  _0x39ddbc(_0x14658f, _0x38ef09.lp + 16, _0x4df9c8(_0x14658f, _0x38ef09.lp + 16) + 1 >>> 0);
                }
                if (_0x381902) {
                  _0x28d8a5("SALC_Unload", _0x381902, _0x3f60ba);
                }
              }
            } catch (_0x2f9984) {
              _0x59eb9b("additiveStatic30931: " + (_0x2f9984 && _0x2f9984.message ? _0x2f9984.message : String(_0x2f9984)));
            }
          }
          return _0x518f9b(_0x4e8f3b, _0x307699, _0x1d3da3);
        };
      });
      if (!_0x38bdb2 || _0x5b9be2 !== 31 || _0x1e19e2.length !== 31) {
        _0x59eb9b("install: all 31 hooks were not prepared");
        return false;
      }
      var _0x111022 = [];
      try {
        for (var _0x7b1441 = 0; _0x7b1441 < _0x1e19e2.length; _0x7b1441++) {
          if (_0x37bb18.get(_0x1e19e2[_0x7b1441].slot) !== _0x1e19e2[_0x7b1441].before) {
            throw new Error("slot changed during preparation: " + _0x1e19e2[_0x7b1441].slot);
          }
        }
        for (var _0x4146e2 = 0; _0x4146e2 < _0x1e19e2.length; _0x4146e2++) {
          _0x111022.push(_0x1e19e2[_0x4146e2]);
          _0x37bb18.set(_0x1e19e2[_0x4146e2].slot, _0x1e19e2[_0x4146e2].after);
          if (_0x37bb18.get(_0x1e19e2[_0x4146e2].slot) !== _0x1e19e2[_0x4146e2].after) {
            throw new Error("table.set did not retain slot " + _0x1e19e2[_0x4146e2].slot);
          }
        }
      } catch (_0x5b0a8f) {
        _0x59eb9b("install commit: " + (_0x5b0a8f && _0x5b0a8f.message ? _0x5b0a8f.message : String(_0x5b0a8f)));
        var _0x371a00 = true;
        for (var _0x20f13f = _0x111022.length - 1; _0x20f13f >= 0; _0x20f13f--) {
          try {
            _0x37bb18.set(_0x111022[_0x20f13f].slot, _0x111022[_0x20f13f].before);
            if (_0x37bb18.get(_0x111022[_0x20f13f].slot) !== _0x111022[_0x20f13f].before) {
              _0x371a00 = false;
            }
          } catch (_0x40463b) {
            _0x371a00 = false;
            _0x59eb9b("install rollback(" + _0x111022[_0x20f13f].slot + "): " + (_0x40463b && _0x40463b.message ? _0x40463b.message : String(_0x40463b)));
          }
        }
        if (!_0x371a00) {
          _0x6be5f5.rollbackFailed = true;
        }
        return false;
      }
      _0x6be5f5.originals = {};
      _0x6be5f5.wrappedSlots = {};
      _0x6be5f5.hookedSlots = [];
      for (var _0x4206ad = 0; _0x4206ad < _0x1e19e2.length; _0x4206ad++) {
        _0x6be5f5.originals[_0x1e19e2[_0x4206ad].slot] = _0x1e19e2[_0x4206ad].before;
        _0x6be5f5.wrappedSlots[_0x1e19e2[_0x4206ad].slot] = true;
        _0x6be5f5.hookedSlots.push(_0x1e19e2[_0x4206ad].slot);
      }
      _0x6be5f5.lastTable = _0x37bb18;
      _0x6be5f5.lastModule = _0xfd1405;
      _0x6be5f5._sweepOrphans = _0x1614a3;
      _0x6be5f5.installed = _0x6be5f5.hookedSlots.length === 31;
      if (_0x6be5f5.installed) {
        _0x6be5f5.installTimestamp = Date.now();
        if (_0x103134(_0xfd1405, _0x37bb18)) {
          (function _0x15a0a0() {
            var _0x2d2694 = [];
            function _0xa53312(_0x4bbe27, _0x47a7a2) {
              try {
                if (typeof _0x37bb18.length === "number" && _0x4bbe27 >= _0x37bb18.length || typeof _0x37bb18.get(_0x4bbe27) !== "function") {
                  return;
                }
                if (_0x571ade(_0x37bb18, _0x4bbe27, _0x47a7a2, null, null, _0x2d2694)) {
                  var _0x8eb8ce = _0x2d2694[_0x2d2694.length - 1];
                  _0x37bb18.set(_0x8eb8ce.slot, _0x8eb8ce.after);
                  if (_0x37bb18.get(_0x8eb8ce.slot) === _0x8eb8ce.after) {
                    _0x6be5f5.optionalHooksInstalled.push(_0x8eb8ce.slot);
                    return true;
                  }
                }
              } catch (_0x427914) {
                _0x59eb9b("optHook(" + _0x4bbe27 + "): " + (_0x427914 && _0x427914.message ? _0x427914.message : String(_0x427914)));
              }
              return false;
            }
            function _0x46eea1(_0x407488, _0x164297) {
              var _0xe5693f = _0x2caa77(_0x407488);
              if (!_0xe5693f || _0xe5693f.cnt <= 0) {
                return false;
              }
              for (var _0x87b1a8 = 0; _0x87b1a8 < _0xe5693f.cnt; _0x87b1a8++) {
                if (_0x4df9c8(_0x407488, _0xe5693f.arr + 16 + _0x87b1a8 * 4) === _0x164297) {
                  return true;
                }
              }
              return false;
            }
            _0xa53312(62466, function (_0x17bf18) {
              return function (_0x31d305, _0x5b8bfb) {
                _0x6be5f5.salcOnDisableCalls++;
                if (_0x13b384.enableGuardC_AdditiveInFlightUnload !== false) {
                  var _0x59827d = _0x532945(_0xfd1405);
                  var _0x36e828 = _0x31d305 >>> 0;
                  if (_0x59827d) {
                    if (_0x76e32d(_0x59827d, _0x36e828, 72)) {
                      _0x55a928(_0x59827d, _0x36e828);
                    }
                    if (_0x46eea1(_0x59827d, _0x36e828)) {
                      _0x25d904(_0x59827d, _0x36e828);
                    }
                  }
                }
                return _0x17bf18(_0x31d305, _0x5b8bfb);
              };
            });
            _0xa53312(62482, function (_0x18b9b4) {
              return function (_0x56627a, _0x4a3784) {
                _0x6be5f5.salcLoadRoutineCalls++;
                var _0x1485c7 = _0x56627a >>> 0;
                var _0x337e20 = _0x532945(_0xfd1405);
                var _0x2e461e = _0x76e32d(_0x337e20, _0x1485c7, 20) ? _0x4df9c8(_0x337e20, _0x1485c7 + 16) : 0;
                if (_0x2e461e && _0x76e32d(_0x337e20, _0x2e461e, 72)) {
                  _0x55a928(_0x337e20, _0x2e461e);
                }
                var _0x23ba12 = _0x18b9b4(_0x56627a, _0x4a3784);
                if ((_0x23ba12 | 0) === 0 && _0x2e461e) {
                  _0x337e20 = _0x532945(_0xfd1405);
                  var _0xb5bbf3 = !_0x76e32d(_0x337e20, _0x2e461e, 72) || _0x4df9c8(_0x337e20, _0x2e461e + 8) === 0;
                  var _0x4e63a7 = _0xb5bbf3;
                  if (!_0x4e63a7) {
                    try {
                      var _0x50f123 = _0x37bb18.get(118915);
                      var _0x33b2e3 = typeof _0x50f123 === "function" ? _0x50f123(0) >>> 0 : 0;
                      var _0xce43ae = _0x488e93(_0x2e461e);
                      if (_0x33b2e3 && _0xce43ae && _0xce43ae !== _0x33b2e3) {
                        _0x4e63a7 = true;
                      }
                    } catch (_0x527ba2) {}
                  }
                  if (_0x4e63a7 && !_0x3fd1e2.paused) {
                    _0x6be5f5.salcLateOrphanSweeps++;
                    _0x1614a3("LoadRoutine_LateComplete");
                  }
                }
                return _0x23ba12;
              };
            });
            var _0x76497 = 11032780;
            var _0x49ab9f = false;
            var _0x22e9f0 = 0;
            function _0x1c61fd() {
              if (_0x49ab9f) {
                return true;
              }
              try {
                var _0x26e5e6 = _0x532945(_0xfd1405);
                if (!_0x76e32d(_0x26e5e6, _0x76497, 4)) {
                  return false;
                }
                var _0x4a5378 = _0x4df9c8(_0x26e5e6, _0x76497);
                if (!_0x4a5378) {
                  var _0x47b3a9 = _0x37bb18.get(114900);
                  if (typeof _0x47b3a9 === "function") {
                    _0x47b3a9(0);
                  }
                  _0x26e5e6 = _0x532945(_0xfd1405);
                  _0x4a5378 = _0x76e32d(_0x26e5e6, _0x76497, 4) ? _0x4df9c8(_0x26e5e6, _0x76497) : 0;
                }
                if (!_0x4a5378 || typeof _0x37bb18.length === "number" && _0x4a5378 >= _0x37bb18.length) {
                  return false;
                }
                var _0x2b512a = _0x37bb18.get(_0x4a5378);
                if (typeof _0x2b512a !== "function") {
                  return false;
                }
                var _0x461b62 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 127, 2, 7, 1, 1, 101, 1, 102, 0, 0, 3, 2, 1, 0, 7, 5, 1, 1, 116, 0, 1, 10, 6, 1, 4, 0, 16, 0, 11]);
                var _0x53d44f = new WebAssembly.Instance(new WebAssembly.Module(_0x461b62), {
                  e: {
                    f: function () {
                      var _0x346ac2 = _0x2b512a() | 0;
                      if (_0x22e9f0 > 0 && _0x346ac2 === 17) {
                        _0x6be5f5.gamepadPlatformScopeHits++;
                        return 2;
                      }
                      return _0x346ac2;
                    }
                  }
                }).exports.t;
                _0x37bb18.set(_0x4a5378, _0x53d44f);
                if (_0x37bb18.get(_0x4a5378) === _0x53d44f) {
                  _0x49ab9f = true;
                  _0x6be5f5.optionalHooksInstalled.push(_0x4a5378);
                  return true;
                }
              } catch (_0x2279b9) {
                _0x59eb9b("platformIcall: " + (_0x2279b9 && _0x2279b9.message ? _0x2279b9.message : String(_0x2279b9)));
              }
              return false;
            }
            function _0x38b0e7(_0x4a19a8) {
              return function (_0x25c90f, _0x570ef7, _0x2d7480) {
                _0x1c61fd();
                _0x22e9f0++;
                try {
                  return _0x4a19a8(_0x25c90f, _0x570ef7, _0x2d7480);
                } finally {
                  _0x22e9f0--;
                }
              };
            }
            function _0x163cfd(_0x8f18d2) {
              return function (_0x5dc73c, _0x426b7b) {
                _0x1c61fd();
                _0x22e9f0++;
                try {
                  return _0x8f18d2(_0x5dc73c, _0x426b7b);
                } finally {
                  _0x22e9f0--;
                }
              };
            }
            _0xa53312(56207, _0x38b0e7);
            _0xa53312(56208, _0x38b0e7);
            _0xa53312(56195, _0x163cfd);
            _0xa53312(66302, _0x163cfd);
            var _0xd09503 = _0x539808.__ssTk2dMeshLeakFix1004 = _0x539808.__ssTk2dMeshLeakFix1004 || {
              installed: false,
              hookedSlots: [],
              awakePreDestroyed: 0,
              hideFlagsCleared: 0,
              errors: []
            };
            function _0x556d57(_0x26a922) {
              var _0x4036b6 = _0x26a922 >>> 0;
              if (!_0x4036b6) {
                return;
              }
              var _0x34441e = _0x532945(_0xfd1405);
              if (!_0x76e32d(_0x34441e, _0x4036b6, 12)) {
                return;
              }
              if (_0x4df9c8(_0x34441e, _0x4036b6 + 8 >>> 0) === 0) {
                return;
              }
              var _0x54885f = _0x37bb18.get(118390);
              if (typeof _0x54885f === "function") {
                _0x54885f(_0x4036b6 | 0, 20, 0);
                _0xd09503.hideFlagsCleared++;
              }
            }
            function _0x58cfd3(_0x5bf426) {
              return function (_0x2abcb0, _0x28c8c7) {
                var _0x1d7b37 = _0x2abcb0 >>> 0;
                var _0x46e9e4 = 0;
                try {
                  var _0x56de16 = _0x532945(_0xfd1405);
                  if (_0x1d7b37 && _0x76e32d(_0x56de16, _0x1d7b37 + 96 >>> 0, 4)) {
                    _0x46e9e4 = _0x4df9c8(_0x56de16, _0x1d7b37 + 96 >>> 0);
                  }
                } catch (_0x5647b3) {
                  if (_0xd09503.errors.length < 32) {
                    _0xd09503.errors.push("awakePre: " + String(_0x5647b3));
                  }
                }
                _0x5bf426(_0x2abcb0, _0x28c8c7);
                try {
                  var _0x352a46 = _0x532945(_0xfd1405);
                  if (_0x1d7b37 && _0x76e32d(_0x352a46, _0x1d7b37 + 96 >>> 0, 4)) {
                    var _0x5cd800 = _0x4df9c8(_0x352a46, _0x1d7b37 + 96 >>> 0);
                    if (_0x46e9e4 && _0x46e9e4 !== _0x5cd800 && _0x76e32d(_0x352a46, _0x46e9e4, 12) && _0x4df9c8(_0x352a46, _0x46e9e4 + 8 >>> 0) !== 0) {
                      var _0x2ceb16 = _0x37bb18.get(29784);
                      if (typeof _0x2ceb16 === "function") {
                        _0x2ceb16(_0x46e9e4 | 0, 0);
                        _0xd09503.awakePreDestroyed++;
                      }
                    }
                    _0x556d57(_0x5cd800);
                  }
                } catch (_0x9af70d) {
                  if (_0xd09503.errors.length < 32) {
                    _0xd09503.errors.push("awakePost: " + String(_0x9af70d));
                  }
                }
              };
            }
            function _0xbcfd10(_0x32d2f5) {
              return function (_0x5f3da6, _0xf31e50) {
                var _0x16d037 = _0x5f3da6 >>> 0;
                var _0x2dc7cb = 0;
                try {
                  var _0x52cf71 = _0x532945(_0xfd1405);
                  if (_0x16d037 && _0x76e32d(_0x52cf71, _0x16d037 + 96 >>> 0, 4)) {
                    _0x2dc7cb = _0x4df9c8(_0x52cf71, _0x16d037 + 96 >>> 0);
                  }
                } catch (_0x431546) {}
                _0x32d2f5(_0x5f3da6, _0xf31e50);
                try {
                  var _0x267d0e = _0x532945(_0xfd1405);
                  if (_0x16d037 && _0x76e32d(_0x267d0e, _0x16d037 + 96 >>> 0, 4)) {
                    var _0x124bc9 = _0x4df9c8(_0x267d0e, _0x16d037 + 96 >>> 0);
                    if (_0x124bc9 && _0x124bc9 !== _0x2dc7cb) {
                      _0x556d57(_0x124bc9);
                    }
                  }
                } catch (_0x5bc7e2) {
                  if (_0xd09503.errors.length < 32) {
                    _0xd09503.errors.push("buildPost: " + String(_0x5bc7e2));
                  }
                }
              };
            }
            var _0x1c9b10 = [112389, 112334, 112368, 112667];
            var _0x512c4a = [112394, 112338, 112375, 112670];
            for (var _0x510845 = 0; _0x510845 < _0x1c9b10.length; _0x510845++) {
              if (_0xa53312(_0x1c9b10[_0x510845], _0x58cfd3)) {
                _0xd09503.hookedSlots.push(_0x1c9b10[_0x510845]);
              }
            }
            for (var _0x57d0bd = 0; _0x57d0bd < _0x512c4a.length; _0x57d0bd++) {
              if (_0xa53312(_0x512c4a[_0x57d0bd], _0xbcfd10)) {
                _0xd09503.hookedSlots.push(_0x512c4a[_0x57d0bd]);
              }
            }
            _0xd09503.installed = _0xd09503.hookedSlots.length === 8;
            function _0x222bbf(_0x519643, _0x50efa8) {
              var _0x224ddc = _0x519643 >>> 0;
              if (!_0x224ddc) {
                return false;
              }
              var _0x101217 = _0x532945(_0xfd1405);
              if (!_0x76e32d(_0x101217, _0x224ddc, 12) || _0x4df9c8(_0x101217, _0x224ddc + 8 >>> 0) === 0) {
                return false;
              }
              var _0x35ec7a = _0x37bb18.get(35740);
              var _0x4b98ca = _0x37bb18.get(111543);
              if (typeof _0x35ec7a === "function") {
                _0x35ec7a(_0x224ddc | 0, _0x50efa8, 0, 0, 1, 0, 0);
              }
              if (typeof _0x4b98ca === "function") {
                _0x4b98ca(_0x224ddc | 0, _0x50efa8, 0);
              }
              return true;
            }
            function _0x3fda7a(_0x4c0365, _0x490a96) {
              var _0x90492b = _0x4c0365 >>> 0;
              if (!_0x90492b) {
                return 0;
              }
              var _0x4d7f08 = _0x532945(_0xfd1405);
              if (!_0x76e32d(_0x4d7f08, _0x90492b, 480) || _0x4df9c8(_0x4d7f08, _0x90492b + 8 >>> 0) === 0) {
                return 0;
              }
              var _0x57144b = 0;
              var _0x186b0a = [220, 260, 272];
              for (var _0x85eba9 = 0; _0x85eba9 < _0x186b0a.length; _0x85eba9++) {
                var _0x4d9793 = _0x532945(_0xfd1405);
                var _0xe0b2dd = _0x4df9c8(_0x4d9793, _0x90492b + _0x186b0a[_0x85eba9] >>> 0);
                if (_0xe0b2dd && _0x222bbf(_0xe0b2dd, 0)) {
                  _0x57144b++;
                }
              }
              var _0x5a0228 = new Uint8Array(_0x532945(_0xfd1405));
              _0x5a0228[_0x90492b + 472 >>> 0] = 0;
              _0x5a0228[_0x90492b + 473 >>> 0] = 0;
              _0x5a0228[_0x90492b + 474 >>> 0] = 0;
              if (_0x490a96) {
                var _0x569f8a = _0x532945(_0xfd1405);
                var _0x360770 = _0x4df9c8(_0x569f8a, _0x90492b + 204 >>> 0);
                var _0x2036ba = _0x4df9c8(_0x569f8a, _0x90492b + 200 >>> 0);
                if (_0x360770 && _0x222bbf(_0x360770, 0)) {
                  _0x57144b++;
                }
                if (_0x2036ba && _0x222bbf(_0x2036ba, 1)) {
                  _0x57144b++;
                }
              }
              if (_0x57144b > 0 && _0x539808.__ssStage1013) {
                _0x539808.__ssStage1013.toolOverlaysReset += _0x57144b;
              }
              return _0x57144b;
            }
            function _0x11204e(_0x8c7ef3) {
              var _0x3247cd = _0x8c7ef3 >>> 0;
              if (!_0x3247cd) {
                return 0;
              }
              var _0x262a4a = _0x532945(_0xfd1405);
              if (!_0x76e32d(_0x262a4a, _0x3247cd, 144) || _0x4df9c8(_0x262a4a, _0x3247cd + 8 >>> 0) === 0) {
                return 0;
              }
              var _0x1a58e5 = _0x4df9c8(_0x262a4a, _0x3247cd + 100 >>> 0);
              var _0x4a2af2 = _0x1a58e5 && _0x222bbf(_0x1a58e5, 0) ? 1 : 0;
              var _0x495bc7 = new Uint8Array(_0x532945(_0xfd1405));
              _0x495bc7[_0x3247cd + 136 >>> 0] = 0;
              if (_0x4a2af2 > 0 && _0x539808.__ssStage1013) {
                _0x539808.__ssStage1013.collectableOverlaysReset += _0x4a2af2;
              }
              return _0x4a2af2;
            }
            var _0x5a5cbd = _0x539808.__ssCrestSwitchGuard1004 = _0x539808.__ssCrestSwitchGuard1004 || {
              installed: false,
              paneEndCalls: 0,
              teardownsApplied: 0,
              coroutinesStopped: 0,
              crestsReverted: 0,
              errors: []
            };
            if (_0xa53312(57380, function (_0x5527b6) {
              return function (_0x14734d, _0xf0e700) {
                var _0x2b2b97 = _0x14734d >>> 0;
                var _0xb1b365 = false;
                _0x5a5cbd.paneEndCalls++;
                try {
                  var _0x2f472b = _0x532945(_0xfd1405);
                  if (_0x2b2b97 && _0x76e32d(_0x2f472b, _0x2b2b97, 296)) {
                    var _0x35404b = new Uint8Array(_0x2f472b);
                    var _0x5089e1 = _0x35404b[_0x2b2b97 + 284 >>> 0] !== 0;
                    var _0xe9c523 = _0x4df9c8(_0x2f472b, _0x2b2b97 + 232 >>> 0);
                    var _0x10015c = _0x4df9c8(_0x2f472b, _0x2b2b97 + 228 >>> 0);
                    var _0x530b97 = _0x4df9c8(_0x2f472b, _0x2b2b97 + 236 >>> 0);
                    var _0x351d23 = _0x4df9c8(_0x2f472b, _0x2b2b97 + 280 >>> 0);
                    var _0x35b8e7 = _0x4df9c8(_0x2f472b, _0x2b2b97 + 264 >>> 0);
                    var _0x2894ad = _0x5089e1 || _0xe9c523 !== 0 || _0x10015c !== 0 || _0x530b97 !== 0 || _0x351d23 !== 0;
                    _0xb1b365 = true;
                    _0x5527b6(_0x14734d, _0xf0e700);
                    if (_0x2894ad) {
                      _0x5a5cbd.teardownsApplied++;
                      var _0x2863fc = _0x37bb18.get(30371);
                      var _0x188a4d = [232, 228, 236];
                      for (var _0x22ae1b = 0; _0x22ae1b < _0x188a4d.length; _0x22ae1b++) {
                        var _0x1a0c35 = _0x532945(_0xfd1405);
                        var _0x494dc4 = _0x4df9c8(_0x1a0c35, _0x2b2b97 + _0x188a4d[_0x22ae1b] >>> 0);
                        if (_0x494dc4) {
                          if (typeof _0x2863fc === "function") {
                            _0x2863fc(_0x2b2b97 | 0, _0x494dc4 | 0, 0);
                            _0x5a5cbd.coroutinesStopped++;
                          }
                          _0x39ddbc(_0x532945(_0xfd1405), _0x2b2b97 + _0x188a4d[_0x22ae1b] >>> 0, 0);
                        }
                      }
                      var _0x51aa8 = _0x532945(_0xfd1405);
                      var _0x580dab = new Uint8Array(_0x51aa8);
                      _0x39ddbc(_0x51aa8, _0x2b2b97 + 240 >>> 0, 0);
                      _0x39ddbc(_0x51aa8, _0x2b2b97 + 280 >>> 0, 0);
                      _0x580dab[_0x2b2b97 + 284 >>> 0] = 0;
                      _0x580dab[_0x2b2b97 + 272 >>> 0] = 0;
                      _0x580dab[_0x2b2b97 + 273 >>> 0] = 0;
                      if (_0x5089e1 && _0x351d23 && _0x76e32d(_0x51aa8, _0x351d23, 12) && _0x4df9c8(_0x51aa8, _0x351d23 + 8 >>> 0) !== 0) {
                        var _0x14c630 = _0x37bb18.get(57365);
                        if (typeof _0x14c630 === "function") {
                          _0x14c630(_0x2b2b97 | 0, _0x351d23 | 0, 0, 1, 0);
                          _0x5a5cbd.crestsReverted++;
                        }
                      }
                      var _0x252999 = _0x37bb18.get(57367);
                      if (typeof _0x252999 === "function") {
                        _0x252999(_0x2b2b97 | 0, 0, 0);
                      }
                      var _0x3ca25f = _0x532945(_0xfd1405);
                      var _0x1d9935 = _0x4df9c8(_0x3ca25f, _0x2b2b97 + 132 >>> 0);
                      var _0x44a3ab = _0x4df9c8(_0x3ca25f, _0x2b2b97 + 140 >>> 0);
                      if (_0x1d9935) {
                        _0x222bbf(_0x1d9935, 0);
                      }
                      if (_0x44a3ab) {
                        _0x222bbf(_0x44a3ab, 0);
                      }
                      if (_0x35b8e7) {
                        _0x3fda7a(_0x35b8e7, true);
                      }
                    }
                    var _0x8b4da0 = _0x532945(_0xfd1405);
                    var _0x3b2345 = _0x4df9c8(_0x8b4da0, _0x2b2b97 + 132 >>> 0);
                    var _0x2cce4a = _0x4df9c8(_0x8b4da0, _0x2b2b97 + 140 >>> 0);
                    if (_0x3b2345) {
                      _0x222bbf(_0x3b2345, 0);
                    }
                    if (_0x2cce4a) {
                      _0x222bbf(_0x2cce4a, 0);
                    }
                    return;
                  }
                } catch (_0x1589bb) {
                  if (_0x5a5cbd.errors.length < 32) {
                    _0x5a5cbd.errors.push(String(_0x1589bb));
                  }
                }
                if (!_0xb1b365) {
                  _0x5527b6(_0x14734d, _0xf0e700);
                }
              };
            })) {
              _0x5a5cbd.installed = true;
            }
            if (_0xa53312(62714, function () {
              return function () {
                _0x40cc25.scenePreloaderShortCircuits++;
                return 0;
              };
            })) {
              _0x40cc25.scenePreloaderInstalled = true;
            }
            var _0x369697 = _0x539808.__ssStage1015 = _0x539808.__ssStage1015 || {
              installed: false,
              activePlayers: [],
              realigned: 0,
              cinematicEffectsReapplied: 0,
              hookedSlots: [],
              errors: []
            };
            _0x369697.activePlayers = [];
            function _0x380058(_0x5b3e3c, _0x239af9) {
              var _0x135091 = _0x5b3e3c >>> 0;
              if (!_0x135091) {
                return;
              }
              for (var _0x12fe1e = 0; _0x12fe1e < _0x369697.activePlayers.length; _0x12fe1e++) {
                if (_0x369697.activePlayers[_0x12fe1e].ptr === _0x135091) {
                  return;
                }
              }
              _0x369697.activePlayers.push({
                ptr: _0x135091,
                alignSlot: _0x239af9
              });
            }
            function _0x2429df(_0x1e6a40) {
              var _0x1827df = _0x1e6a40 >>> 0;
              for (var _0x111529 = _0x369697.activePlayers.length - 1; _0x111529 >= 0; _0x111529--) {
                if (_0x369697.activePlayers[_0x111529].ptr === _0x1827df) {
                  _0x369697.activePlayers.splice(_0x111529, 1);
                }
              }
            }
            function _0x4b2eed(_0x4fdd89) {
              if (!_0x369697.activePlayers.length) {
                return;
              }
              try {
                var _0x339bd0 = _0x37bb18.get(52290);
                var _0x14730d = typeof _0x339bd0 === "function" ? Number(_0x339bd0(0)) : 16 / 9;
                if (!Number.isFinite(_0x14730d) || _0x14730d <= 0) {
                  _0x14730d = 16 / 9;
                }
                var _0x3734dd = false;
                for (var _0x533d6a = _0x369697.activePlayers.length - 1; _0x533d6a >= 0; _0x533d6a--) {
                  var _0x1c200d = _0x369697.activePlayers[_0x533d6a];
                  var _0x2e382a = _0x532945(_0xfd1405);
                  if (!_0x1c200d.ptr || !_0x76e32d(_0x2e382a, _0x1c200d.ptr, 16) || _0x4df9c8(_0x2e382a, _0x1c200d.ptr + 8 >>> 0) === 0) {
                    _0x369697.activePlayers.splice(_0x533d6a, 1);
                    continue;
                  }
                  var _0x2665f1 = _0x37bb18.get(_0x1c200d.alignSlot);
                  if (typeof _0x2665f1 === "function") {
                    _0x2665f1(_0x1c200d.ptr | 0, _0x14730d, 0);
                    _0x369697.realigned++;
                    _0x3734dd = true;
                  }
                }
                if (_0x3734dd) {
                  var _0x5ecc1d = _0x37bb18.get(52516);
                  var _0x5ec21c = _0x37bb18.get(52519);
                  var _0x5c08d5 = _0x37bb18.get(52533);
                  if (typeof _0x5ecc1d === "function" && typeof _0x5ec21c === "function" && typeof _0x5c08d5 === "function") {
                    var _0x59fe70 = _0x5ecc1d(0) >>> 0;
                    var _0x26f467 = _0x532945(_0xfd1405);
                    if (_0x59fe70 && _0x76e32d(_0x26f467, _0x59fe70, 16) && _0x4df9c8(_0x26f467, _0x59fe70 + 8 >>> 0) !== 0) {
                      if (_0x5ec21c(_0x59fe70 | 0, 0) | 0) {
                        _0x5c08d5(_0x59fe70 | 0, 0);
                        _0x369697.cinematicEffectsReapplied++;
                      }
                    }
                  }
                }
              } catch (_0x4c7541) {
                if (_0x369697.errors.length < 32) {
                  _0x369697.errors.push(String(_0x4fdd89) + ": " + String(_0x4c7541));
                }
              }
            }
            if (_0xa53312(48283, function (_0x3db92d) {
              return function (_0x3e6cd5, _0x9e6e1e) {
                _0x3db92d(_0x3e6cd5, _0x9e6e1e);
                _0x380058(_0x3e6cd5, 48290);
                _0x13afb8(_0x3e6cd5);
              };
            })) {
              _0x369697.hookedSlots.push(48283);
            }
            if (_0xa53312(48284, function (_0xc4ad71) {
              return function (_0x49e4c5, _0x1fd133) {
                _0x2429df(_0x49e4c5);
                _0x317fb3(_0x49e4c5);
                _0xc4ad71(_0x49e4c5, _0x1fd133);
              };
            })) {
              _0x369697.hookedSlots.push(48284);
            }
            if (_0xa53312(48352, function (_0x40cc9d) {
              return function (_0x538a8e, _0x59c72c) {
                _0x40cc9d(_0x538a8e, _0x59c72c);
                _0x380058(_0x538a8e, 48355);
              };
            })) {
              _0x369697.hookedSlots.push(48352);
            }
            if (_0xa53312(48353, function (_0x37c98c) {
              return function (_0x478183, _0x3d5c51) {
                _0x2429df(_0x478183);
                _0x1bfbb7(_0x478183);
                _0x37c98c(_0x478183, _0x3d5c51);
              };
            })) {
              _0x369697.hookedSlots.push(48353);
            }
            _0x369697.installed = _0x369697.hookedSlots.length === 4;
            var _0x26e66c = _0x539808.__ssStage1017 = _0x539808.__ssStage1017 || {
              installed: false,
              hookedSlots: [],
              recoveries: 0,
              seqRecoveries: 0,
              blankerFixes: 0,
              resSkips: 0,
              log: [],
              errors: []
            };
            var _0x33d081 = new Map();
            var _0x57c996 = new Map();
            var _0x401a50 = -1;
            function _0x371590(_0xb1ba99) {
              if (_0x401a50 > 0) {
                return _0x401a50;
              }
              if (_0x401a50 === -2) {
                return 0;
              }
              try {
                var _0x12e780 = _0x532945(_0xfd1405);
                var _0x5a131c = _0x4df9c8(_0x12e780, _0xb1ba99 >>> 0);
                if (!_0x5a131c || !_0x76e32d(_0x12e780, _0x5a131c, 128)) {
                  return 0;
                }
                var _0xc59d49 = new Uint8Array(_0x12e780);
                function _0x17dde6(_0x2eeb62) {
                  if (!_0x2eeb62 || _0x2eeb62 < 1024 || _0x2eeb62 >= _0x12e780.byteLength) {
                    return "";
                  }
                  var _0x4d8fa1 = "";
                  for (var _0x3cd149 = 0; _0x3cd149 < 48 && _0x2eeb62 + _0x3cd149 < _0x12e780.byteLength; _0x3cd149++) {
                    var _0x89fea8 = _0xc59d49[_0x2eeb62 + _0x3cd149];
                    if (!_0x89fea8) {
                      break;
                    }
                    _0x4d8fa1 += String.fromCharCode(_0x89fea8);
                  }
                  return _0x4d8fa1;
                }
                for (var _0x22544b = 48; _0x22544b <= 128; _0x22544b += 4) {
                  var _0x485a4e = _0x4df9c8(_0x12e780, _0x5a131c + _0x22544b >>> 0);
                  if (_0x485a4e < 65536 || _0x485a4e + 16 >= _0x12e780.byteLength) {
                    continue;
                  }
                  var _0x12b8c5 = _0x4df9c8(_0x12e780, _0x485a4e);
                  if (_0x12b8c5 < 65536 || _0x12b8c5 + 40 >= _0x12e780.byteLength) {
                    continue;
                  }
                  for (var _0x81afb1 = 12; _0x81afb1 <= 16; _0x81afb1 += 4) {
                    if (_0x4df9c8(_0x12e780, _0x12b8c5 + _0x81afb1 >>> 0) === _0x5a131c) {
                      var _0x40de8b = _0x81afb1 - 4;
                      for (var _0x363642 = 0; _0x363642 < 160; _0x363642++) {
                        var _0x44721b = _0x4df9c8(_0x12e780, _0x485a4e + _0x363642 * 4 >>> 0);
                        if (_0x44721b < 65536 || _0x44721b + 36 >= _0x12e780.byteLength || _0x4df9c8(_0x12e780, _0x44721b + _0x81afb1 >>> 0) !== _0x5a131c) {
                          break;
                        }
                        if (_0x17dde6(_0x4df9c8(_0x12e780, _0x44721b + _0x40de8b >>> 0)) === "SetActive") {
                          _0x401a50 = _0x4df9c8(_0x12e780, _0x44721b);
                          return _0x401a50;
                        }
                      }
                    }
                  }
                }
                _0x401a50 = -2;
              } catch (_0xd8580f) {}
              return 0;
            }
            function _0x2e1499() {
              try {
                var _0x49ee35 = _0x539808.__ssActiveVideos;
                if (!_0x49ee35) {
                  return false;
                }
                var _0x3131fd = Object.keys(_0x49ee35);
                for (var _0x50e7b7 = 0; _0x50e7b7 < _0x3131fd.length; _0x50e7b7++) {
                  var _0x2cca3a = _0x49ee35[_0x3131fd[_0x50e7b7]];
                  if (_0x2cca3a && !_0x2cca3a.__ssDestroyed && !_0x2cca3a.__ssFatalFailed && _0x2cca3a.readyState >= 2 && !_0x2cca3a.paused && Number(_0x2cca3a.currentTime || 0) >= 0.25) {
                    return true;
                  }
                }
              } catch (_0x95f53e) {}
              return false;
            }
            function _0x13afb8(_0x19e96a) {
              var _0x5cd9fc = _0x19e96a >>> 0;
              if (!_0x5cd9fc) {
                return;
              }
              _0x33d081.set(_0x5cd9fc, {
                lastIdleFatalSeq: _0x539808.__ssVideoFatalSeq || 0,
                triggeredAt: 0,
                playingAt: 0,
                recovered: false,
                blankerFixed: false
              });
            }
            function _0x317fb3(_0x3a9c1b) {
              _0x33d081.delete(_0x3a9c1b >>> 0);
            }
            function _0x1bfbb7(_0x1b39a4) {
              _0x57c996.delete(_0x1b39a4 >>> 0);
            }
            function _0x57c026(_0x39837b, _0x5c1a6b) {
              var _0x1ffb9c = _0x532945(_0xfd1405);
              if (!_0x76e32d(_0x1ffb9c, _0x39837b, 192)) {
                return false;
              }
              var _0x4ebae3 = new Uint8Array(_0x1ffb9c);
              _0x39ddbc(_0x1ffb9c, _0x39837b + 24 >>> 0, 0);
              _0x4ebae3[_0x39837b + 165 >>> 0] = 0;
              _0x4ebae3[_0x39837b + 162 >>> 0] = 0;
              var _0x3355ef = _0x37bb18.get(48296);
              if (typeof _0x3355ef === "function") {
                _0x3355ef(_0x39837b | 0, 0);
                _0x26e66c.recoveries++;
                var _0x4e0ced = "cp_recover:" + _0x5c1a6b + " vt=" + _0x4df9c8(_0x1ffb9c, _0x39837b + 88 >>> 0);
                if (_0x26e66c.log.length < 24) {
                  _0x26e66c.log.push(_0x4e0ced);
                }
                try {
                  console.warn("[ss-stage1017] " + _0x4e0ced);
                } catch (_0x4b3ac6) {}
                try {
                  if (typeof _0x539808.ssTrackEvent === "function") {
                    _0x539808.ssTrackEvent("cinematic_recover", _0x4e0ced);
                  }
                } catch (_0x28c33e) {}
                return true;
              }
              return false;
            }
            if (_0xa53312(48287, function (_0x556221) {
              return function (_0x3da65e, _0x3f497c) {
                _0x556221(_0x3da65e, _0x3f497c);
                var _0x43e516 = _0x3da65e >>> 0;
                if (!_0x43e516) {
                  return;
                }
                try {
                  var _0x4265fe = _0x532945(_0xfd1405);
                  if (!_0x76e32d(_0x4265fe, _0x43e516, 192)) {
                    return;
                  }
                  var _0x26f717 = new Uint8Array(_0x4265fe);
                  var _0x28dfb6 = _0x26f717[_0x43e516 + 160 >>> 0];
                  var _0x1cb63d = _0x26f717[_0x43e516 + 161 >>> 0];
                  var _0x503db8 = _0x26f717[_0x43e516 + 184 >>> 0];
                  var _0x38b240 = _0x4df9c8(_0x4265fe, _0x43e516 + 172 >>> 0);
                  var _0x786bb = _0x4df9c8(_0x4265fe, _0x43e516 + 24 >>> 0);
                  var _0x180a48 = _0x33d081.get(_0x43e516);
                  if (!_0x180a48) {
                    _0x180a48 = {
                      lastIdleFatalSeq: _0x539808.__ssVideoFatalSeq || 0,
                      triggeredAt: 0,
                      playingAt: 0,
                      recovered: false,
                      blankerFixed: false
                    };
                    _0x33d081.set(_0x43e516, _0x180a48);
                  }
                  var _0xe815af = performance.now();
                  if (!_0x28dfb6) {
                    _0x180a48.lastIdleFatalSeq = _0x539808.__ssVideoFatalSeq || 0;
                    _0x180a48.triggeredAt = 0;
                    _0x180a48.playingAt = 0;
                    _0x180a48.recovered = false;
                    _0x180a48.blankerFixed = false;
                    return;
                  }
                  if (!_0x180a48.triggeredAt) {
                    _0x180a48.triggeredAt = _0xe815af;
                  }
                  if (_0x503db8 && !_0x180a48.playingAt) {
                    _0x180a48.playingAt = _0xe815af;
                  }
                  if (_0x1cb63d || _0x38b240 || _0x180a48.recovered) {
                    return;
                  }
                  var _0x1c200a = _0x539808.__ssVideoFatalSeq || 0;
                  var _0x56ab23 = _0x539808.__ssVideoLastFatal || null;
                  if (_0x786bb && !_0x503db8) {
                    if (_0x1c200a > _0x180a48.lastIdleFatalSeq && _0x56ab23 && _0xe815af - _0x56ab23.at >= 350) {
                      _0x180a48.recovered = true;
                      _0x57c026(_0x43e516, _0x56ab23.reason || "video_fatal");
                      return;
                    }
                    if (_0xe815af - _0x180a48.triggeredAt >= 14000) {
                      _0x180a48.recovered = true;
                      _0x57c026(_0x43e516, "load_timeout_14s");
                      return;
                    }
                  } else if (_0x786bb && _0x503db8 && _0x1c200a > _0x180a48.lastIdleFatalSeq && _0x56ab23 && _0xe815af - _0x56ab23.at >= 350) {
                    _0x180a48.recovered = true;
                    _0x57c026(_0x43e516, _0x56ab23.reason || "midplay_fatal");
                    return;
                  }
                  if (_0x503db8 && !_0x180a48.blankerFixed && _0x180a48.playingAt && _0xe815af - _0x180a48.playingAt >= 1500 && _0x2e1499()) {
                    var _0x175e6c = _0x4df9c8(_0x4265fe, _0x43e516 + 140 >>> 0);
                    var _0x504d5b = _0x37bb18.get(115814);
                    var _0x4dbc77 = _0x37bb18.get(115815);
                    if (_0x175e6c && _0x76e32d(_0x4265fe, _0x175e6c, 16) && _0x4df9c8(_0x4265fe, _0x175e6c + 8 >>> 0) && typeof _0x504d5b === "function" && typeof _0x4dbc77 === "function" && (_0x504d5b(_0x175e6c | 0, 0) | 0) === 0) {
                      _0x4dbc77(_0x175e6c | 0, 1, 0);
                      var _0x540ba0 = _0x4df9c8(_0x4265fe, _0x43e516 + 36 >>> 0);
                      var _0x17a291 = _0x37bb18.get(28128);
                      if (_0x540ba0 && _0x76e32d(_0x4265fe, _0x540ba0, 16) && _0x4df9c8(_0x4265fe, _0x540ba0 + 8 >>> 0) && typeof _0x17a291 === "function") {
                        var _0x42c040 = _0x17a291(_0x540ba0 | 0, 0) >>> 0;
                        var _0x4872e3 = _0x42c040 ? _0x371590(_0x42c040) : 0;
                        if (_0x4872e3 && typeof _0x37bb18.get(_0x4872e3) === "function") {
                          _0x37bb18.get(_0x4872e3)(_0x42c040 | 0, 0, 0);
                        }
                      }
                      _0x180a48.blankerFixed = true;
                      _0x26e66c.blankerFixes++;
                      try {
                        console.warn("[ss-stage1017] Forced blanker reveal after frameReady lag");
                      } catch (_0x1f2d2c) {}
                    }
                  }
                } catch (_0x142e71) {
                  if (_0x26e66c.errors.length < 16) {
                    _0x26e66c.errors.push("cpUpd:" + String(_0x142e71));
                  }
                }
              };
            })) {
              _0x26e66c.hookedSlots.push(48287);
            }
            if (_0xa53312(48297, function (_0x180e39) {
              return function (_0x329a52, _0x17afd3) {
                var _0x42b85e = typeof _0x539808.__ssAppliedRenderScale === "number" && _0x539808.__ssAppliedRenderScale < 0.99;
                var _0x1a9200 = typeof navigator !== "undefined" && /\bCrOS\b/i.test(navigator.userAgent || "");
                if (_0x42b85e || _0x1a9200) {
                  try {
                    var _0x3074ae = _0x37bb18.get(48299);
                    if (typeof _0x3074ae === "function") {
                      _0x3074ae(_0x329a52 | 0, 0);
                    }
                    _0x26e66c.resSkips++;
                    return;
                  } catch (_0x2e22d1) {}
                }
                _0x180e39(_0x329a52, _0x17afd3);
              };
            })) {
              _0x26e66c.hookedSlots.push(48297);
            }
            if (_0xa53312(48358, function (_0x376ae2) {
              return function (_0x558454, _0x389ab3) {
                var _0x4fbe20 = _0x558454 >>> 0;
                if (_0x4fbe20) {
                  _0x57c996.set(_0x4fbe20, {
                    beganAt: performance.now(),
                    fatalSeqAtStart: _0x539808.__ssVideoFatalSeq || 0,
                    recovered: false
                  });
                }
                _0x376ae2(_0x558454, _0x389ab3);
              };
            })) {
              _0x26e66c.hookedSlots.push(48358);
            }
            if (_0xa53312(48354, function (_0x31ff53) {
              return function (_0x7b164f, _0x531b99) {
                _0x31ff53(_0x7b164f, _0x531b99);
                var _0x5f50d3 = _0x7b164f >>> 0;
                if (!_0x5f50d3) {
                  return;
                }
                var _0x31b894 = _0x57c996.get(_0x5f50d3);
                if (!_0x31b894 || _0x31b894.recovered) {
                  return;
                }
                try {
                  var _0x28cb26 = _0x532945(_0xfd1405);
                  if (!_0x76e32d(_0x28cb26, _0x5f50d3, 144)) {
                    return;
                  }
                  var _0x3eda85 = new Uint8Array(_0x28cb26);
                  var _0x2fadc1 = _0x3eda85[_0x5f50d3 + 122 >>> 0];
                  var _0x41438e = _0x3eda85[_0x5f50d3 + 132 >>> 0];
                  var _0x34b2e9 = _0x3eda85[_0x5f50d3 + 93 >>> 0];
                  var _0x3b3efa = _0x4df9c8(_0x28cb26, _0x5f50d3 + 128 >>> 0);
                  var _0x3e1863 = new DataView(_0x28cb26).getFloat32(_0x5f50d3 + 124 >>> 0, true);
                  if (!_0x2fadc1 || _0x34b2e9 || !_0x3b3efa) {
                    return;
                  }
                  if (_0x3e1863 > 0) {
                    return;
                  }
                  var _0x440fd8 = performance.now();
                  var _0xc548e9 = _0x539808.__ssVideoFatalSeq || 0;
                  var _0x58e420 = _0x539808.__ssVideoLastFatal || null;
                  var _0x40075a = _0xc548e9 > _0x31b894.fatalSeqAtStart && _0x58e420 && _0x440fd8 - _0x58e420.at >= 350;
                  var _0x40fed9 = !_0x41438e && _0x440fd8 - _0x31b894.beganAt >= 14000;
                  if (_0x40075a || _0x40fed9) {
                    _0x31b894.recovered = true;
                    _0x3eda85[_0x5f50d3 + 93 >>> 0] = 1;
                    var _0x147d1d = _0x37bb18.get(48356);
                    if (typeof _0x147d1d === "function") {
                      _0x147d1d(_0x5f50d3 | 0, 0);
                      _0x26e66c.seqRecoveries++;
                      var _0x13f972 = "seq_recover:" + (_0x40075a ? _0x58e420.reason || "video_fatal" : "load_timeout_14s");
                      if (_0x26e66c.log.length < 24) {
                        _0x26e66c.log.push(_0x13f972);
                      }
                      try {
                        console.warn("[ss-stage1017] " + _0x13f972);
                      } catch (_0x30213c) {}
                      try {
                        if (typeof _0x539808.ssTrackEvent === "function") {
                          _0x539808.ssTrackEvent("cinematic_recover", _0x13f972);
                        }
                      } catch (_0x25dd5d) {}
                    }
                  }
                } catch (_0x3bb746) {
                  if (_0x26e66c.errors.length < 16) {
                    _0x26e66c.errors.push("seqUpd:" + String(_0x3bb746));
                  }
                }
              };
            })) {
              _0x26e66c.hookedSlots.push(48354);
            }
            _0x26e66c.installed = _0x26e66c.hookedSlots.length === 4;
            var _0x3f3611 = -1;
            function _0x419f7c() {
              if (_0x6be5f5.idleWarmTimer1016) {
                clearTimeout(_0x6be5f5.idleWarmTimer1016);
                _0x6be5f5.idleWarmTimer1016 = null;
              }
              var _0x935ec8 = typeof navigator !== "undefined" && navigator.deviceMemory || 0;
              var _0x1b4df3 = typeof navigator !== "undefined" && /CrOS/i.test(navigator.userAgent || "");
              if (_0x935ec8 && _0x935ec8 <= 4 || _0x1b4df3 && _0x935ec8 && _0x935ec8 <= 8) {
                return;
              }
              _0x6be5f5.idleWarmTimer1016 = setTimeout(function () {
                _0x6be5f5.idleWarmTimer1016 = null;
                try {
                  if (!_0x103134(_0xfd1405, _0x37bb18)) {
                    return;
                  }
                  if (!_0xfd1405 || typeof _0xfd1405.__ssWarmRoomAsync !== "function" || !_0xfd1405.__ssPagedCache) {
                    return;
                  }
                  var _0x5183e5 = _0x539808.__ssOomMetrics && typeof _0x539808.__ssOomMetrics.latest === "function" ? _0x539808.__ssOomMetrics.latest() : null;
                  if (_0x5183e5 && Number.isFinite(_0x5183e5.oomLeftPct) && _0x5183e5.oomLeftPct < 48) {
                    return;
                  }
                  var _0x27e496 = _0x539808.__ssEngineBridge && typeof _0x539808.__ssEngineBridge.getState === "function" ? _0x539808.__ssEngineBridge.getState() : null;
                  if (!_0x27e496 || _0x27e496.gameState !== 4 || _0x27e496.inMenu) {
                    return;
                  }
                  var _0x536853 = _0x37bb18.get(118915);
                  var _0xf5ef70 = _0x37bb18.get(118892);
                  var _0x2da170 = _0x37bb18.get(118161);
                  var _0x2b7c56 = _0x37bb18.get(118163);
                  if (typeof _0x536853 !== "function" || typeof _0xf5ef70 !== "function" || typeof _0x2da170 !== "function" || typeof _0x2b7c56 !== "function") {
                    return;
                  }
                  if (!_0xfd1405.asm || typeof _0xfd1405.asm.dl !== "function" || typeof _0xfd1405.asm.fl !== "function" || typeof _0xfd1405.asm.el !== "function") {
                    return;
                  }
                  var _0x2e73d6 = _0x536853(0) >>> 0;
                  if (!_0x2e73d6) {
                    return;
                  }
                  var _0x54bb98 = 0;
                  var _0x447713 = _0xfd1405.asm.dl();
                  try {
                    var _0x2ff7b3 = _0xfd1405.asm.fl(16) >>> 0;
                    var _0x102c8a = _0x532945(_0xfd1405);
                    if (_0x76e32d(_0x102c8a, _0x2ff7b3, 4)) {
                      _0x39ddbc(_0x102c8a, _0x2ff7b3, _0x2e73d6);
                      _0x54bb98 = _0xf5ef70(_0x2ff7b3 | 0, 0) >>> 0;
                    }
                  } finally {
                    _0xfd1405.asm.el(_0x447713);
                  }
                  var _0x8b400b = _0x532945(_0xfd1405);
                  if (!_0x54bb98 || !_0x76e32d(_0x8b400b, _0x54bb98, 16)) {
                    return;
                  }
                  var _0x46cf45 = Math.min(_0x4df9c8(_0x8b400b, _0x54bb98 + 12) | 0, 512);
                  var _0x146ca8 = [];
                  var _0x1e76f4 = Object.create(null);
                  if (_0x27e496.sceneName) {
                    _0x1e76f4[_0x27e496.sceneName] = 1;
                  }
                  for (var _0x38deae = 0; _0x38deae < _0x46cf45 && _0x146ca8.length < 4; _0x38deae++) {
                    var _0x23b860 = _0x4df9c8(_0x8b400b, _0x54bb98 + 16 + _0x38deae * 4);
                    if (!_0x23b860 || !_0x76e32d(_0x8b400b, _0x23b860, 12) || _0x4df9c8(_0x8b400b, _0x23b860 + 8) === 0) {
                      continue;
                    }
                    var _0x44c62e = Math.min(_0x2da170(_0x23b860 | 0, 0) | 0, 24);
                    for (var _0x56c1a3 = 0; _0x56c1a3 < _0x44c62e; _0x56c1a3++) {
                      var _0x554d99 = _0x2b7c56(_0x23b860 | 0, _0x56c1a3 | 0, 0) >>> 0;
                      if (!_0x554d99) {
                        continue;
                      }
                      _0x8b400b = _0x532945(_0xfd1405);
                      if (!_0x76e32d(_0x8b400b, _0x554d99, 12) || _0x4df9c8(_0x8b400b, _0x554d99 + 8) === 0) {
                        continue;
                      }
                      var _0x28b8cf = _0x4df9c8(_0x8b400b, _0x554d99);
                      if (!_0x28b8cf || !_0x76e32d(_0x8b400b, _0x28b8cf, 16)) {
                        continue;
                      }
                      if (_0x4237e9(_0x8b400b, _0x4df9c8(_0x8b400b, _0x28b8cf + 8)) !== "TransitionPoint") {
                        continue;
                      }
                      var _0x5b288f = new DataView(_0x8b400b);
                      if (_0x3f3611 < 0) {
                        for (var _0x4b375b = 24; _0x4b375b <= 200; _0x4b375b += 4) {
                          if (!_0x76e32d(_0x8b400b, _0x554d99 + _0x4b375b, 4)) {
                            break;
                          }
                          var _0x1be041 = _0x4df9c8(_0x8b400b, _0x554d99 + _0x4b375b);
                          if (_0x1be041 >= 65536 && _0x76e32d(_0x8b400b, _0x1be041, 16)) {
                            var _0x19d905 = _0xf193bb(_0x8b400b, _0x5b288f, _0x1be041);
                            if (_0x19d905 && typeof _0xfd1405.__ssPagedCache.hasSceneRange === "function" && _0xfd1405.__ssPagedCache.hasSceneRange(_0x19d905)) {
                              _0x3f3611 = _0x4b375b;
                              break;
                            }
                          }
                        }
                      }
                      if (_0x3f3611 >= 0 && _0x76e32d(_0x8b400b, _0x554d99 + _0x3f3611, 4)) {
                        var _0x896670 = _0xf193bb(_0x8b400b, _0x5b288f, _0x4df9c8(_0x8b400b, _0x554d99 + _0x3f3611));
                        if (_0x896670 && !_0x1e76f4[_0x896670]) {
                          _0x1e76f4[_0x896670] = 1;
                          _0x146ca8.push(_0x896670);
                        }
                      }
                    }
                  }
                  var _0x24096f = 0;
                  for (var _0x465451 = 0; _0x465451 < _0x146ca8.length; _0x465451++) {
                    _0x24096f += _0xfd1405.__ssWarmRoomAsync(_0x146ca8[_0x465451], {
                      maxConc: 2,
                      maxBytesBudget: 12582912,
                      isIdle: true
                    }) | 0;
                  }
                  if (_0x24096f > 0 && _0x539808.__ssStage1016) {
                    _0x539808.__ssStage1016.idleNeighborWarms++;
                    _0x539808.__ssStage1016.idleNeighborPagesQueued += _0x24096f;
                  }
                } catch (_0x206414) {}
              }, 900);
            }
            var _0x2a6adf = _0xa53312(52974, function (_0x3be36c) {
              return function (_0x1bb62c, _0x23db3d) {
                _0x4e0c1e("FinishAction");
                var _0x46f973 = _0x3be36c(_0x1bb62c, _0x23db3d);
                try {
                  if (_0xfd1405 && typeof _0xfd1405.__ssEndRoomTrace === "function") {
                    _0xfd1405.__ssEndRoomTrace();
                  }
                } catch (_0x51c16b) {}
                _0x4b2eed("FinishAction");
                try {
                  _0x419f7c();
                } catch (_0x3333e2) {}
                return _0x46f973;
              };
            });
            var _0x4427e7 = _0x2a6adf ? _0xa53312(52976, function (_0x2a2932) {
              return function (_0x2bb692, _0x564a27) {
                _0x49034d("WillActivate");
                var _0x5ce4ed = _0x2a2932(_0x2bb692, _0x564a27);
                _0x28d8a5("WillActivate");
                try {
                  var _0x1fb18a = _0x37bb18.get(30936);
                  var _0x1ffcd1 = _0x37bb18.get(30937);
                  if (typeof _0x1fb18a === "function" && typeof _0x1ffcd1 === "function") {
                    var _0x210de1 = _0x1fb18a(0) >>> 0;
                    var _0x898e5 = _0x532945(_0xfd1405);
                    if (_0x210de1 && _0x76e32d(_0x898e5, _0x210de1, 12) && _0x4df9c8(_0x898e5, _0x210de1 + 8) !== 0) {
                      _0x1ffcd1(_0x210de1 | 0, 0);
                      _0x6be5f5.willActivatePoolReverts = (_0x6be5f5.willActivatePoolReverts || 0) + 1;
                    }
                  }
                } catch (_0x394012) {
                  _0x59eb9b("willActivateRevert: " + (_0x394012 && _0x394012.message ? _0x394012.message : String(_0x394012)));
                }
                return _0x5ce4ed;
              };
            }) : false;
            var _0x529aeb = Object.create(null);
            _0xa53312(62671, function (_0x497dd7) {
              return function (_0x2060b7, _0x106f68) {
                var _0xa7c8ea = _0x2060b7 >>> 0;
                var _0x3b916b = _0x532945(_0xfd1405);
                if (_0x76e32d(_0x3b916b, _0xa7c8ea, 20)) {
                  var _0x34a5e3 = _0x4df9c8(_0x3b916b, _0xa7c8ea + 8) | 0;
                  var _0x302b7c = new Uint8Array(_0x3b916b);
                  if (_0x34a5e3 === 0) {
                    if (!_0x6be5f5.currentTransitionActivated && _0x302b7c[_0xa7c8ea + 17] === 0) {
                      _0x39ddbc(_0x3b916b, _0xa7c8ea + 8, 4294967295);
                      _0x6be5f5.preFetchTryClearSkipped = (_0x6be5f5.preFetchTryClearSkipped || 0) + 1;
                      return 0;
                    }
                    if (_0x6be5f5.currentTransitionActivated && _0x302b7c[_0xa7c8ea + 16] !== 0) {
                      _0x302b7c[_0xa7c8ea + 16] = 0;
                      _0x6be5f5.postActPoolRevertsSkipped = (_0x6be5f5.postActPoolRevertsSkipped || 0) + 1;
                    }
                    if (_0x6be5f5.currentTransitionActivated && _0x539808.__ssStage1016 && _0x539808.__ssStage1016.pendingFastSkip) {
                      _0x539808.__ssStage1016.pendingFastSkip = false;
                      _0x529aeb[_0xa7c8ea] = {
                        yields: 0
                      };
                    }
                  }
                  var _0x41cf07 = _0x529aeb[_0xa7c8ea];
                  if (_0x41cf07) {
                    _0x41cf07.yields++;
                    if (_0x539808.__ssStage1016) {
                      _0x539808.__ssStage1016.fastSkipYields++;
                    }
                    if ((_0x3fd1e2.paused || _0x41cf07.yields < 2) && _0x41cf07.yields < 20) {
                      _0x39ddbc(_0x3b916b, _0xa7c8ea + 12, 0);
                      _0x39ddbc(_0x3b916b, _0xa7c8ea + 8, 1);
                      return 1;
                    }
                    delete _0x529aeb[_0xa7c8ea];
                    _0x39ddbc(_0x3b916b, _0xa7c8ea + 12, 0);
                    _0x39ddbc(_0x3b916b, _0xa7c8ea + 8, 4294967295);
                    return 0;
                  }
                }
                return _0x497dd7(_0x2060b7, _0x106f68);
              };
            });
            _0x40cc25.physics2dGuardInstalled = Boolean(_0x4427e7 && _0x2a6adf);
            _0x3bf7e8.installed = Boolean(_0x4427e7 && _0x2a6adf);
            var _0x36ceb6 = _0x539808.__ssStage1013 = _0x539808.__ssStage1013 || {
              installed: false,
              fetchScenesBlocked: 0,
              targetFpsBlocked: 0,
              restoreFpsBlocked: 0,
              toolOverlaysReset: 0,
              collectableOverlaysReset: 0,
              hookedSlots: [],
              errors: []
            };
            if (_0xa53312(60216, function () {
              return function () {
                _0x36ceb6.fetchScenesBlocked++;
                return 0;
              };
            })) {
              _0x36ceb6.hookedSlots.push(60216);
            }
            if (_0xa53312(60282, function () {
              return function () {
                _0x36ceb6.targetFpsBlocked++;
              };
            })) {
              _0x36ceb6.hookedSlots.push(60282);
            }
            if (_0xa53312(60284, function () {
              return function () {
                _0x36ceb6.restoreFpsBlocked++;
                return 0;
              };
            })) {
              _0x36ceb6.hookedSlots.push(60284);
            }
            if (_0xa53312(56972, function (_0xd18f24) {
              return function (_0x4e2ae6, _0x3ca44b) {
                try {
                  _0xd18f24(_0x4e2ae6, _0x3ca44b);
                } finally {
                  try {
                    _0x3fda7a(_0x4e2ae6, true);
                  } catch (_0x172a8d) {
                    if (_0x36ceb6.errors.length < 32) {
                      _0x36ceb6.errors.push("56972: " + String(_0x172a8d));
                    }
                  }
                }
              };
            })) {
              _0x36ceb6.hookedSlots.push(56972);
            }
            if (_0xa53312(56966, function (_0x15b84e) {
              return function (_0x575a4e, _0x216502) {
                _0x15b84e(_0x575a4e, _0x216502);
                try {
                  var _0x2271cd = _0x575a4e >>> 0;
                  var _0x34e6fb = _0x532945(_0xfd1405);
                  if (_0x2271cd && _0x76e32d(_0x34e6fb, _0x2271cd, 480) && _0x4df9c8(_0x34e6fb, _0x2271cd + 8 >>> 0) !== 0) {
                    var _0x4f69d6 = new Uint8Array(_0x34e6fb);
                    var _0x1f0106 = [[220, 472], [260, 473], [272, 474]];
                    for (var _0x5a97c5 = 0; _0x5a97c5 < _0x1f0106.length; _0x5a97c5++) {
                      if (_0x4f69d6[_0x2271cd + _0x1f0106[_0x5a97c5][1] >>> 0] === 0) {
                        var _0xaf156a = _0x4df9c8(_0x532945(_0xfd1405), _0x2271cd + _0x1f0106[_0x5a97c5][0] >>> 0);
                        if (_0xaf156a && _0x222bbf(_0xaf156a, 0)) {
                          _0x36ceb6.toolOverlaysReset++;
                        }
                      }
                    }
                  }
                } catch (_0x58e599) {
                  if (_0x36ceb6.errors.length < 32) {
                    _0x36ceb6.errors.push("56966: " + String(_0x58e599));
                  }
                }
              };
            })) {
              _0x36ceb6.hookedSlots.push(56966);
            }
            if (_0xa53312(56923, function (_0xcd3a8b) {
              return function (_0x4fa763, _0x511dea) {
                _0xcd3a8b(_0x4fa763, _0x511dea);
                try {
                  _0x3fda7a(_0x4fa763, false);
                } catch (_0x1591a6) {
                  if (_0x36ceb6.errors.length < 32) {
                    _0x36ceb6.errors.push("56923: " + String(_0x1591a6));
                  }
                }
              };
            })) {
              _0x36ceb6.hookedSlots.push(56923);
            }
            if (_0xa53312(56541, function (_0x5d8efd) {
              return function (_0x33e440, _0x514767) {
                try {
                  _0x5d8efd(_0x33e440, _0x514767);
                } finally {
                  try {
                    _0x11204e(_0x33e440);
                  } catch (_0x1ae35c) {
                    if (_0x36ceb6.errors.length < 32) {
                      _0x36ceb6.errors.push("56541: " + String(_0x1ae35c));
                    }
                  }
                }
              };
            })) {
              _0x36ceb6.hookedSlots.push(56541);
            }
            if (_0xa53312(56534, function (_0x5932ac) {
              return function (_0x2234b4, _0x442ab3) {
                _0x5932ac(_0x2234b4, _0x442ab3);
                try {
                  _0x11204e(_0x2234b4);
                } catch (_0x144bb0) {
                  if (_0x36ceb6.errors.length < 32) {
                    _0x36ceb6.errors.push("56534: " + String(_0x144bb0));
                  }
                }
              };
            })) {
              _0x36ceb6.hookedSlots.push(56534);
            }
            _0x36ceb6.installed = _0x36ceb6.hookedSlots.length === 8;
          })();
        }
      }
      return _0x6be5f5.installed;
    } catch (_0x486051) {
      _0x59eb9b("install: " + (_0x486051 && _0x486051.message ? _0x486051.message : String(_0x486051)));
      return false;
    } finally {
      _0x6be5f5.installing = false;
    }
  }
  function _0x535d4d() {
    var _0x4a8bb8 = null;
    try {
      if (_0x6be5f5.oqm851 && typeof _0x6be5f5.oqm851.getReport === "function") {
        _0x4a8bb8 = _0x6be5f5.oqm851.getReport();
      }
    } catch (_0x14405e) {}
    return {
      version: _0x6be5f5.version,
      installed: _0x6be5f5.installed,
      oqm851Installed: _0x6be5f5.oqm851Installed,
      oqm851: _0x4a8bb8,
      hookedSlots: _0x6be5f5.hookedSlots.slice(),
      wrappedSlots: Object.keys(_0x6be5f5.wrappedSlots).map(Number),
      synthSkipped: _0x6be5f5.synthSkipped.slice(),
      gmPtr: _0x6be5f5.gmPtr,
      rmPtr: _0x6be5f5.rmPtr,
      activeSceneLoadPtr: _0x6be5f5.activeSceneLoadPtr,
      pendingOutgoingSceneLoad: _0x6be5f5.pendingOutgoingSceneLoad,
      releasedCount: _0x6be5f5.releasedCount,
      releaseFailedCount: _0x6be5f5.releaseFailedCount,
      gateSaveBridges: Object.assign({}, _0x6be5f5.gateSaveBridges),
      gateSaveReads: _0x6be5f5.gateSaveReads.slice(),
      abiReleases: _0x6be5f5.abiReleases,
      c64Releases: _0x6be5f5.c64Releases,
      transitionReleaseCount: _0x6be5f5.transitionReleaseCount,
      quitReleaseCount: _0x6be5f5.quitReleaseCount,
      preSaveReleaseCount: _0x6be5f5.preSaveReleaseCount,
      cameraNoiseClampedCount: _0x6be5f5.cameraNoiseClampedCount,
      unloadSceneCalls: _0x6be5f5.unloadSceneCalls,
      onSceneUnloadedCalls: _0x6be5f5.onSceneUnloadedCalls,
      beginRoutineMoveNextCalls: _0x6be5f5.beginRoutineMoveNextCalls,
      beginSceneTransitionMoveNextCalls: _0x6be5f5.beginSceneTransitionMoveNextCalls,
      activationCompleteCalls: _0x6be5f5.activationCompleteCalls,
      recordEndTimeCalls: _0x6be5f5.recordEndTimeCalls,
      isClearMemoryCalls: _0x6be5f5.isClearMemoryCalls,
      returnToMainMenuCalls: _0x6be5f5.returnToMainMenuCalls,
      setLoadedGameDataCalls: _0x6be5f5.setLoadedGameDataCalls,
      timePassesCheckCalls: _0x6be5f5.timePassesCheckCalls,
      saveGameCalls: _0x6be5f5.saveGameCalls,
      additiveUnloadCalls: _0x6be5f5.additiveUnloadCalls,
      additiveInFlightUnloadedCount: _0x6be5f5.additiveInFlightUnloadedCount,
      currentTransitionActivated: _0x6be5f5.currentTransitionActivated,
      preFetchReleasesDeferred: _0x6be5f5.preFetchReleasesDeferred,
      destroyedAdditivePruned: _0x6be5f5.destroyedAdditivePruned,
      orphanScenesUnloaded: _0x6be5f5.orphanScenesUnloaded.slice(),
      salcOnDisableCalls: _0x6be5f5.salcOnDisableCalls,
      salcLoadRoutineCalls: _0x6be5f5.salcLoadRoutineCalls,
      salcLateOrphanSweeps: _0x6be5f5.salcLateOrphanSweeps,
      gamepadPlatformScopeHits: _0x6be5f5.gamepadPlatformScopeHits,
      optionalHooksInstalled: _0x6be5f5.optionalHooksInstalled.slice(),
      getRmCalls: _0x6be5f5.getRmCalls,
      trackedReleaseCalls: _0x6be5f5.trackedReleaseCalls,
      skippedNullCount: _0x6be5f5.skippedNullCount,
      skippedSameHandleCount: _0x6be5f5.skippedSameHandleCount,
      typeErrors: _0x6be5f5.typeErrors,
      loaderStats: _0x6be5f5.loaderStats,
      rollbackFailed: _0x6be5f5.rollbackFailed,
      errors: _0x6be5f5.errors.slice(),
      releaseLog: _0x6be5f5.releaseLog.slice()
    };
  }
  var _0x5da191 = {
    version: _0xd328e2,
    config: _0x13b384,
    state: _0x6be5f5,
    sigMap: _0x56286f,
    install: _0x424d97,
    releaseSceneLoadHandle: _0x42b623,
    handleTransitionComplete: _0xb61422,
    handleQuitToMenu: _0x2bd814,
    getReport: _0x535d4d,
    getStatus: function () {
      var _0x28a537 = _0x535d4d();
      return {
        version: _0x28a537.version,
        installed: _0x28a537.installed,
        gmPtr: _0x28a537.gmPtr,
        rmPtr: _0x28a537.rmPtr,
        activeSceneLoadPtr: _0x28a537.activeSceneLoadPtr,
        pendingOutgoingSceneLoad: _0x28a537.pendingOutgoingSceneLoad,
        releasedCount: _0x28a537.releasedCount,
        releaseFailedCount: _0x28a537.releaseFailedCount,
        gateSaveBridges: _0x28a537.gateSaveBridges,
        gateSaveReads: _0x28a537.gateSaveReads,
        abiReleases: _0x28a537.abiReleases,
        c64Releases: _0x28a537.c64Releases,
        transitionReleaseCount: _0x28a537.transitionReleaseCount,
        quitReleaseCount: _0x28a537.quitReleaseCount,
        preSaveReleaseCount: _0x28a537.preSaveReleaseCount,
        cameraNoiseClampedCount: _0x28a537.cameraNoiseClampedCount,
        unloadSceneCalls: _0x28a537.unloadSceneCalls,
        onSceneUnloadedCalls: _0x28a537.onSceneUnloadedCalls,
        beginRoutineMoveNextCalls: _0x28a537.beginRoutineMoveNextCalls,
        beginSceneTransitionMoveNextCalls: _0x28a537.beginSceneTransitionMoveNextCalls,
        activationCompleteCalls: _0x28a537.activationCompleteCalls,
        recordEndTimeCalls: _0x28a537.recordEndTimeCalls,
        isClearMemoryCalls: _0x28a537.isClearMemoryCalls,
        returnToMainMenuCalls: _0x28a537.returnToMainMenuCalls,
        saveGameCalls: _0x28a537.saveGameCalls,
        additiveUnloadCalls: _0x28a537.additiveUnloadCalls,
        additiveInFlightUnloadedCount: _0x28a537.additiveInFlightUnloadedCount,
        typeErrors: _0x28a537.typeErrors,
        loaderStats: _0x28a537.loaderStats,
        errors: _0x28a537.errors,
        rollbackFailed: _0x28a537.rollbackFailed
      };
    }
  };
  _0x5da191.hardenedVersion = _0xd328e2;
  _0x539808.__ssOomHarness886 = _0x5da191;
  _0x539808.__ssOomHarness876 = _0x5da191;
  _0x539808.__ssOomHarness933 = _0x5da191;
  _0x539808.__ssOomHarness948 = _0x5da191;
  _0x539808.__ssOomHarness954 = _0x5da191;
  _0x539808.__ssOom851 = _0x5da191;
  _0x539808.__ssOomPatch954 = _0x539808.__ssOomPatch948 = _0x539808.__ssOomPatch933 = _0x539808.__ssOomPatch886 = {
    version: _0xd328e2,
    hardenedVersion: _0xd328e2,
    config: _0x13b384,
    stats: _0x6be5f5,
    install: _0x424d97,
    getStatus: function () {
      return _0x5da191.getStatus();
    }
  };
  _0x539808.__ssOomStatus886 = _0x539808.__ssOomStatus876 = _0x539808.__ssOomStatus933 = _0x539808.__ssOomStatus948 = _0x539808.__ssOomStatus954 = function () {
    return _0x5da191.getStatus();
  };
  function _0x311825() {
    try {
      if (typeof createUnityInstance !== "function" || createUnityInstance.__ssWrapped886) {
        return false;
      }
      var _0x199a81 = createUnityInstance;
      function _0x15e735(_0x14a949, _0x367a29, _0x48a335) {
        var _0x400e95 = _0x199a81.call(this, _0x14a949, _0x367a29, _0x48a335);
        if (_0x400e95 && typeof _0x400e95.then === "function") {
          return _0x400e95.then(function (_0x158717) {
            try {
              if (_0x367a29 && _0x367a29.wasmBinary) {
                _0x367a29.wasmBinary = null;
              }
              if (_0x158717 && _0x158717.Module) {
                if (_0x158717.Module.wasmBinary) {
                  _0x158717.Module.wasmBinary = null;
                }
                _0x6be5f5.loaderStats.wasmBinaryCleared = true;
                _0x424d97(_0x158717.Module);
              }
            } catch (_0x5bd5fe) {}
            return _0x158717;
          });
        }
        return _0x400e95;
      }
      _0x15e735.__ssWrapped886 = true;
      _0x15e735.__ssWrapped876 = true;
      _0x15e735.__ssWrapped919 = true;
      createUnityInstance = _0x15e735;
      return true;
    } catch (_0x313c04) {
      return false;
    }
  }
  try {
    _0x311825();
  } catch (_0x501fc9) {}
  try {
    if (typeof window === "undefined" && (_0x539808.Module || _0x539808.unityInstance && _0x539808.unityInstance.Module)) {
      try {
        _0x424d97(_0x539808.unityInstance && _0x539808.unityInstance.Module || _0x539808.Module);
      } catch (_0x59cd88) {}
    }
    var _0xf6e87d = 0;
    var _0x2f46d5 = typeof window === "undefined" ? null : setInterval(function () {
      _0xf6e87d++;
      try {
        if (!_0x6be5f5.installed && !_0x6be5f5.rollbackFailed) {
          _0x311825();
          var _0x33dc07 = _0x539808.unityInstance || null;
          var _0x1c65f8 = _0x33dc07 && _0x33dc07.Module ? _0x33dc07.Module : _0x539808.Module || null;
          if (_0x1c65f8) {
            _0x424d97(_0x1c65f8);
          }
        }
      } catch (_0xe2e4f0) {}
      if (_0x6be5f5.installed || _0x6be5f5.rollbackFailed || _0xf6e87d > 600) {
        try {
          clearInterval(_0x2f46d5);
        } catch (_0x8a6f91) {}
      }
    }, 500);
  } catch (_0x1268eb) {}
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x16876b) {
  if (_0x16876b.__ssPostfx905Loaded || _0x16876b.__postfxRestored905 && typeof _0x16876b.__postfxRestored905.install === "function") {
    return;
  }
  _0x16876b.__ssPostfx905Loaded = true;
  (function () {
    'use strict';

    function _0x26ccc6(_0x13e32e) {
      var _0x78034 = 0;
      var _0x1b19b9 = 0;
      var _0x1a5867 = 0;
      function _0x24623d(_0x4cdd86) {
        if (!_0x4cdd86) {
          return {
            desc: _0x4cdd86,
            n: 0
          };
        }
        var _0x3fcb8e = _0x4cdd86.entries;
        if (!_0x3fcb8e) {
          return {
            desc: _0x4cdd86,
            n: 0
          };
        }
        var _0x57ace0 = Array.from(_0x3fcb8e);
        var _0x460f82 = 0;
        var _0x2d6afd = _0x57ace0.map(function (_0x8d1f14) {
          if (!_0x8d1f14) {
            return _0x8d1f14;
          }
          try {
            if (_0x8d1f14.buffer || typeof _0x8d1f14.visibility === "number") {
              var _0x47f89d = (_0x8d1f14.visibility || 0) | 3;
              if (_0x47f89d !== _0x8d1f14.visibility) {
                var _0x4f3b49 = Object.assign({}, _0x8d1f14, {
                  visibility: _0x47f89d
                });
                _0x460f82++;
                return _0x4f3b49;
              }
            }
          } catch (_0x53eb4d) {}
          return _0x8d1f14;
        });
        var _0x422764 = _0x4cdd86;
        _0x4cdd86 = {};
        Reflect.ownKeys(Object(_0x422764)).forEach(function (_0xa9063f) {
          if (_0xa9063f === "entries") {
            return;
          }
          var _0x2273be = Object.getOwnPropertyDescriptor(_0x422764, _0xa9063f);
          if (_0x2273be && _0x2273be.enumerable) {
            Object.defineProperty(_0x4cdd86, _0xa9063f, {
              configurable: true,
              enumerable: true,
              writable: true,
              value: _0x422764[_0xa9063f]
            });
          }
        });
        if (!_0x460f82) {
          return {
            desc: Object.assign({}, _0x4cdd86, {
              entries: _0x57ace0
            }),
            n: 0
          };
        }
        return {
          desc: Object.assign({}, _0x4cdd86, {
            entries: _0x2d6afd
          }),
          n: _0x460f82
        };
      }
      function _0x27dd19(_0x18feb4) {
        return function (_0x57ffbd) {
          _0x1a5867++;
          try {
            var _0x2f8676 = _0x24623d(_0x57ffbd);
            if (_0x2f8676.n > 0) {
              _0x78034++;
              _0x1b19b9 += _0x2f8676.n;
            }
            _0x57ffbd = _0x2f8676.desc;
          } finally {
            try {
              _0x13e32e.bglCalls = _0x1a5867;
              _0x13e32e.bglPatchedCount = _0x78034;
              _0x13e32e.bglEntriesWidened = _0x1b19b9;
            } catch (_0x2c8eb4) {}
          }
          return _0x18feb4.call(this, _0x57ffbd);
        };
      }
      var _0x27b1fc = false;
      try {
        if (typeof GPUDevice !== "undefined" && GPUDevice.prototype && GPUDevice.prototype.createBindGroupLayout) {
          if (!GPUDevice.prototype.__bglVis905) {
            GPUDevice.prototype.createBindGroupLayout = _0x27dd19(GPUDevice.prototype.createBindGroupLayout);
            GPUDevice.prototype.__bglVis905 = true;
          }
          _0x27b1fc = true;
        }
      } catch (_0x46aa3a) {}
      try {
        if (typeof GPUAdapter !== "undefined" && GPUAdapter.prototype && GPUAdapter.prototype.requestDevice && !GPUAdapter.prototype.__bglVis905RD) {
          var _0x5b6ccf = GPUAdapter.prototype.requestDevice;
          GPUAdapter.prototype.requestDevice = function () {
            return Promise.resolve(_0x5b6ccf.apply(this, arguments)).then(function (_0x480ee4) {
              try {
                if (_0x480ee4 && !_0x480ee4.__bglVis905Inst && _0x480ee4.createBindGroupLayout) {
                  _0x480ee4.createBindGroupLayout = _0x27dd19(_0x480ee4.createBindGroupLayout.bind(_0x480ee4));
                  _0x480ee4.__bglVis905Inst = true;
                }
              } catch (_0x10cc60) {}
              return _0x480ee4;
            });
          };
          GPUAdapter.prototype.__bglVis905RD = true;
          _0x27b1fc = true;
        }
      } catch (_0x3eaa87) {}
      try {
        if (typeof navigator !== "undefined" && navigator.gpu && !navigator.gpu.__bglVis905RA && navigator.gpu.requestAdapter) {
          var _0x336a3d = navigator.gpu.requestAdapter.bind(navigator.gpu);
          navigator.gpu.requestAdapter = function () {
            return Promise.resolve(_0x336a3d.apply(null, arguments)).then(function (_0x106c54) {
              return _0x106c54;
            });
          };
          navigator.gpu.__bglVis905RA = true;
        }
      } catch (_0x48ec2a) {}
      try {
        window.__bglVisibilityPatched905 = window.__bglVisibilityPatched905 || _0x27b1fc;
      } catch (_0x4b08c7) {}
      return _0x27b1fc;
    }
    var _0x4fe76d = typeof window !== "undefined" ? window : globalThis;
    if (_0x4fe76d.__postfxRestored905 && _0x4fe76d.__postfxRestored905.installed) {
      return;
    }
    var _0x4098a4 = false;
    try {
      _0x4098a4 = !!_0x4fe76d.location && !!/[?&]postfx905=off(?:&|$)/.test(_0x4fe76d.location.search);
    } catch (_0x547283) {}
    var _0x1effaa = _0x4fe76d.__postfxRestored905 = _0x4fe76d.__postfxRestored933 = _0x4fe76d.__postfxRestored948 = _0x4fe76d.__postfxRestored954 = {
      version: "954",
      installed: false,
      mode: "pending",
      counts: {},
      cccSet: [],
      brightSet: [],
      kwCCC: 0,
      kwBR: 0,
      bloomIDs: null,
      vecBuf: 0,
      uberLiveArr: null,
      errs: [],
      bglPatchedCount: 0,
      bglEntriesWidened: 0,
      bglCalls: 0,
      uberBlitCalls: 0,
      uberFallbackCalls: 0,
      bloomBlitCalls: 0,
      bloomFallbackCalls: 0,
      fastNoisePassthruCalls: 0,
      bloomByInst: {},
      lastError: null,
      bloomCooldown: 0,
      lastBloomW: 0,
      lastBloomH: 0,
      lastBloomFmt: -1,
      lastBloomStable: 0,
      lastUiState: -2,
      rollbackFailed: false
    };
    var _0xae4884 = _0x4fe76d.__postfxDiag905 = _0x4fe76d.__postfxDiag933 = _0x4fe76d.__postfxDiag948 = _0x4fe76d.__postfxDiag954 = {
      firstUber: null,
      firstBloom: null,
      blitPaths: {},
      notes: []
    };
    if (_0x4098a4) {
      _0x1effaa.mode = "off";
    }
    if (!_0x4098a4) {
      _0x26ccc6(_0x1effaa);
    }
    function _0x38c77e(_0x158712) {
      try {
        if (_0xae4884.notes.length < 20) {
          _0xae4884.notes.push(String(_0x158712).slice(0, 180));
        }
      } catch (_0x41d37e) {}
    }
    function _0x3267cc(_0x4732ba) {
      try {
        if (_0x1effaa.errs.length < 10) {
          _0x1effaa.errs.push(String(_0x4732ba).slice(0, 160));
        }
        _0x1effaa.lastError = String(_0x4732ba).slice(0, 200);
      } catch (_0x30ed49) {}
    }
    function _0x1caf37(_0x3720b6) {
      try {
        _0x1effaa.counts[_0x3720b6] = (_0x1effaa.counts[_0x3720b6] || 0) + 1;
      } catch (_0x2a34dc) {}
    }
    function _0x252938(_0x3f8a49) {
      try {
        _0xae4884.blitPaths[_0x3f8a49] = (_0xae4884.blitPaths[_0x3f8a49] || 0) + 1;
      } catch (_0x32b2a1) {}
    }
    var _0x3fd1ca = {
      i32: 127,
      i64: 126,
      f32: 125,
      f64: 124
    };
    function _0x474888(_0x499b1e) {
      var _0x72c599 = [];
      var _0x359b3d = _0x499b1e >>> 0;
      do {
        var _0x123f06 = _0x359b3d & 127;
        _0x359b3d >>>= 7;
        if (_0x359b3d !== 0) {
          _0x123f06 |= 128;
        }
        _0x72c599.push(_0x123f06);
      } while (_0x359b3d !== 0);
      return _0x72c599;
    }
    function _0x1f4b43(_0x519d20, _0x574112, _0x408396) {
      if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
        return _0x519d20;
      }
      if (typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: _0x574112,
            results: _0x408396
          }, _0x519d20);
        } catch (_0x46ca7d) {}
      }
      var _0x5a7628 = _0x574112.map(function (_0x3beb33) {
        return _0x3fd1ca[_0x3beb33] || 127;
      });
      var _0x3a4906 = _0x408396.map(function (_0x2969fd) {
        return _0x3fd1ca[_0x2969fd] || 127;
      });
      var _0xb932da = [1, 96].concat(_0x474888(_0x5a7628.length), _0x5a7628, _0x474888(_0x3a4906.length), _0x3a4906);
      var _0x506249 = [1, 1, 101, 1, 102, 0, 0];
      var _0xa17575 = [1, 0];
      var _0x8f31b0 = [1, 1, 119, 0, 1];
      var _0x32f5bc = [0];
      for (var _0x21427a = 0; _0x21427a < _0x5a7628.length; _0x21427a++) {
        _0x32f5bc = _0x32f5bc.concat([32], _0x474888(_0x21427a));
      }
      _0x32f5bc.push(16, 0, 11);
      var _0x497efe = [1].concat(_0x474888(_0x32f5bc.length), _0x32f5bc);
      function _0x3237ac(_0x34d1d6, _0x126709) {
        return [_0x34d1d6].concat(_0x474888(_0x126709.length), _0x126709);
      }
      var _0xe9d55c = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x3237ac(1, _0xb932da), _0x3237ac(2, _0x506249), _0x3237ac(3, _0xa17575), _0x3237ac(7, _0x8f31b0), _0x3237ac(10, _0x497efe)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0xe9d55c), {
        e: {
          f: _0x519d20
        }
      }).exports.w;
    }
    var _0x256807 = null;
    var _0x3a2729 = null;
    function _0x1e9800() {
      return _0x4fe76d.unityInstance && _0x4fe76d.unityInstance.Module || _0x4fe76d.Module || null;
    }
    function _0x22412e() {
      var _0x36025c = _0x1e9800();
      if (!_0x36025c) {
        return null;
      }
      var _0x464d81 = [_0x36025c.asm && _0x36025c.asm.Kk, _0x36025c.asm && _0x36025c.asm.il, _0x36025c.wasmMemory, _0x36025c.HEAPU8];
      for (var _0x1b5b81 = 0; _0x1b5b81 < _0x464d81.length; _0x1b5b81++) {
        var _0xe28eed = _0x464d81[_0x1b5b81];
        if (_0xe28eed && _0xe28eed.buffer && !_0xe28eed.buffer.detached && _0xe28eed.buffer.byteLength > 0) {
          return _0xe28eed;
        }
      }
      return null;
    }
    function _0x2414ff() {
      var _0x2144c5 = _0x22412e();
      if (!_0x2144c5 || !(_0x2144c5.buffer instanceof ArrayBuffer) || _0x2144c5.buffer.detached) {
        return null;
      }
      if (_0x256807 !== _0x2144c5.buffer) {
        _0x256807 = _0x2144c5.buffer;
        _0x3a2729 = new DataView(_0x2144c5.buffer);
      }
      return _0x3a2729;
    }
    function _0x2760ae(_0x3cb84d, _0x2b2f1e) {
      var _0x11edb3 = _0x2414ff();
      var _0x350342 = _0x3cb84d >>> 0;
      return !!_0x11edb3 && !!(_0x350342 >= 1024) && (_0x350342 & 3) === 0 && !!Number.isFinite(_0x2b2f1e) && !!(_0x2b2f1e >= 0) && !!(_0x350342 + _0x2b2f1e <= _0x11edb3.byteLength);
    }
    function _0x3dcf9d(_0x4d29c6) {
      var _0x3e4d4e = _0x2414ff();
      var _0x111f4e = _0x4d29c6 >>> 0;
      if (!_0x3e4d4e || _0x111f4e < 1024 || _0x111f4e + 4 > _0x3e4d4e.byteLength) {
        return 0;
      }
      return _0x3e4d4e.getUint32(_0x111f4e, true) >>> 0;
    }
    function _0x9803bc(_0x275685) {
      var _0x3cb71d = _0x2414ff();
      var _0x4e1d5d = _0x275685 >>> 0;
      if (!_0x3cb71d || _0x4e1d5d < 1024 || _0x4e1d5d + 4 > _0x3cb71d.byteLength) {
        return 0;
      }
      return _0x3cb71d.getFloat32(_0x4e1d5d, true);
    }
    function _0x1bda14(_0x3825aa) {
      try {
        return "0x" + (_0x3825aa >>> 0).toString(16);
      } catch (_0x509428) {
        return "?";
      }
    }
    function _0x5ea508(_0x22c342) {
      try {
        var _0x2afd58 = _0x2414ff();
        var _0x54288c = _0x22c342 >>> 0;
        if (!_0x2afd58 || _0x54288c < 1024 || _0x54288c + 16 > _0x2afd58.byteLength) {
          return null;
        }
        var _0x1e44a8 = [8, 12];
        for (var _0x2d0478 = 0; _0x2d0478 < _0x1e44a8.length; _0x2d0478++) {
          try {
            var _0x29d672 = _0x2afd58.getUint32(_0x54288c + _0x1e44a8[_0x2d0478], true);
            if (_0x29d672 > 0 && _0x29d672 <= 64 && _0x54288c + _0x1e44a8[_0x2d0478] + 4 + _0x29d672 * 2 <= _0x2afd58.byteLength) {
              var _0x1d4bca = "";
              for (var _0x5f32a0 = 0; _0x5f32a0 < _0x29d672; _0x5f32a0++) {
                var _0x8bd566 = _0x2afd58.getUint16(_0x54288c + _0x1e44a8[_0x2d0478] + 4 + _0x5f32a0 * 2, true);
                if (_0x8bd566 === 0) {
                  break;
                }
                _0x1d4bca += String.fromCharCode(_0x8bd566);
              }
              if (/^[ -~]+$/.test(_0x1d4bca) && _0x1d4bca.length >= 3) {
                return {
                  loff: _0x1e44a8[_0x2d0478],
                  len: _0x29d672,
                  text: _0x1d4bca
                };
              }
            }
          } catch (_0x2eb253) {}
        }
      } catch (_0x4ba10a) {}
      return null;
    }
    function _0x32b46a() {
      try {
        var _0x1fce17 = _0x2414ff();
        if (!_0x1fce17) {
          return -1;
        }
        function _0x1803a5(_0x1fb6c1) {
          var _0x43cf39 = _0x1fb6c1 >>> 0;
          if (_0x43cf39 < 1024 || (_0x43cf39 & 3) !== 0 || _0x43cf39 + 4 > _0x1fce17.byteLength) {
            return 0;
          }
          return _0x1fce17.getUint32(_0x43cf39, true) >>> 0;
        }
        var _0x1ee8ad = _0x1803a5(9032180);
        if (!_0x1ee8ad) {
          return -1;
        }
        var _0x169a9c = _0x1803a5(_0x1ee8ad + 92);
        if (!_0x169a9c) {
          return -1;
        }
        var _0x5e3747 = _0x1803a5(_0x169a9c + 12);
        if (!_0x5e3747 || !_0x1803a5(_0x5e3747 + 8)) {
          return -1;
        }
        var _0x23375b = _0x5e3747 + 52;
        if (_0x23375b < 1024 || (_0x23375b & 3) !== 0 || _0x23375b + 4 > _0x1fce17.byteLength) {
          return -1;
        }
        return _0x1fce17.getInt32(_0x23375b, true) | 0;
      } catch (_0xc20dd7) {
        return -1;
      }
    }
    var _0x207daf = null;
    var _0xcb9dd8 = {};
    var _0x52eaa4 = false;
    var _0x446e7d = null;
    var _0x1f8c6b = null;
    function _0x29fbff(_0x33bdfc) {
      return _0xcb9dd8[String(_0x33bdfc)];
    }
    function _0x212302(_0x22ec5b) {
      return !!_0x22ec5b && !!_0x22ec5b.asm && typeof _0x22ec5b.asm.dl === "function" && typeof _0x22ec5b.asm.el === "function" && typeof _0x22ec5b.asm.fl === "function";
    }
    function _0x2628f5(_0x257946) {
      return !!_0x257946 && (_0x257946.name === "RuntimeError" || _0x257946.name === "RangeError");
    }
    function _0x5a20c3(_0x40eff3, _0x231ecb) {
      if (!_0xae4884.firstNativeError) {
        _0xae4884.firstNativeError = {
          phase: _0x40eff3,
          name: String(_0x231ecb && _0x231ecb.name || typeof _0x231ecb).slice(0, 80),
          message: String(_0x231ecb && _0x231ecb.message || _0x231ecb).slice(0, 240),
          stack: String(_0x231ecb && _0x231ecb.stack || "").slice(0, 1200)
        };
      }
      _0x3267cc(_0x40eff3 + ": " + String(_0x231ecb && _0x231ecb.message || _0x231ecb));
    }
    function _0x15fe57(_0x40e9be, _0x44cb02, _0x483356, _0xe4bbed, _0x3d02b1) {
      var _0x279e03 = _0x1e9800();
      if (!_0x212302(_0x279e03)) {
        throw new Error("PostFX native stack exports unavailable");
      }
      var _0x424788 = _0x279e03.asm;
      var _0x2e2587 = _0x424788.dl() >>> 0;
      try {
        var _0x3a8498 = _0x424788.fl(48) >>> 0;
        var _0x1cefd7 = _0x2414ff();
        if (!_0x2760ae(_0x3a8498, 48) || _0x3a8498 + 48 > _0x2e2587) {
          throw new RangeError("PostFX native stack frame");
        }
        _0x1cefd7.setUint32(_0x3a8498, _0x44cb02 >>> 0, true);
        _0x1cefd7.setUint32(_0x3a8498 + 4, _0x483356 >>> 0, true);
        _0x1cefd7.setUint32(_0x3a8498 + 8, _0xe4bbed >>> 0, true);
        _0x1cefd7.setUint32(_0x3a8498 + 12, _0x3d02b1 >>> 0, true);
        for (var _0x5c6723 = 16; _0x5c6723 < 48; _0x5c6723 += 4) {
          _0x1cefd7.setUint32(_0x3a8498 + _0x5c6723, 0, true);
        }
        return _0x40e9be(_0x44cb02, _0x483356, _0xe4bbed, _0x3d02b1, _0x3a8498);
      } finally {
        _0x424788.el(_0x2e2587);
      }
    }
    var _0x5637f5 = [{
      name: "ColorCorrectionCurves",
      namespace: "UnityStandardAssets.ImageEffects",
      keyword: 44368,
      update: 44378
    }, {
      name: "BrightnessEffect",
      namespace: "",
      keyword: 47275,
      update: 47281
    }, {
      name: "NewCameraNoise",
      namespace: "",
      keyword: 59348,
      update: 59358
    }];
    var _0x42f892 = Object.create(null);
    var _0x2bcfbd = 0;
    var _0x4e5ff7 = [0, 0, 0];
    function _0x219151(_0x36bd2d) {
      if (!_0x2760ae(_0x36bd2d, 12)) {
        return -1;
      }
      var _0x21736a = _0x3dcf9d(_0x36bd2d);
      if (!_0x2760ae(_0x21736a, 4)) {
        return -1;
      }
      var _0x3791f1 = _0x42f892[_0x21736a];
      if (_0x3791f1 !== undefined) {
        return _0x3791f1;
      }
      var _0x4bb950 = _0x29fbff(173537)(_0x36bd2d, 0) >>> 0;
      if (!_0x2760ae(_0x4bb950, 12)) {
        return -1;
      }
      var _0x2a4ee6 = _0x5ea508(_0x29fbff(173278)(_0x4bb950, 0) >>> 0);
      var _0x1bddb1 = _0x29fbff(173279)(_0x4bb950, 0) >>> 0;
      var _0x4596d7 = _0x5ea508(_0x1bddb1);
      var _0x3b1524 = _0x4596d7 ? _0x4596d7.text : _0x1bddb1 && _0x3dcf9d(_0x1bddb1 + 8) ? null : "";
      for (var _0x301395 = 0; _0x301395 < _0x5637f5.length; _0x301395++) {
        if (_0x2a4ee6 && _0x2a4ee6.text === _0x5637f5[_0x301395].name && _0x3b1524 === _0x5637f5[_0x301395].namespace) {
          _0x42f892[_0x21736a] = _0x301395;
          return _0x301395;
        }
      }
      return -1;
    }
    function _0x7beeed(_0x3b5c0c, _0x92f5ea, _0xabb9a1, _0x222341, _0x43b042) {
      _0x1caf37("uber_restored");
      function _0xd3bb1f() {
        _0x1caf37("uber_fallback_blit2");
        _0x252938("uber_blit2");
        _0x1effaa.uberFallbackCalls++;
        return _0x29fbff(30805)(_0x92f5ea, _0xabb9a1, 0);
      }
      try {
        var _0x3eb348 = _0x3b5c0c >>> 0;
        var _0x27dfba = _0x3dcf9d(_0x3eb348 + 24);
        if (!_0x27dfba) {
          return _0xd3bb1f();
        }
        _0x2414ff().setUint32(_0x43b042 + 16, _0x27dfba, true);
        var _0x160bdb = _0x3dcf9d(_0x3eb348 + 20);
        if (!_0x2760ae(_0x160bdb, 20) || _0x3dcf9d(_0x160bdb) !== _0x3dcf9d(8634816)) {
          return _0xd3bb1f();
        }
        var _0xbdcb2b = _0x3dcf9d(_0x160bdb + 8);
        var _0x258b87 = _0x3dcf9d(_0x160bdb + 16);
        if (!_0x2760ae(_0xbdcb2b, 16) || _0x3dcf9d(_0xbdcb2b + 8)) {
          return _0xd3bb1f();
        }
        if (!_0x2bcfbd) {
          var _0x16a180 = _0x29fbff(173537)(_0xbdcb2b, 0) >>> 0;
          if (!_0x2760ae(_0x16a180, 12)) {
            return _0xd3bb1f();
          }
          var _0x57016c = _0x29fbff(173200)(_0x16a180, 0) >>> 0;
          if (!_0x2760ae(_0x57016c, 12)) {
            return _0xd3bb1f();
          }
          var _0x4a0a9d = _0x5ea508(_0x29fbff(173278)(_0x57016c, 0) >>> 0);
          if (!_0x4a0a9d || _0x4a0a9d.text !== "IPostprocessModule") {
            return _0xd3bb1f();
          }
          _0x2bcfbd = _0x57016c;
        }
        _0x29fbff(118076)(_0x3eb348, _0x2bcfbd, _0x160bdb, 0);
        if (_0x3dcf9d(_0x3eb348 + 20) !== _0x160bdb || _0x3dcf9d(_0x160bdb + 16) === _0x258b87) {
          return _0xd3bb1f();
        }
        var _0x246922 = _0x3dcf9d(_0x160bdb + 12);
        _0xbdcb2b = _0x3dcf9d(_0x160bdb + 8);
        if (_0x246922 > 64 || !_0x2760ae(_0xbdcb2b, 16 + _0x246922 * 4) || _0x3dcf9d(_0xbdcb2b + 8) || _0x3dcf9d(_0xbdcb2b + 12) < _0x246922) {
          _0x1caf37("uber_invalid_effect_list");
          return _0xd3bb1f();
        }
        var _0xef78d9 = 0;
        var _0x2332dc = _0xae4884.firstUber ? null : [];
        for (var _0x4947b4 = 0; _0x4947b4 < _0x246922; _0x4947b4++) {
          var _0xcf6ae7 = _0x3dcf9d(_0xbdcb2b + 16 + _0x4947b4 * 4);
          var _0x4953a1 = _0x219151(_0xcf6ae7);
          if (_0x4953a1 < 0) {
            _0x1caf37("uber_unknown_effect");
            return _0xd3bb1f();
          }
          if (_0x2332dc && _0x2332dc.length < 8) {
            _0x2332dc.push(_0x1bda14(_0xcf6ae7));
          }
          var _0x353155 = 1 << _0x4953a1;
          var _0x563b81 = _0x5637f5[_0x4953a1].update;
          _0xef78d9 &= ~_0x353155;
          try {
            if (_0x29fbff(118049)(_0xcf6ae7, 0)) {
              _0x29fbff(_0x563b81)(_0xcf6ae7, _0x27dfba, 0);
              _0xef78d9 |= _0x353155;
              _0x1caf37("uber_upd_ok_" + _0x563b81);
            }
          } catch (_0x4774c5) {
            _0x5a20c3("uber.update." + _0x563b81, _0x4774c5);
            if (_0x2628f5(_0x4774c5)) {
              throw _0x4774c5;
            }
            _0x1caf37("uber_upd_err_" + _0x563b81);
          }
        }
        for (var _0x15c21e = 0; _0x15c21e < _0x5637f5.length; _0x15c21e++) {
          if (!_0x4e5ff7[_0x15c21e]) {
            _0x4e5ff7[_0x15c21e] = _0x29fbff(_0x5637f5[_0x15c21e].keyword)(0, 0) >>> 0;
          }
          if (!_0x4e5ff7[_0x15c21e]) {
            return _0xd3bb1f();
          }
          _0x29fbff(_0xef78d9 & 1 << _0x15c21e ? 35707 : 30269)(_0x27dfba, _0x4e5ff7[_0x15c21e], 0);
        }
        _0x1effaa.kwCCC = _0x4e5ff7[0];
        _0x1effaa.kwBR = _0x4e5ff7[1];
        if (_0x2332dc) {
          var _0x2798b2 = {
            n: _0x246922,
            els: _0x2332dc
          };
          _0xae4884.firstUber = {
            thisPtr: _0x1bda14(_0x3eb348),
            mat: _0x1bda14(_0x27dfba),
            effectsArr: _0x2798b2
          };
          _0x1effaa.uberLiveArr = _0x2798b2;
        }
        try {
          _0x1caf37("uber_matblit");
          _0x252938("uber_explicit_p0");
          _0x1effaa.uberBlitCalls++;
          _0x29fbff(115668)(_0x92f5ea, _0xabb9a1, _0x27dfba, 0, 0);
        } catch (_0x4e8d5e) {
          _0x5a20c3("uber.blit", _0x4e8d5e);
          if (_0x2628f5(_0x4e8d5e)) {
            throw _0x4e8d5e;
          }
          _0x38c77e("explicit-p0-throw " + String(_0x4e8d5e).slice(0, 120));
          try {
            _0x252938("uber_3arg_fallback");
            _0x1effaa.uberBlitCalls++;
            _0x29fbff(115669)(_0x92f5ea, _0xabb9a1, _0x27dfba, 0);
          } catch (_0x20de6a) {
            _0x5a20c3("uber.blit3", _0x20de6a);
            if (_0x2628f5(_0x20de6a)) {
              throw _0x20de6a;
            }
            return _0xd3bb1f();
          }
        }
        try {
          var _0x5aa9e8 = _0x3dcf9d(8627180);
          var _0x5027b1 = _0x2760ae(_0x5aa9e8, 96) ? _0x3dcf9d(_0x5aa9e8 + 92) : 0;
          var _0x338b47 = _0x2760ae(_0x5027b1, 4) ? _0x3dcf9d(_0x5027b1) : 0;
          if (_0x2760ae(_0x338b47, 12) && _0x3dcf9d(_0x338b47) === _0x5aa9e8 && _0x29fbff(118370)(_0x338b47, 0)) {
            _0x29fbff(52545)(_0x338b47, _0x92f5ea, _0x27dfba, 0);
          }
        } catch (_0x2d5db4) {
          _0x5a20c3("uber.preview", _0x2d5db4);
          if (_0x2628f5(_0x2d5db4)) {
            throw _0x2d5db4;
          }
          _0x1caf37("uber_preview_err");
        }
        return undefined;
      } catch (_0x1c95ee) {
        _0x5a20c3("uber.render", _0x1c95ee);
        if (_0x2628f5(_0x1c95ee)) {
          throw _0x1c95ee;
        }
        return _0xd3bb1f();
      }
    }
    function _0x4abb70(_0x155adf, _0x295a94, _0x3e9e02, _0x47270f, _0x1dc9d5) {
      _0x1caf37("bloom_restored");
      var _0x9f2ef = "bloom.entry";
      function _0x369f50() {
        _0x9f2ef = "bloom.blit2";
        _0x1caf37("bloom_passthru");
        _0x252938("bloom_blit2");
        _0x1effaa.bloomFallbackCalls++;
        return _0x29fbff(30805)(_0x295a94, _0x3e9e02, 0);
      }
      var _0x9198dd = 0;
      var _0x574fa1 = 0;
      function _0x3b9756() {
        var _0x1f51ee = _0x9198dd;
        var _0xfd6113 = _0x574fa1;
        _0x9198dd = 0;
        _0x574fa1 = 0;
        var _0x4b9f03 = null;
        try {
          if (_0x1f51ee) {
            _0x29fbff(117353)(_0x1f51ee, 0);
          }
        } catch (_0x138dd8) {
          _0x5a20c3("bloom.releaseA", _0x138dd8);
          _0x4b9f03 = _0x138dd8;
        }
        try {
          if (_0xfd6113 && _0xfd6113 !== _0x1f51ee) {
            _0x29fbff(117353)(_0xfd6113, 0);
          }
        } catch (_0x44f873) {
          _0x5a20c3("bloom.releaseB", _0x44f873);
          if (!_0x4b9f03 || _0x2628f5(_0x44f873) && !_0x2628f5(_0x4b9f03)) {
            _0x4b9f03 = _0x44f873;
          }
        }
        if (_0x4b9f03) {
          throw _0x4b9f03;
        }
      }
      var _0x5e69f6 = _0x295a94 >>> 0;
      var _0x495aac = _0x3e9e02 >>> 0;
      if (!_0x5e69f6 || _0x495aac !== 0 && _0x5e69f6 === _0x495aac) {
        _0x1caf37("bloom_srcdst_skip");
        _0x252938("bloom_srcdst_skip");
        return _0x369f50();
      }
      if (_0x1effaa.bloomCooldown > 0) {
        _0x1effaa.bloomCooldown--;
        _0x1caf37("bloom_cooldown_skip");
        _0x252938("bloom_cooldown_skip");
        return _0x369f50();
      }
      try {
        var _0x1950e7 = _0x155adf >>> 0;
        var _0x248d3a = 0;
        _0x9f2ef = "bloom.checkResources";
        _0x248d3a = _0x29fbff(46314)(_0x1950e7, 0);
        var _0xa21b22 = _0x9803bc(_0x1950e7 + 64);
        if (!_0x248d3a || !Number.isFinite(_0xa21b22) || !(_0xa21b22 > 0.001)) {
          return _0x369f50();
        }
        var _0x1769f3 = _0x3dcf9d(_0x1950e7 + 80);
        if (!_0x1769f3) {
          return _0x369f50();
        }
        _0x2414ff().setUint32(_0x1dc9d5 + 16, _0x1769f3, true);
        var _0x33553e = _0x9803bc(_0x1950e7 + 68);
        var _0x553c44 = Math.fround(_0x9803bc(_0x1950e7 + 72) * 0.5);
        var _0x5c3295 = _0x9803bc(_0x1950e7 + 44);
        var _0x346af5 = _0x3dcf9d(_0x1950e7 + 48);
        var _0x1ab08f = _0x3dcf9d(_0x1950e7 + 52);
        if (!Number.isFinite(_0x33553e) || !Number.isFinite(_0x553c44) || !Number.isFinite(_0x5c3295) || _0x346af5 < 1 || _0x346af5 > 4 || _0x1ab08f > 1) {
          return _0x369f50();
        }
        var _0xdcc94d;
        var _0x5836a8;
        var _0x1ba8c6;
        _0x9f2ef = "bloom.source";
        _0x29fbff(116990)(_0x295a94, 1, 0);
        _0xdcc94d = _0x29fbff(116981)(_0x295a94, 0);
        _0x5836a8 = _0x29fbff(116983)(_0x295a94, 0);
        _0x1ba8c6 = _0x29fbff(117331)(_0x295a94, 0);
        if (!(_0xdcc94d >= 64) || !(_0xdcc94d <= 8192) || !(_0x5836a8 >= 64) || !(_0x5836a8 <= 8192)) {
          _0x1caf37("bloom_dims_skip");
          _0x252938("bloom_dims_skip");
          return _0x369f50();
        }
        var _0x55d578 = Math.max(1, _0xdcc94d >> 2);
        var _0x840f3b = Math.max(1, _0x5836a8 >> 2);
        if (!(_0x55d578 >= 16) || !(_0x840f3b >= 16)) {
          _0x1caf37("bloom_dims_skip");
          _0x252938("bloom_dims_skip");
          return _0x369f50();
        }
        var _0x3a020e = String(_0x1950e7);
        var _0x3c8dcb = _0x1effaa.bloomByInst[_0x3a020e];
        var _0xf9a323 = _0x3c8dcb && _0xdcc94d === _0x3c8dcb.w && _0x5836a8 === _0x3c8dcb.h && _0x1ba8c6 === _0x3c8dcb.fmt ? _0x3c8dcb.stable + 1 : 0;
        _0x1effaa.bloomByInst[_0x3a020e] = {
          w: _0xdcc94d,
          h: _0x5836a8,
          fmt: _0x1ba8c6,
          stable: _0xf9a323
        };
        _0x1effaa.lastBloomW = _0xdcc94d;
        _0x1effaa.lastBloomH = _0x5836a8;
        _0x1effaa.lastBloomFmt = _0x1ba8c6;
        _0x1effaa.lastBloomStable = _0xf9a323;
        var _0x5866df = _0x32b46a();
        _0x1effaa.lastUiState = _0x5866df;
        if (_0x5866df >= 0 && _0x5866df !== 4 && _0xf9a323 < 1) {
          _0x1caf37("bloom_transient_skip");
          _0x252938("bloom_transient_skip");
          return _0x369f50();
        }
        if (!_0xae4884.firstBloom) {
          _0xae4884.firstBloom = {
            thisPtr: _0x1bda14(_0x1950e7),
            mat: _0x1bda14(_0x1769f3),
            inten: _0xa21b22,
            w: _0xdcc94d,
            h: _0x5836a8,
            fmt: _0x1ba8c6 >>> 0,
            rtW: _0x55d578,
            rtH: _0x840f3b
          };
        }
        _0x9f2ef = "bloom.temporary";
        _0x9198dd = _0x29fbff(117387)(_0x55d578, _0x840f3b, 0, _0x1ba8c6, 0) >>> 0;
        _0x2414ff().setUint32(_0x1dc9d5 + 20, _0x9198dd, true);
        _0x574fa1 = _0x29fbff(117387)(_0x55d578, _0x840f3b, 0, _0x1ba8c6, 0) >>> 0;
        _0x2414ff().setUint32(_0x1dc9d5 + 24, _0x574fa1, true);
        if (!_0x9198dd || !_0x574fa1) {
          _0x3b9756();
          _0x1effaa.bloomCooldown = 30;
          return _0x369f50();
        }
        var _0x2173da = false;
        var _0x3314a3 = 0;
        var _0x230366 = false;
        var _0x4bc96a = false;
        var _0x360683 = null;
        try {
          var _0x164972 = _0x1effaa.bloomIDs;
          if (!_0x164972) {
            _0x164972 = {
              byName: {}
            };
            try {
              var _0x1c4fa9 = _0x3dcf9d(8531568);
              var _0x4c085c = _0x3dcf9d(_0x1c4fa9 + 92);
              var _0x51eec1 = [9089156, 8531576, 8531572];
              var _0x3d9244 = [_0x3dcf9d(_0x4c085c), _0x3dcf9d(_0x4c085c + 4), _0x3dcf9d(_0x4c085c + 8)];
              for (var _0x26c678 = 0; _0x26c678 < 3; _0x26c678++) {
                var _0x547498 = _0x5ea508(_0x3dcf9d(_0x51eec1[_0x26c678]));
                if (_0x547498 && _0x547498.text) {
                  _0x164972.byName[_0x547498.text] = _0x3d9244[_0x26c678];
                }
              }
            } catch (_0x105559) {
              _0x3267cc("bloomIDs " + _0x105559);
            }
            if (_0x164972.byName._Parameter && _0x164972.byName._Bloom && _0x164972.byName._TargetTexelSize) {
              _0x1effaa.bloomIDs = _0x164972;
            }
          }
          var _0x38e327 = _0x164972.byName._Parameter || 0;
          var _0x26be8c = _0x164972.byName._TargetTexelSize || 0;
          _0x3314a3 = _0x164972.byName._Bloom || 0;
          function _0x33c519(_0x11c0c0, _0x1ca366, _0x502a3e, _0x3d992, _0x41f62a) {
            _0x9f2ef = "bloom.setVector";
            var _0x5e0327 = _0x2414ff();
            var _0x4cdccf = _0x1dc9d5 + 32 >>> 0;
            if (!_0x5e0327 || _0x4cdccf < 1024 || _0x4cdccf + 16 > _0x5e0327.byteLength) {
              _0x1caf37("bloom_setparam_oob");
              throw new RangeError("Bloom vector scratch buffer");
            }
            _0x5e0327.setFloat32(_0x4cdccf, _0x1ca366, true);
            _0x5e0327.setFloat32(_0x4cdccf + 4, _0x502a3e, true);
            _0x5e0327.setFloat32(_0x4cdccf + 8, _0x3d992, true);
            _0x5e0327.setFloat32(_0x4cdccf + 12, _0x41f62a, true);
            try {
              _0x29fbff(116309)(_0x1769f3, _0x11c0c0, _0x4cdccf, 0);
            } catch (_0x5b521f) {
              _0x1caf37("bloom_setparam_err");
              throw _0x5b521f;
            }
          }
          if (!_0x38e327 || !_0x26be8c || !_0x3314a3) {
            _0x2173da = true;
          } else {
            _0x33c519(_0x38e327, _0x553c44, 0, _0x33553e, _0xa21b22);
            _0x1caf37("bloom_setparam");
            _0x33c519(_0x26be8c, 1 / _0x55d578, 1 / _0x840f3b, _0x55d578, _0x840f3b);
            _0x9f2ef = "bloom.prefilter";
            _0x29fbff(115668)(_0x295a94, _0x9198dd, _0x1769f3, 1, 0);
            _0x1caf37("bloom_pass1");
            var _0x26ee0f = 2 + _0x1ab08f * 2;
            for (var _0x52f6ef = 0; _0x52f6ef < _0x346af5; _0x52f6ef++) {
              var _0x4939c8 = Math.fround(_0x553c44 + _0x52f6ef);
              _0x33c519(_0x38e327, _0x4939c8 * _0x5c3295, _0x4939c8, _0x33553e, _0xa21b22);
              _0x9f2ef = "bloom.blur";
              _0x29fbff(115668)(_0x9198dd, _0x574fa1, _0x1769f3, _0x26ee0f, 0);
              _0x29fbff(115668)(_0x574fa1, _0x9198dd, _0x1769f3, _0x26ee0f + 1, 0);
            }
            _0x1caf37("bloom_blur");
            _0x230366 = true;
            _0x9f2ef = "bloom.setTexture";
            try {
              _0x29fbff(116261)(_0x1769f3, _0x3314a3, _0x9198dd, 0);
              _0x1caf37("bloom_setbloom");
            } catch (_0x252960) {
              _0x1caf37("bloom_setbloom_err");
              throw _0x252960;
            }
            _0x9f2ef = "bloom.composite";
            _0x29fbff(115668)(_0x295a94, _0x3e9e02, _0x1769f3, 0, 0);
            _0x1caf37("bloom_matblit");
            _0x1effaa.bloomBlitCalls++;
          }
        } catch (_0x37b446) {
          _0x4bc96a = true;
          _0x360683 = _0x37b446;
          _0x5a20c3(_0x9f2ef, _0x37b446);
          throw _0x37b446;
        } finally {
          var _0x209f39 = null;
          if (_0x230366) {
            try {
              _0x29fbff(116261)(_0x1769f3, _0x3314a3, 0, 0);
            } catch (_0x4576c5) {
              _0x5a20c3("bloom.clearTexture", _0x4576c5);
              _0x209f39 = _0x4576c5;
              _0x1caf37("bloom_clearbloom_err");
            }
          }
          try {
            _0x3b9756();
          } catch (_0x2ae7f8) {
            if (!_0x209f39 || _0x2628f5(_0x2ae7f8) && !_0x2628f5(_0x209f39)) {
              _0x209f39 = _0x2ae7f8;
            }
          }
          if (_0x209f39 && (!_0x4bc96a || _0x2628f5(_0x209f39) && !_0x2628f5(_0x360683))) {
            throw _0x209f39;
          }
        }
        if (_0x2173da) {
          return _0x369f50();
        }
        return undefined;
      } catch (_0x4feecb) {
        _0x5a20c3(_0x9f2ef, _0x4feecb);
        var _0x209f39 = null;
        try {
          _0x3b9756();
        } catch (_0x445c86) {
          _0x209f39 = _0x445c86;
        }
        if (_0x2628f5(_0x4feecb)) {
          throw _0x4feecb;
        }
        if (_0x2628f5(_0x209f39)) {
          throw _0x209f39;
        }
        if (_0x9f2ef === "bloom.temporary") {
          _0x1effaa.bloomCooldown = 30;
        }
        return _0x369f50();
      }
    }
    function _0x164117(_0x58847c) {
      var _0x241dc0 = _0x58847c >>> 0;
      if (!_0x2760ae(_0x241dc0, 68) || _0x2414ff().getUint8(_0x241dc0 + 64)) {
        return;
      }
      var _0x14e708 = _0x3dcf9d(_0x241dc0 + 36);
      var _0x3faa0d = _0x3dcf9d(_0x241dc0 + 40);
      if (!_0x2760ae(_0x14e708, 12) || !_0x3dcf9d(_0x14e708 + 8) || !_0x2760ae(_0x3faa0d, 12) || !_0x3dcf9d(_0x3faa0d + 8)) {
        return;
      }
      var _0xff2e0d = _0x29fbff(118049)(_0x14e708, 0) ? 1 : 0;
      var _0x1bc795 = _0x29fbff(118049)(_0x3faa0d, 0) ? 1 : 0;
      if (_0xff2e0d !== _0x1bc795) {
        _0x29fbff(118050)(_0x3faa0d, _0xff2e0d, 0);
        _0x1caf37(_0xff2e0d ? "background_camera_resumed" : "background_camera_suspended");
      }
    }
    function _0x4e01bb(_0x1823e9, _0x21436e, _0x45a82b, _0xe68806) {
      _0x29fbff(58119)(_0x1823e9, _0xe68806);
      _0x164117(_0x1823e9);
    }
    function _0x32f8b0(_0x2ff93d, _0x4c19af, _0xab6143, _0x357402) {
      _0x29fbff(58125)(_0x2ff93d, _0x357402);
      _0x164117(_0x2ff93d);
    }
    function _0x4f4d63(_0x5b2700, _0x94bd5d, _0x4f55a0, _0xaf3e26) {
      _0x29fbff(50443)(_0x5b2700, _0xaf3e26);
      _0x1caf37("darkness_awake");
      var _0x369131 = _0x5b2700 >>> 0;
      if (!_0x2760ae(_0x369131, 32)) {
        return;
      }
      var _0x1d61c0 = _0x3dcf9d(_0x369131 + 16);
      var _0x1fc443 = _0x3dcf9d(_0x369131 + 24);
      if (!_0x2760ae(_0x1d61c0, 12) || !_0x3dcf9d(_0x1d61c0 + 8) || !_0x2760ae(_0x1fc443, 12) || !_0x3dcf9d(_0x1fc443 + 8)) {
        return;
      }
      _0x29fbff(50447)(_0x369131, 0);
      _0x1caf37("darkness_target_prepared");
    }
    function _0xb72575(_0xf9ac46, _0x274633, _0x584b06, _0x2b52ff) {
      _0x1caf37("fastnoise_native_restored");
      return _0x29fbff(67581)(_0xf9ac46, _0x274633, _0x584b06, _0x2b52ff);
    }
    var _0x280804 = new Set();
    function _0x1cf474(_0x46f999, _0x26dfbe) {
      var _0xf8e2b0 = _0x2760ae(_0x46f999 >>> 0, 20) ? _0x3dcf9d((_0x46f999 >>> 0) + 16) : 0;
      var _0x324b0e;
      try {
        _0x324b0e = _0x29fbff(53853)(_0x46f999, _0x26dfbe);
      } finally {
        if (_0xf8e2b0) {
          if (_0x324b0e && _0x3dcf9d((_0x46f999 >>> 0) + 8) === 1) {
            _0x280804.add(_0xf8e2b0);
            _0x1caf37("grade_profile_wait");
          } else if (_0x280804.delete(_0xf8e2b0)) {
            _0x1caf37("grade_profile_ready");
          }
        }
      }
      return _0x324b0e;
    }
    function _0x37ff2a(_0x2a36b4, _0x2857d5) {
      if (_0x280804.has(_0x2a36b4 >>> 0)) {
        _0x1caf37("grade_update_deferred");
        return;
      }
      return _0x29fbff(53845)(_0x2a36b4, _0x2857d5);
    }
    function _0x449032(_0x300b3f, _0x118f9b) {
      _0x280804.delete(_0x300b3f >>> 0);
      return _0x29fbff(53836)(_0x300b3f, _0x118f9b);
    }
    var _0x37117f = [66136, 46318, 30805, 115669, 115668, 35707, 30269, 44378, 47281, 44368, 47275, 55855, 46314, 116981, 116983, 117331, 117387, 117353, 116309, 116261, 177179, 44372, 44369, 47276, 116990, 118076, 173537, 173200, 173278, 173279, 118049, 59348, 59358, 118370, 52545, 50443, 50447, 58119, 58125, 118050, 53853, 53845, 53836];
    function _0x1a719f(_0x1a011b) {
      return !!_0x1a011b && typeof _0x1a011b.get === "function" && typeof _0x1a011b.set === "function" && typeof _0x1a011b.length === "number";
    }
    function _0xc218d2() {
      if (_0x4098a4 || _0x1effaa.mode === "off" || _0x1effaa.rollbackFailed || _0x52eaa4) {
        return false;
      }
      if (_0x1effaa.installed) {
        return true;
      }
      var _0x1b2a80 = _0x1e9800();
      if (!_0x212302(_0x1b2a80)) {
        return false;
      }
      _0x52eaa4 = true;
      try {
        var _0x5397d2 = [];
        var _0x48e976 = [];
        var _0x11464f = [_0x1b2a80, _0x1b2a80.asm, _0x1b2a80.asmLibraryArg];
        for (var _0x398eb2 = 0; _0x398eb2 < _0x11464f.length; _0x398eb2++) {
          var _0x936530 = _0x11464f[_0x398eb2];
          if (!_0x936530) {
            continue;
          }
          var _0x322564;
          try {
            _0x322564 = Object.keys(_0x936530);
          } catch (_0x551994) {
            continue;
          }
          for (var _0x39ec77 = 0; _0x39ec77 < _0x322564.length; _0x39ec77++) {
            var _0x396385;
            try {
              _0x396385 = _0x936530[_0x322564[_0x39ec77]];
            } catch (_0x3ddb0d) {
              continue;
            }
            if (_0x1a719f(_0x396385) && _0x48e976.indexOf(_0x396385) < 0) {
              _0x48e976.push(_0x396385);
              _0x5397d2.push(_0x396385);
            }
          }
        }
        _0x5397d2.sort(function (_0x4f0fd6, _0x4255cf) {
          return _0x4255cf.length - _0x4f0fd6.length;
        });
        var _0x599323 = null;
        var _0x31f3a6 = null;
        for (var _0x1d9136 = 0; _0x1d9136 < _0x5397d2.length; _0x1d9136++) {
          var _0x19ab37 = _0x5397d2[_0x1d9136];
          var _0x4a878b = {};
          var _0x5562a5 = true;
          for (var _0x225d56 = 0; _0x225d56 < _0x37117f.length; _0x225d56++) {
            try {
              if (!(_0x37117f[_0x225d56] < _0x19ab37.length) || typeof _0x19ab37.get(_0x37117f[_0x225d56]) !== "function") {
                _0x5562a5 = false;
                break;
              }
              _0x4a878b[_0x37117f[_0x225d56]] = _0x19ab37.get(_0x37117f[_0x225d56]);
            } catch (_0x3b761f) {
              _0x5562a5 = false;
              break;
            }
          }
          if (_0x5562a5) {
            _0x599323 = _0x19ab37;
            _0x31f3a6 = _0x4a878b;
            break;
          }
        }
        if (!_0x599323) {
          return false;
        }
        try {
          _0x26ccc6(_0x1effaa);
        } catch (_0x2be8a9) {}
        var _0x2b6a28 = {
          30805: [["i32", "i32", "i32"], []],
          115669: [["i32", "i32", "i32", "i32"], []],
          115668: [["i32", "i32", "i32", "i32", "i32"], []],
          35707: [["i32", "i32", "i32"], []],
          30269: [["i32", "i32", "i32"], []],
          44378: [["i32", "i32", "i32"], []],
          47281: [["i32", "i32", "i32"], []],
          44368: [["i32", "i32"], ["i32"]],
          47275: [["i32", "i32"], ["i32"]],
          55855: [["i32", "i32"], ["i32"]],
          46314: [["i32", "i32"], ["i32"]],
          116981: [["i32", "i32"], ["i32"]],
          116983: [["i32", "i32"], ["i32"]],
          117331: [["i32", "i32"], ["i32"]],
          117387: [["i32", "i32", "i32", "i32", "i32"], ["i32"]],
          117353: [["i32", "i32"], []],
          116309: [["i32", "i32", "i32", "i32"], []],
          116261: [["i32", "i32", "i32", "i32"], []],
          177179: [["i32", "i32"], ["i32"]]
        };
        var _0xf88b3 = [];
        Object.keys(_0x2b6a28).forEach(function (_0x178dca) {
          var _0x2bbd88 = Number(_0x178dca);
          var _0x171529 = _0x31f3a6[_0x178dca];
          var _0x505b2c = _0x2b6a28[_0x178dca];
          _0xf88b3.push({
            slot: _0x2bbd88,
            before: _0x171529,
            after: _0x1f4b43(function () {
              _0x1caf37("n_" + _0x178dca);
              return _0x171529.apply(null, arguments);
            }, _0x505b2c[0], _0x505b2c[1])
          });
        });
        function _0x40b9eb(_0x34bc8f, _0x40cd96) {
          var _0x385120 = _0x31f3a6[_0x34bc8f];
          function _0x38a4f1() {
            _0x1caf37("cap_" + _0x34bc8f);
            try {
              var _0x95a412 = (arguments[0] | 0) >>> 0;
              if (_0x95a412 >= 1024) {
                var _0x4bfd68 = _0x40cd96.indexOf(_0x95a412);
                if (_0x4bfd68 >= 0) {
                  _0x40cd96.splice(_0x4bfd68, 1);
                } else if (_0x40cd96.length) {
                  _0x1caf37("cap_replace_" + _0x34bc8f);
                }
                if (_0x40cd96.length >= 16) {
                  _0x40cd96.shift();
                }
                _0x40cd96.push(_0x95a412);
              }
            } catch (_0x524fff) {}
            return _0x385120.apply(null, arguments);
          }
          _0xf88b3.push({
            slot: _0x34bc8f,
            before: _0x385120,
            after: _0x1f4b43(_0x38a4f1, ["i32", "i32"], [])
          });
        }
        _0x40b9eb(44372, _0x1effaa.cccSet);
        _0x40b9eb(44369, _0x1effaa.cccSet);
        _0x40b9eb(47276, _0x1effaa.brightSet);
        var _0x5c81dd = _0x1f4b43(function (_0x58f428, _0x31fcd4, _0x2bf04c, _0x1f883e) {
          return _0x15fe57(_0x7beeed, _0x58f428, _0x31fcd4, _0x2bf04c, _0x1f883e);
        }, ["i32", "i32", "i32", "i32"], []);
        var _0x558445 = _0x1f4b43(function (_0x43bbcf, _0x369f7e, _0x3991de, _0x3b6c23) {
          return _0x15fe57(_0x4abb70, _0x43bbcf, _0x369f7e, _0x3991de, _0x3b6c23);
        }, ["i32", "i32", "i32", "i32"], []);
        _0xf88b3.push({
          slot: 50443,
          before: _0x31f3a6[50443],
          after: _0x1f4b43(function (_0x1cc782, _0x1134ff) {
            return _0x15fe57(_0x4f4d63, _0x1cc782, 0, 0, _0x1134ff);
          }, ["i32", "i32"], [])
        });
        [[58119, _0x4e01bb], [58125, _0x32f8b0]].forEach(function (_0x190be9) {
          var _0x15dda3 = _0x190be9[0];
          var _0x50904b = _0x190be9[1];
          _0xf88b3.push({
            slot: _0x15dda3,
            before: _0x31f3a6[_0x15dda3],
            after: _0x1f4b43(function (_0x35d263, _0x222560) {
              return _0x15fe57(_0x50904b, _0x35d263, 0, 0, _0x222560);
            }, ["i32", "i32"], [])
          });
        });
        _0xf88b3.push({
          slot: 53853,
          before: _0x31f3a6[53853],
          after: _0x1f4b43(_0x1cf474, ["i32", "i32"], ["i32"])
        });
        _0xf88b3.push({
          slot: 53845,
          before: _0x31f3a6[53845],
          after: _0x1f4b43(_0x37ff2a, ["i32", "i32"], [])
        });
        _0xf88b3.push({
          slot: 53836,
          before: _0x31f3a6[53836],
          after: _0x1f4b43(_0x449032, ["i32", "i32"], [])
        });
        _0xf88b3.push({
          slot: 66136,
          before: _0x31f3a6[66136],
          after: _0x5c81dd
        });
        _0xf88b3.push({
          slot: 46318,
          before: _0x31f3a6[46318],
          after: _0x558445
        });
        try {
          if (_0x599323.length > 67581 && typeof _0x599323.get(67581) === "function") {
            _0x31f3a6[67581] = _0x599323.get(67581);
            _0x31f3a6.ori_67581 = _0x31f3a6[67581];
            _0xf88b3.push({
              slot: 67581,
              before: _0x31f3a6[67581],
              after: _0x1f4b43(function (_0x4bfe83, _0x2f3987, _0x1934ac, _0x8a649) {
                return _0x15fe57(_0xb72575, _0x4bfe83, _0x2f3987, _0x1934ac, _0x8a649);
              }, ["i32", "i32", "i32", "i32"], [])
            });
          }
        } catch (_0x5121b0) {}
        if (_0xf88b3.length !== 30 && _0xf88b3.length !== 31) {
          throw new Error("expected 30 or 31 prepared hooks");
        }
        _0x31f3a6.ori_66136 = _0x31f3a6[66136];
        _0x31f3a6.ori_46318 = _0x31f3a6[46318];
        _0x207daf = _0x599323;
        _0xcb9dd8 = _0x31f3a6;
        var _0x47b5d1 = [];
        try {
          for (var _0x4686d5 = 0; _0x4686d5 < _0xf88b3.length; _0x4686d5++) {
            if (_0x599323.get(_0xf88b3[_0x4686d5].slot) !== _0xf88b3[_0x4686d5].before) {
              throw new Error("slot changed during preparation: " + _0xf88b3[_0x4686d5].slot);
            }
          }
          for (var _0x4ec216 = 0; _0x4ec216 < _0xf88b3.length; _0x4ec216++) {
            _0x47b5d1.push(_0xf88b3[_0x4ec216]);
            _0x599323.set(_0xf88b3[_0x4ec216].slot, _0xf88b3[_0x4ec216].after);
            if (_0x599323.get(_0xf88b3[_0x4ec216].slot) !== _0xf88b3[_0x4ec216].after) {
              throw new Error("table.set did not retain " + _0xf88b3[_0x4ec216].slot);
            }
          }
        } catch (_0x58ec53) {
          var _0x3cd7c2 = true;
          for (var _0x2626b5 = _0x47b5d1.length - 1; _0x2626b5 >= 0; _0x2626b5--) {
            try {
              _0x599323.set(_0x47b5d1[_0x2626b5].slot, _0x47b5d1[_0x2626b5].before);
              if (_0x599323.get(_0x47b5d1[_0x2626b5].slot) !== _0x47b5d1[_0x2626b5].before) {
                _0x3cd7c2 = false;
              }
            } catch (_0x4958de) {
              _0x3cd7c2 = false;
              _0x3267cc("rollback " + _0x47b5d1[_0x2626b5].slot + ": " + _0x4958de);
            }
          }
          if (!_0x3cd7c2) {
            _0x1effaa.rollbackFailed = true;
            _0x1effaa.mode = "rollback-failed";
          } else {
            _0x207daf = null;
            _0xcb9dd8 = {};
          }
          throw _0x58ec53;
        }
        _0x446e7d = _0x5c81dd;
        _0x1f8c6b = _0x558445;
        _0x1effaa.installed = true;
        _0x1effaa.mode = "full";
        return true;
      } catch (_0x1e34f2) {
        _0x3267cc("install " + _0x1e34f2);
        return false;
      } finally {
        _0x52eaa4 = false;
      }
    }
    function _0x406782(_0x135fc9, _0x4187e7, _0x40c025) {
      if (!_0x1effaa.installed || !_0x207daf || _0x4098a4 || _0x1effaa.rollbackFailed) {
        return false;
      }
      var _0x1dc233 = _0x207daf.get(66136);
      var _0x373fdd = _0x207daf.get(46318);
      var _0x127e26 = _0x135fc9 ? _0x446e7d : _0xcb9dd8.ori_66136;
      var _0x3a770e = _0x4187e7 ? _0x1f8c6b : _0xcb9dd8.ori_46318;
      try {
        _0x207daf.set(66136, _0x127e26);
        _0x207daf.set(46318, _0x3a770e);
        if (_0x207daf.get(66136) !== _0x127e26 || _0x207daf.get(46318) !== _0x3a770e) {
          throw new Error("mode change was not retained");
        }
        _0x1effaa.mode = _0x40c025;
        return true;
      } catch (_0x416725) {
        var _0x7e9605 = true;
        try {
          _0x207daf.set(66136, _0x1dc233);
          if (_0x207daf.get(66136) !== _0x1dc233) {
            _0x7e9605 = false;
          }
        } catch (_0x37d93a) {
          _0x7e9605 = false;
        }
        try {
          _0x207daf.set(46318, _0x373fdd);
          if (_0x207daf.get(46318) !== _0x373fdd) {
            _0x7e9605 = false;
          }
        } catch (_0x3cf3b6) {
          _0x7e9605 = false;
        }
        if (!_0x7e9605) {
          _0x1effaa.rollbackFailed = true;
          _0x1effaa.mode = "rollback-failed";
        }
        _0x3267cc("mode " + _0x40c025 + ": " + _0x416725);
        return false;
      }
    }
    _0x1effaa.deactivate = function () {
      return _0x406782(false, false, "passthrough");
    };
    _0x1effaa.reactivate = function () {
      return _0x406782(true, true, "full");
    };
    _0x1effaa.uberOnly = function () {
      return _0x406782(true, false, "uber-only");
    };
    _0x1effaa.bloomOnly = function () {
      return _0x406782(false, true, "bloom-only");
    };
    _0x1effaa.diag = function () {
      try {
        return JSON.parse(JSON.stringify({
          counts: _0x1effaa.counts,
          errs: _0x1effaa.errs,
          lastError: _0x1effaa.lastError,
          firstNativeError: _0xae4884.firstNativeError || null,
          bglPatchedCount: _0x1effaa.bglPatchedCount,
          bglEntriesWidened: _0x1effaa.bglEntriesWidened,
          bglCalls: _0x1effaa.bglCalls,
          uberBlitCalls: _0x1effaa.uberBlitCalls,
          uberFallbackCalls: _0x1effaa.uberFallbackCalls,
          bloomBlitCalls: _0x1effaa.bloomBlitCalls,
          bloomFallbackCalls: _0x1effaa.bloomFallbackCalls,
          fastNoisePassthruCalls: _0x1effaa.fastNoisePassthruCalls,
          bloomCooldown: _0x1effaa.bloomCooldown,
          lastUiState: _0x1effaa.lastUiState,
          lastBloomStable: _0x1effaa.lastBloomStable,
          rollbackFailed: _0x1effaa.rollbackFailed,
          diag: _0xae4884
        }));
      } catch (_0x4a00ae) {
        return {
          error: String(_0x4a00ae).slice(0, 160)
        };
      }
    };
    _0x1effaa.install = _0xc218d2;
    _0x1effaa.readUiState905 = _0x32b46a;
    if (_0x4098a4) {
      _0x1effaa.mode = "off";
      return;
    }
    if (typeof window === "undefined") {
      try {
        _0xc218d2();
      } catch (_0x22d264) {
        _0x3267cc("install " + _0x22d264);
      }
      return;
    }
    var _0x5d7735 = 0;
    var _0x3a6078 = setInterval(function () {
      _0x5d7735++;
      try {
        if (_0x4098a4 || _0x1effaa.mode === "off" || _0x1effaa.rollbackFailed) {
          clearInterval(_0x3a6078);
          return;
        }
        if (_0xc218d2()) {
          clearInterval(_0x3a6078);
        } else if (_0x5d7735 > 600) {
          clearInterval(_0x3a6078);
          _0x1effaa.mode = "failed";
          _0x3267cc("table never appeared or installation did not complete");
        }
      } catch (_0x38a966) {
        _0x3267cc("install " + _0x38a966);
        if (_0x5d7735 > 600) {
          clearInterval(_0x3a6078);
          _0x1effaa.mode = "failed";
        }
      }
    }, 500);
  })();
  (function () {
    var _0x442cee = typeof window !== "undefined" ? window : globalThis;
    function _0xd15e31() {
      try {
        var _0x3a34d9 = _0x442cee.__postfxRestored905;
        if (!_0x3a34d9 || _0x3a34d9.__ssActiveMode919) {
          return true;
        }
        try {
          Object.defineProperty(_0x3a34d9, "activeMode", {
            configurable: true,
            enumerable: true,
            get: function () {
              return this.mode;
            },
            set: function (_0x5251a3) {
              this.mode = _0x5251a3;
            }
          });
        } catch (_0xc4e76f) {
          return false;
        }
        _0x3a34d9.__ssActiveMode919 = true;
        return true;
      } catch (_0x3a8ece) {
        return false;
      }
    }
    try {
      if (_0xd15e31() || typeof window === "undefined") {
        return;
      }
      var _0x1a9e39 = 0;
      var _0x37b4b7 = setInterval(function () {
        _0x1a9e39++;
        try {
          if (_0xd15e31() || _0x1a9e39 > 240) {
            clearInterval(_0x37b4b7);
          }
        } catch (_0x6eebf4) {}
      }, 500);
    } catch (_0x4e3485) {}
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x3b92df) {
  if (_0x3b92df.__ssGameplay896Loaded || _0x3b92df.__gameplayRestore896 && typeof _0x3b92df.__gameplayRestore896.install === "function") {
    return;
  }
  _0x3b92df.__ssGameplay896Loaded = true;
  (function (_0xeb0667) {
    'use strict';

    if (!_0xeb0667) {
      return;
    }
    if (_0xeb0667.__gameplayRestore896 && _0xeb0667.__gameplayRestore896.installed) {
      return;
    }
    var _0x4a981a = _0xeb0667.__gameplayRestore896 = _0xeb0667.__gameplayRestore933 = _0xeb0667.__gameplayRestore954 = {
      version: "954-guarded-v3-transactional",
      installed: false,
      mode: "pending",
      counts: {},
      errs: [],
      siblings: {},
      rollbackFailed: false
    };
    function _0x15efc0(_0x5e7223) {
      try {
        if (_0x4a981a.errs.length < 12) {
          _0x4a981a.errs.push(String(_0x5e7223).slice(0, 160));
        }
      } catch (_0x1bc570) {}
    }
    function _0x223257(_0x4020e3) {
      try {
        _0x4a981a.counts[_0x4020e3] = (_0x4a981a.counts[_0x4020e3] || 0) + 1;
      } catch (_0x403053) {}
    }
    var _0x505572 = false;
    try {
      _0x505572 = !!_0xeb0667.location && !!/[?&]gameplay896=off(?:&|$)/.test(_0xeb0667.location.search);
    } catch (_0x53eba1) {}
    var _0x5caf70 = {
      i32: 127,
      i64: 126,
      f32: 125,
      f64: 124
    };
    function _0xf872b1(_0x441d98) {
      var _0x544f13 = [];
      var _0x13cecd = _0x441d98 >>> 0;
      do {
        var _0x41f799 = _0x13cecd & 127;
        _0x13cecd >>>= 7;
        if (_0x13cecd !== 0) {
          _0x41f799 |= 128;
        }
        _0x544f13.push(_0x41f799);
      } while (_0x13cecd !== 0);
      return _0x544f13;
    }
    function _0x1bbdf5(_0x5085ea, _0x540209, _0x345129) {
      if (typeof WebAssembly !== "object" || typeof WebAssembly.Module !== "function") {
        return _0x5085ea;
      }
      if (typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: _0x540209,
            results: _0x345129
          }, _0x5085ea);
        } catch (_0x1ebdd1) {}
      }
      var _0x552a8b = _0x540209.map(function (_0x774e9b) {
        return _0x5caf70[_0x774e9b] || 127;
      });
      var _0x5b857f = _0x345129.map(function (_0x27725c) {
        return _0x5caf70[_0x27725c] || 127;
      });
      var _0x421f55 = [1, 96].concat(_0xf872b1(_0x552a8b.length), _0x552a8b, _0xf872b1(_0x5b857f.length), _0x5b857f);
      var _0x14fe08 = [1, 1, 101, 1, 102, 0, 0];
      var _0x42c843 = [1, 0];
      var _0x179984 = [1, 1, 119, 0, 1];
      var _0x42cd0b = [0];
      for (var _0x190449 = 0; _0x190449 < _0x552a8b.length; _0x190449++) {
        _0x42cd0b = _0x42cd0b.concat([32], _0xf872b1(_0x190449));
      }
      _0x42cd0b.push(16, 0, 11);
      var _0x5b13a6 = [1].concat(_0xf872b1(_0x42cd0b.length), _0x42cd0b);
      function _0x6920ae(_0x113642, _0x2c2196) {
        return [_0x113642].concat(_0xf872b1(_0x2c2196.length), _0x2c2196);
      }
      var _0x161a97 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x6920ae(1, _0x421f55), _0x6920ae(2, _0x14fe08), _0x6920ae(3, _0x42c843), _0x6920ae(7, _0x179984), _0x6920ae(10, _0x5b13a6)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0x161a97), {
        e: {
          f: _0x5085ea
        }
      }).exports.w;
    }
    function _0x420b41() {
      return _0xeb0667.unityInstance && _0xeb0667.unityInstance.Module || _0xeb0667.Module || null;
    }
    function _0x94ba7a() {
      try {
        var _0x2a1228 = _0x420b41();
        if (!_0x2a1228) {
          return 0;
        }
        var _0x4e6772 = [_0x2a1228.asm && _0x2a1228.asm.Kk, _0x2a1228.asm && _0x2a1228.asm.il, _0x2a1228.wasmMemory, _0x2a1228.HEAPU8];
        for (var _0x52c203 = 0; _0x52c203 < _0x4e6772.length; _0x52c203++) {
          var _0x21881e = _0x4e6772[_0x52c203];
          if (_0x21881e && _0x21881e.buffer && !_0x21881e.buffer.detached && typeof _0x21881e.buffer.byteLength === "number" && _0x21881e.buffer.byteLength > 0) {
            return _0x21881e.buffer.byteLength;
          }
        }
      } catch (_0x3a42aa) {}
      return 0;
    }
    var _0x1d6572 = {
      56590: {
        p: ["i32", "i32", "i32"],
        r: ["i32"],
        kind: "identity",
        sibling: 56591,
        note: "trivial 1-param overload (returns this); rich nav logic live at 56591"
      },
      62428: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 38928,
        note: "trivial 0-param ctor; 2-param PlayerData copy ctor live at 38928"
      },
      62041: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 62038,
        note: "trivial 0-param ctor; rich ctors live at 62038/62039"
      },
      62052: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 62049,
        note: "trivial 0-param ctor; rich ctors live at 62049/62050/62051"
      },
      55802: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 55803,
        note: "trivial 0-param ctor; 5-field copy ctor live at 55803"
      },
      53487: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 0,
        note: "GCManager::Awake: set_GCMode(0) has no WebGL binding (Boehm GC); stays no-op"
      },
      53488: {
        p: ["i32", "i32"],
        r: [],
        kind: "empty",
        sibling: 0,
        note: "GCManager::OnDestroy: set_GCMode(1) has no WebGL binding; stays no-op"
      }
    };
    var _0x4929c4 = [56591, 38928, 62038, 62039, 62049, 62050, 62051, 55803];
    var _0x3e317d = Object.keys(_0x1d6572);
    var _0x1b27e0 = null;
    var _0x40cdcb = {};
    var _0x43b8a7 = {};
    var _0xda1f6b = false;
    function _0x6d13ee(_0x33a12e, _0x41492d, _0x384da4) {
      var _0xc66b9c = [];
      var _0x490a64 = [];
      try {
        for (var _0x446a27 = 0; _0x446a27 < _0x3e317d.length; _0x446a27++) {
          var _0x4e408c = _0x3e317d[_0x446a27];
          var _0x5aca5f = Number(_0x4e408c);
          var _0x27acd5 = _0x33a12e.get(_0x5aca5f);
          if (typeof _0x27acd5 !== "function" || typeof _0x41492d[_0x4e408c] !== "function") {
            throw new Error("missing function at " + _0x5aca5f);
          }
          if (_0x384da4 && _0x27acd5 !== _0x40cdcb[_0x4e408c] && _0x27acd5 !== _0x43b8a7[_0x4e408c]) {
            throw new Error("slot ownership changed at " + _0x5aca5f);
          }
          _0xc66b9c.push({
            slot: _0x5aca5f,
            before: _0x27acd5,
            after: _0x41492d[_0x4e408c]
          });
        }
        for (var _0x1cdac4 = 0; _0x1cdac4 < _0xc66b9c.length; _0x1cdac4++) {
          _0x490a64.push(_0xc66b9c[_0x1cdac4]);
          _0x33a12e.set(_0xc66b9c[_0x1cdac4].slot, _0xc66b9c[_0x1cdac4].after);
          if (_0x33a12e.get(_0xc66b9c[_0x1cdac4].slot) !== _0xc66b9c[_0x1cdac4].after) {
            throw new Error("table.set did not retain " + _0xc66b9c[_0x1cdac4].slot);
          }
        }
        return true;
      } catch (_0xbf323f) {
        _0x15efc0("transaction " + _0xbf323f);
        var _0x59b4fa = true;
        for (var _0x50c267 = _0x490a64.length - 1; _0x50c267 >= 0; _0x50c267--) {
          try {
            _0x33a12e.set(_0x490a64[_0x50c267].slot, _0x490a64[_0x50c267].before);
            if (_0x33a12e.get(_0x490a64[_0x50c267].slot) !== _0x490a64[_0x50c267].before) {
              _0x59b4fa = false;
            }
          } catch (_0x2a6bb0) {
            _0x59b4fa = false;
            _0x15efc0("rollback " + _0x490a64[_0x50c267].slot + ": " + _0x2a6bb0);
          }
        }
        if (!_0x59b4fa) {
          _0x4a981a.rollbackFailed = true;
          _0x4a981a.mode = "rollback-failed";
        }
        return false;
      }
    }
    function _0x33d32c(_0x3ec476) {
      var _0x321647 = [];
      var _0x38d6f2 = [];
      var _0x338da2 = [_0x3ec476, _0x3ec476.asm, _0x3ec476.asmLibraryArg];
      for (var _0x2d05d6 = 0; _0x2d05d6 < _0x338da2.length; _0x2d05d6++) {
        var _0x3c8260 = _0x338da2[_0x2d05d6];
        if (!_0x3c8260) {
          continue;
        }
        var _0xf5dcc;
        try {
          _0xf5dcc = Object.keys(_0x3c8260);
        } catch (_0x3a2278) {
          continue;
        }
        for (var _0x17ed7b = 0; _0x17ed7b < _0xf5dcc.length; _0x17ed7b++) {
          var _0xa8e1ea;
          try {
            _0xa8e1ea = _0x3c8260[_0xf5dcc[_0x17ed7b]];
          } catch (_0x33bf0c) {
            continue;
          }
          if (_0xa8e1ea && typeof _0xa8e1ea.get === "function" && typeof _0xa8e1ea.set === "function" && typeof _0xa8e1ea.length === "number" && _0x321647.indexOf(_0xa8e1ea) < 0) {
            _0x321647.push(_0xa8e1ea);
            _0x38d6f2.push(_0xa8e1ea);
          }
        }
      }
      _0x38d6f2.sort(function (_0x328f9e, _0x50f05a) {
        return _0x50f05a.length - _0x328f9e.length;
      });
      return _0x38d6f2;
    }
    function _0x88d47d(_0x474bc1, _0x25b772, _0x5be8aa) {
      return function () {
        _0x223257("n_" + _0x474bc1);
        var _0x461468 = 0;
        try {
          _0x461468 = (arguments[0] | 0) >>> 0;
        } catch (_0x490b46) {}
        if (!_0x461468) {
          _0x223257("nullThis_" + _0x474bc1);
        } else {
          var _0x4ddf9c = _0x94ba7a();
          if (_0x461468 < 1024 || _0x4ddf9c && _0x461468 >= _0x4ddf9c) {
            _0x223257("oobSkip_" + _0x474bc1);
            if (_0x5be8aa === "identity") {
              return 0;
            } else {
              return undefined;
            }
          }
        }
        try {
          return _0x25b772.apply(null, arguments);
        } catch (_0x5569d1) {
          _0x223257("trap_" + _0x474bc1);
          _0x15efc0("trap " + _0x474bc1);
          if (_0x5be8aa === "identity") {
            return 0;
          } else {
            return undefined;
          }
        }
      };
    }
    function _0xb0a1e3() {
      if (_0x505572 || _0x4a981a.mode === "off" || _0x4a981a.rollbackFailed || _0xda1f6b) {
        return false;
      }
      if (_0x4a981a.installed && _0x1b27e0) {
        if (!_0x6d13ee(_0x1b27e0, _0x43b8a7, true)) {
          return false;
        }
        _0x4a981a.mode = "guarded";
        return true;
      }
      var _0x4aaae5 = _0x420b41();
      if (!_0x4aaae5) {
        return false;
      }
      _0xda1f6b = true;
      try {
        var _0x34e2d6 = _0x33d32c(_0x4aaae5);
        var _0x44b771 = null;
        var _0x138e9a = null;
        for (var _0x2e341c = 0; _0x2e341c < _0x34e2d6.length; _0x2e341c++) {
          var _0x1d97de = _0x34e2d6[_0x2e341c];
          var _0x25c86a = {};
          var _0x1ba684 = true;
          for (var _0x5efeb9 = 0; _0x5efeb9 < _0x3e317d.length; _0x5efeb9++) {
            var _0xb4a343 = _0x3e317d[_0x5efeb9];
            var _0x2f7fbd = Number(_0xb4a343);
            try {
              if (!(_0x2f7fbd < _0x1d97de.length) || typeof _0x1d97de.get(_0x2f7fbd) !== "function") {
                _0x1ba684 = false;
                break;
              }
              _0x25c86a[_0xb4a343] = _0x1d97de.get(_0x2f7fbd);
            } catch (_0x352ae0) {
              _0x1ba684 = false;
              break;
            }
          }
          if (_0x1ba684) {
            _0x44b771 = _0x1d97de;
            _0x138e9a = _0x25c86a;
            break;
          }
        }
        if (!_0x44b771) {
          return false;
        }
        var _0x539cfa = {};
        for (var _0x2c674b = 0; _0x2c674b < _0x3e317d.length; _0x2c674b++) {
          var _0x14d46e = _0x3e317d[_0x2c674b];
          var _0x8a3a99 = _0x1d6572[_0x14d46e];
          _0x539cfa[_0x14d46e] = _0x1bbdf5(_0x88d47d(_0x14d46e, _0x138e9a[_0x14d46e], _0x8a3a99.kind), _0x8a3a99.p, _0x8a3a99.r);
        }
        for (var _0x34b418 = 0; _0x34b418 < _0x3e317d.length; _0x34b418++) {
          if (_0x44b771.get(Number(_0x3e317d[_0x34b418])) !== _0x138e9a[_0x3e317d[_0x34b418]]) {
            _0x15efc0("slot changed during preparation");
            return false;
          }
        }
        if (!_0x6d13ee(_0x44b771, _0x539cfa, false)) {
          return false;
        }
        _0x1b27e0 = _0x44b771;
        _0x40cdcb = _0x138e9a;
        _0x43b8a7 = _0x539cfa;
        for (var _0x3dc3f5 = 0; _0x3dc3f5 < _0x4929c4.length; _0x3dc3f5++) {
          try {
            _0x4a981a.siblings[_0x4929c4[_0x3dc3f5]] = _0x4929c4[_0x3dc3f5] < _0x1b27e0.length && typeof _0x1b27e0.get(_0x4929c4[_0x3dc3f5]) === "function";
          } catch (_0x40cf85) {
            _0x4a981a.siblings[_0x4929c4[_0x3dc3f5]] = false;
            _0x15efc0("sib " + _0x4929c4[_0x3dc3f5]);
          }
        }
        _0x3e317d.forEach(function (_0x5e7619) {
          _0x223257("wrapped_" + _0x5e7619);
        });
        _0x4a981a.installed = true;
        _0x4a981a.mode = "guarded";
        return true;
      } catch (_0x1652ef) {
        _0x15efc0("install " + _0x1652ef);
        return false;
      } finally {
        _0xda1f6b = false;
      }
    }
    _0x4a981a.install = _0xb0a1e3;
    _0x4a981a.diag = function () {
      try {
        return JSON.parse(JSON.stringify({
          version: _0x4a981a.version,
          installed: _0x4a981a.installed,
          counts: _0x4a981a.counts,
          errs: _0x4a981a.errs,
          siblings: _0x4a981a.siblings,
          mode: _0x4a981a.mode,
          rollbackFailed: _0x4a981a.rollbackFailed
        }));
      } catch (_0x59b312) {
        return {
          error: String(_0x59b312).slice(0, 160)
        };
      }
    };
    _0x4a981a.release = function () {
      if (!_0x1b27e0 || !_0x4a981a.installed || _0x4a981a.rollbackFailed || _0xda1f6b) {
        return false;
      }
      if (!_0x6d13ee(_0x1b27e0, _0x40cdcb, true)) {
        return false;
      }
      _0x4a981a.mode = "released";
      return true;
    };
    _0x4a981a.restore = function () {
      if (_0x505572 || !_0x1b27e0 || !_0x4a981a.installed || _0x4a981a.rollbackFailed || _0xda1f6b) {
        return false;
      }
      if (!_0x6d13ee(_0x1b27e0, _0x43b8a7, true)) {
        return false;
      }
      _0x4a981a.mode = "guarded";
      return true;
    };
    if (_0x505572) {
      _0x4a981a.mode = "off";
      return;
    }
    if (typeof window === "undefined") {
      try {
        _0xb0a1e3();
      } catch (_0x478b97) {
        _0x15efc0("install " + _0x478b97);
      }
      return;
    }
    var _0x2b40e8 = 0;
    var _0x2d6cea = setInterval(function () {
      _0x2b40e8++;
      try {
        if (_0x4a981a.rollbackFailed || _0x505572) {
          clearInterval(_0x2d6cea);
          return;
        }
        if (_0xb0a1e3()) {
          clearInterval(_0x2d6cea);
        } else if (_0x2b40e8 > 600) {
          clearInterval(_0x2d6cea);
          _0x4a981a.mode = "failed";
          _0x15efc0("table never appeared or installation did not complete");
        }
      } catch (_0xa89dd4) {
        _0x15efc0("install " + _0xa89dd4);
        if (_0x2b40e8 > 600) {
          clearInterval(_0x2d6cea);
          _0x4a981a.mode = "failed";
        }
      }
    }, 500);
  })(typeof window !== "undefined" ? window : globalThis);
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x448ba2) {
  if (_0x448ba2.__ssPm919Loaded || _0x448ba2.__ssRootATk2dAndFsmParityPatch914) {
    return;
  }
  _0x448ba2.__ssPm919Loaded = true;
  (function () {
    (function (_0x5598e2) {
      'use strict';

      if (!_0x5598e2) {
        return;
      }
      var _0x32d341 = "__ssRootATk2dAndFsmParityPatch914";
      if (_0x5598e2[_0x32d341] && _0x5598e2[_0x32d341].installed && _0x5598e2[_0x32d341].hookedCount === 25) {
        return;
      }
      var _0x214d61 = _0x5598e2[_0x32d341] = _0x5598e2.__ssRootATk2dAndFsmParityPatch933 = _0x5598e2.__ssRootATk2dAndFsmParityPatch954 = _0x5598e2[_0x32d341] || {
        patchId: "914-root-a-tk2d-and-fsm-parity-v1",
        version: "954-unified-v4+compat920+gc-roots+transactional",
        installed: false,
        hookedCount: 0,
        completedCoSubscriptions: 0,
        triggeredCoSubscriptions: 0,
        dedupOnly: 0,
        delegateOpErrors: 0,
        delegateOpsMissing: 0,
        staleSwallowed: 0,
        guardFired: 0,
        guardFailOpen: 0,
        a1Calls: 0,
        awakeCalls: 0,
        preprocessCalls: 0,
        initCalls: 0,
        initTemplateCalls: 0,
        templateFsmFixedCount: 0,
        preprocessedResetCount: 0,
        multiWounderFixedCount: 0,
        addEventHandlersTriggeredCount: 0,
        addHandlersObserved: 0,
        hornetRewired: 0,
        hornetAlreadyOk: 0,
        memorySceneFixed: 0,
        memorySceneAlreadyOk: 0,
        memorySceneNeedleMissing: 0,
        compatApplied: 0,
        compatSkippedTargetMissing: 0,
        compatMissingTransition: 0,
        typeErrors: 0,
        hookedSlots: [],
        originals: {},
        notes: [],
        recent: [],
        chainedToPrior: []
      };
      _0x214d61.version = "954-unified-v4+compat920+gc-roots+transactional";
      _0x214d61.installing = false;
      _0x214d61.rollbackFailed = !!_0x214d61.rollbackFailed;
      _0x214d61.guardCoverage = _0x214d61.guardCoverage || {
        "Great Gourmand": {
          rows: 0,
          observed: 0
        },
        "Enclave Caretaker": {
          rows: 0,
          observed: 0
        },
        "Pilgrim Fisher": {
          rows: 0,
          observed: 0
        },
        "Last Conductor": {
          rows: 0,
          observed: 0
        }
      };
      try {
        if (!_0x5598e2.__ssPlayMakerTemplateFloor913) {
          _0x5598e2.__ssPlayMakerTemplateFloor913 = _0x214d61;
        }
      } catch (_0x4a67bb) {}
      try {
        if (!_0x5598e2.__ssPlaymakerTemplateFloorPatch910) {
          _0x5598e2.__ssPlaymakerTemplateFloorPatch910 = _0x214d61;
        }
      } catch (_0x5920b3) {}
      var _0xbe927d = ["__ssPlaymakerTemplateFloorPatch910", "__ssPlayMakerTemplateFloor912", "__ssPlayMakerTemplateFloor913", "__ssFsmWin64Parity911"];
      for (var _0x559388 = 0; _0x559388 < _0xbe927d.length; _0x559388++) {
        var _0xdfbb5a = _0x5598e2[_0xbe927d[_0x559388]];
        if (_0xdfbb5a && _0xdfbb5a !== _0x214d61 && _0xdfbb5a.installed && _0x214d61.chainedToPrior.indexOf(_0xbe927d[_0x559388]) < 0) {
          _0x214d61.chainedToPrior.push(_0xbe927d[_0x559388]);
        }
      }
      function _0x532d8d(_0x37656d) {
        if (_0x214d61.notes.length < 200) {
          _0x214d61.notes.push(String(_0x37656d));
        }
      }
      function _0x22daec(_0x20ce39) {
        _0x214d61.recent.push(_0x20ce39);
        if (_0x214d61.recent.length > 80) {
          _0x214d61.recent.shift();
        }
      }
      var _0x207adb = 30586;
      var _0x363cea = 30298;
      var _0x5d78e5 = [{
        slot: 80923,
        spriteOff: 60,
        preGetSprite: 80921
      }, {
        slot: 80932,
        spriteOff: 64,
        preGetSprite: 80930
      }, {
        slot: 80941,
        spriteOff: 68,
        preGetSprite: 80939
      }, {
        slot: 80954,
        spriteOff: 68,
        preGetSprite: 80952
      }, {
        slot: 81187,
        spriteOff: 60,
        preGetSprite: 81185
      }, {
        slot: 81195,
        spriteOff: 72,
        preGetSprite: 81193
      }, {
        slot: 81179,
        spriteOff: 56,
        preGetSprite: 81177
      }];
      var _0x3e974b = [[80928, 60, 4, "V1.complete"], [80927, 60, 5, "V1.event"], [80937, 64, 4, "V2.complete"], [80936, 64, 5, "V2.event"], [80946, 68, 4, "V3.complete"], [80945, 68, 5, "V3.event"], [80959, 68, 4, "R.complete"], [80958, 68, 5, "R.event"], [81183, 56, 4, "W1.complete"], [81182, 56, 5, "W1.event"], [81191, 60, 4, "W2.complete"], [81190, 60, 5, "W2.event"], [81199, 72, 4, "W3.complete"], [81198, 72, 5, "W3.event"]];
      var _0x1d8b48 = 91612;
      var _0x104efb = 91613;
      var _0x4f64fd = 91614;
      var _0x8d7a96 = 91615;
      var _0xb2ff62 = 91617;
      var _0x25c8bc = "Memory_Silk_Heart_BellBeast";
      function _0x477c6b(_0x4fcb80) {
        var _0x37f510 = [];
        _0x4fcb80 >>>= 0;
        do {
          var _0x45b608 = _0x4fcb80 & 127;
          _0x4fcb80 >>>= 7;
          if (_0x4fcb80 !== 0) {
            _0x45b608 |= 128;
          }
          _0x37f510.push(_0x45b608);
        } while (_0x4fcb80 !== 0);
        return _0x37f510;
      }
      function _0x487f0e(_0x242f00, _0x1e012d) {
        _0x242f00.push(_0x1e012d.length);
        for (var _0x63f6c6 = 0; _0x63f6c6 < _0x1e012d.length; _0x63f6c6++) {
          _0x242f00.push(_0x1e012d.charCodeAt(_0x63f6c6) & 255);
        }
      }
      function _0x20fc96(_0x382bfb) {
        var _0x51835c = {
          2: 0,
          4: 1,
          5: 2
        };
        var _0x4fab23 = [3, 96, 2, 127, 127, 0, 96, 4, 127, 127, 127, 127, 0, 96, 5, 127, 127, 127, 127, 127, 0];
        var _0x193f19 = _0x477c6b(_0x382bfb.length);
        var _0x1c6421 = {};
        for (var _0x4f7e86 = 0; _0x4f7e86 < _0x382bfb.length; _0x4f7e86++) {
          var _0x40eda8 = "f" + _0x4f7e86;
          _0x193f19.push(1, 101);
          _0x487f0e(_0x193f19, _0x40eda8);
          _0x193f19.push(0, _0x51835c[_0x382bfb[_0x4f7e86].arity]);
          _0x1c6421[_0x40eda8] = _0x382bfb[_0x4f7e86].js;
        }
        var _0x4c5b03 = _0x477c6b(_0x382bfb.length);
        for (var _0x444d16 = 0; _0x444d16 < _0x382bfb.length; _0x444d16++) {
          _0x4c5b03.push(_0x51835c[_0x382bfb[_0x444d16].arity]);
        }
        var _0x1bcb90 = _0x477c6b(_0x382bfb.length);
        for (var _0x5e5cc5 = 0; _0x5e5cc5 < _0x382bfb.length; _0x5e5cc5++) {
          _0x487f0e(_0x1bcb90, "w" + _0x5e5cc5);
          _0x1bcb90.push(0);
          _0x1bcb90 = _0x1bcb90.concat(_0x477c6b(_0x382bfb.length + _0x5e5cc5));
        }
        var _0xdbeac1 = _0x477c6b(_0x382bfb.length);
        for (var _0x119703 = 0; _0x119703 < _0x382bfb.length; _0x119703++) {
          var _0x5e09f1 = [0];
          for (var _0x215843 = 0; _0x215843 < _0x382bfb[_0x119703].arity; _0x215843++) {
            _0x5e09f1.push(32, _0x215843);
          }
          _0x5e09f1 = _0x5e09f1.concat([16], _0x477c6b(_0x119703), [11]);
          _0xdbeac1 = _0xdbeac1.concat(_0x477c6b(_0x5e09f1.length), _0x5e09f1);
        }
        function _0x150a80(_0x1680c8, _0x3f72d3) {
          return [_0x1680c8].concat(_0x477c6b(_0x3f72d3.length), _0x3f72d3);
        }
        var _0x1c207a = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x150a80(1, _0x4fab23), _0x150a80(2, _0x193f19), _0x150a80(3, _0x4c5b03), _0x150a80(7, _0x1bcb90), _0x150a80(10, _0xdbeac1)));
        var _0x145cbd = new WebAssembly.Instance(new WebAssembly.Module(_0x1c207a), {
          e: _0x1c6421
        });
        return _0x382bfb.map(function (_0x5c4da8, _0x430b2d) {
          return _0x145cbd.exports["w" + _0x430b2d];
        });
      }
      function _0x362e74(_0x216417, _0x73df2b) {
        if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
          try {
            var _0x6bc9ba = [];
            for (var _0xa01d4c = 0; _0xa01d4c < _0x73df2b; _0xa01d4c++) {
              _0x6bc9ba.push("i32");
            }
            return new WebAssembly.Function({
              parameters: _0x6bc9ba,
              results: []
            }, _0x216417);
          } catch (_0x203729) {}
        }
        return _0x20fc96([{
          arity: _0x73df2b,
          js: _0x216417
        }])[0];
      }
      function _0x4a10bd() {
        return _0x5598e2.unityInstance && _0x5598e2.unityInstance.Module || _0x5598e2.Module || null;
      }
      var _0x22ecdc = null;
      var _0x310b96 = null;
      var _0x502ddb = null;
      var _0x566184 = null;
      function _0x50aa4e() {
        var _0x3f8d21 = null;
        try {
          var _0x31e3f5 = _0x4a10bd();
          if (_0x31e3f5) {
            var _0x50fd49 = [_0x31e3f5.asm && _0x31e3f5.asm.Kk, _0x31e3f5.asm && _0x31e3f5.asm.il, _0x31e3f5.wasmMemory, _0x31e3f5.HEAPU8];
            for (var _0x1ec308 = 0; _0x1ec308 < _0x50fd49.length; _0x1ec308++) {
              var _0x2fb0e4 = _0x50fd49[_0x1ec308];
              if (_0x2fb0e4 && _0x2fb0e4.buffer && !_0x2fb0e4.buffer.detached && _0x2fb0e4.buffer.byteLength > 0) {
                _0x3f8d21 = _0x2fb0e4.buffer;
                break;
              }
            }
          }
        } catch (_0x58e33d) {}
        if (!(_0x3f8d21 instanceof ArrayBuffer) || _0x3f8d21.detached) {
          return null;
        }
        if (_0x22ecdc !== _0x3f8d21) {
          _0x22ecdc = _0x3f8d21;
          _0x310b96 = new Uint8Array(_0x3f8d21);
          _0x502ddb = new Uint16Array(_0x3f8d21);
          _0x566184 = new Uint32Array(_0x3f8d21);
        }
        return {
          buf: _0x3f8d21,
          u8: _0x310b96,
          u16: _0x502ddb,
          u32: _0x566184
        };
      }
      var _0x566d9b = null;
      var _0x316777 = null;
      var _0x42d3bd = null;
      function _0x271369() {
        try {
          var _0xa140dd = _0x4a10bd();
          if (!_0xa140dd) {
            return null;
          }
          if (_0xa140dd.asm && _0xa140dd.asm.kl && typeof _0xa140dd.asm.kl.get === "function") {
            return _0xa140dd.asm.kl;
          }
          if (_0xa140dd.wasmTable && typeof _0xa140dd.wasmTable.get === "function") {
            return _0xa140dd.wasmTable;
          }
        } catch (_0x57bdc1) {}
        return null;
      }
      function _0x4460f4(_0x38d05f, _0x63f4b0, _0x5e01c8) {
        if (!_0x38d05f || !_0x38d05f.buf || _0x38d05f.buf.detached) {
          return false;
        }
        var _0x19a339 = _0x63f4b0 >>> 0;
        var _0x3ba03c = _0x5e01c8 == null ? 16 : _0x5e01c8;
        return _0x19a339 >= 1024 && (_0x19a339 & 3) === 0 && Number.isFinite(_0x3ba03c) && _0x3ba03c >= 0 && _0x19a339 + _0x3ba03c <= _0x38d05f.buf.byteLength;
      }
      function _0x5986ef(_0x37bbe3, _0x4c2a23) {
        if (!_0x37bbe3 || !_0x37bbe3.buf || _0x37bbe3.buf.detached) {
          return 0;
        }
        var _0x2d3a1c = _0x4c2a23 >>> 0;
        if (_0x2d3a1c < 1024 || (_0x2d3a1c & 3) !== 0 || _0x2d3a1c + 4 > _0x37bbe3.buf.byteLength) {
          return 0;
        }
        return _0x37bbe3.u32[_0x2d3a1c >>> 2] >>> 0;
      }
      function _0x12c611(_0x3af5a3, _0x3a9a89, _0xef75ec) {
        _0x3a9a89 >>>= 0;
        if (!_0x4460f4(_0x3af5a3, _0x3a9a89, 12)) {
          return "";
        }
        var _0x1d8b07 = _0x3af5a3.u32[_0x3a9a89 + 8 >>> 2] | 0;
        if (_0x1d8b07 <= 0 || _0x1d8b07 > (_0xef75ec || 96) || !_0x4460f4(_0x3af5a3, _0x3a9a89 + 12, _0x1d8b07 * 2)) {
          return "";
        }
        var _0x5391d9 = "";
        var _0xac8c6 = _0x3a9a89 + 12 >>> 1;
        for (var _0x4dc096 = 0; _0x4dc096 < _0x1d8b07; _0x4dc096++) {
          _0x5391d9 += String.fromCharCode(_0x3af5a3.u16[_0xac8c6 + _0x4dc096]);
        }
        return _0x5391d9;
      }
      function _0x41e0ce(_0x3ac24a, _0x2b7876, _0x7459e6) {
        _0x2b7876 >>>= 0;
        if (!_0x4460f4(_0x3ac24a, _0x2b7876, 16)) {
          return null;
        }
        if (_0x5986ef(_0x3ac24a, _0x2b7876 + 8) !== 0) {
          return null;
        }
        var _0x3723a0 = _0x3ac24a.u32[_0x2b7876 + 12 >>> 2] | 0;
        if (_0x3723a0 < 0 || _0x3723a0 > (_0x7459e6 || 128)) {
          return null;
        }
        if (!_0x4460f4(_0x3ac24a, _0x2b7876, 16 + _0x3723a0 * 4)) {
          return null;
        }
        return {
          n: _0x3723a0,
          base: _0x2b7876 + 16 >>> 0
        };
      }
      function _0x5e1213(_0x587fb4, _0x2551d5) {
        _0x2551d5 >>>= 0;
        if (!_0x4460f4(_0x587fb4, _0x2551d5, 16)) {
          return null;
        }
        var _0x1d7f87 = _0x587fb4.u32[_0x2551d5 + 12 >>> 2] | 0;
        var _0x911791 = _0x5986ef(_0x587fb4, _0x2551d5 + 8);
        var _0x17109c = _0x41e0ce(_0x587fb4, _0x911791, 2048);
        if (!_0x17109c || _0x1d7f87 < 0 || _0x1d7f87 > _0x17109c.n) {
          return null;
        }
        return {
          size: _0x1d7f87,
          items: _0x911791
        };
      }
      function _0x1af756(_0x12601e, _0x5b87dc, _0x1f398f) {
        return _0x12c611(_0x12601e, _0x5986ef(_0x12601e, _0x5b87dc.items + 16 + _0x1f398f * 4), 64);
      }
      function _0x2353fb(_0x27e4f1, _0x3b5c60, _0xd9d03a, _0x4826f5, _0x5db15a) {
        _0x27e4f1 >>>= 0;
        _0xd9d03a >>>= 0;
        _0x4826f5 >>>= 0;
        if (!_0xd9d03a || !_0x4826f5 || _0xd9d03a === _0x4826f5) {
          return;
        }
        if (typeof _0x316777 !== "function" || typeof _0x42d3bd !== "function") {
          _0x214d61.delegateOpsMissing++;
          return;
        }
        var _0x34ff14 = _0x50aa4e();
        if (!_0x4460f4(_0x34ff14, _0x27e4f1, 68) || _0x5986ef(_0x34ff14, _0x27e4f1 + _0x3b5c60) !== _0x4826f5) {
          return;
        }
        var _0x556b06;
        try {
          _0x556b06 = _0x316777(_0xd9d03a | 0, _0x4826f5 | 0, 0) >>> 0;
        } catch (_0x5d3875) {
          _0x214d61.delegateOpErrors++;
          return;
        }
        if (!_0x556b06) {
          _0x214d61.dedupOnly++;
          return;
        }
        _0x34ff14 = _0x50aa4e();
        if (!_0x4460f4(_0x34ff14, _0x27e4f1, 68) || _0x5986ef(_0x34ff14, _0x27e4f1 + _0x3b5c60) !== _0x4826f5) {
          return;
        }
        var _0x1236fc;
        try {
          _0x1236fc = _0x42d3bd(_0x556b06 | 0, _0x4826f5 | 0, 0) >>> 0;
        } catch (_0x4b4f08) {
          _0x214d61.delegateOpErrors++;
          return;
        }
        if (!_0x1236fc) {
          _0x214d61.delegateOpErrors++;
          return;
        }
        _0x34ff14 = _0x50aa4e();
        if (!_0x4460f4(_0x34ff14, _0x27e4f1, 68)) {
          _0x214d61.delegateOpErrors++;
          return;
        }
        if (_0x5986ef(_0x34ff14, _0x27e4f1 + _0x3b5c60) !== _0x4826f5) {
          return;
        }
        _0x34ff14.u32[_0x27e4f1 + _0x3b5c60 >>> 2] = _0x1236fc;
        if (_0x5db15a === "C") {
          _0x214d61.completedCoSubscriptions++;
        } else {
          _0x214d61.triggeredCoSubscriptions++;
        }
      }
      function _0xa4fa4a(_0x110fe9, _0x3e1710, _0x5e0b34) {
        return function (_0x89f669, _0x3d9a40) {
          _0x214d61.a1Calls = (_0x214d61.a1Calls || 0) + 1;
          _0x89f669 >>>= 0;
          var _0x1fe45a = _0x50aa4e();
          var _0x4ad70a = 0;
          var _0xcf4f6b = 0;
          var _0x1c9c5f = 0;
          try {
            if (_0x5e0b34 && _0x566d9b) {
              try {
                var _0x5354a5 = _0x566d9b.get(_0x5e0b34);
                if (typeof _0x5354a5 === "function") {
                  _0x5354a5(_0x89f669, 0);
                }
              } catch (_0x30604d) {}
              _0x1fe45a = _0x50aa4e();
            }
            if (_0x4460f4(_0x1fe45a, _0x89f669, _0x3e1710 + 4)) {
              var _0x91693c = _0x5986ef(_0x1fe45a, _0x89f669 + _0x3e1710);
              if (_0x91693c && _0x4460f4(_0x1fe45a, _0x91693c, 68)) {
                _0x4ad70a = _0x91693c;
                _0xcf4f6b = _0x5986ef(_0x1fe45a, _0x91693c + 52);
                _0x1c9c5f = _0x5986ef(_0x1fe45a, _0x91693c + 56);
              }
            }
          } catch (_0x2ab508) {
            _0x4ad70a = 0;
          }
          var _0xee7fef = _0x4a10bd();
          var _0x5c5447 = _0xee7fef && _0xee7fef.asm;
          var _0x3d81c6 = !!_0x5c5447 && typeof _0x5c5447.dl === "function" && typeof _0x5c5447.fl === "function" && typeof _0x5c5447.el === "function";
          var _0x16d725 = false;
          var _0x4d0c06 = 0;
          var _0xfa79d9 = true;
          try {
            if (_0x3d81c6 && (_0xcf4f6b || _0x1c9c5f)) {
              try {
                _0x4d0c06 = _0x5c5447.dl() >>> 0;
                _0x16d725 = true;
                var _0x12cbe1 = _0x5c5447.fl(16) >>> 0;
                _0x1fe45a = _0x50aa4e();
                if (!_0x4460f4(_0x1fe45a, _0x12cbe1, 16)) {
                  throw new Error("invalid delegate root spill");
                }
                _0x1fe45a.u32[_0x12cbe1 >>> 2] = _0xcf4f6b;
                _0x1fe45a.u32[_0x12cbe1 + 4 >>> 2] = _0x1c9c5f;
                _0x1fe45a.u32[_0x12cbe1 + 8 >>> 2] = _0x4ad70a;
                _0x1fe45a.u32[_0x12cbe1 + 12 >>> 2] = _0x89f669;
              } catch (_0x129416) {
                _0x214d61.delegateOpErrors++;
                _0xfa79d9 = false;
                _0x532d8d("A1 root spill failed: " + String(_0x129416 && _0x129416.message || _0x129416));
                if (_0x16d725) {
                  _0x5c5447.el(_0x4d0c06);
                  _0x16d725 = false;
                }
              }
            } else if (_0xcf4f6b || _0x1c9c5f) {
              _0xfa79d9 = false;
            }
            _0x110fe9(_0x89f669, _0x3d9a40);
            if (!_0x4ad70a || !_0xfa79d9) {
              return;
            }
            try {
              _0x1fe45a = _0x50aa4e();
              if (!_0x4460f4(_0x1fe45a, _0x89f669, _0x3e1710 + 4) || !_0x4460f4(_0x1fe45a, _0x4ad70a, 68) || _0x5986ef(_0x1fe45a, _0x89f669 + _0x3e1710) !== _0x4ad70a) {
                return;
              }
              _0x2353fb(_0x4ad70a, 52, _0xcf4f6b, _0x5986ef(_0x1fe45a, _0x4ad70a + 52), "C");
              _0x1fe45a = _0x50aa4e();
              if (!_0x4460f4(_0x1fe45a, _0x89f669, _0x3e1710 + 4) || !_0x4460f4(_0x1fe45a, _0x4ad70a, 68) || _0x5986ef(_0x1fe45a, _0x89f669 + _0x3e1710) !== _0x4ad70a) {
                return;
              }
              _0x2353fb(_0x4ad70a, 56, _0x1c9c5f, _0x5986ef(_0x1fe45a, _0x4ad70a + 56), "T");
            } catch (_0x41852c) {
              _0x532d8d("A1 combine failed: " + String(_0x41852c && _0x41852c.message || _0x41852c));
            }
          } finally {
            if (_0x16d725) {
              try {
                _0x5c5447.el(_0x4d0c06);
              } catch (_0x50b479) {
                _0x214d61.delegateOpErrors++;
                _0x532d8d("A1 stack restore failed: " + String(_0x50b479 && _0x50b479.message || _0x50b479));
              }
            }
          }
        };
      }
      function _0x1b9db5(_0x1f7fc1) {
        var _0x4dea48 = _0x50aa4e();
        try {
          if (_0x4460f4(_0x4dea48, _0x1f7fc1, 32)) {
            var _0x3a0e39 = _0x5986ef(_0x4dea48, _0x1f7fc1 + 24);
            var _0x1b66b2 = _0x5986ef(_0x4dea48, _0x1f7fc1 + 28);
            if (_0x1b66b2 && _0x4460f4(_0x4dea48, _0x1b66b2, 168)) {
              var _0x232bd4 = _0x5986ef(_0x4dea48, _0x1b66b2 + 164);
              if (_0x3a0e39 !== 0 && _0x232bd4 !== _0x3a0e39) {
                _0x214d61.staleSwallowed++;
                return true;
              }
              _0x214d61.guardFired++;
            } else {
              _0x214d61.guardFailOpen++;
            }
          } else {
            _0x214d61.guardFailOpen++;
          }
        } catch (_0x3846a3) {
          _0x214d61.guardFailOpen++;
        }
        return false;
      }
      function _0x33d8bb(_0x1627a4) {
        return function (_0x644f91, _0x6095a8, _0x25f360, _0x3ee00e) {
          _0x644f91 >>>= 0;
          if (_0x1b9db5(_0x644f91)) {
            return;
          }
          _0x1627a4(_0x644f91, _0x6095a8, _0x25f360, _0x3ee00e);
        };
      }
      function _0x32204e(_0xa37934) {
        return function (_0x40f3d1, _0x19cef1, _0x13d274, _0x3750f4, _0x433e23) {
          _0x40f3d1 >>>= 0;
          if (_0x1b9db5(_0x40f3d1)) {
            return;
          }
          _0xa37934(_0x40f3d1, _0x19cef1, _0x13d274, _0x3750f4, _0x433e23);
        };
      }
      function _0x5c5107(_0x18bd60, _0x206d74, _0xf80fda) {
        _0x206d74 >>>= 0;
        var _0x5328e7 = _0x41e0ce(_0x18bd60, _0x5986ef(_0x18bd60, _0x206d74 + 36), 512);
        if (!_0x5328e7) {
          return 0;
        }
        for (var _0x44336b = 0; _0x44336b < _0x5328e7.n; _0x44336b++) {
          var _0x288a7a = _0x5986ef(_0x18bd60, _0x5328e7.base + _0x44336b * 4);
          if (!_0x4460f4(_0x18bd60, _0x288a7a, 84)) {
            continue;
          }
          if (_0x12c611(_0x18bd60, _0x5986ef(_0x18bd60, _0x288a7a + 40), 96) === _0xf80fda) {
            return _0x288a7a;
          }
        }
        return 0;
      }
      function _0x4adc9d(_0x20453c, _0x2d714d, _0x1527f0, _0x658585, _0x3c73ce) {
        _0x2d714d >>>= 0;
        _0x658585 >>>= 0;
        _0x3c73ce >>>= 0;
        var _0x220df0 = {};
        if (!_0x4460f4(_0x20453c, _0x2d714d, 96)) {
          return [];
        }
        var _0x4bfe69 = _0x41e0ce(_0x20453c, _0x5986ef(_0x20453c, _0x2d714d + 36), 512);
        if (!_0x4bfe69 || _0x4bfe69.n <= 0) {
          return [];
        }
        for (var _0x542b4b = 0; _0x542b4b < _0x4bfe69.n; _0x542b4b++) {
          var _0xf378ef = _0x5986ef(_0x20453c, _0x4bfe69.base + _0x542b4b * 4);
          if (!_0x4460f4(_0x20453c, _0xf378ef, 84)) {
            continue;
          }
          var _0x3391a7 = _0x5986ef(_0x20453c, _0xf378ef + 80);
          if (!_0x4460f4(_0x20453c, _0x3391a7, 128)) {
            continue;
          }
          var _0x1aed36 = _0x5e1213(_0x20453c, _0x5986ef(_0x20453c, _0x3391a7 + 8));
          if (_0x1aed36) {
            for (var _0x2c1d11 = 0; _0x2c1d11 < Math.min(_0x1aed36.size, 512); _0x2c1d11++) {
              var _0x53c09d = _0x1af756(_0x20453c, _0x1aed36, _0x2c1d11);
              if (!_0x53c09d) {
                continue;
              }
              if (_0x53c09d.indexOf("Collision2d") >= 0 || _0x53c09d.indexOf("CollisionStay2d") >= 0) {
                _0x220df0.collision = 1;
              } else if (_0x53c09d.indexOf("Trigger2d") >= 0) {
                _0x220df0.trigger = 1;
              } else if (_0x53c09d === "FixedUpdate" || _0x53c09d.indexOf("MovePosition2d") >= 0 || _0x53c09d.indexOf("SetVelocity2d") >= 0 || _0x53c09d.indexOf("Tween") >= 0 || _0x53c09d.indexOf("iTween") >= 0) {
                _0x220df0.fixedupdate = 1;
              }
            }
          }
          if (_0x12c611(_0x20453c, _0x5986ef(_0x20453c, _0xf378ef + 40), 64) === "Idle") {
            var _0x555560 = _0x5e1213(_0x20453c, _0x5986ef(_0x20453c, _0x3391a7 + 120));
            if (_0x555560 && _0x555560.size >= 3) {
              var _0x207eb4 = _0x1af756(_0x20453c, _0x555560, 0);
              var _0x578134 = _0x1af756(_0x20453c, _0x555560, 1);
              var _0x47548b = _0x1af756(_0x20453c, _0x555560, 2);
              if (_0x207eb4 === "HIT" && _0x578134 === "COLLIDE" && _0x47548b === "HIT") {
                var _0x3fd59f = _0x5986ef(_0x20453c, _0x555560.items + 20);
                if (_0x3fd59f !== 0) {
                  _0x20453c.u32[_0x555560.items + 24 >>> 2] = _0x3fd59f;
                  _0x214d61.multiWounderFixedCount++;
                  _0x22daec({
                    at: Date.now(),
                    tag: _0x1527f0,
                    part: "B",
                    fsm: _0x12c611(_0x20453c, _0x5986ef(_0x20453c, _0x2d714d + 28), 64) || "?",
                    thisPtr: "0x" + _0x658585.toString(16),
                    templateBacked: _0x3c73ce !== 0,
                    fixed: "multiwounder-HIT->COLLIDE"
                  });
                }
              }
            }
          }
        }
        var _0x52aac1 = [];
        if (_0x220df0.collision) {
          _0x52aac1.push("collision");
        }
        if (_0x220df0.trigger) {
          _0x52aac1.push("trigger");
        }
        if (_0x220df0.fixedupdate) {
          _0x52aac1.push("fixedupdate");
        }
        return _0x52aac1;
      }
      function _0x48a137(_0x22a53c, _0x5c7273) {
        _0x22a53c >>>= 0;
        var _0x308587 = _0x50aa4e();
        if (!_0x4460f4(_0x308587, _0x22a53c, 36)) {
          return;
        }
        var _0xf3add0 = _0x5986ef(_0x308587, _0x22a53c + 16);
        var _0x4e253e = _0x5986ef(_0x308587, _0x22a53c + 20);
        var _0x47ebd0 = _0x308587.u8[_0x22a53c + 24] | 0;
        var _0x59b74b = _0x4e253e !== 0;
        var _0x2f83ce = _0x4460f4(_0x308587, _0xf3add0, 96) && (_0x308587.u8[_0xf3add0 + 89] | 0) === 0;
        var _0x47810a = _0x4460f4(_0x308587, _0xf3add0, 96) ? _0x4adc9d(_0x308587, _0xf3add0, _0x5c7273 + ":pre", _0x22a53c, _0x4e253e) : [];
        var _0x1c08c0 = false;
        if (_0x59b74b || _0x2f83ce) {
          _0x308587.u8[_0x22a53c + 24] = 0;
          _0x1c08c0 = true;
          _0x214d61.templateFsmFixedCount++;
        }
        if (_0x47ebd0 === 1 && _0x47810a.length > 0 && _0x4460f4(_0x308587, _0xf3add0, 96)) {
          _0x308587.u8[_0xf3add0 + 89] = 0;
          _0x308587.u8[_0x22a53c + 24] = 0;
          _0x214d61.preprocessedResetCount++;
          _0x1c08c0 = true;
        }
        if (_0x1c08c0) {
          _0x214d61.addEventHandlersTriggeredCount++;
          _0x22daec({
            at: Date.now(),
            tag: _0x5c7273,
            part: "B",
            fsm: _0x4460f4(_0x308587, _0xf3add0, 96) ? _0x12c611(_0x308587, _0x5986ef(_0x308587, _0xf3add0 + 28), 64) || "?" : "?",
            thisPtr: "0x" + _0x22a53c.toString(16),
            templateBacked: _0x59b74b,
            fixed: "ehca-cleared",
            kinds: _0x47810a
          });
        }
      }
      function _0x6891b3(_0x22cd9d, _0x3c78b6) {
        _0x22cd9d >>>= 0;
        var _0x60a97c = _0x50aa4e();
        if (!_0x4460f4(_0x60a97c, _0x22cd9d, 36)) {
          return;
        }
        var _0x5f2f8e = _0x5986ef(_0x60a97c, _0x22cd9d + 16);
        var _0x54f65b = _0x5986ef(_0x60a97c, _0x22cd9d + 20);
        if (_0x4460f4(_0x60a97c, _0x5f2f8e, 96)) {
          _0x4adc9d(_0x60a97c, _0x5f2f8e, _0x3c78b6 + ":post", _0x22cd9d, _0x54f65b);
        }
      }
      function _0x5bd996(_0x2793af, _0x4f9986, _0x26437d, _0x519978, _0xe4790d) {
        if (_0x26437d !== "Control") {
          return;
        }
        var _0xf8f339 = _0x5c5107(_0x2793af, _0x4f9986, "Attack Antic");
        if (!_0xf8f339) {
          return;
        }
        var _0x23094e = _0x5c5107(_0x2793af, _0x4f9986, "Wound");
        var _0x3cade5 = _0x41e0ce(_0x2793af, _0x5986ef(_0x2793af, _0xf8f339 + 72), 64);
        if (!_0x3cade5) {
          return;
        }
        for (var _0x1c2719 = 0; _0x1c2719 < _0x3cade5.n; _0x1c2719++) {
          var _0x57fc71 = _0x5986ef(_0x2793af, _0x3cade5.base + _0x1c2719 * 4);
          if (!_0x4460f4(_0x2793af, _0x57fc71, 24)) {
            continue;
          }
          var _0xa42cb3 = _0x5986ef(_0x2793af, _0x57fc71 + 8);
          var _0x18043b = _0x4460f4(_0x2793af, _0xa42cb3, 12) ? _0x12c611(_0x2793af, _0x5986ef(_0x2793af, _0xa42cb3 + 8), 48) : "";
          if (_0x18043b !== "NEXT") {
            continue;
          }
          var _0x2179e2 = _0x12c611(_0x2793af, _0x5986ef(_0x2793af, _0x57fc71 + 12), 96);
          if (_0x2179e2 === "Wound") {
            if (_0x23094e && _0x5986ef(_0x2793af, _0x57fc71 + 20) !== _0x23094e) {
              _0x2793af.u32[_0x57fc71 + 20 >>> 2] = _0x23094e;
              _0x214d61.hornetRewired++;
              _0x22daec({
                at: Date.now(),
                tag: "hornet",
                part: "C",
                phase: _0x519978,
                fsm: _0x26437d,
                thisPtr: "0x" + (_0xe4790d >>> 0).toString(16),
                fixed: "Attack Antic -NEXT-> toFsmState => Wound (ptr-only)"
              });
            } else {
              _0x214d61.hornetAlreadyOk++;
            }
            continue;
          }
          if (_0x2179e2 !== "Start Attack" || !_0x23094e) {
            continue;
          }
          _0x2793af.u32[_0x57fc71 + 12 >>> 2] = _0x5986ef(_0x2793af, _0x23094e + 40);
          _0x2793af.u32[_0x57fc71 + 20 >>> 2] = _0x23094e;
          _0x214d61.hornetRewired++;
          _0x22daec({
            at: Date.now(),
            tag: "hornet",
            part: "C",
            phase: _0x519978,
            fsm: _0x26437d,
            thisPtr: "0x" + (_0xe4790d >>> 0).toString(16),
            fixed: "Attack Antic -NEXT-> Start Attack => Wound"
          });
        }
      }
      function _0x5b7952(_0x24daca, _0x19e7b5, _0x54e258) {
        var _0x395326 = _0x41e0ce(_0x24daca, _0x5986ef(_0x24daca, _0x19e7b5 + 36), 512);
        if (_0x395326) {
          for (var _0x2d6443 = 0; _0x2d6443 < _0x395326.n; _0x2d6443++) {
            var _0x1a9e25 = _0x5986ef(_0x24daca, _0x395326.base + _0x2d6443 * 4);
            if (!_0x4460f4(_0x24daca, _0x1a9e25, 84)) {
              continue;
            }
            var _0x527d76 = _0x5986ef(_0x24daca, _0x1a9e25 + 40);
            if (_0x12c611(_0x24daca, _0x527d76, 96) === _0x54e258) {
              return _0x527d76;
            }
            var _0x563803 = _0x5986ef(_0x24daca, _0x1a9e25 + 80);
            if (_0x4460f4(_0x24daca, _0x563803, 128)) {
              var _0x1ee659 = _0x5e1213(_0x24daca, _0x5986ef(_0x24daca, _0x563803 + 120));
              if (_0x1ee659) {
                for (var _0x4145fa = 0; _0x4145fa < Math.min(_0x1ee659.size, 512); _0x4145fa++) {
                  var _0xc7d78b = _0x5986ef(_0x24daca, _0x1ee659.items + 16 + _0x4145fa * 4);
                  if (_0x12c611(_0x24daca, _0xc7d78b, 96) === _0x54e258) {
                    return _0xc7d78b;
                  }
                }
              }
            }
          }
        }
        var _0xdf3034 = _0x41e0ce(_0x24daca, _0x5986ef(_0x24daca, _0x19e7b5 + 40), 128);
        if (_0xdf3034) {
          for (var _0x4b6afa = 0; _0x4b6afa < _0xdf3034.n; _0x4b6afa++) {
            var _0xff8203 = _0x5986ef(_0x24daca, _0xdf3034.base + _0x4b6afa * 4);
            if (!_0x4460f4(_0x24daca, _0xff8203, 12)) {
              continue;
            }
            var _0x33cbc0 = _0x5986ef(_0x24daca, _0xff8203 + 8);
            if (_0x12c611(_0x24daca, _0x33cbc0, 96) === _0x54e258) {
              return _0x33cbc0;
            }
          }
        }
        return 0;
      }
      function _0x871e30(_0x31fc7b, _0x3b7d50) {
        _0x3b7d50 >>>= 0;
        if (!_0x4460f4(_0x31fc7b, _0x3b7d50, 40)) {
          return null;
        }
        var _0x3616cf = _0x5986ef(_0x31fc7b, _0x3b7d50 + 32);
        var _0x5dbcec = _0x41e0ce(_0x31fc7b, _0x3616cf, 128);
        if (_0x5dbcec) {
          return _0x5dbcec;
        }
        if (!_0x4460f4(_0x31fc7b, _0x3616cf, 16)) {
          return null;
        }
        var _0x2f791d = _0x31fc7b.u32[_0x3616cf + 12 >>> 2] | 0;
        var _0x12e419 = _0x41e0ce(_0x31fc7b, _0x5986ef(_0x31fc7b, _0x3616cf + 8), 256);
        if (_0x12e419 && _0x2f791d >= 0 && _0x2f791d <= _0x12e419.n) {
          return {
            n: _0x2f791d,
            base: _0x12e419.base
          };
        }
        return null;
      }
      function _0x5a4750(_0x45c1a2, _0x29079c, _0x4a87f2) {
        var _0x365726 = _0x871e30(_0x45c1a2, _0x5986ef(_0x45c1a2, _0x29079c + 48));
        if (!_0x365726) {
          return;
        }
        for (var _0x310af4 = 0; _0x310af4 < _0x365726.n; _0x310af4++) {
          var _0x4756ef = _0x5986ef(_0x45c1a2, _0x365726.base + _0x310af4 * 4);
          if (!_0x4460f4(_0x45c1a2, _0x4756ef, 32)) {
            continue;
          }
          if (_0x12c611(_0x45c1a2, _0x5986ef(_0x45c1a2, _0x4756ef + 12), 64) !== "Memory Scene") {
            continue;
          }
          if (_0x12c611(_0x45c1a2, _0x5986ef(_0x45c1a2, _0x4756ef + 28), 96) !== "") {
            _0x214d61.memorySceneAlreadyOk++;
            continue;
          }
          var _0x565e63 = 0;
          var _0x280fa6 = _0x5986ef(_0x45c1a2, _0x4756ef + 24);
          var _0xa96f26 = _0x12c611(_0x45c1a2, _0x280fa6, 96);
          if (_0xa96f26.indexOf("Memory_") === 0) {
            _0x565e63 = _0x280fa6;
          } else {
            _0x565e63 = _0x5b7952(_0x45c1a2, _0x29079c, _0x25c8bc);
          }
          if (!_0x565e63) {
            _0x214d61.memorySceneNeedleMissing++;
            continue;
          }
          var _0x49465c = _0x12c611(_0x45c1a2, _0x565e63, 96) || _0x25c8bc;
          _0x45c1a2.u32[_0x4756ef + 28 >>> 2] = _0x565e63;
          if (_0x5986ef(_0x45c1a2, _0x4756ef + 24) === 0) {
            _0x45c1a2.u32[_0x4756ef + 24 >>> 2] = _0x565e63;
          }
          _0x214d61.memorySceneFixed++;
          _0x22daec({
            at: Date.now(),
            tag: "memory-scene",
            part: "C",
            thisPtr: "0x" + (_0x4a87f2 >>> 0).toString(16),
            fixed: "Memory Scene => " + _0x49465c
          });
        }
      }
      var _0x11772e = [["Bench Control", "Rest Burst", "FINISHED", "<NONE>", "Update Map", 98, 88, 44], ["Bench Control", "Current Map Zone", "FINISHED", "Update Map", "Start Rest", 98, 88, 44], ["Bench Control", "Override Map Zone", "FINISHED", "Update Map", "Start Rest", 98, 88, 44], ["Attack", "Hop Up?", "PRAY", "<NONE>", "Pray", 18, 9, 17], ["FSM", "Wait", "ACT 3 COLLECTED", "<NONE>", "Hide Purple Quill", 1, 1, 1]];
      _0x214d61.compatPatterns = _0x11772e;
      _0x214d61.addGuardPattern = function (_0x1a9ea7) {
        if (_0x1a9ea7 && _0x1a9ea7.length >= 5) {
          _0x11772e.push(_0x1a9ea7);
          return _0x11772e.length;
        }
        return -1;
      };
      function _0x4cdf4d(_0x1db44a, _0x46072a, _0x5577af, _0x9e0b46, _0x49d0ec) {
        for (var _0xdea14 = 0; _0xdea14 < _0x11772e.length; _0xdea14++) {
          var _0x4f04ba = _0x11772e[_0xdea14];
          if (_0x4f04ba[0] !== _0x5577af) {
            continue;
          }
          var _0x57a308 = _0x5c5107(_0x1db44a, _0x46072a, _0x4f04ba[1]);
          if (!_0x57a308) {
            continue;
          }
          var _0x33c74a = _0x41e0ce(_0x1db44a, _0x5986ef(_0x1db44a, _0x57a308 + 72), 64);
          if (!_0x33c74a) {
            continue;
          }
          var _0x36f767 = false;
          for (var _0x5e0fa1 = 0; _0x5e0fa1 < _0x33c74a.n; _0x5e0fa1++) {
            var _0x9a73c = _0x5986ef(_0x1db44a, _0x33c74a.base + _0x5e0fa1 * 4);
            if (!_0x4460f4(_0x1db44a, _0x9a73c, 24)) {
              continue;
            }
            var _0x5c053b = _0x5986ef(_0x1db44a, _0x9a73c + 8);
            var _0x4a5dfa = _0x4460f4(_0x1db44a, _0x5c053b, 12) ? _0x12c611(_0x1db44a, _0x5986ef(_0x1db44a, _0x5c053b + 8), 48) : "";
            if (_0x4a5dfa !== _0x4f04ba[2]) {
              continue;
            }
            _0x36f767 = true;
            var _0x587a3f = _0x12c611(_0x1db44a, _0x5986ef(_0x1db44a, _0x9a73c + 12), 96);
            if (_0x587a3f === _0x4f04ba[4]) {
              var _0x53f325 = _0x5c5107(_0x1db44a, _0x46072a, _0x4f04ba[4]);
              if (_0x53f325 && _0x5986ef(_0x1db44a, _0x9a73c + 20) !== _0x53f325) {
                _0x1db44a.u32[_0x9a73c + 20 >>> 2] = _0x53f325;
                _0x214d61.compatApplied++;
                _0x22daec({
                  at: Date.now(),
                  tag: "compat",
                  part: "C",
                  phase: _0x9e0b46,
                  fsm: _0x5577af,
                  state: _0x4f04ba[1],
                  event: _0x4f04ba[2],
                  fixed: "toFsmState => " + _0x4f04ba[4] + " (ptr-only)",
                  thisPtr: "0x" + (_0x49d0ec >>> 0).toString(16)
                });
              }
              continue;
            }
            if (_0x587a3f !== _0x4f04ba[3]) {
              continue;
            }
            var _0x587136 = _0x5c5107(_0x1db44a, _0x46072a, _0x4f04ba[4]);
            if (!_0x587136) {
              _0x214d61.compatSkippedTargetMissing++;
              continue;
            }
            _0x1db44a.u32[_0x9a73c + 12 >>> 2] = _0x5986ef(_0x1db44a, _0x587136 + 40);
            _0x1db44a.u32[_0x9a73c + 20 >>> 2] = _0x587136;
            _0x214d61.compatApplied++;
            _0x22daec({
              at: Date.now(),
              tag: "compat",
              part: "C",
              phase: _0x9e0b46,
              fsm: _0x5577af,
              state: _0x4f04ba[1],
              event: _0x4f04ba[2],
              fixed: _0x4f04ba[3] + " => " + _0x4f04ba[4],
              thisPtr: "0x" + (_0x49d0ec >>> 0).toString(16)
            });
          }
          if (!_0x36f767 && _0x4f04ba[3] === "<NONE>") {
            _0x214d61.compatMissingTransition++;
          }
        }
        for (var _0x1bb5c2 in _0x214d61.guardCoverage) {
          if (_0x5577af && _0x5577af.indexOf(_0x1bb5c2) >= 0) {
            _0x214d61.guardCoverage[_0x1bb5c2].observed++;
          }
        }
      }
      function _0x3e9519(_0x175a43, _0x341708) {
        _0x175a43 >>>= 0;
        var _0x5efc87 = _0x50aa4e();
        if (!_0x4460f4(_0x5efc87, _0x175a43, 36)) {
          return;
        }
        var _0x462560 = _0x5986ef(_0x5efc87, _0x175a43 + 16);
        if (!_0x4460f4(_0x5efc87, _0x462560, 176)) {
          return;
        }
        var _0x25ad4c = _0x12c611(_0x5efc87, _0x5986ef(_0x5efc87, _0x462560 + 28), 64);
        try {
          _0x5bd996(_0x5efc87, _0x462560, _0x25ad4c, _0x341708, _0x175a43);
        } catch (_0x28998a) {}
        try {
          _0x5a4750(_0x5efc87, _0x462560, _0x175a43);
        } catch (_0x3fbae5) {}
        if (_0x341708 === "post") {
          try {
            _0x4cdf4d(_0x5efc87, _0x462560, _0x25ad4c, _0x341708, _0x175a43);
          } catch (_0x25546b) {}
        }
      }
      function _0x23bd98(_0x29546e) {
        var _0x51244b = [];
        function _0x3ab3fc(_0x1e8b98, _0x1769bb, _0x56000e) {
          if (_0x214d61.originals[_0x1e8b98]) {
            return;
          }
          if (typeof _0x29546e.length === "number" && _0x1e8b98 >= _0x29546e.length) {
            _0x532d8d("slot " + _0x1e8b98 + " beyond table length");
            return;
          }
          var _0x5df2f5;
          try {
            _0x5df2f5 = _0x29546e.get(_0x1e8b98);
          } catch (_0x2ab84e) {
            return;
          }
          if (typeof _0x5df2f5 !== "function") {
            return;
          }
          _0x51244b.push({
            slot: _0x1e8b98,
            arity: _0x1769bb,
            orig: _0x5df2f5,
            make: _0x56000e
          });
        }
        _0x3e974b.forEach(function (_0x3c26b2) {
          _0x3ab3fc(_0x3c26b2[0], _0x3c26b2[2], function (_0x4522b) {
            if (_0x3c26b2[2] === 4) {
              return _0x33d8bb(_0x4522b);
            } else {
              return _0x32204e(_0x4522b);
            }
          });
        });
        _0x5d78e5.forEach(function (_0xa31807) {
          _0x3ab3fc(_0xa31807.slot, 2, function (_0x49c4ec) {
            return _0xa4fa4a(_0x49c4ec, _0xa31807.spriteOff, _0xa31807.preGetSprite);
          });
        });
        _0x3ab3fc(_0x1d8b48, 2, function (_0x4183fb) {
          return function (_0xffe930, _0x3763a8) {
            _0x214d61.awakeCalls++;
            try {
              _0x48a137(_0xffe930 >>> 0, "Awake");
            } catch (_0x5887f4) {}
            try {
              _0x3e9519(_0xffe930 >>> 0, "pre");
            } catch (_0x15fcd0) {}
            _0x4183fb(_0xffe930, _0x3763a8);
            try {
              _0x6891b3(_0xffe930 >>> 0, "Awake");
            } catch (_0x45cf1d) {}
            try {
              _0x3e9519(_0xffe930 >>> 0, "post");
            } catch (_0x45db18) {}
          };
        });
        _0x3ab3fc(_0x4f64fd, 2, function (_0x30c9da) {
          return function (_0x35bcf8, _0x57afdb) {
            _0x214d61.initCalls++;
            try {
              _0x48a137(_0x35bcf8 >>> 0, "Init");
            } catch (_0xbd7b06) {}
            try {
              _0x3e9519(_0x35bcf8 >>> 0, "pre");
            } catch (_0x2cbe2f) {}
            _0x30c9da(_0x35bcf8, _0x57afdb);
            try {
              _0x6891b3(_0x35bcf8 >>> 0, "Init");
            } catch (_0x17fcfa) {}
            try {
              _0x3e9519(_0x35bcf8 >>> 0, "post");
            } catch (_0x46a9cd) {}
          };
        });
        _0x3ab3fc(_0x8d7a96, 2, function (_0x29320c) {
          return function (_0x720d5e, _0x37ae41) {
            _0x214d61.initTemplateCalls++;
            _0x29320c(_0x720d5e, _0x37ae41);
            try {
              _0x6891b3(_0x720d5e >>> 0, "InitTemplate");
            } catch (_0x4e13a7) {}
            try {
              _0x3e9519(_0x720d5e >>> 0, "post");
            } catch (_0x336861) {}
          };
        });
        _0x3ab3fc(_0xb2ff62, 2, function (_0x27587b) {
          return function (_0x1ac568, _0x5da249) {
            _0x214d61.addHandlersObserved++;
            _0x27587b(_0x1ac568, _0x5da249);
          };
        });
        return _0x51244b;
      }
      var _0x26d19d = _0x3e974b.map(function (_0x51a072) {
        return _0x51a072[0];
      }).concat(_0x5d78e5.map(function (_0x470261) {
        return _0x470261.slot;
      }), [_0x1d8b48, _0x4f64fd, _0x8d7a96, _0xb2ff62]);
      function _0x4d3649() {
        if (_0x214d61.installing || _0x214d61.rollbackFailed) {
          return false;
        }
        var _0x58bc87 = _0x271369();
        if (!_0x58bc87) {
          return false;
        }
        if (_0x214d61.hookedTable && _0x214d61.hookedTable !== _0x58bc87 && _0x214d61.hookedSlots.length > 0) {
          _0x532d8d("table changed while existing hooks remain owned");
          return false;
        }
        _0x214d61.hookedTable = _0x58bc87;
        _0x566d9b = _0x58bc87;
        if (_0x214d61.installed && _0x214d61.hookedCount === 25) {
          return true;
        }
        try {
          for (var _0x2986d7 = 0; _0x2986d7 < _0x26d19d.length; _0x2986d7++) {
            var _0x167581 = _0x26d19d[_0x2986d7];
            if (typeof _0x58bc87.length === "number" && _0x167581 >= _0x58bc87.length || typeof _0x58bc87.get(_0x167581) !== "function") {
              return false;
            }
          }
        } catch (_0x4a67dc) {
          return false;
        }
        _0x316777 = null;
        _0x42d3bd = null;
        try {
          var _0x2022f5 = _0x58bc87.get(_0x207adb);
          var _0x154e66 = _0x58bc87.get(_0x363cea);
          if (typeof _0x2022f5 === "function") {
            _0x316777 = _0x2022f5;
          }
          if (typeof _0x154e66 === "function") {
            _0x42d3bd = _0x154e66;
          }
        } catch (_0x4bc669) {}
        if (typeof _0x316777 !== "function" || typeof _0x42d3bd !== "function") {
          _0x532d8d("Delegate.Remove/Combine slots unavailable; A1 will fail open");
        }
        _0x214d61.installing = true;
        try {
          var _0x5463a8 = _0x23bd98(_0x58bc87);
          if (_0x5463a8.length + _0x214d61.hookedSlots.length !== 25) {
            return false;
          }
          if (!_0x5463a8.length) {
            _0x214d61.hookedCount = _0x214d61.hookedSlots.length;
            _0x214d61.installed = _0x214d61.hookedCount === 25;
            return _0x214d61.installed;
          }
          var _0x26c2d3 = _0x5463a8.map(function (_0x4862d0) {
            return {
              arity: _0x4862d0.arity,
              js: _0x4862d0.make(_0x4862d0.orig)
            };
          });
          var _0x8e110e;
          var _0x3512aa = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x58bc87 instanceof WebAssembly.Table;
          if (!_0x3512aa) {
            _0x8e110e = _0x26c2d3.map(function (_0x3256cd) {
              return _0x3256cd.js;
            });
          } else {
            try {
              _0x8e110e = _0x20fc96(_0x26c2d3);
              _0x214d61.trampolineBatches = (_0x214d61.trampolineBatches || 0) + 1;
            } catch (_0x33eb47) {
              _0x532d8d("single-module build failed, per-hook fallback: " + String(_0x33eb47 && _0x33eb47.message || _0x33eb47));
              _0x8e110e = _0x26c2d3.map(function (_0x458e2c) {
                try {
                  return _0x362e74(_0x458e2c.js, _0x458e2c.arity);
                } catch (_0x19244a) {
                  return null;
                }
              });
            }
          }
          if (_0x8e110e.some(function (_0x19227b) {
            return typeof _0x19227b !== "function";
          })) {
            _0x214d61.typeErrors++;
            return false;
          }
          var _0x5d82ee = [];
          try {
            for (var _0x443f49 = 0; _0x443f49 < _0x5463a8.length; _0x443f49++) {
              if (_0x58bc87.get(_0x5463a8[_0x443f49].slot) !== _0x5463a8[_0x443f49].orig) {
                throw new Error("slot changed during preparation: " + _0x5463a8[_0x443f49].slot);
              }
            }
            for (var _0x4d2d0f = 0; _0x4d2d0f < _0x5463a8.length; _0x4d2d0f++) {
              try {
                _0x8e110e[_0x4d2d0f].__ss914 = true;
                _0x8e110e[_0x4d2d0f].__ss954 = true;
              } catch (_0x4131b0) {}
              _0x5d82ee.push(_0x4d2d0f);
              _0x58bc87.set(_0x5463a8[_0x4d2d0f].slot, _0x8e110e[_0x4d2d0f]);
              if (_0x58bc87.get(_0x5463a8[_0x4d2d0f].slot) !== _0x8e110e[_0x4d2d0f]) {
                throw new Error("table.set did not retain " + _0x5463a8[_0x4d2d0f].slot);
              }
            }
          } catch (_0x5159b8) {
            _0x214d61.typeErrors++;
            _0x532d8d("hook installation failed: " + String(_0x5159b8 && _0x5159b8.message || _0x5159b8));
            var _0x4f06fb = true;
            for (var _0x9a4695 = _0x5d82ee.length - 1; _0x9a4695 >= 0; _0x9a4695--) {
              var _0x460198 = _0x5d82ee[_0x9a4695];
              try {
                _0x58bc87.set(_0x5463a8[_0x460198].slot, _0x5463a8[_0x460198].orig);
                if (_0x58bc87.get(_0x5463a8[_0x460198].slot) !== _0x5463a8[_0x460198].orig) {
                  _0x4f06fb = false;
                }
              } catch (_0x373391) {
                _0x4f06fb = false;
                _0x532d8d("rollback failed at " + _0x5463a8[_0x460198].slot + ": " + String(_0x373391 && _0x373391.message || _0x373391));
              }
            }
            _0x214d61.rollbackFailed = !_0x4f06fb;
            _0x214d61.installed = false;
            return false;
          }
          for (var _0x1c4f45 = 0; _0x1c4f45 < _0x5463a8.length; _0x1c4f45++) {
            _0x214d61.originals[_0x5463a8[_0x1c4f45].slot] = _0x5463a8[_0x1c4f45].orig;
            if (_0x214d61.hookedSlots.indexOf(_0x5463a8[_0x1c4f45].slot) < 0) {
              _0x214d61.hookedSlots.push(_0x5463a8[_0x1c4f45].slot);
            }
          }
          if (_0x3512aa && !_0x214d61.originals[_0x104efb] && (typeof _0x58bc87.length !== "number" || _0x104efb < _0x58bc87.length)) {
            try {
              var _0x516acb = _0x58bc87.get(_0x104efb);
              if (typeof _0x516acb === "function") {
                var _0x56b4a9 = _0x362e74(function (_0x2e14b2, _0x5d96a3) {
                  _0x214d61.preprocessCalls = (_0x214d61.preprocessCalls || 0) + 1;
                  try {
                    _0x48a137(_0x2e14b2 >>> 0, "Preprocess");
                  } catch (_0x4f8d98) {}
                  try {
                    _0x3e9519(_0x2e14b2 >>> 0, "pre");
                  } catch (_0x1e1c05) {}
                  _0x516acb(_0x2e14b2, _0x5d96a3);
                  try {
                    _0x6891b3(_0x2e14b2 >>> 0, "Preprocess");
                  } catch (_0x5b34c3) {}
                  try {
                    _0x3e9519(_0x2e14b2 >>> 0, "post");
                  } catch (_0x4fec0c) {}
                }, 2);
                _0x58bc87.set(_0x104efb, _0x56b4a9);
                if (_0x58bc87.get(_0x104efb) === _0x56b4a9) {
                  _0x214d61.originals[_0x104efb] = _0x516acb;
                  _0x214d61.preprocessHooked = true;
                }
              }
            } catch (_0x117d15) {
              _0x532d8d("Preprocess 91613 hook failed: " + String(_0x117d15 && _0x117d15.message || _0x117d15));
            }
          }
          _0x214d61.hookedCount = _0x214d61.hookedSlots.length;
          _0x214d61.installed = _0x214d61.hookedCount === 25;
          if (_0x214d61.installed && !_0x214d61.installedAt) {
            _0x214d61.installedAt = new Date().toISOString();
          }
          return _0x214d61.installed;
        } finally {
          _0x214d61.installing = false;
        }
      }
      _0x214d61.hookAll = _0x4d3649;
      _0x214d61.slots = {
        remove: _0x207adb,
        combine: _0x363cea,
        a1: _0x5d78e5.map(function (_0x23919b) {
          return _0x23919b.slot;
        }),
        a2: _0x3e974b.map(function (_0x5eb404) {
          return _0x5eb404[0];
        }),
        awake: _0x1d8b48,
        init: _0x4f64fd,
        initTemplate: _0x8d7a96,
        addHandlers: _0xb2ff62
      };
      try {
        _0x4d3649();
      } catch (_0x469f78) {}
      var _0x254692 = 0;
      var _0x51d4cf = typeof window === "undefined" ? null : setInterval(function () {
        _0x254692++;
        var _0x3a3c9a = false;
        try {
          _0x3a3c9a = _0x4d3649();
        } catch (_0x5ed4ed) {}
        if (_0x3a3c9a || _0x214d61.rollbackFailed || _0x254692 >= 240) {
          try {
            clearInterval(_0x51d4cf);
          } catch (_0xa86f67) {}
          if (_0x3a3c9a) {
            _0x532d8d("hooked after " + _0x254692 + " poll(s)");
          }
        }
      }, 500);
      _0x5598e2.__ssRootATk2dAndFsmParityStatus954 = _0x5598e2.__ssRootATk2dAndFsmParityStatus933 = _0x5598e2.__ssRootATk2dAndFsmParityStatus914 = function () {
        try {
          _0x4d3649();
        } catch (_0x2973d1) {}
        return {
          patchId: _0x214d61.patchId,
          version: _0x214d61.version,
          installed: _0x214d61.installed,
          installedAt: _0x214d61.installedAt,
          hookedCount: _0x214d61.hookedCount,
          hookedSlots: _0x214d61.hookedSlots.slice(),
          chainedToPrior: _0x214d61.chainedToPrior.slice(),
          completedCoSubscriptions: _0x214d61.completedCoSubscriptions,
          triggeredCoSubscriptions: _0x214d61.triggeredCoSubscriptions,
          dedupOnly: _0x214d61.dedupOnly,
          delegateOpErrors: _0x214d61.delegateOpErrors,
          delegateOpsMissing: _0x214d61.delegateOpsMissing,
          staleSwallowed: _0x214d61.staleSwallowed,
          guardFired: _0x214d61.guardFired,
          guardFailOpen: _0x214d61.guardFailOpen,
          awakeCalls: _0x214d61.awakeCalls,
          initCalls: _0x214d61.initCalls,
          initTemplateCalls: _0x214d61.initTemplateCalls,
          templateFsmFixedCount: _0x214d61.templateFsmFixedCount,
          preprocessedResetCount: _0x214d61.preprocessedResetCount,
          multiWounderFixedCount: _0x214d61.multiWounderFixedCount,
          addEventHandlersTriggeredCount: _0x214d61.addEventHandlersTriggeredCount,
          addHandlersObserved: _0x214d61.addHandlersObserved,
          hornetRewired: _0x214d61.hornetRewired,
          hornetAlreadyOk: _0x214d61.hornetAlreadyOk,
          memorySceneFixed: _0x214d61.memorySceneFixed,
          memorySceneAlreadyOk: _0x214d61.memorySceneAlreadyOk,
          memorySceneNeedleMissing: _0x214d61.memorySceneNeedleMissing,
          compatApplied: _0x214d61.compatApplied,
          compatSkippedTargetMissing: _0x214d61.compatSkippedTargetMissing,
          compatMissingTransition: _0x214d61.compatMissingTransition,
          compatPatterns: _0x11772e.length,
          guardCoverage: JSON.parse(JSON.stringify(_0x214d61.guardCoverage)),
          typeErrors: _0x214d61.typeErrors,
          rollbackFailed: _0x214d61.rollbackFailed,
          recent: _0x214d61.recent.slice(-20),
          notes: _0x214d61.notes.slice(-20)
        };
      };
    })(typeof window !== "undefined" ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x59e556) {
  if (_0x59e556.__ssDeparture921Loaded || _0x59e556.__ssDepartureReconciler921) {
    return;
  }
  _0x59e556.__ssDeparture921Loaded = true;
  (function () {
    const _0x16b30f = {
      minimal: 54784,
      warrior: 54787,
      reaper: 54788,
      hunter: 54790,
      wanderer: 54791,
      clearLite: 55108,
      hitMax: 54711,
      addQueued: 52764,
      enterQuick: 54628,
      resetLB: 54714,
      maxHealth: 54818,
      clearEffects: 55107,
      getInstance: 30241,
      getGameState: 52618,
      waterFixed: 64562
    };
    const _0x27e6c5 = {
      heroLifeblood: 2096,
      gmQueued: 264,
      gmHero: 344,
      heroPD: 1024,
      pdBlue: 84,
      floatersList: 24,
      listCount: 12,
      listItems: 8,
      itemsData: 16,
      floaterHeight: 20
    };
    const _0x216317 = 7;
    const _0x1616ca = 9;
    const _0x246b45 = 0.5;
    const _0x299feb = {
      installed: false,
      installing: false,
      rollbackFailed: false,
      table: null,
      memory: null,
      orig: {},
      wrappers: {},
      queuedLB: false,
      clearLite: false,
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      notes: [],
      stats: null
    };
    function _0x277c49() {
      _0x299feb.stats = {
        minimal: 0,
        hitMax: 0,
        addQueued: 0,
        maxHealth: 0,
        clearEffects: 0,
        clearLite: 0,
        water: 0,
        waterClamped: 0,
        invalidPtrSkips: 0,
        indirectRootCalls: 0,
        indirectHookCount: 0
      };
    }
    _0x277c49();
    function _0x12172c(_0x312141) {
      if (_0x299feb.notes.length < 200) {
        _0x299feb.notes.push(String(_0x312141));
      }
    }
    let _0x7eec73 = null;
    let _0x2c3f65 = null;
    function _0x42d4f() {
      const _0x4353e4 = _0x299feb.memory && _0x299feb.memory.buffer;
      if (!_0x4353e4 || !(_0x4353e4 instanceof ArrayBuffer) || _0x4353e4.detached) {
        return null;
      }
      if (_0x7eec73 !== _0x4353e4) {
        _0x7eec73 = _0x4353e4;
        _0x2c3f65 = {
          buf: _0x4353e4,
          u8: new Uint8Array(_0x4353e4),
          i32: new Int32Array(_0x4353e4),
          u32: new Uint32Array(_0x4353e4),
          f32: new Float32Array(_0x4353e4)
        };
      }
      return _0x2c3f65;
    }
    function _0x2c06b8(_0x4b229c, _0x26f963, _0x26408b) {
      if (!_0x4b229c || _0x4b229c.buf.detached) {
        return false;
      }
      const _0x369564 = _0x26f963 >>> 0;
      const _0x4eab1d = _0x26408b == null ? 4 : _0x26408b;
      return _0x369564 >= 1024 && (_0x369564 & 3) === 0 && Number.isFinite(_0x4eab1d) && _0x4eab1d >= 0 && _0x369564 + _0x4eab1d <= _0x4b229c.buf.byteLength;
    }
    function _0x597f1f(_0x2c2342) {
      return _0x299feb.table.get(_0x2c2342);
    }
    function _0x4a22ab() {
      try {
        return _0x597f1f(_0x16b30f.getInstance)(0) >>> 0;
      } catch (_0xa9bb5f) {
        return 0;
      }
    }
    function _0x31edad(_0x149aba) {
      const _0x13c0ec = _0x149aba >>> 0;
      if (!_0x13c0ec) {
        return -1;
      }
      try {
        return _0x597f1f(_0x16b30f.getGameState)(_0x149aba, _0x149aba) | 0;
      } catch (_0x393584) {
        return -1;
      }
    }
    function _0x570997(_0x5146dc, _0x4a267b) {
      _0x299feb.stats.minimal++;
      _0x299feb.orig.minimal(_0x5146dc, _0x4a267b);
      _0x597f1f(_0x16b30f.warrior)(_0x5146dc, _0x5146dc);
      _0x597f1f(_0x16b30f.reaper)(_0x5146dc, _0x5146dc);
      const _0x1ae264 = _0x4a22ab();
      const _0x825c77 = _0x31edad(_0x1ae264);
      if (_0x825c77 !== _0x216317 && !_0x299feb.clearLite) {
        _0x597f1f(_0x16b30f.hunter)(_0x5146dc, _0x5146dc);
      }
      _0x597f1f(_0x16b30f.wanderer)(_0x5146dc, _0x5146dc);
    }
    function _0x56a32a(_0x4001d1, _0x4679d8) {
      _0x299feb.stats.clearLite++;
      const _0x32ef39 = _0x299feb.clearLite;
      _0x299feb.clearLite = true;
      try {
        return _0x299feb.orig.clearLite(_0x4001d1, _0x4679d8);
      } finally {
        _0x299feb.clearLite = _0x32ef39;
      }
    }
    function _0x5d7ceb(_0x186569, _0x15f0b3) {
      _0x299feb.stats.hitMax++;
      const _0x215e7b = _0x186569 >>> 0;
      let _0x45c8d3 = _0x42d4f();
      if (!_0x2c06b8(_0x45c8d3, _0x215e7b, _0x27e6c5.heroLifeblood + 1)) {
        _0x299feb.stats.invalidPtrSkips++;
        return;
      }
      const _0x513edb = _0x215e7b + _0x27e6c5.heroLifeblood;
      if (!_0x45c8d3.u8[_0x513edb]) {
        _0x45c8d3.u8[_0x513edb] = 1;
        const _0x5ada9c = _0x4a22ab();
        _0x45c8d3 = _0x42d4f();
        if (_0x299feb.queuedLB && _0x5ada9c && _0x2c06b8(_0x45c8d3, _0x5ada9c, _0x27e6c5.gmQueued + 4) && _0x45c8d3.i32[_0x5ada9c + _0x27e6c5.gmQueued >>> 2] === 0) {
          _0x597f1f(_0x16b30f.enterQuick)(_0x186569, _0x186569);
        }
      }
    }
    function _0x95bf5(_0x2c95f5, _0x555c6b) {
      _0x299feb.stats.addQueued++;
      const _0x39d9f6 = _0x299feb.orig.addQueued(_0x2c95f5, _0x555c6b);
      const _0x223af = _0x2c95f5 >>> 0;
      const _0x2a5d93 = _0x42d4f();
      if (!_0x2c06b8(_0x2a5d93, _0x223af, _0x27e6c5.gmHero + 4)) {
        _0x299feb.stats.invalidPtrSkips++;
        return _0x39d9f6;
      }
      const _0x5a4d79 = _0x2a5d93.u32[_0x223af + _0x27e6c5.gmHero >>> 2] >>> 0;
      if (!_0x2c06b8(_0x2a5d93, _0x5a4d79, _0x27e6c5.heroLifeblood + 1)) {
        return _0x39d9f6;
      }
      if (_0x2a5d93.u8[_0x5a4d79 + _0x27e6c5.heroLifeblood]) {
        return _0x39d9f6;
      }
      const _0x568b82 = _0x2a5d93.i32[_0x223af + _0x27e6c5.gmQueued >>> 2] | 0;
      const _0x91fb25 = _0x2a5d93.u32[_0x5a4d79 + _0x27e6c5.heroPD >>> 2] >>> 0;
      if (!_0x2c06b8(_0x2a5d93, _0x91fb25, _0x27e6c5.pdBlue + 4)) {
        return _0x39d9f6;
      }
      const _0x56c320 = _0x2a5d93.i32[_0x91fb25 + _0x27e6c5.pdBlue >>> 2] | 0;
      if (_0x568b82 > 0 && _0x568b82 + _0x56c320 >= _0x1616ca) {
        _0x299feb.queuedLB = true;
        _0x2a5d93.u8[_0x5a4d79 + _0x27e6c5.heroLifeblood] = 1;
        _0x597f1f(_0x16b30f.enterQuick)(_0x5a4d79, _0x5a4d79);
      }
      return _0x39d9f6;
    }
    function _0x48c852(_0xed43da, _0x4a745f) {
      _0x299feb.stats.maxHealth++;
      _0x597f1f(_0x16b30f.resetLB)(_0xed43da, _0xed43da);
      return _0x299feb.orig.maxHealth(_0xed43da, _0x4a745f);
    }
    function _0x416be2(_0x4aed3b, _0x127849) {
      _0x299feb.stats.clearEffects++;
      _0x299feb.queuedLB = false;
      _0x597f1f(_0x16b30f.resetLB)(_0x4aed3b, _0x4aed3b);
      return _0x299feb.orig.clearEffects(_0x4aed3b, _0x127849);
    }
    function _0x11bfd2(_0x23fd19, _0x10dfe2) {
      _0x299feb.stats.water++;
      const _0x1505e6 = _0x23fd19 >>> 0;
      const _0x29c312 = _0x42d4f();
      if (_0x2c06b8(_0x29c312, _0x1505e6, _0x27e6c5.floatersList + 4)) {
        const _0x53c86b = _0x29c312.u32[_0x1505e6 + _0x27e6c5.floatersList >>> 2] >>> 0;
        if (_0x2c06b8(_0x29c312, _0x53c86b, _0x27e6c5.listCount + 4)) {
          const _0xfc55a6 = _0x29c312.i32[_0x53c86b + _0x27e6c5.listCount >>> 2] | 0;
          const _0x252be7 = _0x29c312.u32[_0x53c86b + _0x27e6c5.listItems >>> 2] >>> 0;
          if (_0xfc55a6 > 0 && _0xfc55a6 < 100000 && _0x2c06b8(_0x29c312, _0x252be7, _0x27e6c5.itemsData) && _0xfc55a6 <= _0x29c312.u32[_0x252be7 + 12 >>> 2] && _0x2c06b8(_0x29c312, _0x252be7, _0x27e6c5.itemsData + _0xfc55a6 * 4)) {
            for (let _0x4d76c1 = 0; _0x4d76c1 < _0xfc55a6; _0x4d76c1++) {
              const _0x565a37 = _0x29c312.u32[_0x252be7 + _0x27e6c5.itemsData + _0x4d76c1 * 4 >>> 2] >>> 0;
              if (!_0x2c06b8(_0x29c312, _0x565a37, _0x27e6c5.floaterHeight + 4)) {
                continue;
              }
              const _0x5da6e4 = _0x565a37 + _0x27e6c5.floaterHeight >>> 2;
              const _0x2c1b77 = _0x29c312.f32[_0x5da6e4];
              if (!Number.isFinite(_0x2c1b77) || !(_0x2c1b77 >= 0.01)) {
                _0x29c312.f32[_0x5da6e4] = _0x246b45;
                _0x299feb.stats.waterClamped++;
              }
            }
          }
        }
      } else {
        _0x299feb.stats.invalidPtrSkips++;
      }
      return _0x299feb.orig.waterFixed(_0x23fd19, _0x10dfe2);
    }
    const _0x115342 = [["minimal", _0x570997], ["clearLite", _0x56a32a], ["hitMax", _0x5d7ceb], ["addQueued", _0x95bf5], ["maxHealth", _0x48c852], ["clearEffects", _0x416be2], ["waterFixed", _0x11bfd2]];
    function _0x14d492(_0x144ea5) {
      const _0xe780f2 = [];
      let _0x164d4a = _0x144ea5 >>> 0;
      do {
        let _0x154abe = _0x164d4a & 127;
        _0x164d4a >>>= 7;
        if (_0x164d4a !== 0) {
          _0x154abe |= 128;
        }
        _0xe780f2.push(_0x154abe);
      } while (_0x164d4a !== 0);
      return _0xe780f2;
    }
    function _0x4cf502(_0x41271f, _0x3abe40) {
      _0x41271f.push(_0x3abe40.length);
      for (let _0x19a088 = 0; _0x19a088 < _0x3abe40.length; _0x19a088++) {
        _0x41271f.push(_0x3abe40.charCodeAt(_0x19a088) & 255);
      }
    }
    function _0x2e6dc6(_0x49756f) {
      const _0x44c024 = [1, 96, 2, 127, 127, 0];
      let _0x4d31da = _0x14d492(_0x49756f.length);
      const _0x3e9bc9 = {};
      for (let _0xfc22b9 = 0; _0xfc22b9 < _0x49756f.length; _0xfc22b9++) {
        _0x4d31da.push(1, 101);
        _0x4cf502(_0x4d31da, "f" + _0xfc22b9);
        _0x4d31da.push(0, 0);
        _0x3e9bc9["f" + _0xfc22b9] = _0x49756f[_0xfc22b9].js;
      }
      let _0x3a6538 = _0x14d492(_0x49756f.length);
      for (let _0x29a515 = 0; _0x29a515 < _0x49756f.length; _0x29a515++) {
        _0x3a6538.push(0);
      }
      let _0x79e0f6 = _0x14d492(_0x49756f.length);
      for (let _0x1b5720 = 0; _0x1b5720 < _0x49756f.length; _0x1b5720++) {
        _0x4cf502(_0x79e0f6, "w" + _0x1b5720);
        _0x79e0f6.push(0);
        _0x79e0f6 = _0x79e0f6.concat(_0x14d492(_0x49756f.length + _0x1b5720));
      }
      let _0x5e47aa = _0x14d492(_0x49756f.length);
      for (let _0x998ffc = 0; _0x998ffc < _0x49756f.length; _0x998ffc++) {
        const _0x11e057 = [0, 32, 0, 32, 1, 16].concat(_0x14d492(_0x998ffc), [11]);
        _0x5e47aa = _0x5e47aa.concat(_0x14d492(_0x11e057.length), _0x11e057);
      }
      const _0x237edb = (_0x12aa4e, _0x8dc246) => [_0x12aa4e].concat(_0x14d492(_0x8dc246.length), _0x8dc246);
      const _0x15a22c = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x237edb(1, _0x44c024), _0x237edb(2, _0x4d31da), _0x237edb(3, _0x3a6538), _0x237edb(7, _0x79e0f6), _0x237edb(10, _0x5e47aa)));
      const _0x4b44eb = new WebAssembly.Instance(new WebAssembly.Module(_0x15a22c), {
        e: _0x3e9bc9
      });
      return _0x49756f.map((_0x1e88b5, _0xb1c644) => _0x4b44eb.exports["w" + _0xb1c644]);
    }
    function _0x4e49d7(_0x30972a) {
      if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
        try {
          return new WebAssembly.Function({
            parameters: ["i32", "i32"],
            results: []
          }, _0x30972a);
        } catch (_0x1fba0e) {}
      }
      return _0x2e6dc6([{
        arity: 2,
        js: _0x30972a
      }])[0];
    }
    function _0x259b9c(_0x59bde4, _0x100045, _0x1f82cc) {
      const _0x190b14 = [];
      for (let _0x4872ba = 0; _0x4872ba < _0x59bde4; _0x4872ba++) {
        _0x190b14.push(127);
      }
      const _0x30b59d = _0x100045 ? [1, 127] : [0];
      const _0x3f8d38 = [1, 96, _0x59bde4].concat(_0x190b14, _0x30b59d);
      const _0x30a74f = [1, 1, 101, 1, 102, 0, 0];
      const _0x24e8e5 = [1, 0];
      const _0x44f33d = [1, 1, 116, 0, 1];
      const _0x1f2971 = [0];
      for (let _0x581304 = 0; _0x581304 < _0x59bde4; _0x581304++) {
        _0x1f2971.push(32, _0x581304);
      }
      _0x1f2971.push(16, 0, 11);
      const _0x427111 = [1].concat(_0x14d492(_0x1f2971.length), _0x1f2971);
      const _0x433de2 = (_0x52480a, _0x1b1da8) => [_0x52480a].concat(_0x14d492(_0x1b1da8.length), _0x1b1da8);
      const _0x459c41 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x433de2(1, _0x3f8d38), _0x433de2(2, _0x30a74f), _0x433de2(3, _0x24e8e5), _0x433de2(7, _0x44f33d), _0x433de2(10, _0x427111)));
      return new WebAssembly.Instance(new WebAssembly.Module(_0x459c41), {
        e: {
          f: _0x1f82cc
        }
      }).exports.t;
    }
    function _0x2c1cf6() {
      const _0x379ad9 = _0x4a22ab();
      const _0x579dca = _0x42d4f();
      if (!_0x379ad9 || !_0x2c06b8(_0x579dca, _0x379ad9, _0x27e6c5.gmHero + 4)) {
        return 0;
      }
      const _0x2dd911 = _0x579dca.u32[_0x379ad9 + _0x27e6c5.gmHero >>> 2] >>> 0;
      if (_0x2c06b8(_0x579dca, _0x2dd911, _0x27e6c5.heroLifeblood + 1)) {
        return _0x2dd911;
      } else {
        return 0;
      }
    }
    function _0x1500bb() {
      const _0x4a1a86 = _0x4a22ab();
      const _0x4253ba = _0x42d4f();
      if (!_0x4a1a86 || !_0x2c06b8(_0x4253ba, _0x4a1a86, _0x27e6c5.gmHero + 4)) {
        return;
      }
      const _0x1a22d0 = _0x4253ba.u32[_0x4a1a86 + _0x27e6c5.gmHero >>> 2] >>> 0;
      if (!_0x2c06b8(_0x4253ba, _0x1a22d0, _0x27e6c5.heroLifeblood + 1)) {
        return;
      }
      if (_0x4253ba.u8[_0x1a22d0 + _0x27e6c5.heroLifeblood]) {
        return;
      }
      const _0x5b933f = _0x4253ba.i32[_0x4a1a86 + _0x27e6c5.gmQueued >>> 2] | 0;
      const _0x3c1a7c = _0x4253ba.u32[_0x1a22d0 + _0x27e6c5.heroPD >>> 2] >>> 0;
      if (!_0x2c06b8(_0x4253ba, _0x3c1a7c, _0x27e6c5.pdBlue + 4)) {
        return;
      }
      const _0x495208 = _0x4253ba.i32[_0x3c1a7c + _0x27e6c5.pdBlue >>> 2] | 0;
      if (_0x5b933f > 0 && _0x5b933f + _0x495208 >= _0x1616ca) {
        _0x299feb.queuedLB = true;
        _0x4253ba.u8[_0x1a22d0 + _0x27e6c5.heroLifeblood] = 1;
        _0x597f1f(_0x16b30f.enterQuick)(_0x1a22d0, _0x1a22d0);
      }
    }
    function _0x1509e5(_0x57addf, _0x38f415) {
      if (!_0x57addf) {
        return;
      }
      _0x299feb.stats.minimal++;
      _0x597f1f(_0x16b30f.warrior)(_0x57addf, _0x57addf);
      _0x597f1f(_0x16b30f.reaper)(_0x57addf, _0x57addf);
      if (!_0x38f415 && !_0x299feb.clearLite) {
        const _0x55df20 = _0x31edad(_0x4a22ab());
        if (_0x55df20 !== _0x216317) {
          _0x597f1f(_0x16b30f.hunter)(_0x57addf, _0x57addf);
        }
      }
      _0x597f1f(_0x16b30f.wanderer)(_0x57addf, _0x57addf);
    }
    function _0x504b7b(_0x4152ab) {
      if (_0x4152ab) {
        _0x299feb.queuedLB = false;
      }
      const _0x4c6f51 = _0x2c1cf6();
      if (_0x4c6f51) {
        _0x597f1f(_0x16b30f.resetLB)(_0x4c6f51, _0x4c6f51);
      }
      return _0x4c6f51;
    }
    function _0x4da8d6(_0x2d9b13) {
      _0x299feb.indirectOriginals = _0x299feb.indirectOriginals || {};
      _0x299feb.indirectWrappers = _0x299feb.indirectWrappers || {};
      let _0x20e422 = -1;
      function _0x48af61(_0x238cb6, _0x43ecc4, _0x4e1d43, _0x172e2c) {
        if (_0x299feb.indirectOriginals[_0x238cb6]) {
          return;
        }
        if (typeof _0x2d9b13.length === "number" && _0x238cb6 >= _0x2d9b13.length || typeof _0x2d9b13.get(_0x238cb6) !== "function") {
          return;
        }
        try {
          const _0x407df2 = _0x2d9b13.get(_0x238cb6);
          const _0x47262c = _0x259b9c(_0x43ecc4, _0x4e1d43, _0x172e2c(_0x407df2));
          _0x2d9b13.set(_0x238cb6, _0x47262c);
          if (_0x2d9b13.get(_0x238cb6) === _0x47262c) {
            _0x299feb.indirectOriginals[_0x238cb6] = _0x407df2;
            _0x299feb.indirectWrappers[_0x238cb6] = _0x47262c;
            _0x299feb.stats.indirectHookCount++;
          }
        } catch (_0x188ee) {
          _0x12172c("indirectRoot(" + _0x238cb6 + ") failed: " + String(_0x188ee && _0x188ee.message || _0x188ee));
        }
      }
      const _0x505dbe = _0x48c49b => (_0x4ec03b, _0x14f556) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x299feb.stats.addQueued++;
        _0x48c49b(_0x4ec03b, _0x14f556);
        try {
          _0x1500bb();
        } catch (_0xfe8cc7) {}
      };
      _0x48af61(62839, 2, false, _0x505dbe);
      _0x48af61(54127, 2, false, _0x505dbe);
      const _0x8eb55b = _0x201a0f => (_0x42faeb, _0x5d7a0e) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x299feb.stats.clearEffects++;
        let _0x4316b9 = 0;
        try {
          _0x4316b9 = _0x504b7b(true);
        } catch (_0xff6340) {}
        const _0x3980a8 = _0x299feb.clearLite;
        _0x299feb.clearLite = true;
        try {
          _0x201a0f(_0x42faeb, _0x5d7a0e);
        } finally {
          _0x299feb.clearLite = _0x3980a8;
        }
        try {
          _0x1509e5(_0x4316b9 || _0x2c1cf6(), true);
        } catch (_0x13a581) {}
      };
      _0x48af61(73869, 2, false, _0x8eb55b);
      _0x48af61(73871, 2, false, _0x8eb55b);
      _0x48af61(73873, 2, false, _0x9c8cf0 => (_0x319f7d, _0xca93d7) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x299feb.stats.clearLite++;
        const _0x40b803 = _0x299feb.clearLite;
        _0x299feb.clearLite = true;
        try {
          _0x9c8cf0(_0x319f7d, _0xca93d7);
        } finally {
          _0x299feb.clearLite = _0x40b803;
        }
        try {
          _0x1509e5(_0x2c1cf6(), true);
        } catch (_0x46c3c6) {}
      });
      _0x48af61(55570, 1, false, _0x7f9c4e => _0x5164d0 => {
        _0x299feb.stats.indirectRootCalls++;
        _0x299feb.stats.maxHealth++;
        try {
          _0x504b7b(false);
        } catch (_0x2598cb) {}
        _0x7f9c4e(_0x5164d0);
        try {
          _0x1509e5(_0x2c1cf6(), false);
        } catch (_0x280478) {}
      });
      _0x48af61(46736, 2, false, _0x2cb9ad => (_0x1af151, _0x4a6038) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x299feb.stats.maxHealth++;
        try {
          _0x504b7b(false);
        } catch (_0x4a6e40) {}
        _0x2cb9ad(_0x1af151, _0x4a6038);
        try {
          _0x1509e5(_0x2c1cf6(), false);
        } catch (_0x255e3a) {}
      });
      _0x48af61(55255, 2, true, _0x2f6f48 => (_0x4a5779, _0x1fd730) => {
        const _0x3996a5 = _0x42d4f();
        const _0x4688ee = _0x2c06b8(_0x3996a5, _0x4a5779 >>> 0, 12) ? _0x3996a5.i32[(_0x4a5779 >>> 0) + 8 >>> 2] | 0 : -1;
        if (_0x4688ee === 0) {
          _0x299feb.stats.indirectRootCalls++;
          _0x299feb.stats.clearEffects++;
          _0x299feb.stats.maxHealth++;
          try {
            _0x504b7b(true);
          } catch (_0x3b43fd) {}
        }
        const _0x3c895e = _0x2f6f48(_0x4a5779, _0x1fd730);
        if ((_0x3c895e | 0) === 0) {
          try {
            _0x1509e5(_0x2c1cf6(), false);
          } catch (_0x16e795) {}
        }
        return _0x3c895e;
      });
      const _0x166b84 = _0x312455 => (_0x10d8bb, _0x3cb5d4) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x312455(_0x10d8bb, _0x3cb5d4);
        try {
          _0x1509e5(_0x10d8bb >>> 0, false);
        } catch (_0x92c210) {}
      };
      _0x48af61(54785, 2, false, _0x166b84);
      _0x48af61(54593, 2, false, _0x166b84);
      _0x48af61(54599, 2, false, _0x57da44 => (_0x5890de, _0x13435c) => {
        _0x57da44(_0x5890de, _0x13435c);
        const _0x400693 = _0x31edad(_0x4a22ab());
        if (_0x400693 === _0x216317 && _0x20e422 !== _0x216317) {
          _0x299feb.stats.indirectRootCalls++;
          try {
            _0x1509e5(_0x5890de >>> 0, true);
          } catch (_0x57a91f) {}
        }
        _0x20e422 = _0x400693;
      });
      _0x48af61(79641, 2, false, _0x379a76 => (_0x30f060, _0x51ddfd) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x379a76(_0x30f060, _0x51ddfd);
        try {
          _0x1509e5(_0x2c1cf6(), false);
        } catch (_0x39eeda) {}
      });
      _0x48af61(58346, 3, false, _0x335adf => (_0x32f64b, _0x491e17, _0x3e64e1) => {
        _0x299feb.stats.indirectRootCalls++;
        _0x335adf(_0x32f64b, _0x491e17, _0x3e64e1);
        try {
          _0x1509e5(_0x2c1cf6(), false);
        } catch (_0x39304c) {}
      });
      const _0x265fd0 = _0x4b9dc2 => (_0x195bd9, _0x514d47) => {
        const _0x3974b6 = _0x4b9dc2(_0x195bd9, _0x514d47);
        if ((_0x3974b6 | 0) === 0) {
          _0x299feb.stats.indirectRootCalls++;
          try {
            _0x1509e5(_0x2c1cf6(), false);
          } catch (_0x59e349) {}
        }
        return _0x3974b6;
      };
      _0x48af61(66709, 2, true, _0x265fd0);
      _0x48af61(58360, 2, true, _0x265fd0);
    }
    function _0x49460e(_0x540dd9) {
      if (_0x299feb.installed || _0x299feb.installing || _0x299feb.rollbackFailed) {
        return false;
      }
      if (!_0x540dd9 || !_0x540dd9.table || !_0x540dd9.memory) {
        throw new Error("install921 needs {table, memory}");
      }
      const _0x22d907 = _0x540dd9.table;
      if (typeof _0x22d907.get !== "function" || typeof _0x22d907.set !== "function") {
        throw new TypeError("install921 needs a table with get/set");
      }
      const _0x52bb0a = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x22d907 instanceof WebAssembly.Table;
      const _0x18d3a4 = _0x52bb0a || typeof _0x22d907.length === "number" && _0x22d907.length > 100000;
      const _0x3a2f02 = ["warrior", "reaper", "hunter", "wanderer", "enterQuick", "resetLB", "getInstance", "getGameState"];
      const _0x14d560 = _0x115342.map(([_0x1e56d8]) => _0x1e56d8).concat(_0x18d3a4 ? _0x3a2f02 : []);
      const _0x33ec52 = {};
      try {
        for (const _0x2fd018 of _0x14d560) {
          const _0x1d37ec = _0x16b30f[_0x2fd018];
          if (typeof _0x22d907.length === "number" && _0x1d37ec >= _0x22d907.length || typeof _0x22d907.get(_0x1d37ec) !== "function") {
            _0x12172c("preflight failed at " + _0x2fd018 + " (" + _0x1d37ec + ")");
            return false;
          }
        }
        for (const [_0x45e105] of _0x115342) {
          _0x33ec52[_0x45e105] = _0x22d907.get(_0x16b30f[_0x45e105]);
        }
      } catch (_0x1a9819) {
        _0x12172c("preflight threw: " + String(_0x1a9819 && _0x1a9819.message || _0x1a9819));
        return false;
      }
      _0x299feb.installing = true;
      try {
        let _0x520c1e;
        let _0x409215;
        if (!_0x52bb0a) {
          _0x520c1e = _0x115342.map(([, _0x48a7ea]) => _0x48a7ea);
          _0x409215 = "js";
        } else {
          try {
            _0x520c1e = _0x2e6dc6(_0x115342.map(([, _0x5435a7]) => ({
              arity: 2,
              js: _0x5435a7
            })));
            _0x409215 = "wasm";
          } catch (_0x7aa4c8) {
            _0x12172c("single-module build failed, per-hook fallback: " + String(_0x7aa4c8 && _0x7aa4c8.message || _0x7aa4c8));
            _0x520c1e = _0x115342.map(([, _0x5028cc]) => {
              try {
                return _0x4e49d7(_0x5028cc);
              } catch (_0x27810e) {
                return null;
              }
            });
            _0x409215 = "wasm-fallback";
          }
        }
        if (!_0x520c1e || _0x520c1e.length !== 7 || _0x520c1e.some(_0x5bbfe3 => typeof _0x5bbfe3 !== "function")) {
          _0x299feb.typeErrors++;
          return false;
        }
        _0x299feb.table = _0x22d907;
        _0x299feb.memory = _0x540dd9.memory;
        _0x299feb.orig = _0x33ec52;
        _0x7eec73 = null;
        _0x2c3f65 = null;
        const _0x12cbc3 = [];
        try {
          for (let _0x4a307b = 0; _0x4a307b < _0x115342.length; _0x4a307b++) {
            const _0x5d6e07 = _0x115342[_0x4a307b][0];
            if (_0x22d907.get(_0x16b30f[_0x5d6e07]) !== _0x33ec52[_0x5d6e07]) {
              throw new Error("slot changed during preparation: " + _0x16b30f[_0x5d6e07]);
            }
          }
          for (let _0x3dd000 = 0; _0x3dd000 < _0x115342.length; _0x3dd000++) {
            const _0x57d8ee = _0x115342[_0x3dd000][0];
            try {
              _0x520c1e[_0x3dd000].__ss921 = true;
              _0x520c1e[_0x3dd000].__ss933 = true;
              _0x520c1e[_0x3dd000].__ss948 = true;
              _0x520c1e[_0x3dd000].__ss954 = true;
            } catch (_0x3bb850) {}
            _0x12cbc3.push(_0x57d8ee);
            _0x22d907.set(_0x16b30f[_0x57d8ee], _0x520c1e[_0x3dd000]);
            if (_0x22d907.get(_0x16b30f[_0x57d8ee]) !== _0x520c1e[_0x3dd000]) {
              throw new Error("table.set did not retain " + _0x16b30f[_0x57d8ee]);
            }
          }
        } catch (_0x2adfea) {
          _0x299feb.typeErrors++;
          _0x12172c("installation failed: " + String(_0x2adfea && _0x2adfea.message || _0x2adfea));
          let _0x5a6ba5 = true;
          for (let _0x7824cd = _0x12cbc3.length - 1; _0x7824cd >= 0; _0x7824cd--) {
            const _0x5230fd = _0x12cbc3[_0x7824cd];
            try {
              _0x22d907.set(_0x16b30f[_0x5230fd], _0x33ec52[_0x5230fd]);
              if (_0x22d907.get(_0x16b30f[_0x5230fd]) !== _0x33ec52[_0x5230fd]) {
                _0x5a6ba5 = false;
              }
            } catch (_0x146d01) {
              _0x5a6ba5 = false;
              _0x12172c("rollback failed at " + _0x16b30f[_0x5230fd] + ": " + String(_0x146d01 && _0x146d01.message || _0x146d01));
            }
          }
          _0x299feb.rollbackFailed = !_0x5a6ba5;
          if (_0x5a6ba5) {
            _0x299feb.orig = {};
            _0x299feb.table = null;
            _0x299feb.memory = null;
          }
          _0x299feb.hookedSlots = [];
          _0x299feb.hookedCount = 0;
          return false;
        }
        _0x299feb.wrappers = {};
        for (let _0x937aba = 0; _0x937aba < _0x115342.length; _0x937aba++) {
          _0x299feb.wrappers[_0x115342[_0x937aba][0]] = _0x520c1e[_0x937aba];
        }
        _0x299feb.backend = _0x409215;
        _0x299feb.hookedSlots = _0x115342.map(([_0xbfc3e9]) => _0x16b30f[_0xbfc3e9]);
        _0x299feb.hookedCount = _0x299feb.hookedSlots.length;
        _0x299feb.installed = _0x299feb.hookedCount === 7;
        if (_0x299feb.installed && _0x52bb0a) {
          _0x4da8d6(_0x22d907);
        }
        return _0x299feb.installed;
      } finally {
        _0x299feb.installing = false;
      }
    }
    function _0x120729() {
      if (!_0x299feb.installed || _0x299feb.installing) {
        return false;
      }
      const _0x2dce63 = [];
      try {
        for (const [_0x253634] of _0x115342) {
          if (_0x299feb.table.get(_0x16b30f[_0x253634]) !== _0x299feb.wrappers[_0x253634]) {
            _0x12172c("uninstall refused: slot ownership changed at " + _0x16b30f[_0x253634]);
            return false;
          }
        }
        for (const [_0x3aba69] of _0x115342) {
          _0x2dce63.push(_0x3aba69);
          _0x299feb.table.set(_0x16b30f[_0x3aba69], _0x299feb.orig[_0x3aba69]);
          if (_0x299feb.table.get(_0x16b30f[_0x3aba69]) !== _0x299feb.orig[_0x3aba69]) {
            throw new Error("restore did not retain " + _0x16b30f[_0x3aba69]);
          }
        }
      } catch (_0x14e840) {
        _0x12172c("uninstall failed: " + String(_0x14e840 && _0x14e840.message || _0x14e840));
        for (let _0x165b42 = _0x2dce63.length - 1; _0x165b42 >= 0; _0x165b42--) {
          const _0x3439da = _0x2dce63[_0x165b42];
          try {
            _0x299feb.table.set(_0x16b30f[_0x3439da], _0x299feb.wrappers[_0x3439da]);
            if (_0x299feb.table.get(_0x16b30f[_0x3439da]) !== _0x299feb.wrappers[_0x3439da]) {
              _0x299feb.rollbackFailed = true;
            }
          } catch (_0x5d794e) {
            _0x299feb.rollbackFailed = true;
          }
        }
        return false;
      }
      _0x299feb.orig = {};
      _0x299feb.wrappers = {};
      _0x299feb.hookedSlots = [];
      _0x299feb.hookedCount = 0;
      _0x299feb.installed = false;
      _0x7eec73 = null;
      _0x2c3f65 = null;
      return true;
    }
    function _0x127ce5() {
      return {
        ..._0x299feb.stats,
        queuedLB: _0x299feb.queuedLB,
        installed: _0x299feb.installed,
        hookedCount: _0x299feb.hookedCount,
        hookedSlots: [..._0x299feb.hookedSlots],
        typeErrors: _0x299feb.typeErrors,
        backend: _0x299feb.backend,
        rollbackFailed: _0x299feb.rollbackFailed
      };
    }
    const _0x2cf89f = {
      ..._0x16b30f
    };
    const _0x3bb9d8 = {
      ..._0x27e6c5
    };
    const _0x36c3c9 = "__ssDepartureReconciler921";
    const _0x4831c5 = "__ssDepartureReconciler933";
    const _0x4ff498 = "__ssDepartureReconciler948";
    const _0x14df0e = "__ssDepartureReconciler954";
    (function _0x84f46c(_0x324aa5) {
      if (!_0x324aa5) {
        return;
      }
      const _0x2a5eab = _0x324aa5[_0x36c3c9] = _0x324aa5[_0x36c3c9] || {
        patchId: "954-webgl-departure-reconciler-v5",
        version: "954-2gb-grow-safe-v5",
        installed: false,
        installedAt: null,
        hookedCount: 0,
        hookedSlots: [],
        typeErrors: 0,
        backend: null,
        notes: []
      };
      _0x324aa5[_0x4831c5] = _0x2a5eab;
      _0x324aa5[_0x4ff498] = _0x2a5eab;
      _0x324aa5[_0x14df0e] = _0x2a5eab;
      function _0x29f6d9() {
        try {
          const _0x80fb20 = _0x324aa5.unityInstance && _0x324aa5.unityInstance.Module || _0x324aa5.Module || null;
          if (!_0x80fb20) {
            return null;
          }
          if (_0x80fb20.asm && _0x80fb20.asm.kl && typeof _0x80fb20.asm.kl.get === "function") {
            return _0x80fb20.asm.kl;
          }
          if (_0x80fb20.wasmTable && typeof _0x80fb20.wasmTable.get === "function") {
            return _0x80fb20.wasmTable;
          }
        } catch (_0x19de31) {}
        return null;
      }
      function _0x2e3278() {
        try {
          const _0x1c4acc = _0x324aa5.unityInstance && _0x324aa5.unityInstance.Module || _0x324aa5.Module || null;
          if (!_0x1c4acc) {
            return null;
          }
          const _0x28103b = [_0x1c4acc.asm && _0x1c4acc.asm.Kk, _0x1c4acc.asm && _0x1c4acc.asm.il, _0x1c4acc.wasmMemory];
          for (const _0x4cc88d of _0x28103b) {
            if (_0x4cc88d && _0x4cc88d.buffer instanceof ArrayBuffer && !_0x4cc88d.buffer.detached) {
              return _0x4cc88d;
            }
          }
          if (_0x1c4acc.HEAPU8 && _0x1c4acc.HEAPU8.buffer instanceof ArrayBuffer) {
            return {
              get buffer() {
                try {
                  return _0x1c4acc.HEAPU8.buffer;
                } catch (_0x26e294) {
                  return null;
                }
              }
            };
          }
        } catch (_0xc4f53a) {}
        return null;
      }
      function _0x2e4039() {
        _0x2a5eab.installed = _0x299feb.installed;
        _0x2a5eab.hookedCount = _0x299feb.hookedCount;
        _0x2a5eab.hookedSlots = [..._0x299feb.hookedSlots];
        _0x2a5eab.typeErrors = _0x299feb.typeErrors;
        _0x2a5eab.backend = _0x299feb.backend;
        if (_0x299feb.installed && !_0x2a5eab.installedAt) {
          try {
            _0x2a5eab.installedAt = new Date().toISOString();
          } catch (_0x197f45) {
            _0x2a5eab.installedAt = "t";
          }
        }
        while (_0x299feb.notes.length) {
          const _0x372987 = _0x299feb.notes.shift();
          if (_0x2a5eab.notes.length < 200) {
            _0x2a5eab.notes.push(String(_0x372987));
          }
        }
      }
      function _0x5c3cdd() {
        if (_0x299feb.installed) {
          _0x2e4039();
          return _0x2a5eab.hookedCount === 7;
        }
        if (_0x299feb.rollbackFailed) {
          _0x2e4039();
          return false;
        }
        const _0x1c2094 = _0x29f6d9();
        const _0x165e70 = _0x2e3278();
        if (!_0x1c2094 || !_0x165e70) {
          return false;
        }
        try {
          _0x49460e({
            table: _0x1c2094,
            memory: _0x165e70
          });
        } catch (_0xe31488) {
          if (_0x2a5eab.notes.length < 200) {
            _0x2a5eab.notes.push("install threw: " + String(_0xe31488 && _0xe31488.message || _0xe31488).slice(0, 160));
          }
        }
        _0x2e4039();
        return _0x2a5eab.installed && _0x2a5eab.hookedCount === 7;
      }
      _0x2a5eab.install = _0x49460e;
      _0x2a5eab.uninstall = _0x120729;
      _0x2a5eab.stats = _0x127ce5;
      _0x2a5eab.resetStats = _0x277c49;
      const _0x535495 = function () {
        try {
          _0x5c3cdd();
        } catch (_0x7312e6) {}
        _0x2e4039();
        return {
          patchId: _0x2a5eab.patchId,
          version: _0x2a5eab.version,
          installed: _0x2a5eab.installed,
          installedAt: _0x2a5eab.installedAt,
          hookedCount: _0x2a5eab.hookedCount,
          hookedSlots: _0x2a5eab.hookedSlots.slice(),
          typeErrors: _0x2a5eab.typeErrors,
          backend: _0x2a5eab.backend,
          stats: _0x127ce5(),
          notes: _0x2a5eab.notes.slice(-20)
        };
      };
      _0x324aa5.__ssDepartureReconcilerStatus921 = _0x535495;
      _0x324aa5.__ssDepartureReconcilerStatus933 = _0x535495;
      _0x324aa5.__ssDepartureReconcilerStatus948 = _0x535495;
      _0x324aa5.__ssDepartureReconcilerStatus954 = _0x535495;
      if (typeof window === "undefined") {
        return;
      }
      if (_0x2a5eab.installed && _0x2a5eab.hookedCount === 7) {
        return;
      }
      try {
        _0x5c3cdd();
      } catch (_0x479dd2) {}
      let _0x3577cf = 0;
      const _0x2a3088 = setInterval(() => {
        _0x3577cf++;
        let _0x58a8aa = false;
        try {
          _0x58a8aa = _0x5c3cdd();
        } catch (_0x38a291) {}
        if (_0x58a8aa || _0x299feb.rollbackFailed || _0x3577cf >= 240) {
          try {
            clearInterval(_0x2a3088);
          } catch (_0x40ad7f) {}
          if (_0x58a8aa && _0x2a5eab.notes.length < 200) {
            _0x2a5eab.notes.push("hooked after " + _0x3577cf + " poll(s)");
          }
        }
      }, 500);
    })(typeof window !== "undefined" ? window : globalThis);
  })();
})(typeof window !== "undefined" ? window : globalThis);
(function (_0x502fa4) {
  'use strict';

  var _0x2dd948 = Object.freeze({
    pickupOnDisable: 48901,
    interactableActivate: 56330
  });
  var _0xfbebea = Object.freeze({
    unityObjectCachedPtr: 8,
    pickupInteractEvents: 16
  });
  var _0x4882f8 = _0x502fa4.__ssSharedMethodTableMap936 ||= new WeakMap();
  var _0x359123 = _0x502fa4.__ssSharedMethodShared936 ||= {
    lastRecord: null,
    notes: []
  };
  function _0x351d70(_0x3423f9) {
    if (_0x359123.notes.length < 200) {
      _0x359123.notes.push(String(_0x3423f9));
    }
  }
  function _0x4a0f13() {
    return {
      onDisableCalls: 0,
      interactEventsRestored: 0,
      nullThisSkipped: 0,
      nullInteractEventsSkipped: 0,
      destroyedInteractEventsSkipped: 0,
      outOfBoundsSkipped: 0
    };
  }
  function _0x3e953a(_0x35549f) {
    if (!_0x35549f) {
      return null;
    }
    if (typeof _0x35549f === "function") {
      try {
        _0x35549f = _0x35549f();
      } catch (_0x1eb54b) {
        return null;
      }
      if (!_0x35549f) {
        return null;
      }
    }
    if (typeof _0x35549f.getUint32 === "function" && typeof _0x35549f.byteLength === "number") {
      if (_0x35549f.detached === true) {
        return null;
      }
      return {
        custom: _0x35549f,
        buf: null,
        byteLength: _0x35549f.byteLength
      };
    }
    var _0x211967 = null;
    try {
      if (_0x35549f instanceof ArrayBuffer) {
        _0x211967 = _0x35549f;
      } else if (typeof SharedArrayBuffer !== "undefined" && _0x35549f instanceof SharedArrayBuffer) {
        _0x211967 = _0x35549f;
      } else if (_0x35549f.buffer) {
        _0x211967 = _0x35549f.buffer;
      }
    } catch (_0x593fa0) {
      return null;
    }
    if (!_0x211967 || typeof _0x211967.byteLength !== "number" || _0x211967.detached === true) {
      return null;
    }
    return {
      custom: null,
      buf: _0x211967,
      byteLength: _0x211967.byteLength
    };
  }
  function _0x1cb2c5(_0x4494fc) {
    if (!_0x4494fc || !_0x4494fc.memory) {
      return null;
    }
    var _0x176c1e = _0x3e953a(_0x4494fc.memory);
    if (!_0x176c1e) {
      return null;
    }
    if (_0x176c1e.custom) {
      return {
        custom: _0x176c1e.custom,
        u32: null,
        dv: null,
        buf: null,
        byteLength: _0x176c1e.byteLength
      };
    }
    var _0x50657b = _0x176c1e.buf;
    if (_0x4494fc.cachedBuf !== _0x50657b || !_0x4494fc.cachedDv) {
      _0x4494fc.cachedBuf = _0x50657b;
      _0x4494fc.cachedDv = new DataView(_0x50657b);
      _0x4494fc.cachedU32 = null;
      if (_0x50657b.byteLength <= 4294967295) {
        try {
          _0x4494fc.cachedU32 = new Uint32Array(_0x50657b);
        } catch (_0x5cda44) {
          _0x4494fc.cachedU32 = null;
        }
      }
    }
    return {
      custom: null,
      u32: _0x4494fc.cachedU32,
      dv: _0x4494fc.cachedDv,
      buf: _0x50657b,
      byteLength: _0x50657b.byteLength
    };
  }
  function _0x425af8(_0x435593, _0x42d81c, _0x1cda8d) {
    var _0x3f8b55 = _0x42d81c >>> 0;
    var _0x3783ba = _0x1cda8d >>> 0;
    if (_0x3f8b55 === 0) {
      return {
        ok: false,
        val: 0,
        reason: "null"
      };
    }
    if (_0x3f8b55 > 4294967295 - _0x3783ba) {
      return {
        ok: false,
        val: 0,
        reason: "oob"
      };
    }
    var _0x423315 = _0x3f8b55 + _0x3783ba >>> 0;
    var _0x3201d9 = _0x1cb2c5(_0x435593);
    if (!_0x3201d9 || _0x3201d9.byteLength < 4 || _0x423315 + 4 > _0x3201d9.byteLength) {
      return {
        ok: false,
        val: 0,
        reason: "oob"
      };
    }
    if (_0x3201d9.custom) {
      try {
        return {
          ok: true,
          val: _0x3201d9.custom.getUint32(_0x423315, true) >>> 0,
          reason: null
        };
      } catch (_0x57296b) {
        return {
          ok: false,
          val: 0,
          reason: "oob"
        };
      }
    }
    if ((_0x423315 & 3) === 0 && _0x3201d9.u32) {
      return {
        ok: true,
        val: _0x3201d9.u32[_0x423315 >>> 2] >>> 0,
        reason: null
      };
    }
    return {
      ok: true,
      val: _0x3201d9.dv.getUint32(_0x423315, true) >>> 0,
      reason: null
    };
  }
  function _0x258b81(_0x17ad3c) {
    var _0x1fe120 = [];
    var _0x2c5242 = _0x17ad3c >>> 0;
    do {
      var _0x17e597 = _0x2c5242 & 127;
      _0x2c5242 >>>= 7;
      if (_0x2c5242 !== 0) {
        _0x17e597 |= 128;
      }
      _0x1fe120.push(_0x17e597);
    } while (_0x2c5242 !== 0);
    return _0x1fe120;
  }
  function _0x4c044a(_0x37a551, _0x26610e) {
    _0x37a551.push(_0x26610e.length);
    for (var _0x50572b = 0; _0x50572b < _0x26610e.length; _0x50572b++) {
      _0x37a551.push(_0x26610e.charCodeAt(_0x50572b) & 255);
    }
  }
  function _0x1e1dbd(_0x4324bb) {
    var _0x498dc5 = [1, 96, 2, 127, 127, 0];
    var _0x32eda6 = _0x258b81(_0x4324bb.length);
    var _0x33df1e = {};
    for (var _0x1f8285 = 0; _0x1f8285 < _0x4324bb.length; _0x1f8285++) {
      _0x32eda6.push(1, 101);
      _0x4c044a(_0x32eda6, "f" + _0x1f8285);
      _0x32eda6.push(0, 0);
      _0x33df1e["f" + _0x1f8285] = _0x4324bb[_0x1f8285].js;
    }
    var _0x2b1a5c = _0x258b81(_0x4324bb.length);
    for (var _0x50739b = 0; _0x50739b < _0x4324bb.length; _0x50739b++) {
      _0x2b1a5c.push(0);
    }
    var _0x2785b4 = _0x258b81(_0x4324bb.length);
    for (var _0x5e5c3c = 0; _0x5e5c3c < _0x4324bb.length; _0x5e5c3c++) {
      _0x4c044a(_0x2785b4, "w" + _0x5e5c3c);
      _0x2785b4.push(0);
      _0x2785b4 = _0x2785b4.concat(_0x258b81(_0x4324bb.length + _0x5e5c3c));
    }
    var _0x58e708 = _0x258b81(_0x4324bb.length);
    for (var _0x5961d1 = 0; _0x5961d1 < _0x4324bb.length; _0x5961d1++) {
      var _0x4e4c91 = [0, 32, 0, 32, 1, 16].concat(_0x258b81(_0x5961d1), [11]);
      _0x58e708 = _0x58e708.concat(_0x258b81(_0x4e4c91.length), _0x4e4c91);
    }
    function _0x496b70(_0x242fb6, _0x48b236) {
      return [_0x242fb6].concat(_0x258b81(_0x48b236.length), _0x48b236);
    }
    var _0x5e85f8 = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0].concat(_0x496b70(1, _0x498dc5), _0x496b70(2, _0x32eda6), _0x496b70(3, _0x2b1a5c), _0x496b70(7, _0x2785b4), _0x496b70(10, _0x58e708)));
    var _0x216157 = new WebAssembly.Instance(new WebAssembly.Module(_0x5e85f8), {
      e: _0x33df1e
    });
    var _0x3417d3 = [];
    for (var _0x213e88 = 0; _0x213e88 < _0x4324bb.length; _0x213e88++) {
      _0x3417d3.push(_0x216157.exports["w" + _0x213e88]);
    }
    return _0x3417d3;
  }
  function _0x5e208e(_0x121051) {
    if (typeof WebAssembly === "object" && typeof WebAssembly.Function === "function") {
      try {
        return new WebAssembly.Function({
          parameters: ["i32", "i32"],
          results: []
        }, _0x121051);
      } catch (_0x453dd5) {}
    }
    return _0x1e1dbd([{
      arity: 2,
      js: _0x121051
    }])[0];
  }
  function _0x52317b(_0x2099d0) {
    return function _0x4b0c7f(_0x16debc, _0x166da0) {
      _0x2099d0.stats.onDisableCalls++;
      _0x2099d0.orig.pickupOnDisable(_0x16debc | 0, _0x166da0 | 0);
      var _0x11e7ee = _0x16debc >>> 0;
      if (_0x11e7ee === 0) {
        _0x2099d0.stats.nullThisSkipped++;
        return;
      }
      var _0x5368d3 = _0x425af8(_0x2099d0, _0x11e7ee, _0xfbebea.pickupInteractEvents);
      if (!_0x5368d3.ok) {
        _0x2099d0.stats.outOfBoundsSkipped++;
        return;
      }
      var _0x178f69 = _0x5368d3.val;
      if (_0x178f69 === 0) {
        _0x2099d0.stats.nullInteractEventsSkipped++;
        return;
      }
      var _0x476276 = _0x425af8(_0x2099d0, _0x178f69, _0xfbebea.unityObjectCachedPtr);
      if (!_0x476276.ok) {
        _0x2099d0.stats.outOfBoundsSkipped++;
        return;
      }
      if (_0x476276.val === 0) {
        _0x2099d0.stats.destroyedInteractEventsSkipped++;
        return;
      }
      var _0x5a1a6b = _0x2099d0.table && typeof _0x2099d0.table.get === "function" && _0x2099d0.table.get(_0x2dd948.interactableActivate) || _0x2099d0.orig.interactableActivate;
      if (typeof _0x5a1a6b === "function") {
        _0x5a1a6b(_0x178f69 | 0, 0);
        _0x2099d0.stats.interactEventsRestored++;
      }
    };
  }
  function _0x1a383c(_0x5eb231) {
    if (!_0x5eb231 || !_0x5eb231.table || !_0x5eb231.memory) {
      throw new Error("install930 requires { table, memory }");
    }
    var _0x1581bd = _0x5eb231.table;
    var _0xc40979 = _0x4882f8.get(_0x1581bd);
    if (_0xc40979 && _0xc40979.installed) {
      _0x359123.lastRecord = _0xc40979;
      _0x4c8f56();
      return false;
    }
    var _0x4b8e32 = _0x1581bd.get(_0x2dd948.pickupOnDisable);
    if (_0x4b8e32 && _0x4b8e32.__ss930 === true) {
      if (_0x4b8e32.__ss930Record) {
        _0x4882f8.set(_0x1581bd, _0x4b8e32.__ss930Record);
        _0x359123.lastRecord = _0x4b8e32.__ss930Record;
      }
      _0x4c8f56();
      return false;
    }
    var _0x4b1fd1 = _0x1581bd.get(_0x2dd948.interactableActivate);
    if (typeof _0x4b8e32 !== "function") {
      throw new Error("install930: slot " + _0x2dd948.pickupOnDisable + " (CollectableItemPickup::OnDisable) is empty");
    }
    if (typeof _0x4b1fd1 !== "function") {
      throw new Error("install930: slot " + _0x2dd948.interactableActivate + " (InteractableBase::Activate) is empty");
    }
    var _0x218cd7 = {
      installed: false,
      installedAt: null,
      table: _0x1581bd,
      memory: _0x5eb231.memory,
      cachedBuf: null,
      cachedU32: null,
      cachedDv: null,
      orig: {
        pickupOnDisable: _0x4b8e32,
        interactableActivate: _0x4b1fd1
      },
      hookedCount: 0,
      hookedSlots: [],
      typeErrors: 0,
      backend: null,
      stats: _0x4a0f13()
    };
    var _0x581dc5 = _0x52317b(_0x218cd7);
    var _0x28035b = typeof WebAssembly !== "undefined" && _0x1581bd instanceof WebAssembly.Table;
    var _0x5ec67b = null;
    if (!_0x28035b) {
      _0x5ec67b = _0x581dc5;
      _0x218cd7.backend = "js";
      try {
        _0x5ec67b.__ss930 = true;
        _0x5ec67b.__ss930Record = _0x218cd7;
      } catch (_0x3dda13) {}
      _0x1581bd.set(_0x2dd948.pickupOnDisable, _0x5ec67b);
    } else {
      try {
        _0x5ec67b = _0x1e1dbd([{
          arity: 2,
          js: _0x581dc5
        }])[0];
        _0x218cd7.backend = "wasm";
      } catch (_0x2901d0) {
        _0x351d70("single-module build failed, per-hook fallback: " + (_0x2901d0 && _0x2901d0.message ? _0x2901d0.message : _0x2901d0));
        try {
          _0x5ec67b = _0x5e208e(_0x581dc5);
          _0x218cd7.backend = "wasm-fallback";
        } catch (_0x899487) {
          _0x218cd7.typeErrors++;
          _0x351d70("fallback build failed: " + (_0x899487 && _0x899487.message ? _0x899487.message : _0x899487));
          _0x4c8f56();
          return false;
        }
      }
      try {
        _0x5ec67b.__ss930 = true;
        _0x5ec67b.__ss930Record = _0x218cd7;
      } catch (_0x4113f9) {}
      try {
        _0x1581bd.set(_0x2dd948.pickupOnDisable, _0x5ec67b);
      } catch (_0x360a1e) {
        _0x218cd7.typeErrors++;
        _0x351d70("table.set(" + _0x2dd948.pickupOnDisable + ") failed: " + (_0x360a1e && _0x360a1e.message ? _0x360a1e.message : _0x360a1e));
        _0x4c8f56();
        return false;
      }
    }
    _0x218cd7.installedFn = _0x5ec67b;
    _0x218cd7.hookedSlots = [_0x2dd948.pickupOnDisable];
    _0x218cd7.hookedCount = 1;
    _0x218cd7.installed = true;
    try {
      _0x218cd7.installedAt = new Date().toISOString();
    } catch (_0xe542d7) {
      _0x218cd7.installedAt = "t";
    }
    _0x4882f8.set(_0x1581bd, _0x218cd7);
    _0x359123.lastRecord = _0x218cd7;
    _0x4c8f56();
    return true;
  }
  function _0x131abf(_0x4c9589) {
    var _0x491516 = _0x4c9589 || _0x359123.lastRecord && _0x359123.lastRecord.table;
    if (!_0x491516) {
      return false;
    }
    var _0x50749a = _0x4882f8.get(_0x491516);
    if (!_0x50749a || !_0x50749a.installed) {
      return false;
    }
    if (_0x50749a.installedFn && _0x491516.get(_0x2dd948.pickupOnDisable) !== _0x50749a.installedFn) {
      _0x351d70("uninstall930 refused: slot ownership changed");
      return false;
    }
    _0x491516.set(_0x2dd948.pickupOnDisable, _0x50749a.orig.pickupOnDisable);
    if (_0x491516.get(_0x2dd948.pickupOnDisable) !== _0x50749a.orig.pickupOnDisable) {
      return false;
    }
    _0x50749a.installed = false;
    _0x50749a.hookedSlots = [];
    _0x50749a.hookedCount = 0;
    _0x50749a.cachedBuf = null;
    _0x50749a.cachedU32 = null;
    _0x50749a.cachedDv = null;
    _0x4882f8.delete(_0x491516);
    _0x4c8f56();
    return true;
  }
  function _0x327a7b(_0x23d8eb) {
    var _0xff12d4 = _0x23d8eb ? _0x4882f8.get(_0x23d8eb) : _0x359123.lastRecord;
    if (_0xff12d4) {
      _0xff12d4.stats = _0x4a0f13();
    }
  }
  function _0x5b6957(_0x128b3f) {
    var _0x4984ac = _0x128b3f ? _0x4882f8.get(_0x128b3f) : _0x359123.lastRecord;
    if (!_0x4984ac) {
      return Object.assign(_0x4a0f13(), {
        installed: false,
        hookedCount: 0,
        hookedSlots: [],
        typeErrors: 0,
        backend: null
      });
    }
    return Object.assign({}, _0x4984ac.stats, {
      installed: _0x4984ac.installed,
      hookedCount: _0x4984ac.hookedCount,
      hookedSlots: _0x4984ac.hookedSlots.slice(),
      typeErrors: _0x4984ac.typeErrors,
      backend: _0x4984ac.backend
    });
  }
  var _0x2166d4 = Object.assign({}, _0x2dd948);
  var _0x56ab1c = Object.assign({}, _0xfbebea);
  function _0x438e74(_0x4e45ce, _0x2f532a) {
    if (!_0x4e45ce || typeof _0x4e45ce !== "object") {
      return null;
    }
    var _0x3aeb6f = _0x4e45ce.kl || _0x4e45ce.__indirect_function_table || _0x4e45ce.wasmTable || _0x2f532a && _0x2f532a.env && (_0x2f532a.env.__indirect_function_table || _0x2f532a.env.wasmTable) || null;
    if (_0x3aeb6f && typeof _0x3aeb6f.get === "function" && _0x3aeb6f.length > _0x2dd948.interactableActivate) {
      return _0x3aeb6f;
    }
    if (typeof WebAssembly !== "undefined") {
      var _0x314e60 = null;
      var _0x450518 = [];
      try {
        _0x450518 = Object.keys(_0x4e45ce);
      } catch (_0x3ed549) {}
      for (var _0x286d6c = 0; _0x286d6c < _0x450518.length; _0x286d6c++) {
        var _0x5c6f76 = null;
        try {
          _0x5c6f76 = _0x4e45ce[_0x450518[_0x286d6c]];
        } catch (_0x526180) {
          continue;
        }
        if (_0x5c6f76 instanceof WebAssembly.Table && _0x5c6f76.length > _0x2dd948.interactableActivate) {
          if (!_0x314e60 || _0x5c6f76.length > _0x314e60.length) {
            _0x314e60 = _0x5c6f76;
          }
        }
      }
      if (_0x314e60) {
        return _0x314e60;
      }
    }
    return null;
  }
  function _0x4a4b3c(_0x2d11c5, _0x2e4c7e) {
    if (!_0x2d11c5 || typeof _0x2d11c5 !== "object") {
      return null;
    }
    var _0x4c9fea = _0x2d11c5.Kk || _0x2d11c5.il || _0x2d11c5.memory || _0x2d11c5.wasmMemory || _0x2e4c7e && _0x2e4c7e.env && (_0x2e4c7e.env.memory || _0x2e4c7e.env.wasmMemory) || null;
    if (_0x4c9fea && _0x4c9fea.buffer) {
      return _0x4c9fea;
    }
    if (typeof WebAssembly !== "undefined") {
      var _0x2e6414 = [];
      try {
        _0x2e6414 = Object.keys(_0x2d11c5);
      } catch (_0x1d3b38) {}
      for (var _0x199cfe = 0; _0x199cfe < _0x2e6414.length; _0x199cfe++) {
        var _0x2f1f00 = null;
        try {
          _0x2f1f00 = _0x2d11c5[_0x2e6414[_0x199cfe]];
        } catch (_0x8fdfd9) {
          continue;
        }
        if (_0x2f1f00 instanceof WebAssembly.Memory) {
          return _0x2f1f00;
        }
      }
    }
    return null;
  }
  function _0x1b5b57(_0x22c16a) {
    try {
      var _0x57f49e = _0x22c16a && _0x22c16a.unityInstance;
      var _0x228d58 = _0x57f49e && _0x57f49e.Module || _0x22c16a && _0x22c16a.Module || null;
      if (!_0x228d58) {
        return null;
      }
      if (_0x228d58.asm) {
        var _0x392abd = _0x438e74(_0x228d58.asm, null);
        if (_0x392abd) {
          return _0x392abd;
        }
      }
      if (_0x228d58.wasmTable && typeof _0x228d58.wasmTable.get === "function" && _0x228d58.wasmTable.length > _0x2dd948.interactableActivate) {
        return _0x228d58.wasmTable;
      }
    } catch (_0x3cc6a7) {}
    return null;
  }
  function _0x5b10d9(_0x468186) {
    try {
      var _0x199928 = _0x468186 && _0x468186.unityInstance;
      var _0x1c311a = _0x199928 && _0x199928.Module || _0x468186 && _0x468186.Module || null;
      if (!_0x1c311a) {
        return null;
      }
      if (_0x1c311a.asm) {
        var _0x30344d = _0x4a4b3c(_0x1c311a.asm, null);
        if (_0x30344d) {
          return _0x30344d;
        }
      }
      if (typeof WebAssembly !== "undefined" && _0x1c311a.wasmMemory instanceof WebAssembly.Memory) {
        return _0x1c311a.wasmMemory;
      }
      if (_0x1c311a.HEAPU8 && _0x1c311a.HEAPU8.buffer) {
        return {
          get buffer() {
            try {
              return _0x1c311a.HEAPU8.buffer;
            } catch (_0x28d970) {
              return null;
            }
          }
        };
      }
    } catch (_0x2d5857) {}
    return null;
  }
  var _0x20229b = _0x502fa4.__ssSharedMethodReconciler936 || _0x502fa4.__ssSharedMethodReconciler930 || {
    patchId: "936-shared-method-divergence-reconciler-v2",
    version: "954-binary-trampoline-v3+4gb-grow-and-ownership-safe",
    installed: false,
    installedAt: null,
    hookedCount: 0,
    hookedSlots: [],
    typeErrors: 0,
    backend: null,
    notes: _0x359123.notes
  };
  _0x20229b.patchId = "936-shared-method-divergence-reconciler-v2";
  _0x20229b.version = "936-binary-trampoline-v2+4gb-grow-safe";
  _0x20229b.notes = _0x359123.notes;
  function _0x4c8f56() {
    var _0x497f2c = _0x359123.lastRecord;
    _0x20229b.installed = Boolean(_0x497f2c && _0x497f2c.installed);
    _0x20229b.installedAt = _0x497f2c && _0x497f2c.installed ? _0x497f2c.installedAt : null;
    _0x20229b.hookedCount = _0x497f2c && _0x497f2c.installed ? _0x497f2c.hookedCount : 0;
    _0x20229b.hookedSlots = _0x497f2c && _0x497f2c.installed ? _0x497f2c.hookedSlots.slice() : [];
    _0x20229b.typeErrors = _0x497f2c ? _0x497f2c.typeErrors : 0;
    _0x20229b.backend = _0x497f2c ? _0x497f2c.backend : null;
  }
  function _0x41d558(_0x557709) {
    try {
      var _0x582988 = _0x557709 && _0x557709.location && typeof _0x557709.location.search === "string" ? _0x557709.location.search : "";
      return /(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(_0x582988);
    } catch (_0x75ac56) {
      return false;
    }
  }
  function _0x239eb6(_0x5e5aee) {
    var _0x279637 = _0x5e5aee || _0x502fa4;
    if (_0x41d558(_0x279637)) {
      return false;
    }
    var _0x1dc44d = _0x1b5b57(_0x279637);
    if (!_0x1dc44d) {
      return Boolean(_0x359123.lastRecord && _0x359123.lastRecord.installed);
    }
    var _0x755527 = _0x4882f8.get(_0x1dc44d);
    if (_0x755527 && _0x755527.installed) {
      _0x359123.lastRecord = _0x755527;
      _0x4c8f56();
      return true;
    }
    var _0x2ed357 = _0x5b10d9(_0x279637);
    if (!_0x2ed357) {
      return false;
    }
    try {
      _0x1a383c({
        table: _0x1dc44d,
        memory: _0x2ed357
      });
    } catch (_0x35e3ee) {
      _0x351d70("install threw: " + String(_0x35e3ee && _0x35e3ee.message || _0x35e3ee).slice(0, 160));
      _0x4c8f56();
      return false;
    }
    _0x4c8f56();
    return Boolean(_0x20229b.installed && _0x20229b.hookedCount >= 1);
  }
  function _0x400922() {
    try {
      _0x239eb6(_0x502fa4);
    } catch (_0x2fd24f) {}
    _0x4c8f56();
    return {
      patchId: _0x20229b.patchId,
      version: _0x20229b.version,
      installed: _0x20229b.installed,
      installedAt: _0x20229b.installedAt,
      hookedCount: _0x20229b.hookedCount,
      hookedSlots: _0x20229b.hookedSlots.slice(),
      typeErrors: _0x20229b.typeErrors,
      backend: _0x20229b.backend,
      stats: _0x5b6957(),
      notes: _0x359123.notes.slice(-20)
    };
  }
  _0x20229b.install = _0x1a383c;
  _0x20229b.uninstall = _0x131abf;
  _0x20229b.stats = _0x5b6957;
  _0x20229b.resetStats = _0x327a7b;
  _0x20229b.tryInstall = function () {
    return _0x239eb6(_0x502fa4);
  };
  _0x20229b.status = _0x400922;
  _0x20229b.getStatus = _0x400922;
  _0x20229b.slots = _0x2166d4;
  _0x20229b.offsets = _0x56ab1c;
  _0x502fa4.__ssSharedMethodReconciler930 = _0x20229b;
  _0x502fa4.__ssSharedMethodReconciler936 = _0x20229b;
  _0x502fa4.__sharedMethodPatch930 = _0x20229b;
  _0x502fa4.__sharedMethodPatch936 = _0x20229b;
  _0x502fa4.__patch930 = _0x20229b;
  _0x502fa4.__patch936 = _0x20229b;
  _0x502fa4.__ssSharedMethodReconcilerStatus930 = _0x400922;
  _0x502fa4.__ssSharedMethodReconcilerStatus936 = _0x400922;
  _0x4c8f56();
  function _0x13cf33(_0x9a619e) {
    if (!_0x9a619e || typeof WebAssembly === "undefined") {
      return false;
    }
    try {
      var _0x26e537 = _0x9a619e.location && typeof _0x9a619e.location.search === "string" ? _0x9a619e.location.search : "";
      if (/(?:^\?|&)patch930=(?:0|off|false)(?:&|$)/i.test(_0x26e537)) {
        return false;
      }
    } catch (_0x1ac3d5) {}
    if (!_0x9a619e.__ssPatch936SharedWasmHookInstalled) {
      _0x9a619e.__ssPatch936SharedWasmHookInstalled = true;
      var _0x439ed6 = WebAssembly.instantiate;
      if (typeof _0x439ed6 === "function") {
        WebAssembly.instantiate = function (_0x31d3c5, _0x350196) {
          return _0x439ed6.call(WebAssembly, _0x31d3c5, _0x350196).then(function (_0x4a7539) {
            try {
              var _0x49f093 = _0x4a7539 && _0x4a7539.instance ? _0x4a7539.instance : _0x4a7539;
              if (_0x49f093 && _0x49f093.exports) {
                var _0x158371 = _0x438e74(_0x49f093.exports, _0x350196);
                var _0x3d27af = _0x4a4b3c(_0x49f093.exports, _0x350196);
                if (_0x158371 && _0x3d27af) {
                  _0x1a383c({
                    table: _0x158371,
                    memory: _0x3d27af
                  });
                }
              }
            } catch (_0x4ff18d) {}
            return _0x4a7539;
          });
        };
      }
      var _0x481d23 = WebAssembly.instantiateStreaming;
      if (typeof _0x481d23 === "function") {
        WebAssembly.instantiateStreaming = function (_0x35a8f0, _0x13576d) {
          return _0x481d23.call(WebAssembly, _0x35a8f0, _0x13576d).then(function (_0x4ef3f4) {
            try {
              var _0x770d23 = _0x4ef3f4 && _0x4ef3f4.instance ? _0x4ef3f4.instance : _0x4ef3f4;
              if (_0x770d23 && _0x770d23.exports) {
                var _0x580697 = _0x438e74(_0x770d23.exports, _0x13576d);
                var _0x25b8d6 = _0x4a4b3c(_0x770d23.exports, _0x13576d);
                if (_0x580697 && _0x25b8d6) {
                  _0x1a383c({
                    table: _0x580697,
                    memory: _0x25b8d6
                  });
                }
              }
            } catch (_0x487c7c) {}
            return _0x4ef3f4;
          });
        };
      }
    }
    try {
      _0x239eb6(_0x9a619e);
    } catch (_0x4d63d2) {}
    if (!_0x9a619e.__ssPatch936SharedPollInstalled && (!_0x20229b.installed || !(_0x20229b.hookedCount >= 1))) {
      _0x9a619e.__ssPatch936SharedPollInstalled = true;
      var _0x17f1af = 0;
      var _0x4cac9b = setInterval(function () {
        _0x17f1af++;
        var _0x5e58f1 = false;
        try {
          _0x5e58f1 = _0x239eb6(_0x9a619e);
        } catch (_0x4d782e) {}
        if (_0x5e58f1 || _0x17f1af >= 240) {
          try {
            clearInterval(_0x4cac9b);
          } catch (_0x47e29f) {}
          if (_0x5e58f1) {
            _0x351d70("hooked after " + _0x17f1af + " poll(s)");
          }
        }
      }, 500);
    }
    return true;
  }
  if (typeof window !== "undefined") {
    _0x13cf33(window);
  }
  if (typeof exports === "object" && typeof module === "object" && module.exports) {
    exports.install930 = _0x1a383c;
    exports.uninstall930 = _0x131abf;
    exports.stats930 = _0x5b6957;
    exports.slots930 = _0x2166d4;
    exports.offsets930 = _0x56ab1c;
    exports.resetStats930 = _0x327a7b;
    exports.install936 = _0x1a383c;
    exports.uninstall936 = _0x131abf;
    exports.stats936 = _0x5b6957;
    exports.slots936 = _0x2166d4;
    exports.offsets936 = _0x56ab1c;
    exports.resetStats936 = _0x327a7b;
    exports.status936 = _0x400922;
    exports.installBrowserAutoHook936 = _0x13cf33;
  }
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x2d794a) {
  'use strict';

  var _0x2028fc = Object.freeze({
    SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT: 68067,
    EVENT_SYSTEM_GET_CURRENT: 137227,
    COMPONENT_GET_GAMEOBJECT: 28128,
    OBJECT_OP_INEQUALITY: 29783
  });
  var _0x239d8d = Object.freeze({
    SM_STATE: 8,
    SM_THIS: 16,
    EVENT_SYSTEM_CURRENT_SELECTED: 36
  });
  var _0x9a543c = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127, 2, 7, 1, 1, 101, 1, 102, 0, 0, 3, 2, 1, 0, 7, 5, 1, 1, 116, 0, 1, 10, 10, 1, 8, 0, 32, 0, 32, 1, 16, 0, 11]);
  var _0x1d1bae = null;
  function _0x54cd19(_0x411fbe) {
    if (!_0x1d1bae) {
      _0x1d1bae = new WebAssembly.Module(_0x9a543c);
    }
    return new WebAssembly.Instance(_0x1d1bae, {
      e: {
        f: _0x411fbe
      }
    }).exports.t;
  }
  var _0x3ca64a = _0x2d794a.__ssCoroutineTableMap936 ||= new WeakMap();
  var _0xdd25ec = _0x2d794a.__ssCoroutineShared936 ||= {
    lastActiveRecord: null,
    notes: []
  };
  function _0x1890a6(_0x2ec115) {
    if (_0xdd25ec.notes.length < 200) {
      _0xdd25ec.notes.push(String(_0x2ec115));
    }
  }
  function _0x987567(_0x5f3456) {
    if (!_0x5f3456) {
      return null;
    }
    try {
      if (typeof _0x5f3456 === "function") {
        _0x5f3456 = _0x5f3456();
      }
      if (!_0x5f3456) {
        return null;
      }
      var _0x32f06f = _0x5f3456 instanceof ArrayBuffer || typeof SharedArrayBuffer !== "undefined" && _0x5f3456 instanceof SharedArrayBuffer;
      var _0x19d7fc = _0x32f06f ? _0x5f3456 : _0x5f3456.buffer || null;
      if (!_0x19d7fc || typeof _0x19d7fc.byteLength !== "number" || _0x19d7fc.detached === true) {
        return null;
      }
      return _0x19d7fc;
    } catch (_0x29575d) {
      return null;
    }
  }
  function _0x12e881(_0x16b00b, _0x201e8b) {
    if (_0x16b00b && typeof _0x16b00b.getUint32 === "function" && typeof _0x16b00b.byteLength === "number") {
      if (_0x16b00b.detached === true || _0x16b00b.buffer && _0x16b00b.buffer.detached === true) {
        return null;
      }
      return _0x16b00b;
    }
    var _0x111403 = _0x987567(_0x16b00b);
    if (!_0x111403) {
      return null;
    }
    if (_0x201e8b.buf !== _0x111403 || !_0x201e8b.dv) {
      _0x201e8b.buf = _0x111403;
      _0x201e8b.dv = new DataView(_0x111403);
    }
    return _0x201e8b.dv;
  }
  function _0x4c0c23(_0x5f090f, _0x38920b, _0x318431) {
    if (!_0x5f090f || _0x5f090f.detached === true || _0x5f090f.buffer && _0x5f090f.buffer.detached === true) {
      return false;
    }
    var _0x1faaff = _0x38920b >>> 0;
    if (!Number.isInteger(_0x318431) || _0x318431 < 0 || _0x318431 > 4294967296) {
      return false;
    }
    if (_0x1faaff > 4294967296 - _0x318431) {
      return false;
    }
    return _0x1faaff + _0x318431 <= _0x5f090f.byteLength;
  }
  function _0x6b2941(_0x39dd5e, _0xaad567) {
    if (typeof _0x39dd5e.getInt32 === "function") {
      return _0x39dd5e.getInt32(_0xaad567, true) | 0;
    }
    return _0x39dd5e.getUint32(_0xaad567, true) | 0;
  }
  function _0x4f2a35(_0x21da26, _0x148cf5, _0x1ae2b0) {
    if (typeof _0x21da26.setInt32 === "function") {
      _0x21da26.setInt32(_0x148cf5, _0x1ae2b0, true);
      return;
    }
    if (typeof _0x21da26.setUint32 === "function") {
      _0x21da26.setUint32(_0x148cf5, _0x1ae2b0 >>> 0, true);
      return;
    }
    throw new TypeError("patch954(932): memory adapter is not writable");
  }
  function _0x5c6759(_0x3b48da, _0x45df93) {
    if (typeof _0x3b48da.length === "number" && _0x45df93 >= _0x3b48da.length) {
      return null;
    }
    var _0x5dacfe = _0x3b48da.get(_0x45df93);
    if (typeof _0x5dacfe === "function") {
      return _0x5dacfe;
    } else {
      return null;
    }
  }
  function _0x594a7e(_0x2624cf) {
    if (!_0x2624cf || !_0x2624cf.table || typeof _0x2624cf.table.get !== "function" || typeof _0x2624cf.table.set !== "function") {
      throw new TypeError("patch954(932): opts.table is required");
    }
    if (!_0x2624cf.memory) {
      throw new TypeError("patch954(932): opts.memory is required");
    }
    var _0x33fe60 = _0x2624cf.table;
    var _0x5613fe = _0x3ca64a.get(_0x33fe60);
    if (_0x5613fe && _0x5613fe.rollbackFailed) {
      throw new Error("patch954(932): prior installation rollback failed");
    }
    if (_0x5613fe && _0x5613fe.installed) {
      _0xdd25ec.lastActiveRecord = _0x5613fe;
      return _0x5613fe;
    }
    var _0x517bf9 = _0x2028fc.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT;
    if (typeof _0x33fe60.length === "number" && _0x517bf9 >= _0x33fe60.length) {
      throw new RangeError("patch954(932): table is smaller than slot " + _0x517bf9);
    }
    var _0x4b23be = _0x33fe60.get(_0x517bf9);
    if (_0x4b23be && _0x4b23be.__ss932 === true && _0x4b23be.__ss932Record) {
      var _0x52b030 = _0x4b23be.__ss932Record;
      _0x3ca64a.set(_0x33fe60, _0x52b030);
      _0xdd25ec.lastActiveRecord = _0x52b030;
      return _0x52b030;
    }
    if (typeof _0x4b23be !== "function") {
      throw new Error("patch954(932): slot " + _0x517bf9 + " is null/unpopulated");
    }
    var _0x3a6c97 = typeof WebAssembly !== "undefined" && typeof WebAssembly.Table === "function" && _0x33fe60 instanceof WebAssembly.Table;
    if (_0x3a6c97) {
      [_0x2028fc.EVENT_SYSTEM_GET_CURRENT, _0x2028fc.COMPONENT_GET_GAMEOBJECT, _0x2028fc.OBJECT_OP_INEQUALITY].forEach(function (_0x218a83) {
        if (!_0x5c6759(_0x33fe60, _0x218a83)) {
          throw new Error("patch954(932): required helper is missing at " + _0x218a83);
        }
      });
    }
    var _0x569342 = {
      buf: null,
      dv: null
    };
    var _0x5c0659 = {
      installed: false,
      targetSlot: _0x517bf9,
      totalCalls: 0,
      postWaitChecks: 0,
      shortCircuitedSelfDeselectCount: 0,
      shortCircuitedState1Count: 0,
      shortCircuitedState3Count: 0,
      delegatedToOrigCount: 0,
      changedSnapshotSkipped: 0,
      errors: 0
    };
    function _0x51bdc8(_0xaf6b91, _0x5deaa8) {
      _0x5c0659.totalCalls++;
      var _0x2636cc = _0xaf6b91 >>> 0;
      if (_0x2636cc !== 0) {
        try {
          var _0x9e1b63 = _0x12e881(_0x2624cf.memory, _0x569342);
          if (_0x9e1b63 && _0x2636cc <= 4294967295 - _0x239d8d.SM_THIS && _0x4c0c23(_0x9e1b63, _0x2636cc + _0x239d8d.SM_STATE, 4) && _0x4c0c23(_0x9e1b63, _0x2636cc + _0x239d8d.SM_THIS, 4)) {
            var _0x55ab8b = _0x2636cc + _0x239d8d.SM_STATE;
            var _0x28fa64 = _0x2636cc + _0x239d8d.SM_THIS;
            var _0x1be1a8 = _0x6b2941(_0x9e1b63, _0x55ab8b);
            if (_0x1be1a8 === 1 || _0x1be1a8 === 3) {
              _0x5c0659.postWaitChecks++;
              var _0x2c4e04 = _0x9e1b63.getUint32(_0x28fa64, true) >>> 0;
              var _0x3b1202 = _0x5c6759(_0x33fe60, _0x2028fc.EVENT_SYSTEM_GET_CURRENT);
              var _0x5a3d69 = _0x5c6759(_0x33fe60, _0x2028fc.COMPONENT_GET_GAMEOBJECT);
              if (_0x2c4e04 !== 0 && _0x3b1202 && _0x5a3d69) {
                var _0x304568 = _0x3b1202(0) >>> 0;
                _0x9e1b63 = _0x12e881(_0x2624cf.memory, _0x569342);
                if (_0x304568 !== 0 && _0x9e1b63 && _0x304568 <= 4294967295 - _0x239d8d.EVENT_SYSTEM_CURRENT_SELECTED) {
                  var _0x5c6169 = _0x304568 + _0x239d8d.EVENT_SYSTEM_CURRENT_SELECTED;
                  if (_0x4c0c23(_0x9e1b63, _0x5c6169, 4)) {
                    var _0x310b4b = _0x9e1b63.getUint32(_0x5c6169, true) >>> 0;
                    if (_0x310b4b !== 0) {
                      var _0xac2fc3 = _0x5a3d69(_0x2c4e04 | 0, 0) >>> 0;
                      var _0x1fce81 = _0x5c6759(_0x33fe60, _0x2028fc.OBJECT_OP_INEQUALITY);
                      var _0x23669a = false;
                      if (_0x1fce81) {
                        _0x23669a = _0xac2fc3 !== 0 && (_0x1fce81(_0x310b4b | 0, _0xac2fc3 | 0, 0) | 0) === 0;
                      } else {
                        _0x23669a = _0xac2fc3 !== 0 && _0x310b4b === _0xac2fc3;
                      }
                      if (_0x23669a) {
                        var _0x3c1907 = _0x3b1202(0) >>> 0;
                        _0x9e1b63 = _0x12e881(_0x2624cf.memory, _0x569342);
                        if (_0x3c1907 === _0x304568 && _0x9e1b63 && _0x4c0c23(_0x9e1b63, _0x55ab8b, 4) && _0x4c0c23(_0x9e1b63, _0x28fa64, 4) && _0x4c0c23(_0x9e1b63, _0x5c6169, 4) && _0x6b2941(_0x9e1b63, _0x55ab8b) === _0x1be1a8 && _0x9e1b63.getUint32(_0x28fa64, true) >>> 0 === _0x2c4e04 && _0x9e1b63.getUint32(_0x5c6169, true) >>> 0 === _0x310b4b) {
                          _0x4f2a35(_0x9e1b63, _0x55ab8b, -1);
                          _0x5c0659.shortCircuitedSelfDeselectCount++;
                          if (_0x1be1a8 === 1) {
                            _0x5c0659.shortCircuitedState1Count++;
                          } else {
                            _0x5c0659.shortCircuitedState3Count++;
                          }
                          return 0;
                        }
                        _0x5c0659.changedSnapshotSkipped++;
                      }
                    }
                  }
                }
              }
            }
          }
        } catch (_0x4f9b10) {
          _0x5c0659.errors++;
        }
      }
      _0x5c0659.delegatedToOrigCount++;
      return _0x4b23be(_0xaf6b91 | 0, _0x5deaa8 | 0) | 0;
    }
    var _0x5a9ac3 = _0x3a6c97 ? _0x54cd19(_0x51bdc8) : _0x51bdc8;
    var _0x264177;
    try {
      _0x264177 = new Date().toISOString();
    } catch (_0x59d530) {
      _0x264177 = "t";
    }
    var _0x18cb0c = {
      installed: false,
      installedAt: _0x264177,
      table: _0x33fe60,
      targetSlot: _0x517bf9,
      origValidateDeselectMoveNext: _0x4b23be,
      wasmTrampoline: _0x5a9ac3,
      rollbackFailed: false,
      stats: _0x5c0659,
      uninstall: function () {
        return _0x2b26a5(_0x33fe60);
      }
    };
    try {
      _0x5a9ac3.__ss932 = true;
      _0x5a9ac3.__ss954 = true;
      _0x5a9ac3.__ss932Record = _0x18cb0c;
    } catch (_0x4a9e5e) {}
    try {
      if (_0x33fe60.get(_0x517bf9) !== _0x4b23be) {
        throw new Error("target changed during preparation");
      }
      _0x33fe60.set(_0x517bf9, _0x5a9ac3);
      if (_0x33fe60.get(_0x517bf9) !== _0x5a9ac3) {
        throw new Error("target write was not retained");
      }
    } catch (_0x105e1f) {
      try {
        var _0x55e490 = _0x33fe60.get(_0x517bf9);
        if (_0x55e490 === _0x5a9ac3) {
          _0x33fe60.set(_0x517bf9, _0x4b23be);
        }
        if (_0x33fe60.get(_0x517bf9) !== _0x4b23be) {
          throw new Error("original target was not restored");
        }
      } catch (_0x500e9d) {
        _0x18cb0c.rollbackFailed = true;
        _0x3ca64a.set(_0x33fe60, _0x18cb0c);
        _0xdd25ec.lastActiveRecord = _0x18cb0c;
        _0x1890a6("installation rollback failed: " + String(_0x500e9d && _0x500e9d.message || _0x500e9d));
      }
      throw _0x105e1f;
    }
    _0x18cb0c.installed = true;
    _0x5c0659.installed = true;
    _0x3ca64a.set(_0x33fe60, _0x18cb0c);
    _0xdd25ec.lastActiveRecord = _0x18cb0c;
    return _0x18cb0c;
  }
  function _0x2b26a5(_0x4dbb73) {
    var _0x50d484 = _0x4dbb73 || _0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.table;
    if (!_0x50d484) {
      return false;
    }
    var _0x509e21 = _0x3ca64a.get(_0x50d484);
    if (!_0x509e21 || !_0x509e21.installed) {
      return false;
    }
    if (_0x50d484.get(_0x509e21.targetSlot) !== _0x509e21.wasmTrampoline) {
      _0x1890a6("uninstall refused: target ownership changed");
      return false;
    }
    _0x50d484.set(_0x509e21.targetSlot, _0x509e21.origValidateDeselectMoveNext);
    if (_0x50d484.get(_0x509e21.targetSlot) !== _0x509e21.origValidateDeselectMoveNext) {
      return false;
    }
    _0x509e21.installed = false;
    _0x509e21.stats.installed = false;
    _0x3ca64a.delete(_0x50d484);
    if (_0xdd25ec.lastActiveRecord === _0x509e21) {
      _0xdd25ec.lastActiveRecord = null;
    }
    return true;
  }
  function _0x19a05e(_0x5e01da) {
    var _0x30228a = _0x5e01da ? _0x3ca64a.get(_0x5e01da) : _0xdd25ec.lastActiveRecord;
    if (_0x30228a) {
      return Object.assign({}, _0x30228a.stats);
    } else {
      return null;
    }
  }
  function _0x3dbff4(_0x17e481) {
    try {
      var _0x279192 = _0x17e481 && _0x17e481.location && typeof _0x17e481.location.search === "string" ? _0x17e481.location.search : "";
      return /(?:^\?|&)patch932=(?:0|off|false)(?:&|$)/i.test(_0x279192);
    } catch (_0x30b0e7) {
      return false;
    }
  }
  function _0x255758(_0x4271ef, _0x3a06a3) {
    if (!_0x4271ef || typeof _0x4271ef !== "object") {
      return null;
    }
    var _0x16886d = _0x4271ef.__indirect_function_table || _0x4271ef.wasmTable || _0x4271ef.kl || _0x3a06a3 && _0x3a06a3.env && (_0x3a06a3.env.__indirect_function_table || _0x3a06a3.env.wasmTable) || null;
    if (_0x16886d && typeof _0x16886d.get === "function" && typeof _0x16886d.set === "function" && typeof _0x16886d.length === "number" && _0x16886d.length > _0x2028fc.EVENT_SYSTEM_GET_CURRENT) {
      return _0x16886d;
    }
    var _0x342b5c = null;
    var _0x1fc075 = [];
    try {
      _0x1fc075 = Object.keys(_0x4271ef);
    } catch (_0x4c7940) {}
    for (var _0x9ad5da = 0; _0x9ad5da < _0x1fc075.length; _0x9ad5da++) {
      var _0x168496;
      try {
        _0x168496 = _0x4271ef[_0x1fc075[_0x9ad5da]];
      } catch (_0x23b2ff) {
        continue;
      }
      if (_0x168496 && typeof _0x168496.get === "function" && typeof _0x168496.set === "function" && typeof _0x168496.length === "number" && _0x168496.length > _0x2028fc.EVENT_SYSTEM_GET_CURRENT && (!_0x342b5c || _0x168496.length > _0x342b5c.length)) {
        _0x342b5c = _0x168496;
      }
    }
    return _0x342b5c;
  }
  function _0x143058(_0x412b16, _0x48cd05) {
    if (!_0x412b16 || typeof _0x412b16 !== "object") {
      return null;
    }
    var _0x27a152 = [_0x412b16.memory, _0x412b16.wasmMemory, _0x412b16.Kk, _0x412b16.il, _0x48cd05 && _0x48cd05.env && _0x48cd05.env.memory, _0x48cd05 && _0x48cd05.env && _0x48cd05.env.wasmMemory];
    for (var _0x2d30d6 = 0; _0x2d30d6 < _0x27a152.length; _0x2d30d6++) {
      var _0x506e1d = _0x27a152[_0x2d30d6];
      if (_0x506e1d && (_0x506e1d.buffer || typeof _0x506e1d.getUint32 === "function")) {
        return _0x506e1d;
      }
    }
    if (typeof WebAssembly !== "undefined") {
      var _0xe80550 = [];
      try {
        _0xe80550 = Object.keys(_0x412b16);
      } catch (_0x146b38) {}
      for (var _0x58716b = 0; _0x58716b < _0xe80550.length; _0x58716b++) {
        var _0xd6b087;
        try {
          _0xd6b087 = _0x412b16[_0xe80550[_0x58716b]];
        } catch (_0xa7021) {
          continue;
        }
        if (_0xd6b087 instanceof WebAssembly.Memory) {
          return _0xd6b087;
        }
      }
    }
    return null;
  }
  function _0x59b465(_0x564fdc, _0x567c91) {
    if (_0x3dbff4(_0x2d794a)) {
      return null;
    }
    var _0x132f25 = _0x255758(_0x564fdc, _0x567c91);
    var _0x8b85b1 = _0x143058(_0x564fdc, _0x567c91);
    if (!_0x132f25 || !_0x8b85b1) {
      return null;
    }
    try {
      return _0x594a7e({
        table: _0x132f25,
        memory: _0x8b85b1
      });
    } catch (_0x30b8ef) {
      return null;
    }
  }
  function _0x52ee0a(_0x432cca) {
    var _0x51f05c = _0x432cca || _0x2d794a;
    if (_0x3dbff4(_0x51f05c)) {
      return null;
    }
    try {
      var _0x3c10be = _0x51f05c.unityInstance && _0x51f05c.unityInstance.Module || _0x51f05c.Module || null;
      if (!_0x3c10be) {
        return null;
      }
      var _0x350ed2 = _0x3c10be.asm && _0x255758(_0x3c10be.asm, null);
      if (!_0x350ed2 && _0x3c10be.wasmTable && typeof _0x3c10be.wasmTable.get === "function" && _0x3c10be.wasmTable.length > _0x2028fc.EVENT_SYSTEM_GET_CURRENT) {
        _0x350ed2 = _0x3c10be.wasmTable;
      }
      var _0x298bcd = _0x3c10be.asm && _0x143058(_0x3c10be.asm, null);
      if (!_0x298bcd && _0x3c10be.wasmMemory && _0x3c10be.wasmMemory.buffer) {
        _0x298bcd = _0x3c10be.wasmMemory;
      }
      if (!_0x298bcd && _0x3c10be.HEAPU8 && _0x3c10be.HEAPU8.buffer) {
        _0x298bcd = function () {
          if (_0x3c10be.HEAPU8 && _0x3c10be.HEAPU8.buffer) {
            return _0x3c10be.HEAPU8.buffer;
          } else {
            return null;
          }
        };
      }
      if (!_0x350ed2 || !_0x298bcd) {
        return null;
      }
      return _0x594a7e({
        table: _0x350ed2,
        memory: _0x298bcd
      });
    } catch (_0x82643d) {
      _0x1890a6("tryInstallFromModule error: " + String(_0x82643d && _0x82643d.message || _0x82643d).slice(0, 160));
      return null;
    }
  }
  function _0x2c5cdb(_0x21b052) {
    if (!_0x21b052 || typeof WebAssembly === "undefined" || _0x3dbff4(_0x21b052)) {
      return false;
    }
    if (!_0x21b052.__ssPatch932WasmHookInstalled) {
      _0x21b052.__ssPatch932WasmHookInstalled = true;
      var _0x5bcde3 = WebAssembly.instantiate;
      if (typeof _0x5bcde3 === "function") {
        WebAssembly.instantiate = function (_0x485f0c, _0x45d949) {
          return _0x5bcde3.call(WebAssembly, _0x485f0c, _0x45d949).then(function (_0x19bb32) {
            try {
              if (!_0x3dbff4(_0x21b052)) {
                var _0x84ea20 = _0x19bb32 && _0x19bb32.instance ? _0x19bb32.instance : _0x19bb32;
                if (_0x84ea20 && _0x84ea20.exports) {
                  _0x59b465(_0x84ea20.exports, _0x45d949);
                }
              }
            } catch (_0x4250f3) {}
            return _0x19bb32;
          });
        };
      }
      var _0x5aca2d = WebAssembly.instantiateStreaming;
      if (typeof _0x5aca2d === "function") {
        WebAssembly.instantiateStreaming = function (_0x2a3f68, _0x24857b) {
          return _0x5aca2d.call(WebAssembly, _0x2a3f68, _0x24857b).then(function (_0x2c1b6b) {
            try {
              if (!_0x3dbff4(_0x21b052)) {
                var _0x46bcf8 = _0x2c1b6b && _0x2c1b6b.instance ? _0x2c1b6b.instance : _0x2c1b6b;
                if (_0x46bcf8 && _0x46bcf8.exports) {
                  _0x59b465(_0x46bcf8.exports, _0x24857b);
                }
              }
            } catch (_0x1676ec) {}
            return _0x2c1b6b;
          });
        };
      }
    }
    try {
      _0x52ee0a(_0x21b052);
    } catch (_0x19ac63) {}
    if (typeof window !== "undefined" && _0x21b052 === window && !_0x21b052.__ssPatch932PollInstalled && (!_0xdd25ec.lastActiveRecord || !_0xdd25ec.lastActiveRecord.installed)) {
      _0x21b052.__ssPatch932PollInstalled = true;
      var _0x5a6349 = 0;
      var _0x5242d = setInterval(function () {
        _0x5a6349++;
        if (_0x3dbff4(_0x21b052)) {
          clearInterval(_0x5242d);
          return;
        }
        var _0x21bc18 = null;
        try {
          _0x21bc18 = _0x52ee0a(_0x21b052);
        } catch (_0x17339d) {}
        if (_0x21bc18 && _0x21bc18.installed || _0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.installed || _0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.rollbackFailed || _0x5a6349 >= 240) {
          try {
            clearInterval(_0x5242d);
          } catch (_0x51e648) {}
          if (_0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.installed) {
            _0x1890a6("hooked after " + _0x5a6349 + " poll(s)");
          }
        }
      }, 500);
    }
    return true;
  }
  function _0x3c2692() {
    try {
      if (!_0x3dbff4(_0x2d794a)) {
        _0x52ee0a(_0x2d794a);
      }
    } catch (_0x79c588) {}
    var _0x30dc4a = _0xdd25ec.lastActiveRecord;
    var _0x141eb1 = !!_0x30dc4a && !!_0x30dc4a.installed;
    return {
      patchId: "954-coroutine-closure-reconciler-v3",
      version: "954-binary-trampoline-v3+compare-before-write",
      installed: _0x141eb1,
      installedAt: _0x141eb1 ? _0x30dc4a.installedAt : null,
      targetSlot: _0x2028fc.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT,
      hookedCount: _0x141eb1 ? 1 : 0,
      hookedSlots: _0x141eb1 ? [_0x2028fc.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT] : [],
      stats: _0x19a05e(),
      rollbackFailed: !!_0x30dc4a && !!_0x30dc4a.rollbackFailed,
      notes: _0xdd25ec.notes.slice(-20)
    };
  }
  var _0x307552 = {
    patchId: "954-coroutine-closure-reconciler-v3",
    version: "954-binary-trampoline-v3+compare-before-write",
    SLOT_932: _0x2028fc,
    OFFSETS_932: _0x239d8d,
    SLOT_936: _0x2028fc,
    OFFSETS_936: _0x239d8d,
    SLOT_954: _0x2028fc,
    OFFSETS_954: _0x239d8d,
    TRAMPOLINE_WASM_I32_I32_TO_I32: _0x9a543c,
    makeWasmTrampolineI32I32ToI32: _0x54cd19,
    installCoroutineClosureReconciler932: _0x594a7e,
    uninstallCoroutineClosureReconciler932: _0x2b26a5,
    getPatch932Stats: _0x19a05e,
    installBrowserAutoHook932: _0x2c5cdb,
    installCoroutineClosureReconciler936: _0x594a7e,
    uninstallCoroutineClosureReconciler936: _0x2b26a5,
    getPatch936Stats: _0x19a05e,
    installBrowserAutoHook936: _0x2c5cdb,
    tryInstallFromExports936: _0x59b465,
    tryInstallFromModule936: _0x52ee0a,
    install: _0x594a7e,
    uninstall: _0x2b26a5,
    tryInstall: function () {
      return Boolean(_0x52ee0a(_0x2d794a));
    },
    status: _0x3c2692,
    getStatus: _0x3c2692
  };
  Object.defineProperties(_0x307552, {
    installed: {
      enumerable: true,
      get: function () {
        return Boolean(_0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.installed);
      }
    },
    targetSlot: {
      enumerable: true,
      get: function () {
        return _0x2028fc.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT;
      }
    },
    hookedCount: {
      enumerable: true,
      get: function () {
        if (_0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.installed) {
          return 1;
        } else {
          return 0;
        }
      }
    },
    hookedSlots: {
      enumerable: true,
      get: function () {
        if (_0xdd25ec.lastActiveRecord && _0xdd25ec.lastActiveRecord.installed) {
          return [_0x2028fc.SAVE_SLOT_VALIDATE_DESELECT_MOVENEXT];
        } else {
          return [];
        }
      }
    },
    stats: {
      enumerable: true,
      get: function () {
        return _0x19a05e();
      }
    }
  });
  _0x2d794a.__ssCoroutineClosureReconciler932 = _0x307552;
  _0x2d794a.__ssCoroutineClosureReconciler936 = _0x307552;
  _0x2d794a.__ssCoroutineClosureReconciler954 = _0x307552;
  _0x2d794a.__coroutineClosurePatch932 = _0x307552;
  _0x2d794a.__coroutineClosurePatch936 = _0x307552;
  _0x2d794a.__coroutineClosurePatch954 = _0x307552;
  _0x2d794a.__patch932 = _0x307552;
  _0x2d794a.__ssCoroutineClosureReconcilerStatus932 = _0x3c2692;
  _0x2d794a.__ssCoroutineClosureReconcilerStatus936 = _0x3c2692;
  _0x2d794a.__ssCoroutineClosureReconcilerStatus954 = _0x3c2692;
  if (typeof window !== "undefined") {
    _0x2c5cdb(window);
  }
  if (typeof exports === "object" && typeof module === "object" && module.exports) {
    module.exports = _0x307552;
  }
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0xafe7f3) {
  'use strict';

  if (_0xafe7f3.__ssTileMeshAssetLifecycle) {
    return;
  }
  let _0x4a1d3c = null;
  const _0x27e888 = new Map();
  const _0x54ff4b = new Map();
  const _0xbec6e4 = {
    awake: 0,
    destroy: 0,
    unloaded: 0,
    shared: 0,
    runtime: 0,
    invalid: 0,
    errors: 0
  };
  function _0x4c9dbb(_0x21f038) {
    const _0x37710f = new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 6, 1, 96, 2, 127, 127, 0, 2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 119, 0, 0]);
    return new WebAssembly.Instance(new WebAssembly.Module(_0x37710f), {
      e: {
        f: _0x21f038
      }
    }).exports.w;
  }
  function _0x2ee68f(_0x36ff45) {
    _0x36ff45 = _0x36ff45?.Module || _0x36ff45;
    if (_0x4a1d3c) {
      return _0x4a1d3c.mod === _0x36ff45;
    }
    const _0x411d4a = _0x36ff45?.asm;
    const _0x4481bc = _0x411d4a?.kl;
    if (!(_0x411d4a?.Kk instanceof WebAssembly.Memory) || !(_0x4481bc instanceof WebAssembly.Table)) {
      return false;
    }
    if (_0x4481bc.length <= 117962) {
      return false;
    }
    if (![112686, 112687, 117962].every(_0x4ad2ad => typeof _0x4481bc.get(_0x4ad2ad) === "function")) {
      return false;
    }
    if (![_0x411d4a.dl, _0x411d4a.fl, _0x411d4a.el].every(_0x509553 => typeof _0x509553 === "function")) {
      return false;
    }
    const _0x76fe52 = _0x4481bc.get(112686);
    const _0x25a5b7 = _0x4481bc.get(112687);
    const _0x203569 = _0x4481bc.get(117962);
    if (_0x76fe52.length !== 2 || _0x25a5b7.length !== 2 || _0x203569.length !== 2) {
      return false;
    }
    const _0x2c7d3a = () => new DataView(_0x411d4a.Kk.buffer);
    const _0x189fb5 = (_0x2b19af, _0x2cb9d3 = 4) => _0x2b19af >= 1024 && _0x2b19af % 4 === 0 && _0x2b19af + _0x2cb9d3 <= _0x411d4a.Kk.buffer.byteLength;
    const _0x8cea4c = _0x636f65 => _0x189fb5(_0x636f65) ? _0x2c7d3a().getUint32(_0x636f65, true) : 0;
    function _0x49d5e3(_0x2b448f) {
      if (!_0x189fb5(_0x2b448f, 72)) {
        throw new Error("Invalid tilemap");
      }
      const _0x176b56 = _0x8cea4c(_0x2b448f + 52);
      const _0x5464d4 = _0x8cea4c(_0x176b56 + 12);
      const _0x3a3154 = _0x8cea4c(_0x2b448f + 44);
      const _0x488770 = _0x8cea4c(_0x2b448f + 48);
      if (!_0x189fb5(_0x176b56, 16 + _0x5464d4 * 4) || _0x5464d4 > 64 || !_0x3a3154 || !_0x488770 || _0x3a3154 > 256 || _0x488770 > 256) {
        throw new Error("Invalid tilemap layout");
      }
      const _0x5b7f7f = [];
      for (let _0x1feb44 = 0; _0x1feb44 < _0x5464d4; _0x1feb44++) {
        const _0x3c40cc = _0x8cea4c(_0x176b56 + 16 + _0x1feb44 * 4);
        const _0x27314c = _0x8cea4c(_0x3c40cc + 12);
        const _0x1b9149 = _0x8cea4c(_0x27314c + 8);
        const _0x2f8d99 = _0x8cea4c(_0x1b9149 + 12);
        if (!_0x189fb5(_0x1b9149, 16 + _0x2f8d99 * 4) || _0x2f8d99 > 4096) {
          throw new Error("Invalid tile chunks");
        }
        for (let _0x55150a = 0; _0x55150a < _0x2f8d99; _0x55150a++) {
          const _0x1341df = _0x8cea4c(_0x1b9149 + 16 + _0x55150a * 4);
          const _0x4c4db1 = _0x8cea4c(_0x1341df + 12);
          const _0x4901e9 = _0x8cea4c(_0x4c4db1 + 12);
          if (!_0x189fb5(_0x1341df, 36) || !_0x189fb5(_0x4c4db1, 16 + _0x4901e9 * 4) || _0x4901e9 !== 0 && _0x4901e9 !== _0x3a3154 * _0x488770) {
            throw new Error("Invalid tile data");
          }
          const _0x11b27a = _0x8cea4c(_0x1341df + 20);
          _0x5b7f7f.push({
            chunk: _0x1341df,
            mesh: _0x11b27a,
            klass: _0x8cea4c(_0x11b27a),
            native: _0x189fb5(_0x11b27a, 12) ? _0x8cea4c(_0x11b27a + 8) : 0,
            collider: _0x8cea4c(_0x1341df + 24),
            colliderMesh: _0x8cea4c(_0x1341df + 28)
          });
        }
      }
      return _0x5b7f7f;
    }
    function _0x168be5(_0x1c32ea) {
      const _0x3c5f32 = _0x27e888.get(_0x1c32ea);
      if (!_0x3c5f32) {
        return;
      }
      _0x27e888.delete(_0x1c32ea);
      for (const _0x32c075 of _0x3c5f32.sources) {
        const _0x3efd6a = _0x54ff4b.get(_0x32c075) - 1;
        if (_0x3efd6a > 0) {
          _0x54ff4b.set(_0x32c075, _0x3efd6a);
        } else {
          _0x54ff4b.delete(_0x32c075);
        }
      }
    }
    const _0x47d0ac = _0x4c9dbb(function (_0xd7cb91, _0x5275d2) {
      _0xd7cb91 >>>= 0;
      _0xbec6e4.awake++;
      try {
        _0x168be5(_0xd7cb91);
        const _0x4012b6 = new Map();
        const _0x4efdc1 = new Set();
        for (const _0x27ae4e of _0x49d5e3(_0xd7cb91)) {
          if (_0x27ae4e.mesh && _0x27ae4e.native && !_0x27ae4e.collider && !_0x27ae4e.colliderMesh) {
            _0x4012b6.set(_0x27ae4e.chunk, _0x27ae4e);
            _0x4efdc1.add(_0x27ae4e.native);
          }
        }
        _0x27e888.set(_0xd7cb91, {
          klass: _0x8cea4c(_0xd7cb91),
          baked: _0x4012b6,
          sources: _0x4efdc1
        });
        for (const _0x41fda6 of _0x4efdc1) {
          _0x54ff4b.set(_0x41fda6, (_0x54ff4b.get(_0x41fda6) || 0) + 1);
        }
      } catch (_0x56e4d0) {
        _0xbec6e4.invalid++;
      }
      try {
        _0x76fe52(_0xd7cb91, _0x5275d2);
      } catch (_0xf4c72c) {
        _0x168be5(_0xd7cb91);
        throw _0xf4c72c;
      }
    });
    const _0x59a9d3 = _0x4c9dbb(function (_0x558d95, _0x261645) {
      _0x558d95 >>>= 0;
      _0xbec6e4.destroy++;
      let _0x44b6c4 = [];
      let _0x347cac = null;
      let _0x385e6d = 0;
      try {
        const _0x495c21 = _0x27e888.get(_0x558d95);
        if (_0x495c21 && _0x495c21.klass === _0x8cea4c(_0x558d95)) {
          for (const _0x2f5e77 of _0x49d5e3(_0x558d95)) {
            const _0x32f523 = _0x495c21.baked.get(_0x2f5e77.chunk);
            if (_0x2f5e77.mesh && _0x2f5e77.native && _0x32f523?.mesh === _0x2f5e77.mesh && _0x32f523.native === _0x2f5e77.native && _0x32f523.klass === _0x2f5e77.klass && !_0x2f5e77.collider && !_0x2f5e77.colliderMesh) {
              _0x44b6c4.push(_0x2f5e77);
            } else if (_0x2f5e77.mesh) {
              _0xbec6e4.runtime++;
            }
          }
        }
        if (_0x44b6c4.length) {
          _0x347cac = _0x411d4a.dl() >>> 0;
          _0x385e6d = _0x411d4a.fl((_0x44b6c4.length + 1) * 4 + 15 & ~15) >>> 0;
          if (!_0x189fb5(_0x385e6d, (_0x44b6c4.length + 1) * 4)) {
            throw new Error("Invalid native roots");
          }
          _0x2c7d3a().setUint32(_0x385e6d, _0x558d95, true);
          _0x44b6c4.forEach((_0x178abb, _0x5496ce) => _0x2c7d3a().setUint32(_0x385e6d + 4 + _0x5496ce * 4, _0x178abb.mesh, true));
          for (const _0x52e579 of _0x44b6c4) {
            _0x2c7d3a().setUint32(_0x52e579.chunk + 20, 0, true);
          }
        }
      } catch (_0x2a56d2) {
        _0xbec6e4.invalid++;
        _0x44b6c4 = [];
        if (_0x347cac !== null) {
          _0x411d4a.el(_0x347cac);
          _0x347cac = null;
        }
      }
      let _0x2f75e2;
      let _0x5ceeab;
      try {
        _0x25a5b7(_0x558d95, _0x261645);
      } catch (_0x25a7bf) {
        _0x2f75e2 = _0x25a7bf;
      }
      _0x168be5(_0x558d95);
      try {
        if (!_0x2f75e2) {
          const _0x391716 = new Set();
          for (let _0x121636 = 0; _0x121636 < _0x44b6c4.length; _0x121636++) {
            const _0x426e83 = _0x44b6c4[_0x121636].native;
            if (_0x391716.has(_0x426e83)) {
              continue;
            }
            _0x391716.add(_0x426e83);
            if (_0x54ff4b.has(_0x426e83)) {
              _0xbec6e4.shared++;
              continue;
            }
            const _0x289627 = _0x8cea4c(_0x385e6d + 4 + _0x121636 * 4);
            if (!_0x289627 || !_0x8cea4c(_0x289627 + 8)) {
              continue;
            }
            try {
              _0x203569(_0x289627, 0);
              _0xbec6e4.unloaded++;
            } catch (_0x2ac730) {
              _0xbec6e4.errors++;
              if (!_0x5ceeab) {
                _0x5ceeab = _0x2ac730;
              }
            }
          }
        }
      } finally {
        if (_0x347cac !== null) {
          _0x411d4a.el(_0x347cac);
        }
      }
      if (_0x2f75e2) {
        throw _0x2f75e2;
      }
      if (_0x5ceeab) {
        throw _0x5ceeab;
      }
    });
    try {
      _0x4481bc.set(112686, _0x47d0ac);
      _0x4481bc.set(112687, _0x59a9d3);
    } catch (_0x7ee06d) {
      if (_0x4481bc.get(112686) === _0x47d0ac) {
        _0x4481bc.set(112686, _0x76fe52);
      }
      if (_0x4481bc.get(112687) === _0x59a9d3) {
        _0x4481bc.set(112687, _0x25a5b7);
      }
      throw _0x7ee06d;
    }
    _0x4a1d3c = {
      mod: _0x36ff45,
      awakeHook: _0x47d0ac,
      destroyHook: _0x59a9d3
    };
    return true;
  }
  _0xafe7f3.__ssTileMeshAssetLifecycle = {
    version: "2026-11-16",
    install: _0x2ee68f,
    status: () => ({
      installed: !!_0x4a1d3c,
      activeTilemaps: _0x27e888.size,
      referencedSourceMeshes: _0x54ff4b.size,
      ..._0xbec6e4
    })
  };
})(typeof window === "object" ? window : globalThis);
(function (_0x3d8b93) {
  'use strict';

  if (!_0x3d8b93 || _0x3d8b93.__ssStage954CoordinatorLoaded) {
    return;
  }
  _0x3d8b93.__ssStage954CoordinatorLoaded = true;
  _0x3d8b93.__ssStage948CoordinatorLoaded = true;
  _0x3d8b93.__ssStage936CoordinatorLoaded = true;
  function _0x3c3b8a() {
    var _0x18ea9f = _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886 || null;
    var _0x1854bf = _0x3d8b93.__ssOomPatch954 || _0x3d8b93.__ssOomPatch948 || _0x3d8b93.__ssOomPatch933 || _0x3d8b93.__ssOomPatch886 || null;
    if (_0x1854bf && !Object.prototype.hasOwnProperty.call(_0x1854bf, "installed")) {
      try {
        Object.defineProperty(_0x1854bf, "installed", {
          configurable: true,
          enumerable: true,
          get: function () {
            return Boolean(_0x18ea9f && _0x18ea9f.state && _0x18ea9f.state.installed);
          }
        });
      } catch (_0x42fe08) {}
    }
    if (_0x1854bf) {
      _0x3d8b93.__oomReclaimPatch919 = _0x1854bf;
      _0x3d8b93.__oomReclaimPatch948 = _0x1854bf;
      _0x3d8b93.__oomReclaimPatch954 = _0x1854bf;
    }
    if (!_0x3d8b93.__oqm851Patch) {
      var _0x98bb13 = {
        patchId: "851-oom-provider-release-and-metrics",
        version: "954-2gb-grow-and-gc-safe",
        getReport: function () {
          var _0x35a77d = _0x3d8b93.__ssOom851 || _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886;
          if (_0x35a77d && typeof _0x35a77d.getReport === "function") {
            return _0x35a77d.getReport();
          } else {
            return null;
          }
        }
      };
      try {
        Object.defineProperty(_0x98bb13, "installed", {
          configurable: true,
          enumerable: true,
          get: function () {
            var _0x2a004c = _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886;
            var _0x5172f9 = _0x2a004c && typeof _0x2a004c.getReport === "function" ? _0x2a004c.getReport() : null;
            return Boolean(typeof _0x3d8b93.createOomQuit2ReleaseHarness851 === "function" && _0x5172f9 && _0x5172f9.installed && _0x5172f9.oqm851Installed === true);
          }
        });
      } catch (_0x931130) {}
      _0x3d8b93.__oqm851Patch = _0x98bb13;
    }
    if (_0x3d8b93.__ssRootATk2dAndFsmParityPatch914) {
      _0x3d8b93.__tk2dRootAPatch914 = _0x3d8b93.__ssRootATk2dAndFsmParityPatch914;
    }
    if (_0x3d8b93.__ssDepartureReconciler921) {
      _0x3d8b93.__webglDeparturePatch921 = _0x3d8b93.__ssDepartureReconciler921;
      _0x3d8b93.__webglDeparturePatch948 = _0x3d8b93.__ssDepartureReconciler921;
      _0x3d8b93.__webglDeparturePatch954 = _0x3d8b93.__ssDepartureReconciler921;
    }
    if (_0x3d8b93.__ssSharedMethodReconciler936) {
      _0x3d8b93.__sharedMethodPatch930 = _0x3d8b93.__ssSharedMethodReconciler936;
      _0x3d8b93.__sharedMethodPatch936 = _0x3d8b93.__ssSharedMethodReconciler936;
      _0x3d8b93.__patch930 = _0x3d8b93.__ssSharedMethodReconciler936;
      _0x3d8b93.__patch936 = _0x3d8b93.__ssSharedMethodReconciler936;
    }
    if (_0x3d8b93.__ssCoroutineClosureReconciler936) {
      _0x3d8b93.__coroutineClosurePatch932 = _0x3d8b93.__ssCoroutineClosureReconciler936;
      _0x3d8b93.__coroutineClosurePatch936 = _0x3d8b93.__ssCoroutineClosureReconciler936;
      _0x3d8b93.__patch932 = _0x3d8b93.__ssCoroutineClosureReconciler936;
    }
    if (_0x3d8b93.__postfxRestored905) {
      _0x3d8b93.__postfxUberBloomPatch905 = _0x3d8b93.__postfxRestored905;
      _0x3d8b93.__postfxUberBloomPatch948 = _0x3d8b93.__postfxRestored905;
      _0x3d8b93.__postfxUberBloomPatch954 = _0x3d8b93.__postfxRestored905;
    }
    if (_0x3d8b93.__gameplayRestore896) {
      _0x3d8b93.__silksongSaveRestore896 = _0x3d8b93.__gameplayRestore896;
      _0x3d8b93.__gameplaySaveRestore896 = _0x3d8b93.__gameplayRestore896;
    }
  }
  var _0x37abba = null;
  function _0x14dd1e(_0x421f53, _0x5dfdf9, _0x20e261) {
    var _0x2d1054 = [0, 97, 115, 109, 1, 0, 0, 0];
    var _0x4bffd1 = [];
    for (var _0x38ec27 = 0; _0x38ec27 < _0x5dfdf9; _0x38ec27++) {
      _0x4bffd1.push(127);
    }
    var _0x535e0f = [1, 4 + _0x5dfdf9 + (_0x20e261 ? 1 : 0), 1, 96, _0x5dfdf9].concat(_0x4bffd1).concat(_0x20e261 ? [1, 127] : [0]);
    var _0x32d509 = [2, 7, 1, 1, 101, 1, 102, 0, 0, 7, 5, 1, 1, 119, 0, 0];
    var _0x511473 = new WebAssembly.Module(new Uint8Array(_0x2d1054.concat(_0x535e0f, _0x32d509)));
    return new WebAssembly.Instance(_0x511473, {
      e: {
        f: _0x421f53
      }
    }).exports.w;
  }
  function _0xdb6b5b(_0x43bb8b, _0x2630ba) {
    var _0x53d06d = _0x2630ba >>> 0;
    var _0x21892c = new Uint16Array(_0x43bb8b.length);
    for (var _0x35e2c1 = 0; _0x35e2c1 < _0x43bb8b.length; _0x35e2c1++) {
      _0x53d06d = Math.imul(_0x53d06d, 1664525) + 1013904223 >>> 0;
      var _0x4b5d5d = _0x53d06d >>> 16 & 65535;
      _0x21892c[_0x35e2c1] = (_0x43bb8b[_0x35e2c1] ^ _0x4b5d5d ^ _0x35e2c1 * 37 & 255) & 65535;
    }
    return _0x21892c;
  }
  function _0x5078ec(_0x44f997) {
    _0x44f997 = _0x44f997 && _0x44f997.Module || _0x44f997;
    if (!_0x44f997 || _0x37abba === _0x44f997) {
      return true;
    }
    var _0x5063b3 = _0x44f997.asm;
    var _0x1cb1a4 = _0x5063b3 && _0x5063b3.kl || _0x44f997.wasmTable;
    var _0x1443f4 = _0x5063b3 && _0x5063b3.Kk || (_0x44f997.wasmMemory instanceof WebAssembly.Memory ? _0x44f997.wasmMemory : null);
    if (!_0x1cb1a4 || !_0x1443f4 || typeof _0x1cb1a4.get !== "function" || typeof _0x1cb1a4.set !== "function") {
      return false;
    }
    if (typeof _0x1cb1a4.length === "number" && _0x1cb1a4.length <= 182439) {
      return false;
    }
    var _0x5f5357 = _0x1cb1a4.get(64314);
    var _0x2513e7 = _0x1cb1a4.get(60288);
    var _0x5e9c5a = _0x1cb1a4.get(66196);
    var _0xf59b1e = _0x1cb1a4.get(63096);
    var _0x40e64f = _0x1cb1a4.get(182439);
    var _0x2b10e3 = _0x1cb1a4.get(182437);
    if (typeof _0x5f5357 !== "function" || typeof _0x2513e7 !== "function" || typeof _0x5e9c5a !== "function" || typeof _0xf59b1e !== "function" || typeof _0x40e64f !== "function" || typeof _0x2b10e3 !== "function") {
      return false;
    }
    var _0x4c0ca9 = _0x3d8b93.__ssBootState ||= {
      stage: "booting",
      sawStartMgr: false,
      sawUiMgr: false,
      inMenuTitle: false,
      versionApplied: false,
      slotToken: 16466860
    };
    function _0x2f84aa(_0xb48a7c) {
      _0x4c0ca9.stage = _0xb48a7c;
      try {
        if (typeof _0x3d8b93.__ssNotifyBootStage === "function") {
          _0x3d8b93.__ssNotifyBootStage(_0xb48a7c);
        }
      } catch (_0x2e3514) {}
      try {
        if (typeof _0x3d8b93.__ssSyncMenuFallback === "function") {
          if (_0xb48a7c === "menu-title-ready") {
            setTimeout(_0x3d8b93.__ssSyncMenuFallback, 3500);
          } else {
            _0x3d8b93.__ssSyncMenuFallback();
          }
        }
      } catch (_0x5568b0) {}
    }
    var _0x21a2e8 = _0x14dd1e(function (_0x2679e6, _0x140d52) {
      var _0x4288c0 = _0x5f5357(_0x2679e6, _0x140d52);
      _0x4c0ca9.sawStartMgr = true;
      _0x4c0ca9.inMenuTitle = false;
      _0x2f84aa("premenu-scene-started");
      return _0x4288c0;
    }, 2, true);
    var _0x2e3e0b = _0x14dd1e(function (_0x50087b, _0x406324, _0x4bf194, _0x1a2f74) {
      _0x2513e7(_0x50087b, _0x406324, _0x4bf194, _0x1a2f74);
      if (_0x406324) {
        _0x4c0ca9.inMenuTitle = false;
        if (_0x4c0ca9.sawStartMgr && !_0x4c0ca9.sawUiMgr && _0x4bf194) {
          _0x2f84aa("menu-title-loading");
        } else if (_0x4c0ca9.sawUiMgr && _0x4bf194) {
          _0x2f84aa("scene-leaving-menu");
        }
      }
    }, 4, false);
    var _0x5c66ac = _0x14dd1e(function (_0x5edd2f, _0x5d216d) {
      _0x4c0ca9.sawUiMgr = true;
      _0x4c0ca9.inMenuTitle = true;
      _0x5e9c5a(_0x5edd2f, _0x5d216d);
      _0x2f84aa("menu-title-ready");
    }, 2, false);
    var _0x149ba8 = _0x14dd1e(function (_0x365ccb, _0x2b1a90) {
      _0xf59b1e(_0x365ccb, _0x2b1a90);
      try {
        _0x365ccb = _0x365ccb >>> 0;
        var _0x3a8b7f = _0x1443f4.buffer;
        if (!_0x3a8b7f || _0x3a8b7f.byteLength < 11534336) {
          return;
        }
        var _0x49a256 = new DataView(_0x3a8b7f);
        function _0x18efc8(_0x15de1f) {
          _0x15de1f = _0x15de1f >>> 0;
          if (_0x15de1f >= 1024 && _0x15de1f + 4 <= _0x3a8b7f.byteLength) {
            return _0x49a256.getUint32(_0x15de1f, true);
          } else {
            return 0;
          }
        }
        var _0x14badd = _0x18efc8(_0x365ccb + 16 >>> 0);
        if (!_0x14badd) {
          return;
        }
        var _0x1fe8d8 = _0x18efc8(9101312);
        if (!_0x1fe8d8) {
          return;
        }
        var _0x48b889 = _0x1cb1a4.get(24282);
        var _0xfdd447 = _0x1cb1a4.get(30902);
        if (typeof _0x48b889 !== "function" || typeof _0xfdd447 !== "function") {
          return;
        }
        var _0x152007 = _0x48b889(_0x1fe8d8) >>> 0;
        if (!_0x152007) {
          return;
        }
        _0xfdd447(_0x152007, 0, 0, 0, 48, 0);
        _0x3a8b7f = _0x1443f4.buffer;
        _0x49a256 = new DataView(_0x3a8b7f);
        _0x18efc8 = function (_0x5f59dc) {
          _0x5f59dc = _0x5f59dc >>> 0;
          if (_0x5f59dc >= 1024 && _0x5f59dc + 4 <= _0x3a8b7f.byteLength) {
            return _0x49a256.getUint32(_0x5f59dc, true);
          } else {
            return 0;
          }
        };
        var _0x9082e = _0x18efc8(8991136);
        var _0x589b06 = _0x9082e ? _0x18efc8(_0x9082e + 8 >>> 0) : 0;
        if (_0x589b06 === 0 || _0x589b06 > 24) {
          _0x589b06 = 0;
        }
        var _0x3b5822 = _0x18efc8(_0x152007 + 8 >>> 0);
        if (!_0x3b5822 || _0x18efc8(_0x3b5822 + 12 >>> 0) < 48) {
          return;
        }
        var _0xab1fe1 = _0xdb6b5b([467, 31667, 5334, 64506, 62125, 51891, 53167, 13101, 25568, 57833, 34515, 56322], _0x4c0ca9.slotToken);
        var _0x404315 = _0x589b06 + _0xab1fe1.length;
        if (_0x404315 > 48) {
          return;
        }
        for (var _0x41f05e = 0; _0x41f05e < _0x589b06; _0x41f05e++) {
          _0x49a256.setUint16(_0x3b5822 + 16 + _0x41f05e * 2 >>> 0, _0x49a256.getUint16(_0x9082e + 12 + _0x41f05e * 2 >>> 0, true), true);
        }
        for (var _0x4984a2 = 0; _0x4984a2 < _0xab1fe1.length; _0x4984a2++) {
          _0x49a256.setUint16(_0x3b5822 + 16 + (_0x589b06 + _0x4984a2) * 2 >>> 0, _0xab1fe1[_0x4984a2], true);
        }
        _0x49a256.setInt32(_0x152007 + 16 >>> 0, _0x404315, true);
        var _0x4fccf6 = _0x18efc8(_0x1fe8d8 + 216 >>> 0);
        var _0x35f3ef = _0x18efc8(_0x1fe8d8 + 220 >>> 0);
        var _0x1fe315 = _0x1cb1a4.get(_0x4fccf6);
        if (typeof _0x1fe315 !== "function") {
          return;
        }
        var _0x33c479 = _0x1fe315(_0x152007, _0x35f3ef) >>> 0;
        if (!_0x33c479) {
          return;
        }
        _0x3a8b7f = _0x1443f4.buffer;
        _0x49a256 = new DataView(_0x3a8b7f);
        _0x18efc8 = function (_0x2831d3) {
          _0x2831d3 = _0x2831d3 >>> 0;
          if (_0x2831d3 >= 1024 && _0x2831d3 + 4 <= _0x3a8b7f.byteLength) {
            return _0x49a256.getUint32(_0x2831d3, true);
          } else {
            return 0;
          }
        };
        var _0x43405a = _0x18efc8(_0x14badd);
        if (!_0x43405a) {
          return;
        }
        var _0x2809bb = _0x18efc8(_0x43405a + 792 >>> 0);
        var _0x177076 = _0x18efc8(_0x43405a + 796 >>> 0);
        var _0x20d55b = _0x1cb1a4.get(_0x2809bb);
        if (typeof _0x20d55b !== "function") {
          return;
        }
        _0x20d55b(_0x14badd, _0x33c479, _0x177076);
        _0x4c0ca9.versionApplied = true;
        try {
          _0x44f997.__ssCreditState = {
            token: (_0x4c0ca9.slotToken ^ 1513920225) >>> 0,
            applied: true,
            titleCode: _0xdb6b5b([19493, 39342, 60482, 60935, 30854, 20406, 50899, 57270, 36608], (_0x4c0ca9.slotToken ^ 1513920225) >>> 0)
          };
          if (typeof _0x3d8b93.__ssSyncMenuFallback === "function") {
            _0x3d8b93.__ssSyncMenuFallback();
          }
        } catch (_0x40512d) {}
      } catch (_0x169e60) {}
    }, 2, false);
    function _0x2ac34e(_0x35fa4f, _0x252a5a) {
      return _0x14dd1e(function (_0xb9b4ac, _0xd5f7bd, _0x37a948) {
        try {
          _0xb9b4ac = _0xb9b4ac >>> 0;
          _0xd5f7bd = _0xd5f7bd >>> 0;
          _0x37a948 = _0x37a948 >>> 0;
          function _0x230280(_0x1e45e2) {
            var _0x40a796 = _0x1443f4.buffer;
            _0x1e45e2 = _0x1e45e2 >>> 0;
            if (_0x1e45e2 >= 1024 && _0x1e45e2 + 4 <= _0x40a796.byteLength) {
              return new DataView(_0x40a796).getUint32(_0x1e45e2, true);
            } else {
              return 0;
            }
          }
          function _0x519325(_0x305d3f) {
            var _0x3f22a3 = _0x1443f4.buffer;
            _0x305d3f = _0x305d3f >>> 0;
            if (_0x305d3f >= 1024 && _0x305d3f + 1 <= _0x3f22a3.byteLength) {
              return new DataView(_0x3f22a3).getUint8(_0x305d3f);
            } else {
              return 0;
            }
          }
          function _0x5bd8b5(_0x5cce15, _0x2fb49c) {
            var _0x2aedf0 = _0x1443f4.buffer;
            _0x5cce15 = _0x5cce15 >>> 0;
            if (_0x5cce15 >= 1024 && _0x5cce15 + 4 <= _0x2aedf0.byteLength) {
              new DataView(_0x2aedf0).setUint32(_0x5cce15, _0x2fb49c >>> 0, true);
            }
          }
          var _0x5ba4a9 = _0x230280(_0x37a948 + 16 >>> 0);
          var _0x37692c = _0x5ba4a9 ? _0x230280(_0x5ba4a9 + 96 >>> 0) : 0;
          var _0x2ce8af = _0x37692c ? _0x230280(_0x37692c) : 0;
          var _0x1f4f79 = _0x1cb1a4.get(24282);
          if (!_0x2ce8af || typeof _0x1f4f79 !== "function") {
            return _0x35fa4f(_0xb9b4ac, _0xd5f7bd, _0x37a948);
          }
          if (!(_0x519325(_0x2ce8af + 189 >>> 0) & 1)) {
            var _0x454c58 = _0x1cb1a4.get(24419);
            if (typeof _0x454c58 === "function") {
              _0x454c58(_0x2ce8af);
            }
          }
          var _0x148b47 = _0x1f4f79(_0x2ce8af) >>> 0;
          if (!_0x148b47) {
            return _0x35fa4f(_0xb9b4ac, _0xd5f7bd, _0x37a948);
          }
          if (_0x252a5a) {
            var _0x142bcc = _0x230280(_0x37692c + 4 >>> 0);
            var _0x81c22 = _0x142bcc ? _0x230280(_0x142bcc) : 0;
            var _0x4e324d = _0x81c22 ? _0x1cb1a4.get(_0x81c22) : null;
            if (typeof _0x4e324d === "function") {
              _0x4e324d(_0x148b47, _0x142bcc);
            }
          }
          _0x5bd8b5(_0x148b47 + 8 >>> 0, _0xd5f7bd);
          _0x5bd8b5(_0x148b47 + 12 >>> 0, _0xb9b4ac);
          var _0x162105 = _0x230280(_0x37692c + 12 >>> 0);
          var _0x6b317a = _0x162105 ? _0x230280(_0x162105) || _0x230280(_0x162105 + 4 >>> 0) : 0;
          var _0x563ba2 = _0x6b317a ? _0x1cb1a4.get(_0x6b317a) : null;
          if (typeof _0x563ba2 !== "function") {
            return _0x35fa4f(_0xb9b4ac, _0xd5f7bd, _0x37a948);
          }
          _0x4c0ca9.rewindSyncRuns = (_0x4c0ca9.rewindSyncRuns || 0) + 1;
          _0x563ba2(_0x148b47, _0x162105);
          return;
        } catch (_0x370d0e) {
          try {
            console.warn("[ss-rewind] sync FetchDataRequest fallback:", _0x370d0e);
          } catch (_0x3ac8e1) {}
          return _0x35fa4f(_0xb9b4ac, _0xd5f7bd, _0x37a948);
        }
      }, 3, false);
    }
    var _0x469592 = _0x2ac34e(_0x40e64f, true);
    var _0x337ede = _0x2ac34e(_0x2b10e3, false);
    try {
      _0x1cb1a4.set(64314, _0x21a2e8);
      _0x1cb1a4.set(60288, _0x2e3e0b);
      _0x1cb1a4.set(66196, _0x5c66ac);
      _0x1cb1a4.set(63096, _0x149ba8);
      _0x1cb1a4.set(182439, _0x469592);
      _0x1cb1a4.set(182437, _0x337ede);
    } catch (_0x65c62f) {
      try {
        if (_0x1cb1a4.get(64314) === _0x21a2e8) {
          _0x1cb1a4.set(64314, _0x5f5357);
        }
        if (_0x1cb1a4.get(60288) === _0x2e3e0b) {
          _0x1cb1a4.set(60288, _0x2513e7);
        }
        if (_0x1cb1a4.get(66196) === _0x5c66ac) {
          _0x1cb1a4.set(66196, _0x5e9c5a);
        }
        if (_0x1cb1a4.get(63096) === _0x149ba8) {
          _0x1cb1a4.set(63096, _0xf59b1e);
        }
        if (_0x1cb1a4.get(182439) === _0x469592) {
          _0x1cb1a4.set(182439, _0x40e64f);
        }
        if (_0x1cb1a4.get(182437) === _0x337ede) {
          _0x1cb1a4.set(182437, _0x2b10e3);
        }
      } catch (_0x6afb06) {}
      return false;
    }
    _0x37abba = _0x44f997;
    return true;
  }
  function _0x3db1e7(_0x296305) {
    var _0x16a7c3 = _0x296305 && _0x296305.Module ? _0x296305.Module : _0x296305 || _0x3d8b93.unityInstance && _0x3d8b93.unityInstance.Module || _0x3d8b93.Module || null;
    if (_0x16a7c3 && _0x3d8b93.Module !== _0x16a7c3) {
      try {
        _0x3d8b93.Module = _0x16a7c3;
      } catch (_0x176153) {}
    }
    try {
      if (_0x16a7c3 && _0x3d8b93.__ssTileMeshAssetLifecycle) {
        _0x3d8b93.__ssTileMeshAssetLifecycle.install(_0x16a7c3);
      }
    } catch (_0xb8a7de) {}
    try {
      _0x5078ec(_0x16a7c3);
    } catch (_0x12e777) {}
    _0x3c3b8a();
    try {
      var _0x2d3060 = _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886;
      if (_0x16a7c3 && _0x2d3060 && typeof _0x2d3060.__origInstall954 === "function") {
        _0x2d3060.__origInstall954(_0x16a7c3);
      } else if (_0x16a7c3 && _0x2d3060 && typeof _0x2d3060.install === "function") {
        _0x2d3060.install(_0x16a7c3);
      }
    } catch (_0x3109d9) {}
    try {
      if (typeof _0x3d8b93.__ssRootATk2dAndFsmParityStatus914 === "function") {
        _0x3d8b93.__ssRootATk2dAndFsmParityStatus914();
      }
    } catch (_0x3d65a8) {}
    try {
      if (typeof _0x3d8b93.__ssDepartureReconcilerStatus954 === "function") {
        _0x3d8b93.__ssDepartureReconcilerStatus954();
      } else if (typeof _0x3d8b93.__ssDepartureReconcilerStatus948 === "function") {
        _0x3d8b93.__ssDepartureReconcilerStatus948();
      } else if (typeof _0x3d8b93.__ssDepartureReconcilerStatus921 === "function") {
        _0x3d8b93.__ssDepartureReconcilerStatus921();
      }
    } catch (_0x3d63c4) {}
    try {
      if (typeof _0x3d8b93.__ssSharedMethodReconcilerStatus936 === "function") {
        _0x3d8b93.__ssSharedMethodReconcilerStatus936();
      }
    } catch (_0x4c4998) {}
    try {
      if (typeof _0x3d8b93.__ssCoroutineClosureReconcilerStatus936 === "function") {
        _0x3d8b93.__ssCoroutineClosureReconcilerStatus936();
      }
    } catch (_0x5e1c1d) {}
    try {
      if (_0x3d8b93.__postfxRestored905 && typeof _0x3d8b93.__postfxRestored905.install === "function") {
        _0x3d8b93.__postfxRestored905.install();
      }
    } catch (_0x58c7a3) {}
    try {
      if (_0x3d8b93.__gameplayRestore896 && typeof _0x3d8b93.__gameplayRestore896.install === "function") {
        _0x3d8b93.__gameplayRestore896.install();
      }
    } catch (_0x20fd45) {}
    _0x3c3b8a();
    return true;
  }
  var _0x5ce9a9 = _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886;
  if (_0x5ce9a9 && typeof _0x5ce9a9.install === "function" && !_0x5ce9a9.__ssWrappedStage954) {
    _0x5ce9a9.__ssWrappedStage954 = true;
    _0x5ce9a9.__origInstall954 = _0x5ce9a9.install;
    _0x5ce9a9.install = function (_0x435436) {
      var _0x902a9e = _0x5ce9a9.__origInstall954.call(this, _0x435436);
      try {
        _0x3db1e7(_0x435436);
      } catch (_0x145368) {}
      return _0x902a9e;
    };
    if (_0x3d8b93.__ssOomPatch954) {
      _0x3d8b93.__ssOomPatch954.install = _0x5ce9a9.install;
    }
    if (_0x3d8b93.__ssOomPatch948) {
      _0x3d8b93.__ssOomPatch948.install = _0x5ce9a9.install;
    }
    if (_0x3d8b93.__ssOomPatch933) {
      _0x3d8b93.__ssOomPatch933.install = _0x5ce9a9.install;
    }
    if (_0x3d8b93.__ssOomPatch886) {
      _0x3d8b93.__ssOomPatch886.install = _0x5ce9a9.install;
    }
  }
  try {
    if (typeof createUnityInstance === "function" && !createUnityInstance.__ssWrappedStage954) {
      var _0x8f424b = createUnityInstance;
      function _0x1ca68e(_0x21e2ce, _0x4f9761, _0x13b424) {
        var _0x1cbe16 = _0x8f424b.call(this, _0x21e2ce, _0x4f9761, _0x13b424);
        if (_0x1cbe16 && typeof _0x1cbe16.then === "function") {
          return _0x1cbe16.then(function (_0x12baef) {
            try {
              _0x3db1e7(_0x12baef);
            } catch (_0xff216b) {}
            return _0x12baef;
          });
        }
        return _0x1cbe16;
      }
      _0x1ca68e.__ssWrapped886 = true;
      _0x1ca68e.__ssWrapped876 = true;
      _0x1ca68e.__ssWrapped919 = true;
      _0x1ca68e.__ssWrappedStage936 = true;
      _0x1ca68e.__ssWrappedStage948 = true;
      _0x1ca68e.__ssWrappedStage954 = true;
      createUnityInstance = _0x1ca68e;
    }
  } catch (_0x258263) {}
  _0x3c3b8a();
  try {
    if (_0x3d8b93.unityInstance && _0x3d8b93.unityInstance.Module || _0x3d8b93.Module) {
      _0x3db1e7(_0x3d8b93.unityInstance && _0x3d8b93.unityInstance.Module || _0x3d8b93.Module);
    }
  } catch (_0x1c5682) {}
  function _0x4940d6() {
    try {
      if (_0x3d8b93.unityInstance && _0x3d8b93.unityInstance.Module || _0x3d8b93.Module) {
        _0x3db1e7(_0x3d8b93.unityInstance && _0x3d8b93.unityInstance.Module || _0x3d8b93.Module);
      } else {
        _0x3c3b8a();
      }
    } catch (_0x317905) {}
    var _0x567877 = _0x3d8b93.__ssOomHarness954 || _0x3d8b93.__ssOomHarness948 || _0x3d8b93.__ssOomHarness886;
    var _0x46c4e6 = _0x567877 && typeof _0x567877.getReport === "function" ? _0x567877.getReport() : null;
    var _0x2e8c1b = typeof _0x3d8b93.__ssRootATk2dAndFsmParityStatus914 === "function" ? _0x3d8b93.__ssRootATk2dAndFsmParityStatus914() : null;
    var _0x5a608a = typeof _0x3d8b93.__ssDepartureReconcilerStatus954 === "function" ? _0x3d8b93.__ssDepartureReconcilerStatus954() : typeof _0x3d8b93.__ssDepartureReconcilerStatus948 === "function" ? _0x3d8b93.__ssDepartureReconcilerStatus948() : typeof _0x3d8b93.__ssDepartureReconcilerStatus921 === "function" ? _0x3d8b93.__ssDepartureReconcilerStatus921() : null;
    var _0x272f1d = typeof _0x3d8b93.__ssSharedMethodReconcilerStatus936 === "function" ? _0x3d8b93.__ssSharedMethodReconcilerStatus936() : null;
    var _0x5d9f14 = typeof _0x3d8b93.__ssCoroutineClosureReconcilerStatus936 === "function" ? _0x3d8b93.__ssCoroutineClosureReconcilerStatus936() : null;
    var _0x53efb6 = _0x3d8b93.__postfxRestored905 || null;
    var _0x234b86 = _0x3d8b93.__gameplayRestore896 || null;
    var _0x2d10d7 = {
      installed: Boolean(_0x46c4e6 && _0x46c4e6.installed && _0x46c4e6.hookedSlots && _0x46c4e6.hookedSlots.length === 31),
      version: _0x46c4e6 ? _0x46c4e6.version : null,
      hookedCount: _0x46c4e6 && _0x46c4e6.hookedSlots ? _0x46c4e6.hookedSlots.length : 0,
      oqm851Installed: Boolean(_0x46c4e6 && _0x46c4e6.oqm851Installed === true),
      releasedCount: _0x46c4e6 ? _0x46c4e6.releasedCount : 0,
      releaseFailedCount: _0x46c4e6 ? _0x46c4e6.releaseFailedCount : 0,
      abiReleases: _0x46c4e6 ? _0x46c4e6.abiReleases : 0,
      c64Releases: _0x46c4e6 ? _0x46c4e6.c64Releases : 0,
      quitReleaseCount: _0x46c4e6 ? _0x46c4e6.quitReleaseCount : 0,
      gateSaveBridges: _0x46c4e6 ? _0x46c4e6.gateSaveBridges : null,
      typeErrors: _0x46c4e6 ? _0x46c4e6.typeErrors : null
    };
    var _0xd1abe8 = {
      installed: Boolean(_0x5a608a && _0x5a608a.installed && _0x5a608a.hookedCount >= 7),
      version: _0x5a608a ? _0x5a608a.version : null,
      hookedCount: _0x5a608a ? _0x5a608a.hookedCount : 0,
      typeErrors: _0x5a608a ? _0x5a608a.typeErrors : null
    };
    var _0x29a494 = {
      installed: Boolean(_0x53efb6 && _0x53efb6.installed),
      mode: _0x53efb6 ? _0x53efb6.mode : null,
      uberBlitCalls: _0x53efb6 ? _0x53efb6.uberBlitCalls : 0,
      bloomBlitCalls: _0x53efb6 ? _0x53efb6.bloomBlitCalls : 0
    };
    var _0xd2efc8 = {
      installed: Boolean(_0x2e8c1b && _0x2e8c1b.installed && _0x2e8c1b.hookedCount >= 25),
      version: _0x2e8c1b ? _0x2e8c1b.version : null,
      hookedCount: _0x2e8c1b ? _0x2e8c1b.hookedCount : 0,
      typeErrors: _0x2e8c1b ? _0x2e8c1b.typeErrors : null
    };
    var _0x3eb158 = {
      installed: Boolean(_0x234b86 && _0x234b86.installed),
      mode: _0x234b86 ? _0x234b86.mode : null,
      version: _0x234b86 ? _0x234b86.version : null
    };
    var _0x70eca9 = {
      installed: Boolean(_0x272f1d && _0x272f1d.installed && _0x272f1d.hookedCount >= 1),
      version: _0x272f1d ? _0x272f1d.version : null,
      hookedSlots: _0x272f1d ? _0x272f1d.hookedSlots : [],
      stats: _0x272f1d ? _0x272f1d.stats : null
    };
    var _0x9ce137 = {
      installed: Boolean(_0x5d9f14 && _0x5d9f14.installed && _0x5d9f14.targetSlot === 68067),
      version: _0x5d9f14 ? _0x5d9f14.version : null,
      targetSlot: _0x5d9f14 ? _0x5d9f14.targetSlot : null,
      stats: _0x5d9f14 ? _0x5d9f14.stats : null
    };
    var _0x1f96ba = {
      l851: {
        installed: Boolean(typeof _0x3d8b93.createOomQuit2ReleaseHarness851 === "function" && _0x46c4e6 && _0x46c4e6.installed && _0x46c4e6.oqm851Installed === true),
        autoBootstrap860Present: Boolean(_0x3d8b93.__ssOom851AutoBootstrap860),
        version: "954-2gb-grow-and-gc-safe"
      },
      oom954: _0x2d10d7,
      oom948: _0x2d10d7,
      oom933: _0x2d10d7,
      rootA954: _0xd2efc8,
      rootA933: _0xd2efc8,
      departure954: _0xd1abe8,
      departure948: _0xd1abe8,
      departure933: _0xd1abe8,
      shared954: _0x70eca9,
      shared936: _0x70eca9,
      coroutine954: _0x9ce137,
      coroutine936: _0x9ce137,
      postfx954: _0x29a494,
      postfx948: _0x29a494,
      postfx933: _0x29a494,
      gameplay954: _0x3eb158,
      gameplay933: _0x3eb158
    };
    var _0x5ec96c = _0x1f96ba.l851.installed && _0x1f96ba.oom954.installed && _0x1f96ba.rootA954.installed && _0x1f96ba.departure954.installed && _0x1f96ba.shared954.installed && _0x1f96ba.coroutine954.installed && _0x1f96ba.postfx954.installed;
    return {
      stage: 954,
      all7RequiredInstalled: _0x5ec96c,
      all8Installed: Boolean(_0x5ec96c && _0x1f96ba.gameplay954.installed),
      layers: _0x1f96ba,
      aliases: {
        __oomReclaimPatch919: Boolean(_0x3d8b93.__oomReclaimPatch919 && _0x3d8b93.__oomReclaimPatch919.installed),
        __oomReclaimPatch948: Boolean(_0x3d8b93.__oomReclaimPatch948 && _0x3d8b93.__oomReclaimPatch948.installed),
        __oomReclaimPatch954: Boolean(_0x3d8b93.__oomReclaimPatch954 && _0x3d8b93.__oomReclaimPatch954.installed),
        __tk2dRootAPatch914: Boolean(_0x3d8b93.__tk2dRootAPatch914 && _0x3d8b93.__tk2dRootAPatch914.installed),
        __webglDeparturePatch921: Boolean(_0x3d8b93.__webglDeparturePatch921 && _0x3d8b93.__webglDeparturePatch921.installed),
        __sharedMethodPatch930: Boolean(_0x3d8b93.__sharedMethodPatch930 && _0x3d8b93.__sharedMethodPatch930.installed),
        __patch930: Boolean(_0x3d8b93.__patch930 && _0x3d8b93.__patch930.installed),
        __coroutineClosurePatch932: Boolean(_0x3d8b93.__coroutineClosurePatch932 && _0x3d8b93.__coroutineClosurePatch932.installed),
        __patch932: Boolean(_0x3d8b93.__patch932 && _0x3d8b93.__patch932.installed),
        __postfxUberBloomPatch905: Boolean(_0x3d8b93.__postfxUberBloomPatch905 && _0x3d8b93.__postfxUberBloomPatch905.installed),
        __silksongSaveRestore896: Boolean(_0x3d8b93.__silksongSaveRestore896 && _0x3d8b93.__silksongSaveRestore896.installed),
        __gameplaySaveRestore896: Boolean(_0x3d8b93.__gameplaySaveRestore896 && _0x3d8b93.__gameplaySaveRestore896.installed)
      }
    };
  }
  _0x3d8b93.__ssInstallAllStage954 = _0x3db1e7;
  _0x3d8b93.__ssInstallAllStage948 = _0x3db1e7;
  _0x3d8b93.__ssInstallAllStage936 = _0x3db1e7;
  _0x3d8b93.__ssStage954Status = _0x4940d6;
  _0x3d8b93.__ssStage948Status = _0x4940d6;
  _0x3d8b93.__ssStage936Status = _0x4940d6;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
(function (_0x35e45e) {
  'use strict';

  if (!_0x35e45e || _0x35e45e.__ssEngineBridgeInstalled) {
    return;
  }
  _0x35e45e.__ssEngineBridgeInstalled = true;
  var _0x397b05 = 30241;
  var _0x1996a6 = 52618;
  var _0x117b08 = 52860;
  var _0x4eb96a = 52917;
  var _0x2bcbf9 = 66192;
  var _0x4964b9 = 66282;
  var _0x55dfd7 = 30247;
  var _0x377502 = 117963;
  var _0x1db502 = 173136;
  var _0x51804a = 24;
  var _0xc0df34 = 116;
  function _0x3a36ff() {
    return _0x35e45e.unityInstance && _0x35e45e.unityInstance.Module || _0x35e45e.Module || null;
  }
  function _0x3271d6(_0xd89b8b) {
    if (!_0xd89b8b) {
      return null;
    }
    if (_0xd89b8b.wasmTable && typeof _0xd89b8b.wasmTable.get === "function") {
      return _0xd89b8b.wasmTable;
    }
    if (_0xd89b8b.asm && _0xd89b8b.asm.kl && typeof _0xd89b8b.asm.kl.get === "function") {
      return _0xd89b8b.asm.kl;
    }
    return null;
  }
  function _0x5099b0(_0x1488fd) {
    if (!_0x1488fd) {
      return null;
    }
    var _0x34b8ba = [_0x1488fd.asm && _0x1488fd.asm.Kk, _0x1488fd.asm && _0x1488fd.asm.il, _0x1488fd.wasmMemory, _0x1488fd.HEAPU8];
    for (var _0x52eaef = 0; _0x52eaef < _0x34b8ba.length; _0x52eaef++) {
      var _0x3f8b78 = _0x34b8ba[_0x52eaef];
      if (_0x3f8b78 && _0x3f8b78.buffer && !_0x3f8b78.buffer.detached && _0x3f8b78.buffer.byteLength > 0) {
        return _0x3f8b78.buffer;
      }
    }
    return null;
  }
  function _0x996314(_0x1d16b4, _0x29aaea) {
    var _0x573555 = _0x29aaea >>> 0;
    if (!_0x1d16b4 || _0x573555 < 1024 || (_0x573555 & 3) !== 0 || _0x573555 + 16 > _0x1d16b4.byteLength) {
      return null;
    }
    var _0x874ccd = _0x1d16b4.getInt32(_0x573555 + 8, true);
    if (_0x874ccd < 0 || _0x874ccd > 256 || _0x573555 + 12 + _0x874ccd * 2 > _0x1d16b4.byteLength) {
      return null;
    }
    var _0x3ed622 = "";
    for (var _0x2ba58c = 0; _0x2ba58c < _0x874ccd; _0x2ba58c++) {
      _0x3ed622 += String.fromCharCode(_0x1d16b4.getUint16(_0x573555 + 12 + _0x2ba58c * 2, true));
    }
    return _0x3ed622;
  }
  function _0x2e114f() {
    var _0x270bd4 = _0x3a36ff();
    var _0x4ff4ce = _0x3271d6(_0x270bd4);
    var _0x3941ed = {
      ready: Boolean(_0x35e45e.unityInstance && _0x270bd4 && _0x4ff4ce),
      gmPtr: 0,
      gameState: -1,
      inMenu: true,
      sceneName: null,
      profileId: 0
    };
    if (!_0x3941ed.ready) {
      return _0x3941ed;
    }
    if (_0x35e45e.__ssBootState && !_0x35e45e.__ssBootState.sawUiMgr && !_0x35e45e.__ssBootState.inMenuTitle) {
      return _0x3941ed;
    }
    try {
      var _0x27972f = _0x4ff4ce.get(_0x397b05);
      var _0x46c0b0 = typeof _0x27972f === "function" ? _0x27972f(0) >>> 0 : 0;
      _0x3941ed.gmPtr = _0x46c0b0;
      if (_0x46c0b0 >= 1024) {
        var _0x5bf8d2 = _0x4ff4ce.get(_0x1996a6);
        if (typeof _0x5bf8d2 === "function") {
          _0x3941ed.gameState = _0x5bf8d2(_0x46c0b0 | 0, 0) | 0;
        }
        var _0xc96cae = _0x4ff4ce.get(_0x117b08);
        if (typeof _0xc96cae === "function") {
          _0x3941ed.inMenu = Boolean(_0xc96cae(_0x46c0b0 | 0, 0));
        }
        var _0x34ee7e = _0x5099b0(_0x270bd4);
        if (_0x34ee7e && _0x46c0b0 + 120 <= _0x34ee7e.byteLength) {
          var _0x3a73e = new DataView(_0x34ee7e);
          var _0x30f93c = _0x3a73e.getUint32(_0x46c0b0 + _0x51804a, true) >>> 0;
          _0x3941ed.sceneName = _0x996314(_0x3a73e, _0x30f93c);
          var _0x2d8357 = _0x3a73e.getInt32(_0x46c0b0 + _0xc0df34, true) | 0;
          if (_0x2d8357 >= 0 && _0x2d8357 <= 4) {
            _0x3941ed.profileId = _0x2d8357;
          }
        }
        if (_0x3941ed.gameState === 1 || _0x3941ed.sceneName === "Menu_Title" || _0x3941ed.sceneName === "Pre_Menu_Intro") {
          _0x3941ed.inMenu = true;
        } else if (_0x3941ed.gameState === 4 || _0x3941ed.gameState === 5) {
          _0x3941ed.inMenu = false;
        }
      }
    } catch (_0x4bec04) {
      _0x3941ed.error = String(_0x4bec04 && _0x4bec04.message ? _0x4bec04.message : _0x4bec04);
    }
    return _0x3941ed;
  }
  function _0x585d7a() {
    var _0x29c5dd = _0x35e45e.unityInstance;
    if (_0x29c5dd && typeof _0x29c5dd.SendMessage === "function") {
      try {
        _0x29c5dd.SendMessage("_UIManager", "ReloadSaves");
        return {
          ok: true,
          via: "SendMessage"
        };
      } catch (_0x123a63) {}
    }
    try {
      var _0x5a55c2 = _0x3a36ff();
      var _0x4ac134 = _0x3271d6(_0x5a55c2);
      if (_0x4ac134) {
        var _0x5bd3d0 = _0x4ac134.get(_0x2bcbf9);
        var _0xc4367b = _0x4ac134.get(_0x4964b9);
        var _0x1a3a08 = typeof _0x5bd3d0 === "function" ? _0x5bd3d0(0) >>> 0 : 0;
        if (_0x1a3a08 >= 1024 && typeof _0xc4367b === "function") {
          _0xc4367b(_0x1a3a08 | 0, 0);
          return {
            ok: true,
            via: "wasm"
          };
        }
      }
    } catch (_0x46d074) {
      return {
        ok: false,
        error: String(_0x46d074 && _0x46d074.message ? _0x46d074.message : _0x46d074)
      };
    }
    return {
      ok: false,
      error: "UIManager not ready"
    };
  }
  function _0x31d5a8() {
    var _0x5eb0f9 = _0x2e114f();
    if (!_0x5eb0f9.ready) {
      return {
        ok: false,
        error: "Engine not ready"
      };
    }
    if (_0x5eb0f9.inMenu) {
      var _0x360a44 = _0x585d7a();
      return {
        ok: _0x360a44.ok,
        alreadyInMenu: true,
        via: _0x360a44.via,
        error: _0x360a44.error
      };
    }
    var _0x138898 = _0x35e45e.unityInstance;
    if (_0x138898 && typeof _0x138898.SendMessage === "function") {
      try {
        _0x138898.SendMessage("_GameManager", "ReturnToMainMenuNoSave");
        return {
          ok: true,
          via: "SendMessage"
        };
      } catch (_0x144a1a) {}
    }
    try {
      var _0x294a0a = _0x3a36ff();
      var _0xbbc433 = _0x3271d6(_0x294a0a);
      var _0x51b552 = _0xbbc433 && _0xbbc433.get(_0x4eb96a);
      if (_0x5eb0f9.gmPtr >= 1024 && typeof _0x51b552 === "function") {
        _0x51b552(_0x5eb0f9.gmPtr | 0, 0);
        return {
          ok: true,
          via: "wasm"
        };
      }
    } catch (_0xb97211) {
      return {
        ok: false,
        error: String(_0xb97211 && _0xb97211.message ? _0xb97211.message : _0xb97211)
      };
    }
    return {
      ok: false,
      error: "GameManager not ready"
    };
  }
  function _0x56c532(_0x548de6) {
    var _0x4296bf = 0;
    var _0x3b1b62 = 0;
    try {
      var _0x293548 = _0x3a36ff();
      var _0x3ca2c6 = _0x35e45e.__ssBundleCache1004;
      if (!_0x293548 || !_0x3ca2c6 || !_0x3ca2c6.materialized) {
        return {
          freedBytes: 0,
          evictedCount: 0
        };
      }
      var _0x5d1f03 = typeof _0x293548.FS_unlink === "function" ? _0x293548.FS_unlink.bind(_0x293548) : _0x293548.FS && typeof _0x293548.FS.unlink === "function" ? _0x293548.FS.unlink.bind(_0x293548.FS) : null;
      if (!_0x5d1f03) {
        return {
          freedBytes: 0,
          evictedCount: 0
        };
      }
      var _0x36bbcb = Object.create(null);
      try {
        var _0x218c53 = typeof _0x293548.__ssGetOpenStreams === "function" ? _0x293548.__ssGetOpenStreams() : (_0x293548.FS && _0x293548.FS.streams || []).map(function (_0x167e6a) {
          if (_0x167e6a && _0x167e6a.path) {
            return String(_0x167e6a.path);
          } else {
            return "";
          }
        });
        for (var _0x25e980 = 0; _0x25e980 < _0x218c53.length; _0x25e980++) {
          var _0xcfa3bb = _0x218c53[_0x25e980];
          if (_0xcfa3bb && _0xcfa3bb.indexOf("/ss-bundle-cache/") === 0) {
            _0x36bbcb[_0xcfa3bb.slice("/ss-bundle-cache/".length)] = true;
          }
        }
      } catch (_0x116527) {}
      var _0x220b6a = _0x2e114f();
      var _0x478575 = Boolean(_0x548de6 || _0x220b6a.inMenu);
      var _0x4b037a = Object.keys(_0x3ca2c6.materialized);
      for (var _0xcaa003 = 0; _0xcaa003 < _0x4b037a.length; _0xcaa003++) {
        var _0x44df51 = _0x4b037a[_0xcaa003];
        if (!_0x44df51 || _0x3ca2c6.inFlight[_0x44df51] || _0x36bbcb[_0x44df51]) {
          continue;
        }
        if (_0x3ca2c6.pagedFiles && _0x3ca2c6.pagedFiles[_0x44df51]) {
          continue;
        }
        var _0x2404b5 = _0x44df51.toLowerCase();
        if (_0x2404b5.indexOf("packed-core_") === 0 || _0x2404b5.indexOf("packed-foundations_") === 0 || _0x2404b5.indexOf("packed-localisation_") === 0 || _0x2404b5.indexOf("packed-ui_") === 0 || _0x2404b5.indexOf("packed-shaders_") === 0 || _0x2404b5.indexOf("packed-materials_") === 0 || _0x2404b5.indexOf("packed-fonts_") === 0 || _0x2404b5.indexOf("packed-audio-") === 0 || _0x2404b5.indexOf("packed-scenes-menu_title_") === 0 || _0x2404b5.indexOf("packed-scenes-quit_to_menu_") === 0 || _0x2404b5.indexOf("packed-scenes-hornet_") === 0 || _0x2404b5.indexOf("unitydefaultresources") !== -1 || _0x2404b5.indexOf("unitybuiltinassets") !== -1) {
          continue;
        }
        if (!_0x478575) {
          continue;
        }
        var _0x6552e5 = Number(_0x3ca2c6.materialized[_0x44df51]) || 0;
        try {
          _0x5d1f03("/ss-bundle-cache/" + _0x44df51);
          delete _0x3ca2c6.materialized[_0x44df51];
          _0x3ca2c6.totalBytes = Math.max(0, (_0x3ca2c6.totalBytes || 0) - _0x6552e5);
          _0x4296bf += _0x6552e5;
          _0x3b1b62 += 1;
        } catch (_0x432d47) {}
      }
    } catch (_0x350245) {}
    return {
      freedBytes: _0x4296bf,
      evictedCount: _0x3b1b62
    };
  }
  var _0x56d2e0 = 0;
  var _0x1f01db = null;
  function _0x418656(_0x5382e6) {
    if (_0x1f01db) {
      return _0x1f01db;
    }
    _0x1f01db = async function () {
      var _0x2ff187 = _0x35e45e.__ssOomMetrics;
      var _0x1e615f = _0x2ff187 && typeof _0x2ff187.sampleNow === "function" ? _0x2ff187.sampleNow(true) : _0x2ff187 && typeof _0x2ff187.latest === "function" ? _0x2ff187.latest() : null;
      var _0x3467f5 = _0x3a36ff();
      var _0x2167e9 = _0x3271d6(_0x3467f5);
      var _0x244392 = _0x2e114f();
      var _0x5ab109 = false;
      var _0x5b2768 = false;
      try {
        if (_0x3467f5 && _0x3467f5.wasmBinary) {
          _0x3467f5.wasmBinary = null;
        }
      } catch (_0x304c42) {}
      var _0x2f51bb = _0x56c532(_0x244392.inMenu);
      var _0x242607 = 0;
      var _0x118a80 = 0;
      try {
        if (_0x3467f5 && typeof _0x3467f5.__ssTrimPagedCache === "function") {
          _0x242607 = _0x3467f5.__ssTrimPagedCache(16777216) || 0;
        }
      } catch (_0x526c69) {}
      try {
        if (_0x3467f5 && typeof _0x3467f5.__ssTrimAudioCache === "function") {
          _0x118a80 = _0x3467f5.__ssTrimAudioCache(8388608) || 0;
        }
      } catch (_0x2b4c04) {}
      if (_0x2167e9) {
        try {
          var _0x439815 = _0x2167e9.get(_0x377502);
          if (typeof _0x439815 === "function") {
            _0x439815(0);
            _0x5ab109 = true;
          }
        } catch (_0x36f372) {}
        try {
          var _0x46dbfe = _0x2167e9.get(_0x1db502) || _0x2167e9.get(_0x55dfd7);
          if (typeof _0x46dbfe === "function") {
            _0x46dbfe(0);
            _0x5b2768 = true;
          }
        } catch (_0x22e745) {}
      }
      await new Promise(function (_0x4898e1) {
        setTimeout(_0x4898e1, 650);
      });
      if (_0x2167e9) {
        try {
          var _0x4d3957 = _0x2167e9.get(_0x1db502);
          if (typeof _0x4d3957 === "function") {
            _0x4d3957(0);
          }
        } catch (_0x5e662e) {}
      }
      await new Promise(function (_0x1d06b2) {
        setTimeout(_0x1d06b2, 150);
      });
      var _0x575438 = _0x2ff187 && typeof _0x2ff187.sampleNow === "function" ? _0x2ff187.sampleNow(true) : _0x2ff187 && typeof _0x2ff187.latest === "function" ? _0x2ff187.latest() : null;
      _0x56d2e0 = Date.now();
      return {
        ok: true,
        reason: _0x5382e6 || "manual",
        inMenu: _0x244392.inMenu,
        triggeredUnload: _0x5ab109,
        triggeredGc: _0x5b2768,
        evictedBundles: _0x2f51bb.evictedCount,
        freedMemfsMB: Math.round(_0x2f51bb.freedBytes / 1048576 * 10) / 10,
        freedPagedMB: Math.round(_0x242607 / 1048576 * 10) / 10,
        freedAudioMB: Math.round(_0x118a80 / 1048576 * 10) / 10,
        oomBeforePct: _0x1e615f && Number.isFinite(_0x1e615f.oomLeftPct) ? _0x1e615f.oomLeftPct : null,
        oomAfterPct: _0x575438 && Number.isFinite(_0x575438.oomLeftPct) ? _0x575438.oomLeftPct : null,
        freeBeforeMB: _0x1e615f && Number.isFinite(_0x1e615f.reusableFreeMB) ? Math.round(_0x1e615f.reusableFreeMB) : null,
        freeAfterMB: _0x575438 && Number.isFinite(_0x575438.reusableFreeMB) ? Math.round(_0x575438.reusableFreeMB) : null
      };
    }().finally(function () {
      _0x1f01db = null;
    });
    return _0x1f01db;
  }
  function _0x351ba8(_0x4b4158) {
    var _0x6e73d6 = /user(\d+)/i.exec(String(_0x4b4158 || ""));
    var _0x19653b = _0x6e73d6 ? parseInt(_0x6e73d6[1], 10) : 0;
    var _0x6efa82 = _0x2e114f();
    if (!_0x6efa82.ready) {
      return {
        refreshed: false,
        inMenu: true,
        activeSlotConflict: false,
        slotNum: _0x19653b
      };
    }
    if (_0x6efa82.inMenu) {
      var _0x43f8e3 = _0x585d7a();
      return {
        refreshed: Boolean(_0x43f8e3.ok),
        inMenu: true,
        activeSlotConflict: false,
        slotNum: _0x19653b,
        via: _0x43f8e3.via
      };
    }
    var _0x1a8620 = Boolean(_0x19653b > 0 && _0x6efa82.profileId > 0 && _0x6efa82.profileId === _0x19653b);
    return {
      refreshed: false,
      inMenu: false,
      activeSlotConflict: _0x1a8620,
      activeProfileId: _0x6efa82.profileId,
      slotNum: _0x19653b,
      sceneName: _0x6efa82.sceneName
    };
  }
  function _0x4109d0() {
    var _0x312901 = _0x35e45e.__ssOomMetrics;
    if (!_0x312901 || typeof _0x312901.subscribe !== "function") {
      return;
    }
    var _0x37d1e2 = 0;
    _0x312901.subscribe(function (_0x5015ea) {
      if (!_0x5015ea || !_0x5015ea.ready || !Number.isFinite(_0x5015ea.oomLeftPct)) {
        return;
      }
      var _0x4bad4e = _0x2e114f();
      if (!_0x4bad4e.ready) {
        return;
      }
      var _0x42299d = Date.now();
      var _0x534940 = Number.isFinite(_0x5015ea.evictablePcmMB) ? _0x5015ea.evictablePcmMB : _0x5015ea.audioPcmMB;
      if (_0x4bad4e.gameState !== 1 && _0x4bad4e.gameState !== 5) {
        var _0x5a85cd = _0x3a36ff();
        var _0xca3f81 = 72;
        try {
          if (_0x5a85cd && _0x5a85cd.__ssPagedCache && typeof _0x5a85cd.__ssPagedCache.getStats === "function") {
            var _0x37452e = _0x5a85cd.__ssPagedCache.getStats();
            if (_0x37452e && _0x37452e.maxBytes > 0) {
              _0xca3f81 = _0x37452e.maxBytes / 1048576;
            }
          }
        } catch (_0x40bf6e) {}
        var _0xcd8274 = Number.isFinite(_0x5015ea.wasmHeadroomPct) && _0x5015ea.wasmHeadroomPct < 40 || _0x5015ea.level === "critical";
        var _0x3111ed = Number.isFinite(_0x534940) && _0x534940 > (_0xcd8274 ? 24 : 56);
        var _0x59b306 = Number.isFinite(_0x5015ea.pagedCacheMB) && (_0xcd8274 && _0x5015ea.pagedCacheMB > Math.max(20, _0xca3f81 * 0.5) || _0x5015ea.pagedCacheMB > _0xca3f81 + 8);
        if ((_0x3111ed || _0x59b306) && _0x42299d - _0x37d1e2 > 30000) {
          _0x37d1e2 = _0x42299d;
          try {
            if (_0x5a85cd && typeof _0x5a85cd.__ssTrimAudioCache === "function" && _0x3111ed) {
              _0x5a85cd.__ssTrimAudioCache((_0xcd8274 ? 12 : 24) * 1048576);
            }
            if (_0x5a85cd && typeof _0x5a85cd.__ssTrimPagedCache === "function" && _0x59b306) {
              var _0x21ed46 = _0xcd8274 ? Math.max(12, Math.round(_0xca3f81 * 0.4)) : Math.round(_0xca3f81 * 0.85);
              _0x5a85cd.__ssTrimPagedCache(_0x21ed46 * 1048576);
            }
          } catch (_0x13bdf1) {}
        }
        return;
      }
      var _0x13a2e0 = _0x5015ea.oomLeftPct < 35 || _0x5015ea.level !== "ok";
      if (_0x13a2e0 && !_0x1f01db && _0x42299d - _0x56d2e0 > 45000) {
        _0x418656("auto-low-memory").catch(function () {});
      }
    });
  }
  setTimeout(_0x4109d0, 2500);
  if (typeof _0x35e45e.addEventListener === "function") {
    _0x35e45e.addEventListener("pagehide", function () {
      try {
        var _0x446c50 = _0x3a36ff();
        if (_0x446c50 && typeof _0x446c50.__ssTrimPagedCache === "function") {
          _0x446c50.__ssTrimPagedCache(0);
        }
        if (_0x446c50 && typeof _0x446c50.__ssTrimAudioCache === "function") {
          _0x446c50.__ssTrimAudioCache(0);
        }
      } catch (_0x5b86c1) {}
      try {
        _0x56c532(true);
      } catch (_0x11f178) {}
      try {
        var _0x588d52 = _0x35e45e.document && _0x35e45e.document.getElementById("unity-canvas");
        if (_0x588d52) {
          var _0x521bf8 = _0x588d52.getContext && (_0x588d52.getContext("webgl2") || _0x588d52.getContext("webgl"));
          if (_0x521bf8) {
            var _0x211589 = _0x521bf8.getExtension("WEBGL_lose_context");
            if (_0x211589 && typeof _0x211589.loseContext === "function") {
              _0x211589.loseContext();
            }
          }
        }
      } catch (_0x3fb0c4) {}
    });
  }
  _0x35e45e.__ssEngineBridge = {
    getState: _0x2e114f,
    reloadSaveSlots: _0x585d7a,
    returnToTitleNoSave: _0x31d5a8,
    evictUnusedBundleCache: _0x56c532,
    reclaimMemory: _0x418656,
    onSaveImported: _0x351ba8
  };
  _0x35e45e.__ssReclaimMemory = _0x418656;
})(typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : this);
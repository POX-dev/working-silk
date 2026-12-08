(function () {
  var _0xea9d49 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x2797ff = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0xea9d49 || _0x2797ff.indexOf(_0xea9d49) === -1) {}
})();
(function () {
  'use strict';

  const _0x575a43 = "ss-offline-meta";
  const _0xa550ad = "ss-offline-content-v1";
  const _0x363f85 = "ss_offline_autofull";
  const _0xc8b31e = "ss_hud_mode";
  const _0x18913a = /^[a-f0-9]+$/i;
  const _0x33fe34 = {
    supported: false,
    online: typeof navigator !== "undefined" ? navigator.onLine !== false : true,
    shellCached: false,
    engineCached: false,
    fullCached: false,
    syncing: false,
    paused: false,
    error: null,
    activePath: null,
    shellVersion: null,
    contentVersion: null,
    shellBytes: 0,
    shellFiles: 0,
    contentCachedBytes: 0,
    contentTotalBytes: 0,
    contentCachedFiles: 0,
    contentTotalFiles: 0,
    totalCachedBytes: 0,
    totalGameBytes: 0,
    cachedFiles: 0,
    totalFiles: 0,
    pct: 0,
    storageQuotaBytes: null,
    storageUsageBytes: null,
    persistedStorage: false,
    autoFullSync: false,
    hudMode: "compact"
  };
  try {
    _0x33fe34.autoFullSync = localStorage.getItem(_0x363f85) === "1";
    const _0x50a966 = localStorage.getItem(_0xc8b31e);
    if (_0x50a966 === "compact" || _0x50a966 === "detailed" || _0x50a966 === "warnings" || _0x50a966 === "hidden") {
      _0x33fe34.hudMode = _0x50a966;
    }
  } catch {}
  const _0x15ff25 = new Set();
  let _0x3549c7 = null;
  let _0x38144f = null;
  let _0x13deaa = null;
  let _0x4395f2 = null;
  let _0x2edcae = false;
  let _0x56eed6 = false;
  let _0x5dd833 = null;
  let _0x2b0ce9 = null;
  let _0x4bbc5f = null;
  let _0x3ab2cf = null;
  let _0x439eab = null;
  let _0xc7b0bf = null;
  function _0x2a8517(_0x285374) {
    if (!Number.isFinite(_0x285374) || _0x285374 <= 0) {
      return "0 MB";
    }
    if (_0x285374 >= 1073741824) {
      return (_0x285374 / 1073741824).toFixed(2) + " GB";
    }
    return (_0x285374 / 1048576).toFixed(1) + " MB";
  }
  function _0x396a4f(_0x4b9e89) {
    const _0x1c9666 = Number.isFinite(_0x4b9e89) ? _0x4b9e89 : _0x33fe34.contentCachedBytes;
    const _0x3e07d4 = _0x33fe34.shellCached ? _0x33fe34.shellBytes : 0;
    _0x33fe34.totalGameBytes = _0x33fe34.shellBytes + _0x33fe34.contentTotalBytes;
    _0x33fe34.totalCachedBytes = Math.min(_0x33fe34.totalGameBytes, _0x3e07d4 + _0x1c9666);
    _0x33fe34.totalFiles = _0x33fe34.shellFiles + _0x33fe34.contentTotalFiles;
    _0x33fe34.cachedFiles = (_0x33fe34.shellCached ? _0x33fe34.shellFiles : 0) + _0x33fe34.contentCachedFiles;
    _0x33fe34.pct = _0x33fe34.totalGameBytes > 0 ? Math.min(100, Math.round(_0x33fe34.totalCachedBytes / _0x33fe34.totalGameBytes * 1000) / 10) : _0x33fe34.shellCached ? 100 : 0;
    _0x33fe34.fullCached = Boolean(_0x33fe34.shellCached && _0x33fe34.contentTotalFiles > 0 && _0x33fe34.contentCachedFiles >= _0x33fe34.contentTotalFiles && _0x33fe34.contentCachedBytes >= _0x33fe34.contentTotalBytes);
  }
  function _0x47397a() {
    _0x489dfc();
    const _0x1e6250 = Object.assign({}, _0x33fe34);
    _0x15ff25.forEach(_0x5031c7 => {
      try {
        _0x5031c7(_0x1e6250);
      } catch {}
    });
  }
  async function _0x4cce9d() {
    try {
      if (navigator.storage && navigator.storage.estimate) {
        const _0x27bd83 = await navigator.storage.estimate();
        if (Number.isFinite(_0x27bd83.quota)) {
          _0x33fe34.storageQuotaBytes = _0x27bd83.quota;
        }
        if (Number.isFinite(_0x27bd83.usage)) {
          _0x33fe34.storageUsageBytes = _0x27bd83.usage;
        }
      }
      if (navigator.storage && navigator.storage.persisted) {
        _0x33fe34.persistedStorage = Boolean(await navigator.storage.persisted());
      }
    } catch {}
  }
  function _0x2e34b2(_0x2a1136, _0x1c7712) {
    const _0x21f9cc = _0x1c7712 !== undefined ? Math.min(15, Math.max(0, _0x1c7712 * 0.15)) : undefined;
    if (typeof window.__ssUpdateBootUI === "function") {
      try {
        window.__ssUpdateBootUI(_0x21f9cc, _0x2a1136 !== undefined ? "Preparing cache…" : undefined, _0x2a1136);
      } catch {}
    } else {
      const _0x264084 = document.querySelector("#loading-text");
      if (_0x264084 && _0x2a1136 !== undefined) {
        _0x264084.textContent = _0x2a1136;
      }
      const _0x4b08de = document.querySelector("#unity-progress-bar-full");
      if (_0x4b08de && _0x1c7712 !== undefined) {
        _0x4b08de.style.width = Math.min(100, Math.max(0, _0x1c7712)) + "%";
      }
      const _0x5c04f3 = document.querySelector("#unity-loading-bar");
      if (_0x5c04f3) {
        _0x5c04f3.style.display = "block";
      }
    }
  }
  function _0x10b70c() {
    const _0x241758 = document.getElementById("unity-canvas");
    if (!_0x241758 || typeof _0x241758.focus !== "function") {
      return;
    }
    try {
      _0x241758.focus({
        preventScroll: true
      });
    } catch {
      try {
        _0x241758.focus();
      } catch {}
    }
  }
  let _0x53f72a = false;
  let _0x32aab7 = false;
  function _0x1b9aa2() {
    const _0x5c066b = document.getElementById("ss-save-panel");
    return Boolean(_0x5c066b && _0x5c066b.classList.contains("ss-show"));
  }
  function _0x3d66a4() {
    if (_0x32aab7) {
      return;
    }
    _0x32aab7 = true;
    const _0x111450 = _0x14e4aa => {
      const _0x2e5f6d = window.innerWidth || 0;
      const _0x40c2d1 = window.innerHeight || 0;
      const _0x57a0bf = _0x2e5f6d - _0x14e4aa.clientX <= 180 && _0x40c2d1 - _0x14e4aa.clientY <= 76;
      if (_0x57a0bf !== _0x53f72a) {
        _0x53f72a = _0x57a0bf;
        _0x489dfc();
      }
    };
    window.addEventListener("pointermove", _0x111450, {
      passive: true
    });
    window.addEventListener("pointerdown", _0x4e69f7 => {
      if (_0x4e69f7.pointerType !== "touch") {
        return;
      }
      const _0x567e4d = window.innerWidth || 0;
      const _0x56f385 = window.innerHeight || 0;
      if (_0x567e4d - _0x4e69f7.clientX <= 84 && _0x56f385 - _0x4e69f7.clientY <= 64) {
        _0x53f72a = true;
        _0x489dfc();
      }
    }, {
      passive: true
    });
    document.addEventListener("mouseleave", () => {
      if (_0x53f72a) {
        _0x53f72a = false;
        _0x489dfc();
      }
    });
  }
  function _0x47274d() {
    if (_0x3ab2cf) {
      return _0x3ab2cf;
    }
    if (!document.body) {
      document.addEventListener("DOMContentLoaded", () => _0x489dfc(), {
        once: true
      });
      return null;
    }
    _0x3d66a4();
    _0x3ab2cf = document.querySelector("#ss-offline-badge");
    if (!_0x3ab2cf) {
      _0x3ab2cf = document.createElement("button");
      _0x3ab2cf.type = "button";
      _0x3ab2cf.id = "ss-offline-badge";
      _0x3ab2cf.tabIndex = -1;
      _0x3ab2cf.setAttribute("aria-controls", "ss-save-panel");
      _0x3ab2cf.setAttribute("aria-expanded", "false");
      _0x3ab2cf.setAttribute("aria-label", "Open settings");
      Object.assign(_0x3ab2cf.style, {
        position: "fixed",
        bottom: "10px",
        right: "12px",
        zIndex: "100001",
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        background: "rgba(15, 18, 24, 0.92)",
        color: "#e6edf3",
        border: "1px solid #262e3a",
        borderRadius: "6px",
        padding: "4px 10px",
        font: "11px/1.35 ui-monospace, \"Cascadia Code\", \"JetBrains Mono\", Consolas, monospace",
        fontVariantNumeric: "tabular-nums",
        cursor: "pointer",
        opacity: "0.46",
        transition: "opacity 0.16s ease, border-color 0.15s ease, color 0.15s ease",
        userSelect: "none"
      });
      _0x439eab = document.createElement("span");
      Object.assign(_0x439eab.style, {
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#58d5c9",
        flex: "0 0 auto"
      });
      _0xc7b0bf = document.createElement("span");
      _0x3ab2cf.appendChild(_0x439eab);
      _0x3ab2cf.appendChild(_0xc7b0bf);
      const _0x3d8ba9 = ["pointerdown", "pointerup", "mousedown", "mouseup", "wheel", "keydown", "keypress"];
      _0x3d8ba9.forEach(_0x8cb1e => {
        _0x3ab2cf.addEventListener(_0x8cb1e, _0x86e09b => {
          _0x86e09b.stopPropagation();
        });
      });
      _0x3ab2cf.addEventListener("mouseenter", () => {
        _0x3ab2cf.dataset.hovered = "1";
        _0x489dfc();
      });
      _0x3ab2cf.addEventListener("mouseleave", () => {
        delete _0x3ab2cf.dataset.hovered;
        _0x489dfc();
      });
      _0x3ab2cf.addEventListener("click", _0x388e2f => {
        _0x388e2f.preventDefault();
        _0x388e2f.stopPropagation();
        if (typeof window.ssToggleSavePanel === "function") {
          window.ssToggleSavePanel();
        }
        _0x489dfc();
        if (!_0x1b9aa2()) {
          _0x10b70c();
        }
      });
      document.body.appendChild(_0x3ab2cf);
    } else if (!_0xc7b0bf) {
      _0x3ab2cf.textContent = "";
      _0x439eab = document.createElement("span");
      _0xc7b0bf = document.createElement("span");
      _0x3ab2cf.appendChild(_0x439eab);
      _0x3ab2cf.appendChild(_0xc7b0bf);
    }
    window.__ssRefreshHudBadge = _0x489dfc;
    return _0x3ab2cf;
  }
  function _0x489dfc() {
    const _0x530f51 = _0x47274d();
    if (!_0x530f51 || !_0xc7b0bf || !_0x439eab) {
      return;
    }
    const _0x77382e = window.__ssOomMetrics && typeof window.__ssOomMetrics.latest === "function" ? window.__ssOomMetrics.latest() : null;
    const _0x2e1d6b = Boolean(_0x77382e && _0x77382e.ready && Number.isFinite(_0x77382e.oomLeftPct));
    const _0x5dc7b2 = _0x2e1d6b ? _0x77382e.level : "ok";
    const _0xa70f45 = _0x1b9aa2();
    _0x530f51.setAttribute("aria-expanded", String(_0xa70f45));
    _0x530f51.style.display = "inline-flex";
    let _0x293593;
    if (!_0x33fe34.online) {
      _0x293593 = _0x33fe34.fullCached || _0x33fe34.shellCached && _0x33fe34.contentTotalBytes === 0 ? "Ready offline" : "Offline (" + Math.round(_0x33fe34.pct) + "%)";
    } else if (_0x33fe34.syncing) {
      _0x293593 = "Caching " + _0x33fe34.pct.toFixed(0) + "% (" + _0x2a8517(_0x33fe34.totalCachedBytes) + "/" + _0x2a8517(_0x33fe34.totalGameBytes) + ")";
    } else if (_0x33fe34.fullCached) {
      _0x293593 = "Ready offline";
    } else if (_0x33fe34.contentTotalBytes > 0) {
      _0x293593 = _0x33fe34.pct >= 1 ? "Cached " + Math.round(_0x33fe34.pct) + "%" : "Shell cached";
    } else {
      _0x293593 = _0x33fe34.shellCached ? "Ready offline" : "Online";
    }
    let _0x13415d = "";
    if (_0x2e1d6b) {
      const _0xf2b407 = _0x77382e.level !== "ok" && _0x77382e.bottleneck ? " (" + _0x77382e.bottleneck + ")" : "";
      if (_0x33fe34.hudMode === "detailed") {
        const _0x284d38 = Number.isFinite(_0x77382e.estChromeTotalMB) ? "~" + (_0x77382e.estChromeTotalMB / 1024).toFixed(1) + "G tot" : _0x77382e.reusableFreeMB.toFixed(0) + "M free";
        const _0x3976e8 = Number.isFinite(_0x77382e.gpuTexMB) && _0x77382e.gpuTexMB > 0 ? " · GPU " + (_0x77382e.gpuTexMB / 1024).toFixed(2) + "G" : "";
        _0x13415d = "OOM Left " + _0x77382e.oomLeftPct.toFixed(1) + "%" + _0xf2b407 + " (" + _0x284d38 + " · WASM " + (_0x77382e.committedMB / 1024).toFixed(2) + "G" + _0x3976e8 + " · " + _0x77382e.fps + "fps)";
      } else {
        _0x13415d = "OOM Left " + _0x77382e.oomLeftPct.toFixed(1) + "%" + _0xf2b407;
      }
    }
    _0xc7b0bf.textContent = _0x13415d ? _0x293593 + " · " + _0x13415d : _0x293593;
    let _0x75aff2 = _0x33fe34.fullCached ? "#3fb950" : "#58d5c9";
    let _0x5c2824 = "#262e3a";
    let _0x1ff365 = "0.46";
    if (_0x5dc7b2 === "critical" || _0x33fe34.error) {
      _0x75aff2 = "#f85149";
      _0x5c2824 = "rgba(248, 81, 73, 0.6)";
      _0x1ff365 = "0.94";
    } else if (_0x5dc7b2 === "warn") {
      _0x75aff2 = "#e3b341";
      _0x5c2824 = "rgba(227, 179, 65, 0.55)";
      _0x1ff365 = "0.84";
    } else if (_0x33fe34.syncing) {
      _0x75aff2 = "#58d5c9";
      _0x5c2824 = "rgba(88, 213, 201, 0.5)";
      _0x1ff365 = "0.88";
    }
    _0x439eab.style.background = _0x75aff2;
    _0x439eab.style.boxShadow = "none";
    const _0x2e2d5d = Boolean(_0x530f51.dataset.hovered);
    const _0xfcd15c = _0x33fe34.hudMode === "hidden" || _0x33fe34.hudMode === "warnings" && _0x5dc7b2 === "ok" && !_0x33fe34.syncing && !_0x33fe34.error;
    if (_0xfcd15c && !_0x53f72a && !_0x2e2d5d && !_0xa70f45) {
      _0x530f51.style.opacity = "0";
      _0x530f51.style.pointerEvents = "none";
      _0x530f51.style.borderColor = _0x5c2824;
    } else {
      _0x530f51.style.pointerEvents = "auto";
      _0x530f51.style.opacity = _0x2e2d5d || _0xa70f45 || _0xfcd15c && _0x53f72a ? "0.96" : _0x1ff365;
      _0x530f51.style.borderColor = _0x2e2d5d || _0xa70f45 ? "rgba(88, 213, 201, 0.45)" : _0x5c2824;
    }
    if (_0x530f51.hasAttribute("title")) {
      _0x530f51.removeAttribute("title");
    }
  }
  window.addEventListener("online", () => {
    _0x33fe34.online = true;
    _0x47397a();
    if (_0x33fe34.autoFullSync && !_0x33fe34.fullCached && !_0x33fe34.syncing) {
      _0x1a4914({
        background: true
      }).catch(() => {});
    }
  });
  window.addEventListener("offline", () => {
    _0x33fe34.online = false;
    _0x47397a();
  });
  if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === "function") {
    window.__ssOomMetrics.subscribe(() => _0x489dfc());
  } else {
    setInterval(_0x489dfc, 1000);
  }
  function _0x6c0cd6(_0x370a5d, _0x32262e) {
    console.warn("[offline] " + _0x370a5d + " Continuing with network loading.", _0x32262e || "");
    return null;
  }
  async function _0x37a1cd() {
    const _0x1d8d78 = await navigator.serviceWorker.register("./sw.js", {
      scope: "./",
      updateViaCache: "none"
    });
    function _0x358d88(_0x5d530e) {
      if (!_0x5d530e) {
        return;
      }
      try {
        _0x5d530e.postMessage({
          type: "SKIP_WAITING"
        });
      } catch {}
    }
    if (_0x1d8d78.waiting) {
      _0x358d88(_0x1d8d78.waiting);
    }
    try {
      _0x1d8d78.addEventListener("updatefound", () => {
        const _0x5147ea = _0x1d8d78.installing;
        if (!_0x5147ea) {
          return;
        }
        _0x5147ea.addEventListener("statechange", () => {
          if (_0x5147ea.state === "installed" && !window.unityInstance) {
            _0x358d88(_0x1d8d78.waiting || _0x5147ea);
          }
        });
      });
      if (navigator.onLine !== false) {
        _0x1d8d78.update().catch(() => {});
      }
    } catch {}
    const _0x7b1b8c = !navigator.serviceWorker.controller || Boolean(_0x1d8d78.waiting);
    if (_0x7b1b8c) {
      const _0x80d7ee = navigator.serviceWorker.controller;
      await new Promise(_0x3fccee => {
        let _0x1c314c;
        let _0x4cdaf1 = false;
        function _0x4ca237() {
          if (_0x4cdaf1) {
            return;
          }
          _0x4cdaf1 = true;
          clearTimeout(_0x1c314c);
          navigator.serviceWorker.removeEventListener("controllerchange", _0x3b5502);
          _0x3fccee();
        }
        function _0x3b5502() {
          if (navigator.serviceWorker.controller && navigator.serviceWorker.controller !== _0x80d7ee) {
            _0x4ca237();
          } else if (!_0x80d7ee && navigator.serviceWorker.controller) {
            _0x4ca237();
          }
        }
        navigator.serviceWorker.addEventListener("controllerchange", _0x3b5502);
        _0x1c314c = setTimeout(_0x4ca237, 2500);
        if (!_0x80d7ee && navigator.serviceWorker.controller) {
          _0x4ca237();
        } else if (_0x1d8d78.waiting) {
          _0x358d88(_0x1d8d78.waiting);
        } else if (!_0x80d7ee && _0x1d8d78.active) {
          try {
            _0x1d8d78.active.postMessage({
              type: "CLAIM_CLIENT"
            });
          } catch {
            _0x4ca237();
          }
        }
      });
    }
    return _0x1d8d78;
  }
  function _0x157958(_0x47769f, _0x5daf20) {
    return new URL("meta/" + _0x5daf20, _0x47769f).href;
  }
  async function _0x1772e0(_0x15d570, _0x5488e7) {
    if (!_0x15d570) {
      return null;
    }
    const _0x5de59f = SSOfflineCore.validateManifest(await _0x15d570.json(), window.location.href);
    if (_0x5488e7 !== undefined && _0x5de59f.version !== _0x5488e7) {
      throw new Error("Cached manifest version is inconsistent");
    }
    return _0x5de59f;
  }
  async function _0x461fd5(_0x1b19dc, _0x4afedd, _0x48392f = 8000) {
    const _0x4b26a3 = new AbortController();
    const _0x114693 = () => {
      try {
        _0x4b26a3.abort(_0x4afedd.reason);
      } catch {
        _0x4b26a3.abort();
      }
    };
    if (_0x4afedd) {
      if (_0x4afedd.aborted) {
        _0x114693();
      } else {
        _0x4afedd.addEventListener("abort", _0x114693, {
          once: true
        });
      }
    }
    const _0x37b3e1 = setTimeout(() => {
      try {
        _0x4b26a3.abort(new DOMException("Manifest fetch timeout", "TimeoutError"));
      } catch {
        _0x4b26a3.abort();
      }
    }, _0x48392f);
    try {
      const _0x3f5743 = await fetch(_0x1b19dc, {
        cache: "reload",
        redirect: "error",
        credentials: "same-origin",
        headers: {
          "X-SS-Offline-Bypass": "1"
        },
        signal: _0x4b26a3.signal
      });
      if (_0x3f5743.status !== 200) {
        if (_0x3f5743.body) {
          await _0x3f5743.body.cancel().catch(() => {});
        }
        throw new Error("Manifest HTTP status " + _0x3f5743.status);
      }
      return await _0x1772e0(_0x3f5743);
    } finally {
      clearTimeout(_0x37b3e1);
      if (_0x4afedd) {
        _0x4afedd.removeEventListener("abort", _0x114693);
      }
    }
  }
  async function _0x488cd8(_0x4ba661) {
    let _0x70baf2;
    try {
      return await _0x461fd5("offline-manifest.json", null, 8000);
    } catch (_0x1831bf) {
      _0x70baf2 = _0x1831bf;
    }
    try {
      const _0x47d86b = await caches.open(_0x575a43);
      const _0x3382d0 = await _0x47d86b.match(_0x157958(_0x4ba661, "active-version"));
      if (_0x3382d0) {
        const _0x3a5cd5 = await _0x3382d0.json();
        if (_0x3a5cd5 && typeof _0x3a5cd5.version === "string" && _0x18913a.test(_0x3a5cd5.version)) {
          const _0x4bde93 = await _0x1772e0(await _0x47d86b.match(_0x157958(_0x4ba661, "manifests/" + _0x3a5cd5.version)), _0x3a5cd5.version);
          if (_0x4bde93) {
            return _0x4bde93;
          }
        }
      }
    } catch {}
    try {
      const _0x5ddb14 = new URL("offline-manifest.json", _0x4ba661).href;
      for (const _0x549d76 of await caches.keys()) {
        const _0x47ba04 = /^ss-offline-([a-f0-9]+)$/i.exec(_0x549d76);
        if (!_0x47ba04) {
          continue;
        }
        try {
          const _0x58c621 = await caches.open(_0x549d76);
          const _0xd42cfc = await _0x1772e0(await _0x58c621.match(_0x5ddb14), _0x47ba04[1]);
          if (_0xd42cfc) {
            return _0xd42cfc;
          }
        } catch {}
      }
    } catch {}
    const _0x4cc2ef = new Error("Unable to load a shell manifest from network or cache.");
    _0x4cc2ef.cause = _0x70baf2;
    throw _0x4cc2ef;
  }
  async function _0x1799b9(_0x5c8cc3, _0x567965) {
    try {
      const _0x4a422e = await _0x461fd5("offline-content-manifest.json", _0x567965 || null, 8000);
      if (_0x4a422e && _0x4a422e.scope === "engine-and-streaming-content") {
        return _0x4a422e;
      }
    } catch (_0x1f3a0d) {
      if (_0x567965 && _0x567965.aborted) {
        throw _0x1f3a0d;
      }
    }
    try {
      const _0x42821b = await caches.open(_0x575a43);
      const _0x28309f = await _0x42821b.match(_0x157958(_0x5c8cc3, "content-manifest"));
      if (_0x28309f) {
        const _0x2393e7 = await _0x1772e0(_0x28309f);
        if (_0x2393e7 && _0x2393e7.scope === "engine-and-streaming-content") {
          return _0x2393e7;
        }
      }
    } catch {}
    return null;
  }
  function _0x37f7d7(_0x51d76e, _0x19db29, _0x47e5c3, _0x5c27fc = 3000) {
    const _0x5841e1 = navigator.serviceWorker && navigator.serviceWorker.controller;
    if (!_0x5841e1) {
      return Promise.resolve({
        persisted: false,
        cohortChanged: false,
        priorServedVersion: null
      });
    }
    return new Promise(_0x44858a => {
      let _0x3c38db;
      let _0xcd2d06 = false;
      function _0x1bb246(_0xd33a81) {
        if (_0xcd2d06) {
          return;
        }
        _0xcd2d06 = true;
        clearTimeout(_0x3c38db);
        navigator.serviceWorker.removeEventListener("message", _0x545ff3);
        _0x44858a(_0xd33a81);
      }
      function _0x545ff3(_0x2ce3cb) {
        if (_0x2ce3cb.source && _0x2ce3cb.source !== _0x5841e1) {
          return;
        }
        const _0x263c87 = _0x2ce3cb.data;
        if (_0x263c87 && _0x263c87.type === _0x19db29 && _0x263c87.version === _0x47e5c3) {
          _0x1bb246({
            persisted: _0x263c87.persisted === true,
            contentAddressed: _0x263c87.contentAddressed === true,
            reclaimsRetiredContent: _0x263c87.reclaimsRetiredContent === true,
            reason: _0x263c87.reason || null,
            timedOut: false,
            cohortChanged: _0x263c87.cohortChanged === true,
            priorServedVersion: _0x263c87.priorServedVersion || null
          });
        }
      }
      navigator.serviceWorker.addEventListener("message", _0x545ff3);
      _0x3c38db = setTimeout(() => _0x1bb246({
        persisted: false,
        reason: "timeout",
        timedOut: true,
        cohortChanged: false,
        priorServedVersion: null
      }), _0x5c27fc);
      try {
        _0x5841e1.postMessage(_0x51d76e);
      } catch {
        _0x1bb246({
          persisted: false,
          cohortChanged: false,
          priorServedVersion: null
        });
      }
    });
  }
  function _0x4b2302(_0x20f760) {
    let _0x338f22 = document.querySelector("#ss-retry-container");
    if (!_0x338f22) {
      _0x338f22 = document.createElement("div");
      _0x338f22.id = "ss-retry-container";
      _0x338f22.style.marginTop = "12px";
      _0x338f22.style.textAlign = "center";
      (document.querySelector("#ss-boot-screen") || document.querySelector("#unity-loading-bar") || document.body).appendChild(_0x338f22);
    }
    _0x338f22.textContent = "";
    const _0x101775 = document.createElement("button");
    _0x101775.id = "ss-retry-btn";
    _0x101775.textContent = "Retry Shell Cache";
    Object.assign(_0x101775.style, {
      padding: "7px 14px",
      font: "12px ui-monospace, \"Cascadia Code\", Consolas, monospace",
      background: "rgba(88, 213, 201, 0.16)",
      color: "#e6edf3",
      border: "1px solid rgba(88, 213, 201, 0.5)",
      borderRadius: "6px",
      cursor: "pointer"
    });
    _0x101775.onclick = () => {
      _0x101775.disabled = true;
      _0x338f22.textContent = "";
      _0x20f760();
    };
    _0x338f22.appendChild(_0x101775);
  }
  async function _0x2f2634() {
    if (!_0x33fe34.supported || !_0x13deaa) {
      return _0x33fe34;
    }
    const _0xd79ec8 = await caches.open(_0xa550ad);
    const _0x22f1de = await SSOfflineCore.verifyCache({
      cache: _0xd79ec8,
      entries: _0x13deaa.entries,
      baseURL: window.location.href,
      contentAddressed: _0x2edcae
    });
    const _0x3b8d37 = new Set(_0x22f1de.missing.map(_0x14f4ed => _0x14f4ed.path));
    _0x33fe34.engineCached = !_0x3b8d37.has("Build/w-pt.data.unityweb") && !_0x3b8d37.has("Build/w-pt.wasm.unityweb");
    _0x33fe34.contentCachedBytes = _0x22f1de.completedBytes;
    _0x33fe34.contentTotalBytes = _0x13deaa.totalBytes;
    _0x33fe34.contentCachedFiles = _0x22f1de.completedCount;
    _0x33fe34.contentTotalFiles = _0x13deaa.entries.length;
    _0x396a4f();
    await _0x4cce9d();
    _0x47397a();
    return _0x33fe34;
  }
  async function _0x448089() {
    if (!_0x33fe34.supported || !_0x13deaa || _0x33fe34.online === false || _0x4bbc5f || _0x33fe34.paused) {
      return;
    }
    const _0x98114 = _0x13deaa.entries.filter(_0x5a2a32 => _0x5a2a32.path === "Build/w-pt.data.unityweb" || _0x5a2a32.path === "Build/w-pt.wasm.unityweb");
    if (!_0x98114.length) {
      return;
    }
    const _0xb3ed24 = new AbortController();
    _0x2b0ce9 = _0xb3ed24;
    try {
      const _0x5ede2e = await caches.open(_0xa550ad);
      const _0x56609c = await SSOfflineCore.verifyCache({
        cache: _0x5ede2e,
        entries: _0x98114,
        baseURL: window.location.href,
        contentAddressed: _0x2edcae
      });
      if (_0x56609c.missing.length && !_0xb3ed24.signal.aborted && !_0x4bbc5f) {
        await SSOfflineCore.cacheAssets({
          cache: _0x5ede2e,
          entries: _0x98114,
          baseURL: window.location.href,
          contentAddressed: _0x2edcae,
          concurrency: 2,
          maxRetries: 3,
          signal: _0xb3ed24.signal
        });
      }
      if (!_0xb3ed24.signal.aborted) {
        await _0x2f2634();
      }
    } catch (_0x52ae56) {
      if (!_0xb3ed24.signal.aborted) {
        console.warn("[offline] Post-boot engine cache warmup deferred:", _0x52ae56);
      }
    } finally {
      if (_0x2b0ce9 === _0xb3ed24) {
        _0x2b0ce9 = null;
      }
    }
  }
  function _0x1a4914({
    background = false,
    concurrency: _0x230c75
  } = {}) {
    if (!_0x33fe34.supported) {
      return Promise.reject(new Error("Offline CacheStorage is not available in this browser."));
    }
    if (_0x4bbc5f) {
      return _0x4bbc5f;
    }
    if (_0x2b0ce9) {
      try {
        _0x2b0ce9.abort(new DOMException("Superseded by full sync", "AbortError"));
      } catch {}
      _0x2b0ce9 = null;
    }
    const _0x46fd31 = new AbortController();
    _0x5dd833 = _0x46fd31;
    _0x33fe34.autoFullSync = true;
    _0x33fe34.paused = false;
    _0x33fe34.error = null;
    _0x33fe34.syncing = true;
    try {
      localStorage.setItem(_0x363f85, "1");
    } catch {}
    _0x47397a();
    const _0x3fa1ca = _0x230c75 || (background ? 2 : window.unityInstance ? 3 : 4);
    let _0x5807b6 = null;
    _0x5807b6 = (async () => {
      try {
        if (!(await _0xe30c81(_0x3549c7))) {
          throw new Error("Content manifest is unavailable.");
        }
        if (_0x46fd31.signal.aborted) {
          const _0x1abb65 = new Error("Aborted");
          _0x1abb65.name = "AbortError";
          throw _0x1abb65;
        }
        await _0x4cce9d();
        if (Number.isFinite(_0x33fe34.storageQuotaBytes) && Number.isFinite(_0x33fe34.storageUsageBytes)) {
          const _0x5c0431 = Math.max(0, _0x13deaa.totalBytes - _0x33fe34.contentCachedBytes);
          const _0x52f35c = Math.max(0, _0x33fe34.storageQuotaBytes - _0x33fe34.storageUsageBytes);
          if (_0x52f35c < _0x5c0431) {
            await _0x2f2634();
            const _0x2714cf = Math.max(0, _0x13deaa.totalBytes - _0x33fe34.contentCachedBytes);
            let _0x426a1a = Math.max(0, _0x33fe34.storageQuotaBytes - _0x33fe34.storageUsageBytes);
            if (_0x426a1a < _0x2714cf && _0x56eed6 && !_0x46fd31.signal.aborted) {
              const _0x1ea984 = _0x13deaa.version;
              const _0x1e74e2 = await _0x37f7d7({
                type: "PRUNE_RETIRED_CONTENT",
                version: _0x1ea984
              }, "PRUNE_RETIRED_CONTENT_ACK", _0x1ea984);
              if (_0x1e74e2.persisted) {
                await _0x4cce9d();
                _0x426a1a = Math.max(0, _0x33fe34.storageQuotaBytes - _0x33fe34.storageUsageBytes);
              }
            }
            if (_0x426a1a < _0x2714cf) {
              throw new Error("Insufficient browser storage quota (" + _0x2a8517(_0x426a1a) + " free, need " + _0x2a8517(_0x2714cf) + ").");
            }
          }
        }
        const _0x5bd1c5 = await caches.open(_0xa550ad);
        let _0x34fb73 = 0;
        await SSOfflineCore.cacheAssets({
          cache: _0x5bd1c5,
          entries: _0x13deaa.entries,
          baseURL: window.location.href,
          contentAddressed: _0x2edcae,
          concurrency: _0x3fa1ca,
          maxRetries: 3,
          signal: _0x46fd31.signal,
          onProgress({
            completedBytes: _0x5509ec,
            downloadedBytes: _0xf1a3c6,
            completedCount: _0x6c254d,
            totalCount: _0x1bc983,
            path: _0x4e06f8
          }) {
            _0x33fe34.contentCachedBytes = _0x5509ec;
            _0x33fe34.contentCachedFiles = _0x6c254d;
            _0x33fe34.contentTotalFiles = _0x1bc983;
            _0x33fe34.activePath = _0x4e06f8;
            _0x396a4f(_0xf1a3c6);
            const _0x21d602 = performance.now();
            if (_0x21d602 >= _0x34fb73) {
              _0x34fb73 = _0x21d602 + 100;
              _0x47397a();
            }
          }
        });
        _0x33fe34.activePath = null;
        await _0x2f2634();
        return Object.assign({}, _0x33fe34);
      } catch (_0xbc98da) {
        const _0x552266 = _0x46fd31.signal.aborted || _0xbc98da && _0xbc98da.name === "AbortError";
        if (_0x552266) {
          _0x33fe34.paused = true;
          _0x33fe34.error = null;
        } else {
          _0x33fe34.error = String(_0xbc98da && _0xbc98da.message || _0xbc98da || "Offline sync failed");
          console.warn("[offline] Full content sync stopped:", _0xbc98da);
        }
        await _0x2f2634().catch(() => {});
        if (!_0x552266) {
          throw _0xbc98da;
        }
        return Object.assign({}, _0x33fe34);
      } finally {
        if (_0x5dd833 === _0x46fd31) {
          _0x5dd833 = null;
        }
        if (_0x4bbc5f === _0x5807b6) {
          _0x33fe34.syncing = false;
          _0x33fe34.activePath = null;
          _0x4bbc5f = null;
        }
        _0x47397a();
      }
    })();
    _0x4bbc5f = _0x5807b6;
    return _0x5807b6;
  }
  function _0x25ab03() {
    _0x33fe34.autoFullSync = false;
    _0x33fe34.paused = true;
    try {
      localStorage.removeItem(_0x363f85);
    } catch {}
    if (_0x2b0ce9) {
      try {
        _0x2b0ce9.abort(new DOMException("Paused by user", "AbortError"));
      } catch {}
      _0x2b0ce9 = null;
    }
    if (_0x5dd833) {
      try {
        _0x5dd833.abort(new DOMException("Paused by user", "AbortError"));
      } catch {}
    }
    _0x47397a();
  }
  async function _0x43aa60() {
    if (!_0x33fe34.supported) {
      return Object.assign({}, _0x33fe34);
    }
    _0x33fe34.error = null;
    if (_0x38144f) {
      const _0x5568f1 = await caches.open("ss-offline-" + _0x38144f.version);
      const _0x2b4395 = await SSOfflineCore.verifyCache({
        cache: _0x5568f1,
        entries: _0x38144f.entries,
        baseURL: window.location.href
      });
      _0x33fe34.shellCached = _0x2b4395.missing.length === 0;
    }
    await _0x2f2634();
    return Object.assign({}, _0x33fe34);
  }
  async function _0x5ace59({
    forceShell = false
  } = {}) {
    if (!_0x33fe34.supported) {
      throw new Error("Offline CacheStorage is not available in this browser.");
    }
    if (navigator.onLine === false) {
      throw new Error("Cannot reload cache while offline.");
    }
    if (_0x2b0ce9) {
      try {
        _0x2b0ce9.abort(new DOMException("Superseded by cache reload", "AbortError"));
      } catch {}
      _0x2b0ce9 = null;
    }
    if (_0x5dd833) {
      try {
        _0x5dd833.abort(new DOMException("Superseded by cache reload", "AbortError"));
      } catch {}
    }
    if (_0x4bbc5f) {
      try {
        await _0x4bbc5f;
      } catch {}
    }
    _0x33fe34.error = null;
    let _0x1b1dfc = false;
    try {
      const _0x540546 = await navigator.serviceWorker.getRegistration("./");
      if (_0x540546) {
        await _0x540546.update();
        _0x1b1dfc = Boolean(_0x540546.installing || _0x540546.waiting);
        if (!_0x3549c7 && _0x540546.scope) {
          _0x3549c7 = _0x540546.scope;
        }
      }
    } catch (_0x3cdac8) {
      console.warn("[offline] Service worker update check warning:", _0x3cdac8);
    }
    const _0x5c0e84 = _0x3549c7 || SSOfflineCore.pageDirectoryURL(window.location.href).href;
    _0x3549c7 = _0x5c0e84;
    const _0x24b962 = _0x33fe34.shellVersion;
    const _0x2cd6c1 = await _0x461fd5("offline-manifest.json", null, 12000);
    const _0x4685d5 = await caches.open("ss-offline-" + _0x2cd6c1.version);
    if (forceShell) {
      for (const _0x5b13f8 of await _0x4685d5.keys()) {
        await _0x4685d5.delete(_0x5b13f8).catch(() => {});
      }
    }
    const _0x4b5c34 = await SSOfflineCore.verifyCache({
      cache: _0x4685d5,
      entries: _0x2cd6c1.entries,
      baseURL: window.location.href
    });
    if (_0x4b5c34.missing.length) {
      await SSOfflineCore.cacheAssets({
        cache: _0x4685d5,
        entries: _0x2cd6c1.entries,
        baseURL: window.location.href,
        concurrency: 4,
        maxRetries: 3
      });
    }
    const _0x55b872 = new URL("offline-manifest.json", _0x5c0e84).href;
    await _0x4685d5.put(new Request(_0x55b872), new Response(JSON.stringify(_0x2cd6c1), {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store"
      }
    }));
    await _0x37f7d7({
      type: "PIN_RELEASE",
      version: _0x2cd6c1.version,
      manifest: _0x2cd6c1
    }, "PIN_ACK", _0x2cd6c1.version, 5000);
    _0x38144f = _0x2cd6c1;
    _0x33fe34.shellVersion = _0x2cd6c1.version;
    _0x33fe34.shellBytes = _0x2cd6c1.totalBytes;
    _0x33fe34.shellFiles = _0x2cd6c1.entries.length;
    _0x33fe34.shellCached = true;
    const _0x4d1d02 = _0x33fe34.contentVersion;
    let _0x42701c = false;
    try {
      const _0x1e27fe = await _0x461fd5("offline-content-manifest.json", null, 12000);
      if (_0x1e27fe && _0x1e27fe.scope === "engine-and-streaming-content") {
        _0x4395f2 = null;
        await _0xe30c81(_0x5c0e84, Promise.resolve(_0x1e27fe));
        _0x42701c = _0x4d1d02 !== _0x1e27fe.version;
        if (_0x56eed6) {
          await _0x37f7d7({
            type: "PRUNE_RETIRED_CONTENT",
            version: _0x1e27fe.version
          }, "PRUNE_RETIRED_CONTENT_ACK", _0x1e27fe.version, 5000);
        }
      }
    } catch (_0x10fc61) {
      console.warn("[offline] Content manifest reload warning:", _0x10fc61);
    }
    await _0x2f2634();
    return Object.assign({}, _0x33fe34, {
      swUpdated: _0x1b1dfc,
      shellChanged: _0x24b962 !== _0x2cd6c1.version,
      contentChanged: _0x42701c
    });
  }
  async function _0x54757f() {
    if (!_0x33fe34.supported) {
      throw new Error("Offline CacheStorage is not available in this browser.");
    }
    _0x25ab03();
    if (_0x4bbc5f) {
      try {
        await _0x4bbc5f;
      } catch {}
    }
    _0x33fe34.error = null;
    let _0x1c2143 = 0;
    const _0xde4827 = await caches.keys();
    for (const _0x1ac4fb of _0xde4827) {
      if (_0x1ac4fb === _0x575a43 || _0x1ac4fb === _0xa550ad || _0x1ac4fb === "ss-paged-bundles-v1" || /^ss-offline-[a-f0-9]+$/i.test(_0x1ac4fb)) {
        if (await caches.delete(_0x1ac4fb)) {
          _0x1c2143++;
        }
      }
    }
    _0x4395f2 = null;
    _0x33fe34.shellCached = false;
    _0x33fe34.engineCached = false;
    _0x33fe34.fullCached = false;
    _0x33fe34.contentCachedBytes = 0;
    _0x33fe34.contentCachedFiles = 0;
    _0x396a4f(0);
    await _0x4cce9d();
    _0x47397a();
    if (navigator.onLine !== false) {
      try {
        await _0x5ace59({
          forceShell: false
        });
      } catch (_0x367e41) {
        console.warn("[offline] Post-clear shell re-pin skipped:", _0x367e41);
      }
    }
    return Object.assign({}, _0x33fe34, {
      deletedCaches: _0x1c2143
    });
  }
  function _0x572da3(_0x4df136) {
    if (!["compact", "detailed", "warnings", "hidden"].includes(_0x4df136)) {
      return;
    }
    _0x33fe34.hudMode = _0x4df136;
    try {
      localStorage.setItem(_0xc8b31e, _0x4df136);
    } catch {}
    _0x47397a();
  }
  window.ssOffline = {
    getState: () => Object.assign({}, _0x33fe34, {
      swControlling: Boolean(typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller),
      bootstrapVersion: _0x33fe34.shellVersion,
      mode: _0x33fe34.fullCached ? "full" : _0x33fe34.shellCached ? "shell" : _0x33fe34.supported ? "online" : "unsupported"
    }),
    startFullSync: _0x44200d => _0x1a4914(_0x44200d || {}),
    pauseFullSync: _0x25ab03,
    verifyAll: _0x43aa60,
    reloadCache: _0x483044 => _0x5ace59(_0x483044 || {}),
    clearCache: _0x54757f,
    setHudMode: _0x572da3,
    subscribe(_0x4c2fae) {
      if (typeof _0x4c2fae !== "function") {
        return () => {};
      }
      _0x15ff25.add(_0x4c2fae);
      try {
        _0x4c2fae(Object.assign({}, _0x33fe34));
      } catch {}
      return () => _0x15ff25.delete(_0x4c2fae);
    }
  };
  function _0xe30c81(_0x151bdd, _0x4676bb) {
    if (_0x4395f2) {
      return _0x4395f2;
    }
    if (!_0x151bdd) {
      return Promise.resolve(null);
    }
    _0x4395f2 = (async () => {
      const _0x348a45 = await (_0x4676bb || _0x1799b9(_0x151bdd));
      if (!_0x348a45) {
        return null;
      }
      const _0x1dcf03 = await _0x37f7d7({
        type: "PIN_CONTENT_MANIFEST",
        version: _0x348a45.version,
        manifest: _0x348a45
      }, "PIN_CONTENT_ACK", _0x348a45.version, 5000);
      _0x2edcae = _0x1dcf03.persisted && _0x1dcf03.contentAddressed;
      _0x56eed6 = _0x1dcf03.persisted && _0x1dcf03.reclaimsRetiredContent;
      _0x13deaa = _0x348a45;
      _0x33fe34.contentVersion = _0x348a45.version;
      _0x33fe34.contentTotalBytes = _0x348a45.totalBytes;
      _0x33fe34.contentTotalFiles = _0x348a45.entries.length;
      _0x396a4f();
      _0x47397a();
      return _0x348a45;
    })().catch(_0x4fb158 => {
      console.warn("[offline] Content manifest binding failed:", _0x4fb158);
      return null;
    }).then(_0x928ab5 => {
      if (!_0x928ab5) {
        _0x4395f2 = null;
      }
      return _0x928ab5;
    });
    return _0x4395f2;
  }
  async function _0x64419a() {
    try {
      if (!_0x13deaa) {
        return;
      }
      await _0x2f2634();
      let _0x23a9e4 = 0;
      while (!window.unityInstance && _0x23a9e4 < 90000) {
        await new Promise(_0x391e99 => setTimeout(_0x391e99, 1000));
        _0x23a9e4 += 1000;
      }
      await new Promise(_0xa37b0c => setTimeout(_0xa37b0c, 2500));
      await _0x448089();
      setInterval(() => {
        if (!_0x33fe34.syncing && !_0x33fe34.fullCached) {
          _0x2f2634().catch(() => {});
        }
      }, 12000);
      if (_0x33fe34.autoFullSync && !_0x33fe34.fullCached && _0x33fe34.online) {
        _0x1a4914({
          background: true
        }).catch(() => {});
      }
    } catch (_0x34ae67) {
      console.warn("[offline] Content-tier initialization warning:", _0x34ae67);
    }
  }
  window.ssOfflineReady = async function _0x36c69c() {
    if (window.__ssZombieCohortHealing) {
      return window.__ssZombieCohortHealing;
    }
    try {
      const _0x5d50f7 = new URLSearchParams(window.location.search);
      if (window.location.pathname.toLowerCase().endsWith("/local.html") || _0x5d50f7.get("offline") === "0" || _0x5d50f7.get("sw") === "0") {
        return _0x6c0cd6("Offline caching disabled for this page.");
      }
    } catch {}
    _0x2e34b2("CHECKING SHELL CACHE…", 0);
    try {
      if (!("serviceWorker" in navigator) || !("caches" in window) || !navigator.serviceWorker || !window.caches) {
        return _0x6c0cd6("Service Worker or CacheStorage support is unavailable.");
      }
    } catch (_0x7af58) {
      return _0x6c0cd6("Browser storage or Service Worker access is restricted.", _0x7af58);
    }
    let _0x23b397;
    try {
      _0x23b397 = await _0x37a1cd();
    } catch (_0x4fa764) {
      if (navigator.onLine !== false) {
        return _0x6c0cd6("Service Worker registration failed.", _0x4fa764);
      }
      _0x2e34b2("SHELL CACHE UNAVAILABLE", undefined);
      throw _0x4fa764;
    }
    _0x33fe34.supported = true;
    try {
      if (navigator.storage && navigator.storage.persist) {
        _0x33fe34.persistedStorage = Boolean(await navigator.storage.persist());
      }
    } catch {}
    const _0x4eff89 = _0x23b397.scope || SSOfflineCore.pageDirectoryURL(window.location.href).href;
    _0x3549c7 = _0x4eff89;
    const _0x5730c2 = _0x1799b9(_0x4eff89).catch(() => null);
    let _0xa9e99f;
    try {
      _0xa9e99f = await _0x488cd8(_0x4eff89);
    } catch (_0x5e78d3) {
      if (navigator.onLine !== false) {
        return _0x6c0cd6("No usable network or cached shell manifest is available.", _0x5e78d3);
      }
      _0x2e34b2("SHELL MANIFEST UNAVAILABLE", undefined);
      throw _0x5e78d3;
    }
    _0x38144f = _0xa9e99f;
    _0x33fe34.shellVersion = _0xa9e99f.version;
    _0x33fe34.shellBytes = _0xa9e99f.totalBytes;
    _0x33fe34.shellFiles = _0xa9e99f.entries.length;
    await _0x4cce9d();
    let _0x27904d;
    try {
      _0x27904d = await caches.open("ss-offline-" + _0xa9e99f.version);
    } catch (_0x2c2796) {
      if (navigator.onLine !== false) {
        return _0x6c0cd6("The shell cache cannot be opened.", _0x2c2796);
      }
      _0x2e34b2("SHELL CACHE UNAVAILABLE", undefined);
      throw _0x2c2796;
    }
    const _0x45683b = new URL("offline-manifest.json", _0x4eff89).href;
    while (true) {
      try {
        const _0xf00eb8 = await SSOfflineCore.verifyCache({
          cache: _0x27904d,
          entries: _0xa9e99f.entries,
          baseURL: window.location.href
        });
        if (_0xf00eb8.missing.length) {
          await SSOfflineCore.cacheAssets({
            cache: _0x27904d,
            entries: _0xa9e99f.entries,
            baseURL: window.location.href,
            concurrency: 4,
            maxRetries: 3,
            onProgress: ({
              downloadedBytes: _0x4c4dfc,
              totalBytes: _0x14fa34
            }) => {
              const _0x24e07e = _0x14fa34 ? _0x4c4dfc / _0x14fa34 * 100 : 100;
              const _0x5218f6 = (_0x4c4dfc / 1048576).toFixed(1);
              const _0x347ec6 = (_0x14fa34 / 1048576).toFixed(1);
              _0x2e34b2("PREPARING SHELL CACHE… " + _0x24e07e.toFixed(0) + "% (" + _0x5218f6 + " / " + _0x347ec6 + " MB)", _0x24e07e);
            }
          });
          continue;
        }
        await _0x27904d.put(new Request(_0x45683b), new Response(JSON.stringify(_0xa9e99f), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store"
          }
        }));
        break;
      } catch (_0x16b7bb) {
        const _0x547d8e = String(_0x16b7bb && _0x16b7bb.message || _0x16b7bb || "");
        const _0x86baf2 = /SHA-256 mismatch|incorrect byte length|exceeds expected size|HTML received for a non-HTML|Invalid asset response/i.test(_0x547d8e);
        if (!_0x86baf2 && navigator.onLine !== false) {
          return _0x6c0cd6("Shell cache storage failed while online.", _0x16b7bb);
        }
        console.warn("[offline] Shell caching paused or failed:", _0x16b7bb);
        _0x2e34b2(_0x86baf2 ? "SHELL INTEGRITY CHECK FAILED" : "SHELL CACHE PAUSED / FAILED", undefined);
        await new Promise(_0x56572c => _0x4b2302(_0x56572c));
      }
    }
    const _0x1cd85f = await _0x37f7d7({
      type: "PIN_RELEASE",
      version: _0xa9e99f.version,
      manifest: _0xa9e99f
    }, "PIN_ACK", _0xa9e99f.version, 3000);
    const _0x556045 = "ss-offline-cohort-reload";
    if (_0x1cd85f.cohortChanged && !window.unityInstance) {
      let _0x5cdc7b = false;
      try {
        _0x5cdc7b = sessionStorage.getItem(_0x556045) === _0xa9e99f.version;
        if (!_0x5cdc7b) {
          sessionStorage.setItem(_0x556045, _0xa9e99f.version);
        }
      } catch {}
      if (!_0x5cdc7b) {
        _0x2e34b2("UPDATING SHELL RELEASE — RELOADING…", 100);
        window.location.reload();
        return await new Promise(() => {});
      }
    }
    try {
      sessionStorage.removeItem(_0x556045);
    } catch {}
    if (!_0x1cd85f.persisted) {
      console.warn("[offline] Shell files are cached, but durable worker pinning was not confirmed.");
      if (navigator.onLine !== false && _0x1cd85f.reason === "incomplete-or-unverified-shell") {
        try {
          await caches.delete("ss-offline-" + _0xa9e99f.version);
        } catch {}
      }
    }
    _0x33fe34.shellCached = true;
    _0x396a4f();
    _0x47397a();
    await _0xe30c81(_0x4eff89, _0x5730c2);
    _0x64419a();
    _0x2e34b2("SHELL CACHED — LAUNCHING…", 100);
    return _0xa9e99f;
  }();
})();
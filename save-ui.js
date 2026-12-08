(function () {
  var _0x352404 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x323804 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x352404 || _0x323804.indexOf(_0x352404) === -1) {}
})();
(function () {
  'use strict';

  if (window.__ssSaveUiInstalled) {
    return;
  }
  window.__ssSaveUiInstalled = true;
  const _0x2ba786 = Boolean(window.SS_DEVTOOLS_ENABLED === true || typeof location !== "undefined" && /[?&]devtools=1(?:&|$)/.test(location.search || ""));
  const _0x1a0521 = Boolean(typeof location !== "undefined" && /[?&]saveui=1(?:&|$)/.test(location.search || ""));
  const _0x382884 = "\n  #ss-save-panel{\n    position:fixed;right:12px;bottom:44px;z-index:100000;width:320px;max-width:calc(100vw - 24px);\n    box-sizing:border-box;max-height:calc(100vh - 60px);overflow:auto;\n    font:12px/1.45 var(--ss-mono,ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace);\n    font-variant-numeric:tabular-nums;color:var(--ss-text,#e6edf3);\n    background:var(--ss-panel,rgba(15,18,24,.94));\n    border:1px solid var(--ss-border,#262e3a);\n    border-radius:8px;padding:14px;\n    box-shadow:0 12px 32px rgba(0,0,0,.6);\n    visibility:hidden;opacity:0;transform:translateY(6px);pointer-events:none;\n    transition:opacity .16s ease,transform .16s ease;\n  }\n  #ss-save-panel.ss-show{visibility:visible;opacity:1;transform:none;pointer-events:auto}\n  #ss-save-pill{\n    position:fixed;right:12px;bottom:10px;z-index:100001;pointer-events:auto;\n    display:inline-flex;align-items:center;gap:6px;\n    background:var(--ss-panel,rgba(15,18,24,.92));color:var(--ss-text,#e6edf3);\n    border:1px solid var(--ss-border,#262e3a);border-radius:6px;padding:4px 10px;\n    font:11px/1.35 var(--ss-mono,ui-monospace,\"Cascadia Code\",Consolas,monospace);\n    cursor:pointer;opacity:.46;transition:opacity .15s,border-color .15s,background .15s;\n  }\n  #ss-save-pill:hover,#ss-save-pill:focus-visible{\n    opacity:.96;border-color:var(--ss-border-strong,rgba(88,213,201,.45));\n    background:#151a22;outline:none;\n  }\n  #ss-save-panel .ss-head{\n    display:flex;align-items:center;justify-content:space-between;gap:8px;\n    padding-bottom:10px;margin-bottom:10px;border-bottom:1px solid var(--ss-border,#262e3a);\n  }\n  #ss-save-panel h3{\n    margin:0;font:600 12px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);\n    letter-spacing:.1em;text-transform:uppercase;color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel .ss-close{\n    width:24px;height:24px;padding:0;display:grid;place-items:center;flex:0 0 auto;\n    border-radius:5px;border:1px solid var(--ss-border,#262e3a);\n    background:transparent;color:var(--ss-muted,#8b949e);font-size:14px;line-height:1;\n  }\n  #ss-save-panel .ss-close:hover{\n    color:var(--ss-text,#e6edf3);border-color:var(--ss-border-strong,rgba(88,213,201,.45));\n    background:var(--ss-surface-hover,#1d2430);\n  }\n  #ss-save-panel .ss-thread{display:none}\n  #ss-save-panel .ss-label{\n    font:600 10px/1.2 var(--ss-mono,ui-monospace,Consolas,monospace);\n    letter-spacing:.12em;text-transform:uppercase;color:var(--ss-muted,#8b949e);\n    margin:12px 0 6px;\n  }\n  #ss-save-panel .ss-label:first-of-type{margin-top:0}\n  #ss-save-panel .ss-row{display:flex;gap:6px;margin:6px 0;align-items:center}\n  #ss-save-panel select,#ss-save-panel button{\n    font:11.5px/1.35 var(--ss-mono,ui-monospace,Consolas,monospace);\n    border-radius:6px;border:1px solid var(--ss-border,#262e3a);\n    background:var(--ss-surface,#151a22);color:var(--ss-text,#e6edf3);padding:6px 9px;cursor:pointer;\n    transition:background .12s,border-color .12s;\n  }\n  #ss-save-panel select{flex:1;min-width:0}\n  #ss-save-panel select:focus,#ss-save-panel button:focus-visible{\n    outline:none;border-color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel button:hover{\n    background:var(--ss-surface-hover,#1d2430);border-color:#3a4556;\n  }\n  #ss-save-panel button:disabled{opacity:.42;cursor:not-allowed}\n  #ss-save-panel .ss-icon{\n    flex:0 0 auto;width:32px;padding:6px 0;text-align:center;color:var(--ss-muted,#8b949e);\n  }\n  #ss-save-panel .ss-icon:hover{color:var(--ss-accent,#58d5c9)}\n  #ss-save-panel button.ss-primary{\n    flex:1;color:var(--ss-text,#e6edf3);border-color:rgba(88,213,201,.45);\n    background:rgba(88,213,201,.14);\n  }\n  #ss-save-panel button.ss-primary:hover{\n    background:rgba(88,213,201,.24);border-color:var(--ss-accent,#58d5c9);\n  }\n  #ss-save-panel button.ss-ghost{flex:1}\n  #ss-save-panel button.ss-fix{\n    width:100%;margin-top:2px;color:var(--ss-text,#e6edf3);\n    border-color:rgba(227,179,65,.45);background:rgba(227,179,65,.12);\n  }\n  #ss-save-panel button.ss-fix:hover{\n    background:rgba(227,179,65,.22);border-color:var(--ss-warn,#e3b341);\n  }\n  #ss-save-panel button.ss-danger{\n    flex:1;color:#ffaba8;border-color:rgba(248,81,73,.5);\n    background:rgba(248,81,73,.14);\n  }\n  #ss-save-panel button.ss-danger:hover{\n    color:#fff;background:rgba(248,81,73,.28);border-color:var(--ss-bad,#f85149);\n  }\n  #ss-save-panel button.ss-danger.ss-armed{\n    color:#fff;background:rgba(248,81,73,.42);border-color:var(--ss-bad,#f85149);\n  }\n  #ss-save-panel .ss-footer{\n    display:flex;gap:6px;margin-top:10px;padding-top:10px;\n    border-top:1px solid var(--ss-border,#262e3a);\n  }\n  #ss-save-panel .ss-footer a,#ss-save-panel .ss-footer button{\n    flex:1;text-align:center;text-decoration:none;box-sizing:border-box;\n    font:11px/1.35 var(--ss-mono,ui-monospace,Consolas,monospace);\n    border-radius:6px;border:1px solid var(--ss-border,#262e3a);\n    background:var(--ss-surface,#151a22);color:var(--ss-muted,#8b949e);\n    padding:5px 6px;cursor:pointer;white-space:nowrap;\n    transition:background .12s,border-color .12s,color .12s;\n  }\n  #ss-save-panel .ss-footer a:hover,#ss-save-panel .ss-footer button:hover{\n    color:var(--ss-text,#e6edf3);background:var(--ss-surface-hover,#1d2430);border-color:#3a4556;\n  }\n  #ss-save-panel .ss-footer a.ss-star-link{\n    color:var(--ss-accent,#58d5c9);border-color:rgba(88,213,201,.4);\n    background:rgba(88,213,201,.1);\n  }\n  #ss-save-panel .ss-footer a.ss-star-link:hover{\n    color:#fff;border-color:var(--ss-accent,#58d5c9);background:rgba(88,213,201,.22);\n  }\n  #ss-save-panel .ss-hint{\n    margin:5px 0 0;font-size:10.5px;line-height:1.4;color:var(--ss-muted,#8b949e);\n  }\n  #ss-save-panel .ss-card{\n    background:#0f131a;border:1px solid var(--ss-border,#262e3a);\n    border-radius:6px;padding:8px 10px;margin:6px 0;\n  }\n  #ss-save-panel .ss-stat{font-size:11px;color:var(--ss-text,#e6edf3);line-height:1.4}\n  #ss-save-panel .ss-stat-sub{font-size:10px;color:var(--ss-muted,#8b949e);line-height:1.35;margin-top:2px}\n  #ss-drop{\n    margin-top:6px;border:1px dashed #323c4c;border-radius:6px;padding:9px 8px;\n    text-align:center;color:var(--ss-muted,#8b949e);font-size:11px;\n    background:#0f131a;transition:background .14s,border-color .14s,color .14s;\n  }\n  #ss-drop.ss-hot{border-color:var(--ss-accent,#58d5c9);background:rgba(88,213,201,.12);color:var(--ss-text,#e6edf3)}\n  #ss-drop.ss-disabled{opacity:.42;pointer-events:none}\n  #ss-save-msg{\n    margin-top:10px;font-size:10.5px;line-height:1.45;white-space:pre-wrap;\n    max-height:100px;overflow:auto;color:var(--ss-muted,#8b949e);\n    border-top:1px solid var(--ss-border,#262e3a);padding-top:8px;\n  }\n  #ss-save-msg:empty{display:none}\n  #ss-save-msg .ok{color:var(--ss-ok,#3fb950)}\n  #ss-save-msg .err{color:var(--ss-bad,#f85149)}\n  #ss-save-msg .warn{color:var(--ss-warn,#e3b341)}\n  #ss-save-msg::-webkit-scrollbar,#ss-save-panel::-webkit-scrollbar{width:5px}\n  #ss-save-msg::-webkit-scrollbar-thumb,#ss-save-panel::-webkit-scrollbar-thumb{\n    background:#2c3544;border-radius:3px;\n  }\n  ";
  function _0x20bcf4(_0x3295c3, _0x54647b, _0x59147d) {
    const _0x356bcb = document.createElement(_0x3295c3);
    if (_0x3295c3 === "button") {
      _0x356bcb.type = "button";
    }
    if (_0x54647b) {
      for (const _0x1b1827 in _0x54647b) {
        if (_0x1b1827 === "class") {
          _0x356bcb.className = _0x54647b[_0x1b1827];
        } else if (_0x1b1827 === "text") {
          _0x356bcb.textContent = _0x54647b[_0x1b1827];
        } else {
          _0x356bcb.setAttribute(_0x1b1827, _0x54647b[_0x1b1827]);
        }
      }
    }
    (_0x59147d || []).forEach(function (_0x4e3203) {
      _0x356bcb.appendChild(_0x4e3203);
    });
    return _0x356bcb;
  }
  function _0xe00e41(_0x390b59) {
    if (!Number.isFinite(_0x390b59) || _0x390b59 <= 0) {
      return "0 MB";
    }
    if (_0x390b59 >= 1073741824) {
      return (_0x390b59 / 1073741824).toFixed(2) + " GB";
    }
    return (_0x390b59 / 1048576).toFixed(1) + " MB";
  }
  let _0x1ab867;
  let _0x12f126 = false;
  let _0x531ffa = function () {};
  function _0x297ad1(_0x13c3c8) {
    _0x12f126 = _0x13c3c8;
    _0x531ffa();
  }
  function _0x2e5faf(_0x1c81ac, _0x18b84a) {
    if (!_0x1ab867) {
      return;
    }
    _0x1ab867.appendChild(_0x20bcf4("div", {
      class: _0x18b84a || "",
      text: _0x1c81ac
    }));
    while (_0x1ab867.childElementCount > 120) {
      _0x1ab867.firstElementChild.remove();
    }
    _0x1ab867.scrollTop = _0x1ab867.scrollHeight;
    console.log("[save-ui] " + _0x1c81ac);
  }
  function _0x56edb8() {
    return Boolean(window.ssSave && typeof window.ssSave.import === "function");
  }
  function _0x5e0323(_0x19c4cf) {
    const _0x4c37f8 = _0x19c4cf.value;
    _0x19c4cf.innerHTML = "";
    if (!_0x56edb8()) {
      _0x19c4cf.appendChild(_0x20bcf4("option", {
        value: "user1.dat",
        text: "Slot 1 — user1.dat"
      }));
      return;
    }
    let _0x503e9e = [];
    try {
      _0x503e9e = window.ssSave.list() || [];
    } catch (_0x5cba8f) {}
    const _0x368eb7 = ["user1.dat", "user2.dat", "user3.dat", "user4.dat"];
    const _0x1719ec = new Set();
    _0x503e9e.forEach(function (_0x491dd7) {
      const _0x181018 = String(_0x491dd7).replace(/\\/g, "/").split("/").pop();
      const _0x40ef8f = _0x181018.replace(/(_[\d.]+)?\.dat$/i, ".dat").toLowerCase();
      if (/^user\d+\.dat$/i.test(_0x40ef8f)) {
        _0x1719ec.add(_0x40ef8f);
        if (!_0x368eb7.includes(_0x40ef8f)) {
          _0x368eb7.push(_0x40ef8f);
        }
      }
    });
    _0x368eb7.sort(function (_0x37faf6, _0x456ae4) {
      return _0x37faf6.localeCompare(_0x456ae4, undefined, {
        numeric: true
      });
    });
    _0x368eb7.forEach(function (_0xc7102b, _0x41a4b6) {
      const _0x77bc74 = /^user(\d+)\.dat$/i.test(_0xc7102b) ? "Slot " + _0xc7102b.match(/\d+/)[0] + " — " + _0xc7102b : _0xc7102b;
      _0x19c4cf.appendChild(_0x20bcf4("option", {
        value: _0xc7102b,
        text: _0x1719ec.has(_0xc7102b) ? _0x77bc74 : _0x77bc74 + " (empty)"
      }));
    });
    if (_0x368eb7.includes(_0x4c37f8)) {
      _0x19c4cf.value = _0x4c37f8;
    } else if (_0x1719ec.size) {
      _0x19c4cf.value = _0x368eb7.find(function (_0x39d05b) {
        return _0x1719ec.has(_0x39d05b);
      });
    }
  }
  function _0x3e5d96(_0x1386bc, _0x3d3863) {
    const _0x48ce28 = new Blob([_0x3d3863], {
      type: "application/octet-stream"
    });
    const _0x1b04a0 = document.createElement("a");
    const _0x290c43 = URL.createObjectURL(_0x48ce28);
    try {
      _0x1b04a0.href = _0x290c43;
      _0x1b04a0.download = _0x1386bc;
      (document.body || document.documentElement).appendChild(_0x1b04a0);
      _0x1b04a0.click();
    } finally {
      _0x1b04a0.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x290c43);
        } catch (_0x456917) {}
      }, 60000);
    }
  }
  function _0x2e4c3f(_0x5c3b9c) {
    if (!_0x56edb8()) {
      return _0x2e5faf("Save bridge not loaded yet.", "err");
    }
    if (!/^user\d+\.dat$/i.test(_0x5c3b9c)) {
      return _0x2e5faf("Select a player save slot.", "err");
    }
    try {
      if (typeof window.ssSave.readRaw === "function") {
        const _0x592ad9 = window.ssSave.readRaw(_0x5c3b9c);
        if (!_0x592ad9 || !_0x592ad9.bytes || !_0x592ad9.bytes.byteLength) {
          throw new Error("Encrypted save is empty.");
        }
        _0x3e5d96(_0x5c3b9c, _0x592ad9.bytes);
        _0x2e5faf("Backed up " + _0x5c3b9c + " (" + _0x592ad9.bytes.byteLength + " bytes).", "ok");
        return;
      }
      if (typeof window.ssSave.downloadRaw === "function") {
        window.ssSave.downloadRaw(_0x5c3b9c);
        _0x2e5faf("Downloaded encrypted backup for " + _0x5c3b9c + ".", "ok");
        return;
      }
      throw new Error("Save reader unavailable.");
    } catch (_0xd289c9) {
      _0x2e5faf("Backup failed: " + _0xd289c9.message, "err");
    }
  }
  function _0x5900a1(_0x5961aa, _0x3b5c6e, _0x22d0cb, _0x5c39d5) {
    let _0x49ae09 = false;
    function _0x3ba3d4(_0x5e7949, _0x22233b) {
      if (_0x49ae09) {
        return;
      }
      _0x49ae09 = true;
      try {
        if (_0x5e7949) {
          _0x2e5faf("Import failed: " + _0x5e7949.message, "err");
          return;
        }
        if (typeof _0x5c39d5 === "function") {
          _0x5c39d5();
        }
        const _0x544958 = (_0x22233b || []).join(", ") || _0x22d0cb;
        if (window.unityInstance) {
          const _0x1fad3e = window.__ssEngineBridge;
          const _0x1ab7b3 = _0x1fad3e && typeof _0x1fad3e.onSaveImported === "function" ? _0x1fad3e.onSaveImported(_0x22d0cb) : {
            refreshed: false,
            inMenu: true,
            activeSlotConflict: false
          };
          if (_0x1ab7b3.refreshed) {
            _0x2e5faf("Saved " + _0x544958 + " — slot refreshed live (no reload needed).", "ok");
          } else if (_0x1ab7b3.activeSlotConflict) {
            _0x2e5faf("Saved " + _0x544958 + " (currently playing this slot). Return to Title without saving to load it (no tab reload):", "warn");
            if (_0x1ab867 && _0x1fad3e && typeof _0x1fad3e.returnToTitleNoSave === "function") {
              const _0x1300ab = _0x20bcf4("div", {
                class: "ss-row"
              }, [_0x20bcf4("button", {
                id: "ss-load-imported-save-btn",
                class: "ss-fix",
                text: "↺ Return to Title & Load Save (No Reload)"
              })]);
              _0x1300ab.firstChild.addEventListener("click", function () {
                const _0x310f3d = _0x1300ab.firstChild;
                _0x310f3d.disabled = true;
                const _0xd647d7 = _0x1fad3e.returnToTitleNoSave();
                if (_0xd647d7 && _0xd647d7.ok) {
                  _0x2e5faf("Returning to Title without overwriting — select your slot once the menu appears.", "ok");
                  _0x1300ab.remove();
                } else {
                  _0x310f3d.disabled = false;
                  _0x2e5faf("Could not return to Title yet: " + (_0xd647d7 && _0xd647d7.error ? _0xd647d7.error : "try from Pause menu"), "warn");
                }
              });
              _0x1ab867.appendChild(_0x1300ab);
              _0x1ab867.scrollTop = _0x1ab867.scrollHeight;
            }
          } else if (!_0x1ab7b3.inMenu) {
            _0x2e5faf("Saved " + _0x544958 + " — ready when you return to Title (no reload needed).", "ok");
          } else {
            try {
              window.unityInstance.SendMessage("_UIManager", "ReloadSaves");
              _0x2e5faf("Saved " + _0x544958 + " — slot refreshed live (no reload needed).", "ok");
            } catch (_0x1906b6) {
              _0x2e5faf("Saved " + _0x544958 + " — open Select Profile to load (no reload needed).", "ok");
            }
          }
        } else {
          _0x2e5faf("Saved " + _0x544958 + ".", "ok");
        }
      } finally {
        _0x297ad1(false);
      }
    }
    try {
      if (!_0x56edb8()) {
        throw new Error("Save bridge not loaded yet.");
      }
      const _0x3548f4 = typeof _0x5961aa === "string" ? _0x5961aa.length + " chars" : _0x5961aa.byteLength + " bytes";
      _0x2e5faf("Importing " + _0x3b5c6e + " (" + _0x3548f4 + ") into " + _0x22d0cb + "…");
      window.ssSave.import(_0x5961aa, _0x22d0cb, _0x3ba3d4);
    } catch (_0x2a141c) {
      if (!_0x49ae09) {
        _0x49ae09 = true;
        try {
          _0x2e5faf("Import failed: " + _0x2a141c.message, "err");
        } finally {
          _0x297ad1(false);
        }
      }
    }
  }
  function _0x30e5cd(_0x5e2ffb, _0x1cfda4, _0x110cd7) {
    if (_0x12f126) {
      return _0x2e5faf("An import is already in progress.", "warn");
    }
    if (!_0x56edb8()) {
      return _0x2e5faf("Save bridge not loaded yet.", "err");
    }
    _0x297ad1(true);
    try {
      const _0xf716ca = new FileReader();
      _0xf716ca.onload = function () {
        _0x5900a1(_0xf716ca.result, _0x5e2ffb.name, _0x1cfda4, _0x110cd7);
      };
      _0xf716ca.onerror = function () {
        try {
          _0x2e5faf("Could not read file.", "err");
        } finally {
          _0x297ad1(false);
        }
      };
      _0xf716ca.onabort = function () {
        try {
          _0x2e5faf("File import cancelled.", "warn");
        } finally {
          _0x297ad1(false);
        }
      };
      if (/\.(?:dat|bak)$/i.test(_0x5e2ffb.name)) {
        _0xf716ca.readAsArrayBuffer(_0x5e2ffb);
      } else {
        _0xf716ca.readAsText(_0x5e2ffb);
      }
    } catch (_0x4523f1) {
      try {
        _0x2e5faf("Could not read file: " + _0x4523f1.message, "err");
      } finally {
        _0x297ad1(false);
      }
    }
  }
  function _0x38e72c() {
    if (typeof window.ssNudge !== "function") {
      return _0x2e5faf("Unstick unavailable.", "warn");
    }
    try {
      _0x2e5faf("Unstick: " + window.ssNudge("FINISHED"), "ok");
    } catch (_0x201ce8) {
      _0x2e5faf("Unstick failed: " + _0x201ce8.message, "err");
    }
  }
  function _0x4947df() {
    if (typeof window.ssWidowNudge !== "function") {
      return _0x2e5faf("Widow recovery unavailable.", "warn");
    }
    try {
      _0x2e5faf("Widow bind: " + window.ssWidowNudge(), "ok");
    } catch (_0xbe72b1) {
      _0x2e5faf("Widow bind failed: " + _0xbe72b1.message, "err");
    }
  }
  function _0x344969() {
    if (typeof window.ssGmsNudge !== "function") {
      return _0x2e5faf("GMS recovery unavailable.", "warn");
    }
    try {
      _0x2e5faf("GMS bind: " + window.ssGmsNudge(), "ok");
    } catch (_0x51d2c9) {
      _0x2e5faf("GMS bind failed: " + _0x51d2c9.message, "err");
    }
  }
  function _0x1e7acb() {
    try {
      const _0x7edd63 = navigator.keyboard;
      if (!_0x7edd63) {
        return;
      }
      if (document.fullscreenElement) {
        if (typeof _0x7edd63.lock === "function") {
          const _0x2a3bc9 = _0x7edd63.lock(["Escape"]);
          if (_0x2a3bc9 && typeof _0x2a3bc9.catch === "function") {
            _0x2a3bc9.catch(function () {});
          }
        }
      } else if (typeof _0x7edd63.unlock === "function") {
        _0x7edd63.unlock();
      }
    } catch (_0x256a6e) {}
  }
  if (typeof document !== "undefined") {
    document.addEventListener("fullscreenchange", _0x1e7acb);
  }
  function _0x40e769() {
    try {
      if (!document.fullscreenElement) {
        const _0x1bbbb3 = document.documentElement || document.getElementById("unity-container");
        if (_0x1bbbb3 && typeof _0x1bbbb3.requestFullscreen === "function") {
          _0x1bbbb3.requestFullscreen().then(_0x1e7acb).catch(function (_0x4939dd) {
            _0x2e5faf("Fullscreen blocked: " + _0x4939dd.message, "warn");
          });
        }
      } else if (typeof document.exitFullscreen === "function") {
        document.exitFullscreen().catch(function () {});
      }
    } catch (_0x4a1ef5) {
      _0x2e5faf("Fullscreen error: " + _0x4a1ef5.message, "warn");
    }
  }
  window.ssToggleFullscreen = _0x40e769;
  function _0x7fc0d7() {
    (document.head || document.documentElement).appendChild(_0x20bcf4("style", {
      text: _0x382884
    }));
    const _0x2fc25d = _0x20bcf4("button", {
      class: "ss-close",
      title: "Close",
      "aria-label": "Close settings",
      text: "×"
    });
    const _0xc128f9 = _0x20bcf4("div", {
      class: "ss-head"
    }, [_0x20bcf4("h3", {
      text: "Settings"
    }), _0x2fc25d]);
    const _0x4d2d7e = _0x20bcf4("select", {
      "aria-label": "Save slot"
    });
    const _0x3a0442 = _0x20bcf4("button", {
      class: "ss-icon",
      title: "Refresh slot list",
      text: "↻"
    });
    const _0x3d5374 = _0x20bcf4("button", {
      class: "ss-primary",
      text: "Backup .dat"
    });
    const _0x13141b = _0x20bcf4("button", {
      class: "ss-ghost",
      text: "Import file"
    });
    const _0x130ac3 = _0x20bcf4("div", {
      id: "ss-drop",
      text: "Drop a .dat save file here",
      "aria-disabled": "false"
    });
    const _0x49f853 = _0x20bcf4("div", {
      class: "ss-hint",
      text: "Checkpoints are written to each slot’s in-game Rewind (↺) menu."
    });
    const _0x59b446 = _0x20bcf4("input", {
      type: "file",
      accept: ".dat,.bak,.json,.txt,application/octet-stream,application/json,text/plain"
    });
    _0x59b446.style.display = "none";
    const _0x251299 = _0x20bcf4("div", {
      class: "ss-stat",
      text: "Checking offline cache…"
    });
    const _0x223723 = _0x20bcf4("div", {
      class: "ss-stat-sub",
      text: ""
    });
    const _0x860e61 = _0x20bcf4("progress", {
      class: "ss-bar",
      max: "100",
      value: "0"
    });
    const _0x1277b4 = _0x20bcf4("div", {
      class: "ss-card"
    }, [_0x251299, _0x860e61, _0x223723]);
    const _0x3491a0 = _0x20bcf4("button", {
      id: "ss-btn-cache-full",
      class: "ss-primary",
      text: "Cache Full Game"
    });
    const _0x3d8d03 = _0x20bcf4("button", {
      id: "ss-btn-verify-cache",
      class: "ss-ghost",
      text: "Verify"
    });
    const _0x1e057b = _0x20bcf4("button", {
      id: "ss-btn-reload-cache",
      class: "ss-ghost",
      text: "↻ Refresh Files",
      title: "Refresh cached game files and check for updates without reloading the tab"
    });
    const _0x4b6922 = _0x20bcf4("button", {
      id: "ss-btn-clear-cache",
      class: "ss-danger",
      text: "Clear Cache",
      title: "Delete cached game files to free storage (keeps all your saves)"
    });
    const _0x1c3fd8 = _0x20bcf4("div", {
      class: "ss-stat",
      text: "OOM Left: waiting for engine…"
    });
    const _0x4d738a = _0x20bcf4("div", {
      class: "ss-stat-sub",
      text: ""
    });
    const _0x540bc0 = _0x20bcf4("progress", {
      class: "ss-bar is-ok",
      max: "100",
      value: "100"
    });
    const _0x58d9de = _0x20bcf4("div", {
      class: "ss-card"
    }, [_0x1c3fd8, _0x540bc0, _0x4d738a]);
    const _0x3b0171 = _0x20bcf4("button", {
      id: "ss-btn-free-mem",
      class: "ss-primary",
      text: "✦ Free Memory"
    });
    const _0x213637 = _0x20bcf4("select", {
      id: "ss-render-scale-sel",
      "aria-label": "Render scale"
    }, [_0x20bcf4("option", {
      value: "1",
      text: "Scale: 1.0x"
    }), _0x20bcf4("option", {
      value: "0.85",
      text: "Scale: 0.85x"
    }), _0x20bcf4("option", {
      value: "0.75",
      text: "Scale: 0.75x"
    }), _0x20bcf4("option", {
      value: "0.5",
      text: "Scale: 0.5x"
    })]);
    try {
      const _0x423dd9 = String(window.__ssAppliedRenderScale || localStorage.getItem("ss_render_scale") || "1");
      if (!["1", "0.85", "0.75", "0.5"].includes(_0x423dd9)) {
        _0x213637.appendChild(_0x20bcf4("option", {
          value: _0x423dd9,
          text: "Scale: " + _0x423dd9 + "x (Custom)"
        }));
      }
      _0x213637.value = _0x423dd9;
    } catch (_0x129303) {}
    const _0x439295 = _0x20bcf4("select", {
      id: "ss-hud-mode-sel",
      "aria-label": "HUD pill mode"
    }, [_0x20bcf4("option", {
      value: "compact",
      text: "HUD: Compact"
    }), _0x20bcf4("option", {
      value: "detailed",
      text: "HUD: Detailed"
    }), _0x20bcf4("option", {
      value: "warnings",
      text: "HUD: Warnings"
    }), _0x20bcf4("option", {
      value: "hidden",
      text: "HUD: Hidden"
    })]);
    try {
      const _0x14b3c2 = localStorage.getItem("ss_hud_mode");
      if (_0x14b3c2 && ["compact", "detailed", "warnings", "hidden"].includes(_0x14b3c2)) {
        _0x439295.value = _0x14b3c2;
      }
    } catch (_0x396220) {}
    const _0x2303fb = _0x20bcf4("select", {
      id: "ss-gfx-backend-sel",
      "aria-label": "Graphics backend"
    }, [_0x20bcf4("option", {
      value: "auto",
      text: "Graphics: Auto"
    }), _0x20bcf4("option", {
      value: "webgpu",
      text: "Graphics: WebGPU"
    }), _0x20bcf4("option", {
      value: "webgl2",
      text: "Graphics: WebGL 2"
    })]);
    try {
      const _0x179f8d = localStorage.getItem("ss_gfx_backend");
      const _0x49ef74 = localStorage.getItem("ss_webgpu_fallback") === "gpu_lost";
      _0x2303fb.value = _0x179f8d === "webgpu" || _0x179f8d === "webgl2" ? _0x179f8d : _0x49ef74 ? "webgl2" : "auto";
    } catch (_0x49ccdf) {}
    const _0x16434a = _0x20bcf4("button", {
      class: "ss-ghost",
      text: "Fullscreen",
      title: "Toggle fullscreen (locks Escape so it pauses the game; hold Esc to exit)"
    });
    if (typeof document !== "undefined") {
      document.addEventListener("fullscreenchange", function () {
        _0x16434a.textContent = document.fullscreenElement ? "Exit Fullscreen" : "Fullscreen";
      });
    }
    const _0x552cae = _0x20bcf4("button", {
      class: "ss-ghost",
      text: "Diagnostics"
    });
    const _0x3816dd = _0x20bcf4("a", {
      id: "ss-link-github-star",
      class: "ss-star-link",
      href: "https://github.com/30nnguyen/silksong-webport",
      target: "_blank",
      rel: "noopener noreferrer",
      text: "★ Star",
      title: "Star 30nnguyen/silksong-webport on GitHub"
    });
    const _0x2a91dc = _0x20bcf4("a", {
      id: "ss-link-report-bug",
      href: "https://github.com/30nnguyen/silksong-webport/issues/new/choose",
      target: "_blank",
      rel: "noopener noreferrer",
      text: "Report Bug",
      title: "Open GitHub bug form pre-filled with your current room, GPU, memory, and crash log"
    });
    function _0x529d2a() {
      try {
        if (typeof window.ssBuildIssueUrl === "function") {
          _0x2a91dc.href = window.ssBuildIssueUrl();
        }
      } catch (_0x1e8cca) {}
    }
    _0x2a91dc.addEventListener("mouseenter", _0x529d2a);
    _0x2a91dc.addEventListener("focus", _0x529d2a);
    _0x2a91dc.addEventListener("click", _0x529d2a);
    const _0x5727c1 = _0x20bcf4("button", {
      id: "ss-btn-share-link",
      text: "Share Link",
      title: "Copy playable link to clipboard"
    });
    _0x5727c1.addEventListener("click", function () {
      const _0x42594d = "https://d1qh2ou2210k6v.cloudfront.net/";
      const _0x138ea7 = function () {
        _0x5727c1.textContent = "Copied!";
        _0x2e5faf("Share link copied to clipboard.", "ok");
        setTimeout(function () {
          _0x5727c1.textContent = "Share Link";
        }, 2000);
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(_0x42594d).then(_0x138ea7).catch(function () {
          try {
            const _0x23cff8 = document.createElement("textarea");
            _0x23cff8.value = _0x42594d;
            _0x23cff8.style.position = "fixed";
            _0x23cff8.style.opacity = "0";
            document.body.appendChild(_0x23cff8);
            _0x23cff8.select();
            document.execCommand("copy");
            _0x23cff8.remove();
            _0x138ea7();
          } catch (_0x48399b) {
            _0x2e5faf("Link: " + _0x42594d, "");
          }
        });
      } else {
        _0x2e5faf("Link: " + _0x42594d, "");
      }
    });
    const _0x505f79 = _0x20bcf4("div", {
      class: "ss-footer"
    }, [_0x3816dd, _0x2a91dc, _0x5727c1]);
    const _0x3ad415 = [];
    if (_0x2ba786) {
      const _0x28176d = _0x20bcf4("button", {
        class: "ss-fix",
        text: "✦ Unstick animation"
      });
      const _0x56277a = _0x20bcf4("button", {
        class: "ss-fix",
        text: "✦ Continue Widow Bind"
      });
      const _0x36d8d2 = _0x20bcf4("button", {
        class: "ss-fix",
        text: "✦ Continue Grand Mother Silk Bind"
      });
      _0x28176d.addEventListener("click", _0x38e72c);
      _0x56277a.addEventListener("click", _0x4947df);
      _0x36d8d2.addEventListener("click", _0x344969);
      _0x3ad415.push(_0x20bcf4("div", {
        class: "ss-label",
        text: "Repair"
      }), _0x28176d, _0x56277a, _0x36d8d2);
    }
    _0x1ab867 = _0x20bcf4("div", {
      id: "ss-save-msg",
      "aria-live": "polite"
    });
    const _0x3ab210 = _0x20bcf4("div", {
      id: "ss-save-panel",
      role: "dialog",
      "aria-label": "Settings & Saves",
      "aria-hidden": "true",
      tabindex: "-1"
    }, [_0xc128f9, _0x20bcf4("div", {
      class: "ss-thread"
    }), _0x20bcf4("div", {
      class: "ss-label",
      text: "Save Slot"
    }), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x4d2d7e, _0x3a0442]), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x3d5374, _0x13141b]), _0x130ac3, _0x49f853, _0x59b446, _0x20bcf4("div", {
      class: "ss-label",
      text: "Offline Play"
    }), _0x1277b4, _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x3491a0, _0x3d8d03]), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x1e057b, _0x4b6922]), _0x20bcf4("div", {
      class: "ss-label",
      text: "Memory & Display"
    }), _0x58d9de, _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x3b0171]), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x213637, _0x439295]), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x2303fb]), _0x20bcf4("div", {
      class: "ss-row"
    }, [_0x16434a, _0x552cae]), _0x505f79].concat(_0x3ad415, [_0x1ab867]));
    _0x3ab210.inert = true;
    _0x3ab210.setAttribute("aria-hidden", "true");
    document.body.appendChild(_0x3ab210);
    let _0x106a39 = null;
    let _0x20186b = false;
    if (!window.ssOffline && !document.getElementById("ss-offline-badge")) {
      _0x106a39 = _0x20bcf4("button", {
        id: "ss-save-pill",
        text: "HUD",
        "aria-label": "Open settings",
        "aria-controls": "ss-save-panel",
        "aria-expanded": "false"
      });
      document.body.appendChild(_0x106a39);
      window.addEventListener("pointermove", function (_0x55d046) {
        const _0x1c8a7b = window.innerWidth - _0x55d046.clientX <= 180 && window.innerHeight - _0x55d046.clientY <= 76;
        if (_0x1c8a7b !== _0x20186b) {
          _0x20186b = _0x1c8a7b;
          _0x45c263();
        }
      }, {
        passive: true
      });
      document.addEventListener("mouseleave", function () {
        if (_0x20186b) {
          _0x20186b = false;
          _0x45c263();
        }
      });
      _0x106a39.addEventListener("mouseenter", function () {
        _0x106a39.dataset.hovered = "1";
        _0x45c263();
      });
      _0x106a39.addEventListener("mouseleave", function () {
        delete _0x106a39.dataset.hovered;
        _0x45c263();
      });
    }
    function _0x45c263() {
      if (typeof window.__ssRefreshHudBadge === "function") {
        try {
          window.__ssRefreshHudBadge();
        } catch (_0x47bf31) {}
      }
      if (!_0x106a39) {
        return;
      }
      const _0x317d9e = _0x3ab210.classList.contains("ss-show");
      const _0x44692e = _0x439295.value === "hidden" || _0x439295.value === "warnings";
      if (_0x44692e && !_0x20186b && !_0x106a39.dataset.hovered && !_0x317d9e) {
        _0x106a39.style.opacity = "0";
        _0x106a39.style.pointerEvents = "none";
      } else {
        _0x106a39.style.pointerEvents = "auto";
        _0x106a39.style.opacity = _0x106a39.dataset.hovered || _0x317d9e || _0x44692e && _0x20186b ? "0.96" : "";
      }
    }
    _0x45c263();
    function _0x18943b() {
      const _0x2b8c34 = document.getElementById("unity-canvas");
      if (!_0x2b8c34 || typeof _0x2b8c34.focus !== "function") {
        return;
      }
      if (!_0x2b8c34.hasAttribute("tabindex")) {
        _0x2b8c34.tabIndex = -1;
      }
      try {
        _0x2b8c34.focus({
          preventScroll: true
        });
      } catch (_0x252c18) {
        try {
          _0x2b8c34.focus();
        } catch (_0xa04a7c) {}
      }
    }
    function _0x14b1da(_0x1bee43) {
      _0x3ab210.inert = false;
      _0x3ab210.setAttribute("aria-hidden", "false");
      _0x3ab210.classList.add("ss-show");
      if (_0x106a39) {
        _0x106a39.setAttribute("aria-expanded", "true");
      }
      _0x45c263();
      if (_0x1bee43) {
        try {
          _0x4d2d7e.focus({
            preventScroll: true
          });
        } catch (_0x114ad1) {
          try {
            _0x4d2d7e.focus();
          } catch (_0x5d3708) {}
        }
      }
    }
    function _0x3c42b3(_0x22e49f) {
      const _0x37f9f6 = document.activeElement;
      const _0x111536 = Boolean(_0x37f9f6 && _0x3ab210.contains(_0x37f9f6));
      if (_0x111536 && typeof _0x37f9f6.blur === "function") {
        try {
          _0x37f9f6.blur();
        } catch (_0x3af39e) {}
      }
      _0x3ab210.inert = true;
      _0x3ab210.setAttribute("aria-hidden", "true");
      _0x3ab210.classList.remove("ss-show");
      if (_0x106a39) {
        _0x106a39.setAttribute("aria-expanded", "false");
      }
      _0x45c263();
      if (_0x111536 || _0x22e49f) {
        _0x18943b();
      }
    }
    window.ssToggleSavePanel = function () {
      if (_0x3ab210.classList.contains("ss-show")) {
        _0x3c42b3(true);
      } else {
        _0x14b1da(false);
      }
    };
    const _0x3d1d9d = ["keydown", "keypress", "pointerdown", "pointermove", "mousedown", "click", "wheel"];
    _0x3d1d9d.forEach(function (_0x467513) {
      _0x3ab210.addEventListener(_0x467513, function (_0xd03c4a) {
        _0xd03c4a.stopPropagation();
        if (_0x467513 === "keydown" && _0xd03c4a.key === "Escape") {
          _0xd03c4a.preventDefault();
          _0x3c42b3(true);
        }
      }, {
        passive: false
      });
      if (_0x106a39) {
        _0x106a39.addEventListener(_0x467513, function (_0x399af3) {
          _0x399af3.stopPropagation();
          if (_0x467513 === "keydown" && _0x399af3.key === "Escape") {
            _0x399af3.preventDefault();
            _0x3c42b3(true);
          }
        }, {
          passive: false
        });
      }
    });
    document.addEventListener("pointerdown", function (_0xc6ca81) {
      if (!_0x3ab210.classList.contains("ss-show")) {
        return;
      }
      const _0x3796a1 = _0xc6ca81.target;
      const _0x12a842 = document.getElementById("ss-offline-badge");
      if (_0x3ab210.contains(_0x3796a1) || _0x106a39 && _0x106a39.contains(_0x3796a1) || _0x12a842 && _0x12a842.contains(_0x3796a1)) {
        return;
      }
      _0x3c42b3(false);
    }, true);
    window.addEventListener("keydown", function (_0xfac93f) {
      if (_0xfac93f.ctrlKey && _0xfac93f.shiftKey && (_0xfac93f.key === "S" || _0xfac93f.key === "s")) {
        _0xfac93f.preventDefault();
        window.ssToggleSavePanel();
      }
    });
    _0x2fc25d.addEventListener("click", function () {
      _0x3c42b3(true);
    });
    if (_0x106a39) {
      _0x106a39.addEventListener("click", function (_0x1c523f) {
        _0x1c523f.stopPropagation();
        if (_0x3ab210.classList.contains("ss-show")) {
          _0x3c42b3(true);
        } else {
          _0x14b1da(true);
        }
      });
    }
    _0x531ffa = function () {
      _0x13141b.disabled = _0x12f126;
      _0x59b446.disabled = _0x12f126;
      _0x130ac3.inert = _0x12f126;
      _0x130ac3.setAttribute("aria-disabled", String(_0x12f126));
      _0x130ac3.classList.toggle("ss-disabled", _0x12f126);
      if (_0x12f126) {
        _0x130ac3.classList.remove("ss-hot");
      }
    };
    _0x531ffa();
    _0x3a0442.addEventListener("click", function () {
      _0x5e0323(_0x4d2d7e);
      _0x2e5faf("Slot list refreshed.", "");
    });
    _0x3d5374.addEventListener("click", function () {
      _0x2e4c3f(_0x4d2d7e.value);
    });
    _0x13141b.addEventListener("click", function () {
      if (!_0x12f126) {
        _0x59b446.click();
      }
    });
    _0x59b446.addEventListener("change", function () {
      const _0x4dbceb = _0x59b446.files && _0x59b446.files[0];
      if (_0x4dbceb && !_0x12f126) {
        _0x30e5cd(_0x4dbceb, _0x4d2d7e.value, function () {
          _0x5e0323(_0x4d2d7e);
        });
      }
      _0x59b446.value = "";
    });
    ["dragenter", "dragover"].forEach(function (_0x328d75) {
      _0x130ac3.addEventListener(_0x328d75, function (_0x204dac) {
        _0x204dac.preventDefault();
        _0x204dac.stopPropagation();
        if (!_0x12f126) {
          _0x130ac3.classList.add("ss-hot");
        }
      });
    });
    ["dragleave", "drop"].forEach(function (_0x2ff87b) {
      _0x130ac3.addEventListener(_0x2ff87b, function (_0x11b7dd) {
        _0x11b7dd.preventDefault();
        _0x11b7dd.stopPropagation();
        _0x130ac3.classList.remove("ss-hot");
      });
    });
    _0x130ac3.addEventListener("drop", function (_0x382c26) {
      if (_0x12f126) {
        return;
      }
      const _0x4be365 = _0x382c26.dataTransfer && _0x382c26.dataTransfer.files && _0x382c26.dataTransfer.files[0];
      if (_0x4be365) {
        _0x30e5cd(_0x4be365, _0x4d2d7e.value, function () {
          _0x5e0323(_0x4d2d7e);
        });
      } else {
        _0x2e5faf("No file found in drop.", "warn");
      }
    });
    function _0x20f27c(_0x522f93) {
      if (!_0x522f93 || !_0x522f93.supported) {
        _0x251299.textContent = "Offline CacheStorage unavailable in browser.";
        _0x223723.textContent = "";
        _0x860e61.value = 0;
        _0x860e61.className = "ss-bar";
        _0x3491a0.disabled = true;
        _0x3d8d03.disabled = true;
        _0x1e057b.disabled = true;
        _0x4b6922.disabled = true;
        return;
      }
      const _0x4fcb2d = Math.min(100, Math.max(0, _0x522f93.pct || 0));
      _0x860e61.value = _0x4fcb2d;
      _0x860e61.className = _0x522f93.error ? "ss-bar is-bad" : _0x522f93.fullCached ? "ss-bar is-ok" : "ss-bar";
      const _0x2c31c3 = _0xe00e41(_0x522f93.totalCachedBytes) + " / " + _0xe00e41(_0x522f93.totalGameBytes);
      const _0x5e98ca = _0x522f93.cachedFiles + "/" + (_0x522f93.totalFiles || _0x522f93.shellFiles) + " files";
      if (_0x522f93.fullCached) {
        _0x251299.textContent = "Ready offline (" + _0x5e98ca + ")";
      } else if (_0x522f93.syncing) {
        _0x251299.textContent = "Caching " + _0x4fcb2d.toFixed(1) + "% · " + _0x2c31c3;
      } else {
        _0x251299.textContent = "Cached " + _0x4fcb2d.toFixed(1) + "% (" + _0x5e98ca + ")";
      }
      const _0x195d94 = [_0x2c31c3];
      if (Number.isFinite(_0x522f93.storageQuotaBytes) && Number.isFinite(_0x522f93.storageUsageBytes)) {
        _0x195d94.push("Free quota: " + _0xe00e41(Math.max(0, _0x522f93.storageQuotaBytes - _0x522f93.storageUsageBytes)));
      }
      if (_0x522f93.error) {
        _0x195d94.push(_0x522f93.error);
      } else if (_0x522f93.syncing && _0x522f93.activePath) {
        _0x195d94.push(_0x522f93.activePath.split("/").pop());
      }
      _0x223723.textContent = _0x195d94.join(" · ");
      _0x3d8d03.disabled = _0x522f93.syncing;
      _0x1e057b.disabled = _0x522f93.syncing || _0x522f93.online === false;
      _0x4b6922.disabled = _0x522f93.syncing;
      if (_0x522f93.syncing) {
        _0x3491a0.disabled = false;
        _0x3491a0.textContent = "Pause Sync";
      } else if (_0x522f93.fullCached) {
        _0x3491a0.disabled = false;
        _0x3491a0.textContent = "Full Game Cached";
      } else if (_0x522f93.paused) {
        _0x3491a0.disabled = _0x522f93.online === false;
        _0x3491a0.textContent = "Resume Sync";
      } else {
        _0x3491a0.disabled = _0x522f93.online === false;
        _0x3491a0.textContent = _0x522f93.totalGameBytes > 0 ? "Cache Full Game (" + _0xe00e41(_0x522f93.totalGameBytes) + ")" : "Cache Full Game";
      }
    }
    _0x3491a0.addEventListener("click", function () {
      if (!window.ssOffline) {
        return;
      }
      const _0x3535a9 = window.ssOffline.getState();
      if (_0x3535a9.syncing) {
        window.ssOffline.pauseFullSync();
        _0x2e5faf("Offline sync paused; cached files remain saved.", "warn");
      } else {
        _0x2e5faf("Starting full offline game cache sync…", "");
        window.ssOffline.startFullSync().then(function (_0x47f622) {
          if (_0x47f622 && _0x47f622.fullCached) {
            _0x2e5faf("All " + _0x47f622.totalFiles + " game files verified for offline play.", "ok");
          }
        }).catch(function (_0x536978) {
          _0x2e5faf("Offline sync error: " + (_0x536978 && _0x536978.message ? _0x536978.message : _0x536978), "err");
        });
      }
    });
    _0x3d8d03.addEventListener("click", function () {
      if (!window.ssOffline) {
        return;
      }
      _0x3d8d03.disabled = true;
      _0x2e5faf("Verifying cached assets…", "");
      window.ssOffline.verifyAll().then(function (_0x1d620d) {
        _0x2e5faf("Verified " + _0x1d620d.cachedFiles + "/" + _0x1d620d.totalFiles + " files (" + _0xe00e41(_0x1d620d.totalCachedBytes) + ").", "ok");
      }).catch(function (_0x30c914) {
        _0x2e5faf("Verify failed: " + (_0x30c914 && _0x30c914.message ? _0x30c914.message : _0x30c914), "err");
      }).finally(function () {
        _0x3d8d03.disabled = false;
      });
    });
    _0x1e057b.addEventListener("click", function () {
      if (!window.ssOffline || typeof window.ssOffline.reloadCache !== "function") {
        return _0x2e5faf("Live cache reload unavailable.", "warn");
      }
      _0x1e057b.disabled = true;
      _0x4b6922.disabled = true;
      _0x2e5faf("Refreshing cached files in-place (no tab reload)…", "");
      window.ssOffline.reloadCache().then(function (_0x36579e) {
        const _0x48de06 = [_0x36579e.cachedFiles + "/" + (_0x36579e.totalFiles || _0x36579e.shellFiles) + " files", _0xe00e41(_0x36579e.totalCachedBytes)];
        if (_0x36579e.shellChanged || _0x36579e.contentChanged) {
          _0x48de06.push("updated");
        }
        if (_0x36579e.swUpdated) {
          _0x48de06.push("worker staged");
        }
        _0x2e5faf("Files refreshed (" + _0x48de06.join(" · ") + ") — no tab reload needed.", "ok");
      }).catch(function (_0xc7fd3e) {
        _0x2e5faf("File refresh failed: " + (_0xc7fd3e && _0xc7fd3e.message ? _0xc7fd3e.message : _0xc7fd3e), "err");
      }).finally(function () {
        _0x1e057b.disabled = false;
        _0x4b6922.disabled = false;
      });
    });
    let _0x5d1905 = false;
    let _0x7ece97 = null;
    _0x4b6922.addEventListener("click", function () {
      if (!window.ssOffline || typeof window.ssOffline.clearCache !== "function") {
        return _0x2e5faf("Clear cache unavailable.", "warn");
      }
      if (!_0x5d1905) {
        _0x5d1905 = true;
        _0x4b6922.textContent = "Confirm Clear";
        _0x4b6922.classList.add("ss-armed");
        _0x2e5faf("Click 'Confirm Clear' to clear cached game files (your saves are kept).", "warn");
        _0x7ece97 = setTimeout(function () {
          _0x5d1905 = false;
          _0x4b6922.textContent = "Clear Cache";
          _0x4b6922.classList.remove("ss-armed");
        }, 5000);
        return;
      }
      _0x5d1905 = false;
      if (_0x7ece97) {
        clearTimeout(_0x7ece97);
        _0x7ece97 = null;
      }
      _0x4b6922.textContent = "Clear Cache";
      _0x4b6922.classList.remove("ss-armed");
      _0x4b6922.disabled = true;
      _0x1e057b.disabled = true;
      _0x2e5faf("Clearing offline cache in-place (saves untouched)…", "");
      window.ssOffline.clearCache().then(function (_0x4e1499) {
        _0x2e5faf("Cleared " + (_0x4e1499.deletedCaches || 0) + " cache bucket(s) without reloading tab.", "ok");
      }).catch(function (_0x457634) {
        _0x2e5faf("Clear cache failed: " + (_0x457634 && _0x457634.message ? _0x457634.message : _0x457634), "err");
      }).finally(function () {
        _0x4b6922.disabled = false;
        _0x1e057b.disabled = false;
      });
    });
    _0x3b0171.addEventListener("click", function () {
      if (typeof window.__ssReclaimMemory !== "function") {
        return _0x2e5faf("Engine memory cleanup not ready yet.", "warn");
      }
      _0x3b0171.disabled = true;
      _0x2e5faf("Reclaiming unused assets & GC in-place (no tab reload)…", "");
      window.__ssReclaimMemory("manual").then(function (_0x177531) {
        const _0x4c0616 = [];
        if (_0x177531.oomBeforePct !== null && _0x177531.oomAfterPct !== null) {
          _0x4c0616.push("OOM Left " + _0x177531.oomBeforePct.toFixed(1) + "% → " + _0x177531.oomAfterPct.toFixed(1) + "%");
        }
        if (_0x177531.freeBeforeMB !== null && _0x177531.freeAfterMB !== null) {
          const _0x5c8087 = _0x177531.freeAfterMB - _0x177531.freeBeforeMB;
          _0x4c0616.push(_0x177531.freeAfterMB + " MiB free" + (_0x5c8087 > 0 ? " (+" + _0x5c8087 + " MiB)" : ""));
        }
        if (_0x177531.evictedBundles > 0) {
          _0x4c0616.push(_0x177531.evictedBundles + " cached bundle(s) / " + _0x177531.freedMemfsMB + " MB evicted");
        }
        if (_0x177531.freedPagedMB > 0 || _0x177531.freedAudioMB > 0) {
          const _0x2447ab = [];
          if (_0x177531.freedPagedMB > 0) {
            _0x2447ab.push(_0x177531.freedPagedMB + " MB bundle cache");
          }
          if (_0x177531.freedAudioMB > 0) {
            _0x2447ab.push(_0x177531.freedAudioMB + " MB audio PCM");
          }
          _0x4c0616.push("trimmed " + _0x2447ab.join(" + "));
        }
        _0x2e5faf("Memory cleanup done" + (_0x4c0616.length ? " — " + _0x4c0616.join(" · ") : "") + ".", "ok");
      }).catch(function (_0x949f69) {
        _0x2e5faf("Memory cleanup error: " + (_0x949f69 && _0x949f69.message ? _0x949f69.message : _0x949f69), "err");
      }).finally(function () {
        _0x3b0171.disabled = false;
      });
    });
    if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
      window.ssOffline.subscribe(_0x20f27c);
    } else {
      setTimeout(function () {
        if (window.ssOffline && typeof window.ssOffline.subscribe === "function") {
          window.ssOffline.subscribe(_0x20f27c);
        }
      }, 1500);
    }
    function _0x89a26a(_0x59efd0) {
      if (!_0x59efd0 || !_0x59efd0.ready) {
        _0x1c3fd8.textContent = "Memory Headroom: waiting for engine…";
        _0x4d738a.textContent = "";
        _0x540bc0.value = 100;
        _0x540bc0.className = "ss-bar";
        return;
      }
      _0x540bc0.value = Math.min(100, Math.max(0, _0x59efd0.oomLeftPct));
      _0x540bc0.className = _0x59efd0.level === "critical" ? "ss-bar is-bad" : _0x59efd0.level === "warn" ? "ss-bar is-warn" : "ss-bar is-ok";
      const _0x4206cc = Number.isFinite(_0x59efd0.estChromeTotalMB) ? (_0x59efd0.estChromeTotalMB / 1024).toFixed(1) + " GB est" : Math.round(_0x59efd0.reusableFreeMB) + " MiB free";
      const _0x23fb99 = _0x59efd0.bottleneck ? " (" + _0x59efd0.bottleneck + ")" : "";
      _0x1c3fd8.textContent = "OOM Left " + _0x59efd0.oomLeftPct.toFixed(1) + "%" + _0x23fb99 + " · " + _0x4206cc + " · span " + Math.round(_0x59efd0.largestContiguousMB) + " MiB";
      const _0x18aa78 = ["WASM " + Math.round(_0x59efd0.committedMB) + "M", "sbrk " + Math.round(_0x59efd0.sbrkMB) + "M", "Cache " + Math.round((_0x59efd0.pagedCacheMB || 0) + (_0x59efd0.memfsMB || 0)) + "M"];
      if (Number.isFinite(_0x59efd0.audioPcmMB)) {
        _0x18aa78.push("Audio " + Math.round(_0x59efd0.audioPcmMB) + "M");
      }
      if (Number.isFinite(_0x59efd0.gpuTexMB) && _0x59efd0.gpuTexMB > 0) {
        _0x18aa78.push("GPU " + Math.round(_0x59efd0.gpuTexMB) + "M");
      }
      if (_0x59efd0.jsHeadroomPct !== null) {
        _0x18aa78.push("JS " + _0x59efd0.jsHeadroomPct.toFixed(0) + "%");
      }
      _0x18aa78.push(_0x59efd0.fps + "fps");
      _0x4d738a.textContent = _0x59efd0.warning ? _0x59efd0.warning + " · " + _0x18aa78.join(" · ") : _0x18aa78.join(" · ");
    }
    if (window.__ssOomMetrics && typeof window.__ssOomMetrics.subscribe === "function") {
      window.__ssOomMetrics.subscribe(_0x89a26a);
      _0x89a26a(window.__ssOomMetrics.latest());
    }
    _0x213637.addEventListener("change", function () {
      const _0x217d42 = _0x213637.value;
      try {
        localStorage.setItem("ss_render_scale", _0x217d42);
      } catch (_0x46383c) {}
      if (window.__ssRenderScaleSource === "query") {
        _0x2e5faf("Saved Render Scale " + _0x217d42 + "x (?renderscale= URL override active).", "warn");
      } else if (typeof window.__ssSetRenderScale === "function" && window.__ssSetRenderScale(_0x217d42)) {
        _0x2e5faf("Render Scale applied live (" + _0x217d42 + "x) — no reload needed.", "ok");
      } else {
        _0x2e5faf("Render Scale set to " + _0x217d42 + "x.", "ok");
      }
    });
    _0x439295.addEventListener("change", function () {
      const _0x3dd906 = _0x439295.value;
      if (window.ssOffline && typeof window.ssOffline.setHudMode === "function") {
        window.ssOffline.setHudMode(_0x3dd906);
      } else {
        try {
          localStorage.setItem("ss_hud_mode", _0x3dd906);
        } catch (_0x53bf4c) {}
      }
      _0x45c263();
      _0x2e5faf("HUD set to " + _0x3dd906 + ".", "ok");
    });
    _0x2303fb.addEventListener("change", function () {
      const _0x3deec0 = _0x2303fb.value;
      try {
        if (_0x3deec0 === "auto") {
          localStorage.removeItem("ss_gfx_backend");
        } else {
          localStorage.setItem("ss_gfx_backend", _0x3deec0);
        }
        if (_0x3deec0 === "auto" || _0x3deec0 === "webgpu") {
          localStorage.removeItem("ss_webgpu_fallback");
        }
        sessionStorage.removeItem("ss_webgl2_autoreload");
      } catch (_0x1dc5b3) {}
      const _0x2e7a87 = _0x3deec0 === "webgl2" ? "WebGL 2.0" : _0x3deec0 === "webgpu" ? "WebGPU" : "Auto";
      _0x2e5faf("Graphics backend saved (" + _0x2e7a87 + ") — reload page to apply.", "ok");
    });
    _0x16434a.addEventListener("click", _0x40e769);
    _0x552cae.addEventListener("click", function () {
      if (typeof window.ssDownloadReport === "function") {
        window.ssDownloadReport();
      } else {
        _0x2e5faf("Diagnostics report not ready.", "warn");
      }
    });
    if (_0x1a0521) {
      _0x14b1da(false);
    }
    let _0x1dede6 = 0;
    (function _0x2d7b4d() {
      _0x1dede6++;
      let _0x3a44dc = false;
      if (_0x56edb8()) {
        try {
          window.ssSave.list();
          _0x3a44dc = true;
        } catch (_0x1428d6) {}
      }
      if (_0x3a44dc) {
        _0x5e0323(_0x4d2d7e);
      } else if (_0x1dede6 < 120) {
        setTimeout(_0x2d7b4d, 1000);
      } else {
        _0x2e5faf("Save filesystem not mounted yet — enter a save slot, then click ↻.", "warn");
      }
    })();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x7fc0d7, {
      once: true
    });
  } else {
    _0x7fc0d7();
  }
})();
(function () {
  var _0x438882 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x4158f3 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x438882 || _0x4158f3.indexOf(_0x438882) === -1) {}
})();
(function () {
  'use strict';

  if (window.__ssAnimTraceInstalled) {
    return;
  }
  window.__ssAnimTraceInstalled = true;
  const _0x281ead = "ss_animtrace_v1";
  const _0x1ce883 = 5000;
  const _0x154061 = 600;
  const _0x4bac26 = 1024;
  function _0x14d396() {
    return Math.round(performance.now());
  }
  const _0x284730 = {
    log: console.log.bind(console),
    info: (console.info || console.log).bind(console),
    warn: (console.warn || console.log).bind(console),
    error: (console.error || console.log).bind(console),
    debug: (console.debug || console.log).bind(console)
  };
  const _0x51fefa = [];
  const _0x5ea234 = [];
  const _0x3899c7 = [];
  const _0x1f4f25 = [/FMOD returns error code \d+/, /Cannot create FMOD::Sound instance/, /Trying to get length of sound which is not loaded yet/, /SendMessage:\s.*not found/i];
  function _0x2383cd(_0x5ab1e6) {
    const _0x2b3388 = new WeakSet();
    let _0x690b01 = "";
    let _0x367ca0 = _0x4bac26;
    let _0x29e35a = 64;
    let _0x15f2f7 = false;
    function _0x2257b3(_0x9ec08) {
      const _0x28b240 = Math.min(_0x9ec08.length, _0x367ca0);
      if (_0x28b240) {
        _0x690b01 += _0x9ec08.slice(0, _0x28b240);
        _0x367ca0 -= _0x28b240;
      }
      if (_0x28b240 < _0x9ec08.length) {
        _0x15f2f7 = true;
      }
    }
    function _0x427e1d(_0x1d5e22, _0x3fb9e0) {
      const _0x287eee = _0x1d5e22.slice(0, _0x367ca0);
      if (_0x287eee.length < _0x1d5e22.length) {
        _0x15f2f7 = true;
      }
      _0x2257b3(_0x3fb9e0 ? JSON.stringify(_0x287eee) : _0x287eee);
    }
    function _0x4776a6(_0x3ac37f, _0x98e249, _0xe7b0b9) {
      if (_0x367ca0 <= 0) {
        _0x15f2f7 = true;
        return;
      }
      if (--_0x29e35a < 0) {
        _0x2257b3("[preview limit]");
        _0x15f2f7 = true;
        return;
      }
      if (_0x3ac37f === null) {
        return _0x2257b3("null");
      }
      const _0x2988b0 = typeof _0x3ac37f;
      if (_0x2988b0 === "string") {
        return _0x427e1d(_0x3ac37f, _0xe7b0b9);
      }
      if (_0x2988b0 === "undefined") {
        return _0x2257b3("undefined");
      }
      if (_0x2988b0 === "number" || _0x2988b0 === "boolean") {
        return _0x2257b3(String(_0x3ac37f));
      }
      if (_0x2988b0 === "bigint") {
        return _0x2257b3("[BigInt]");
      }
      if (_0x2988b0 === "symbol") {
        return _0x2257b3("[Symbol]");
      }
      if (_0x2988b0 === "function") {
        return _0x2257b3("[Function]");
      }
      if (_0x3ac37f instanceof Error) {
        const _0x2640c5 = Object.getOwnPropertyDescriptor(_0x3ac37f, "stack");
        const _0x26e298 = Object.getOwnPropertyDescriptor(_0x3ac37f, "name");
        const _0x30e361 = Object.getOwnPropertyDescriptor(_0x3ac37f, "message");
        const _0xa956a0 = _0x2640c5 && "value" in _0x2640c5 && typeof _0x2640c5.value === "string" ? _0x2640c5.value : "";
        const _0x22a0c2 = _0x26e298 && "value" in _0x26e298 && typeof _0x26e298.value === "string" ? _0x26e298.value : "Error";
        const _0x51443f = _0x30e361 && "value" in _0x30e361 && typeof _0x30e361.value === "string" ? _0x30e361.value : "";
        const _0xc2de8a = _0xa956a0 || (_0x51443f ? _0x22a0c2 + ": " + _0x51443f : _0x22a0c2);
        return _0x427e1d(_0xc2de8a || "[Error]", false);
      }
      if (ArrayBuffer.isView(_0x3ac37f)) {
        return _0x2257b3("[ArrayBufferView " + _0x3ac37f.byteLength + " bytes]");
      }
      if (_0x3ac37f instanceof ArrayBuffer) {
        return _0x2257b3("[ArrayBuffer " + _0x3ac37f.byteLength + " bytes]");
      }
      if (_0x2b3388.has(_0x3ac37f)) {
        return _0x2257b3("[Circular/seen]");
      }
      if (_0x98e249 >= 3) {
        _0x2257b3("[Object]");
        _0x15f2f7 = true;
        return;
      }
      _0x2b3388.add(_0x3ac37f);
      if (Array.isArray(_0x3ac37f)) {
        _0x2257b3("[");
        const _0x5c9c2e = _0x3ac37f.length;
        const _0x45062d = Math.min(_0x5c9c2e, 12);
        for (let _0x21d5dc = 0; _0x21d5dc < _0x45062d && _0x367ca0 > 0; _0x21d5dc++) {
          if (_0x21d5dc) {
            _0x2257b3(",");
          }
          const _0x135fa5 = Object.getOwnPropertyDescriptor(_0x3ac37f, String(_0x21d5dc));
          if (!_0x135fa5) {
            _0x2257b3("<empty>");
          } else if ("value" in _0x135fa5) {
            _0x4776a6(_0x135fa5.value, _0x98e249 + 1, true);
          } else {
            _0x2257b3("[Accessor]");
          }
        }
        if (_0x5c9c2e > _0x45062d) {
          _0x2257b3(",…");
          _0x15f2f7 = true;
        }
        _0x2257b3("]");
        return;
      }
      _0x2257b3("{");
      let _0x2d81e8 = 0;
      let _0x280647 = 0;
      for (const _0x4f80ee in _0x3ac37f) {
        if (++_0x280647 > 24 || _0x2d81e8 >= 12 || _0x367ca0 <= 0) {
          _0x2257b3(_0x2d81e8 ? ",…" : "…");
          _0x15f2f7 = true;
          break;
        }
        if (!Object.prototype.hasOwnProperty.call(_0x3ac37f, _0x4f80ee)) {
          continue;
        }
        if (_0x2d81e8++) {
          _0x2257b3(",");
        }
        if (_0x4f80ee.length > 80) {
          _0x15f2f7 = true;
        }
        _0x2257b3(JSON.stringify(_0x4f80ee.slice(0, 80)));
        _0x2257b3(":");
        const _0x4aa9de = Object.getOwnPropertyDescriptor(_0x3ac37f, _0x4f80ee);
        if (!_0x4aa9de) {
          _0x2257b3("[Unavailable]");
        } else if ("value" in _0x4aa9de) {
          _0x4776a6(_0x4aa9de.value, _0x98e249 + 1, true);
        } else {
          _0x2257b3("[Accessor]");
        }
      }
      _0x2257b3("}");
    }
    try {
      _0x4776a6(_0x5ab1e6, 0, false);
    } catch (_0x15e9a6) {
      _0x2257b3("<unstringifiable>");
    }
    const _0x53ce5c = "…[truncated]";
    if (_0x15f2f7) {
      return _0x690b01.slice(0, _0x4bac26 - _0x53ce5c.length) + _0x53ce5c;
    } else {
      return _0x690b01;
    }
  }
  let _0x55abd1 = false;
  function _0x49d7af(_0x5b930f, _0x1568b2) {
    if (_0x55abd1) {
      return;
    }
    _0x55abd1 = true;
    try {
      _0x43b0c1(_0x5b930f, _0x1568b2);
    } finally {
      _0x55abd1 = false;
    }
  }
  function _0x43b0c1(_0x4b4019, _0x52182f) {
    let _0x5d2c9f = "";
    let _0x3be061 = false;
    try {
      const _0x5362a3 = Math.max(0, Number(_0x52182f && _0x52182f.length) || 0);
      const _0xe6d861 = Math.min(_0x5362a3, 16);
      for (let _0xaf4981 = 0; _0xaf4981 < _0xe6d861; _0xaf4981++) {
        const _0x597a4f = (_0xaf4981 ? " " : "") + _0x2383cd(_0x52182f[_0xaf4981]);
        const _0x1f9a36 = _0x4bac26 - _0x5d2c9f.length;
        if (_0x597a4f.length > _0x1f9a36) {
          _0x5d2c9f += _0x597a4f.slice(0, Math.max(0, _0x1f9a36));
          _0x3be061 = true;
          break;
        }
        _0x5d2c9f += _0x597a4f;
      }
      if (_0x5362a3 > _0xe6d861) {
        _0x3be061 = true;
      }
    } catch (_0x126305) {
      _0x5d2c9f = "<unstringifiable>";
    }
    if (_0x3be061) {
      const _0x52e906 = "…[truncated]";
      _0x5d2c9f = _0x5d2c9f.slice(0, _0x4bac26 - _0x52e906.length) + _0x52e906;
    }
    for (let _0x1fbdb4 = 0; _0x1fbdb4 < _0x1f4f25.length; _0x1fbdb4++) {
      if (_0x1f4f25[_0x1fbdb4].test(_0x5d2c9f)) {
        return;
      }
    }
    const _0x40f1d9 = _0x14d396();
    const _0x476cac = _0x51fefa[_0x51fefa.length - 1];
    if (_0x476cac && _0x476cac.level === _0x4b4019 && _0x476cac.text === _0x5d2c9f) {
      _0x476cac.count++;
      _0x476cac.lastT = _0x40f1d9;
      return;
    }
    _0x51fefa.push({
      t: _0x40f1d9,
      lastT: _0x40f1d9,
      level: _0x4b4019,
      text: _0x5d2c9f,
      count: 1
    });
    if (_0x51fefa.length > _0x1ce883) {
      _0x51fefa.shift();
    }
  }
  ["log", "info", "warn", "error", "debug"].forEach(function (_0x6d480) {
    console[_0x6d480] = function () {
      try {
        _0x49d7af(_0x6d480, arguments);
      } catch (_0x3c46a1) {}
      return _0x284730[_0x6d480].apply(console, arguments);
    };
  });
  window.addEventListener("error", function (_0x45c879) {
    const _0x58d965 = _0x45c879 && (_0x45c879.message || _0x45c879.error && (_0x45c879.error.stack || _0x45c879.error.message)) || "error";
    const _0x35665a = _0x45c879 && _0x45c879.filename ? " @" + String(_0x45c879.filename).slice(0, 256) + ":" + _0x45c879.lineno : "";
    _0x49d7af("uncaught", [_0x2383cd(_0x58d965) + _0x35665a]);
  });
  window.addEventListener("unhandledrejection", function (_0x32369d) {
    const _0x81306d = _0x32369d && _0x32369d.reason;
    _0x49d7af("rejection", [_0x81306d]);
  });
  (function _0x45e6cf(_0x4b2c60) {
    const _0x38344e = performance.now();
    if (_0x4b2c60 != null) {
      _0x3899c7.push({
        t: Math.round(_0x38344e),
        dt: Math.round((_0x38344e - _0x4b2c60) * 100) / 100
      });
      if (_0x3899c7.length > _0x154061) {
        _0x3899c7.shift();
      }
    }
    requestAnimationFrame(function () {
      _0x45e6cf(_0x38344e);
    });
  })(null);
  function _0x436282(_0x6faa3e) {
    _0x6faa3e = String(_0x6faa3e == null ? "" : _0x6faa3e).slice(0, 160);
    const _0x5e2ed1 = {
      t: _0x14d396(),
      label: _0x6faa3e
    };
    _0x5ea234.push(_0x5e2ed1);
    while (_0x5ea234.length > 200) {
      _0x5ea234.shift();
    }
    _0x49d7af("MARK", ["===== " + _0x6faa3e + " ====="]);
    _0xdbfe44();
    _0x284730.log("[anim-trace] MARK " + _0x6faa3e + " @" + _0x5e2ed1.t + "ms");
  }
  function _0xdbfe44() {
    try {
      localStorage.setItem(_0x281ead, JSON.stringify({
        startedAtIso: new Date().toISOString(),
        markers: _0x5ea234,
        ring: _0x51fefa.slice(-1500),
        frames: _0x3899c7.slice(-_0x154061)
      }));
    } catch (_0x2b27ca) {}
  }
  function _0xc3f855(_0x7764d1) {
    const _0x42e8f4 = _0x7764d1.count > 1 ? "  x" + _0x7764d1.count + " (" + _0x7764d1.t + "→" + _0x7764d1.lastT + "ms)" : "  (" + _0x7764d1.t + "ms)";
    return "  [" + _0x7764d1.level + "]" + _0x42e8f4 + "  " + _0x7764d1.text;
  }
  function _0x196c26(_0x34900a, _0x33c6cd) {
    const _0x2bbc2b = _0x3899c7.filter(function (_0x5f16b3) {
      return _0x5f16b3.t >= _0x34900a && _0x5f16b3.t <= _0x33c6cd;
    });
    if (!_0x2bbc2b.length) {
      return "  (no frame samples in window)";
    }
    let _0x4dfe07 = 0;
    let _0xdd5bc4 = 0;
    _0x2bbc2b.forEach(function (_0x26f599) {
      _0x4dfe07 = Math.max(_0x4dfe07, _0x26f599.dt);
      _0xdd5bc4 += _0x26f599.dt;
    });
    return "  frames=" + _0x2bbc2b.length + " avgDt=" + Math.round(_0xdd5bc4 / _0x2bbc2b.length * 100) / 100 + "ms maxDt=" + _0x4dfe07 + "ms" + (_0x4dfe07 > 50 ? "  <-- STALL SPIKE" : "  (steady)");
  }
  function _0x113cad() {
    const _0x4324be = [];
    _0x4324be.push("=== SILKSONG BIND-ANIM TRACE ===");
    _0x4324be.push("built   : " + new Date().toISOString());
    _0x4324be.push("markers : " + _0x5ea234.length + "   consoleRows: " + _0x51fefa.length + "   frameSamples: " + _0x3899c7.length);
    _0x4324be.push("");
    _0x4324be.push("MARKERS:");
    if (!_0x5ea234.length) {
      _0x4324be.push("  (none — use __ssAnimTrace.mark(label) to bracket a window)");
    }
    _0x5ea234.forEach(function (_0x4b77e0) {
      _0x4324be.push("  +" + _0x4b77e0.t + "ms  " + _0x4b77e0.label);
    });
    _0x4324be.push("");
    if (_0x5ea234.length >= 2) {
      _0x4324be.push("WINDOW ANALYSIS (between consecutive markers):");
      for (let _0x5887e9 = 0; _0x5887e9 < _0x5ea234.length - 1; _0x5887e9++) {
        const _0x22582c = _0x5ea234[_0x5887e9];
        const _0x61221 = _0x5ea234[_0x5887e9 + 1];
        _0x4324be.push("  ── " + _0x22582c.label + " → " + _0x61221.label + "  [" + _0x22582c.t + "→" + _0x61221.t + "ms, " + (_0x61221.t - _0x22582c.t) + "ms] ──");
        _0x4324be.push("  " + _0x196c26(_0x22582c.t, _0x61221.t).trim());
        const _0x4d423b = _0x51fefa.filter(function (_0x1deb0c) {
          return _0x1deb0c.lastT >= _0x22582c.t && _0x1deb0c.t <= _0x61221.t;
        });
        if (!_0x4d423b.length) {
          _0x4324be.push("    (no console output recorded in this window)");
        } else {
          _0x4d423b.slice().sort(function (_0x54d7af, _0x41b7ae) {
            return _0x41b7ae.count - _0x54d7af.count;
          }).slice(0, 15).forEach(function (_0x3885c1) {
            _0x4324be.push("  " + _0xc3f855(_0x3885c1).trim());
          });
        }
        _0x4324be.push("");
      }
    }
    _0x4324be.push("FULL CONSOLE LOG (consecutive dups collapsed to xN):");
    _0x51fefa.forEach(function (_0x1b3a6f) {
      _0x4324be.push(_0xc3f855(_0x1b3a6f));
    });
    return _0x4324be.join("\n");
  }
  function _0x4c4040(_0x185102, _0x114847, _0x31ef77) {
    const _0x374907 = new Blob([_0x114847], {
      type: _0x31ef77
    });
    const _0x4429ae = document.createElement("a");
    const _0x2ea562 = URL.createObjectURL(_0x374907);
    try {
      _0x4429ae.href = _0x2ea562;
      _0x4429ae.download = _0x185102;
      (document.body || document.documentElement).appendChild(_0x4429ae);
      _0x4429ae.click();
    } finally {
      _0x4429ae.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x2ea562);
        } catch (_0x4b67b4) {}
      }, 60000);
    }
  }
  window.ssAnimReport = function () {
    const _0x17aa24 = _0x113cad();
    _0x284730.log(_0x17aa24);
    const _0x2badef = "anim-" + _0x14d396();
    _0x4c4040("silksong-" + _0x2badef + ".txt", _0x17aa24, "text/plain");
    _0x4c4040("silksong-" + _0x2badef + ".json", JSON.stringify({
      markers: _0x5ea234,
      ring: _0x51fefa,
      frames: _0x3899c7
    }, null, 1), "application/json");
    return "downloaded " + _0x2badef + " (.txt + .json)";
  };
  window.ssAnimClear = function () {
    _0x51fefa.length = 0;
    _0x5ea234.length = 0;
    _0x3899c7.length = 0;
    try {
      localStorage.removeItem(_0x281ead);
    } catch (_0x3326e7) {}
    _0x284730.log("[anim-trace] cleared");
  };
  function _0x511e9a() {
    return Boolean(window.SS_DEVTOOLS_ENABLED === true || typeof location !== "undefined" && /[?&]devtools=1(?:&|$)/.test(location.search || ""));
  }
  function _0x585daf(_0x31018d) {
    const _0x2638b7 = "devtools disabled (add ?devtools=1)";
    _0x49d7af(_0x31018d, ["REFUSED: " + _0x2638b7]);
    _0xdbfe44();
    _0x284730.warn("[anim-trace] " + _0x31018d + " refused: " + _0x2638b7);
    return _0x2638b7;
  }
  function _0x2e66fd() {
    try {
      const _0x4fe7e2 = window.unityInstance && window.unityInstance.Module || window.Module;
      const _0x1cc3a1 = _0x4fe7e2 && _0x4fe7e2.__unityIdbfsMount && _0x4fe7e2.__unityIdbfsMount.mount;
      return Boolean(window.__ssSaveImporting > 0 || _0x1cc3a1 && (_0x1cc3a1.idbPersistState || _0x1cc3a1.syncing));
    } catch (_0x3c81a5) {
      return false;
    }
  }
  const _0x4b910c = ["Crest Get Shrine"];
  function _0x4a8dba(_0x439b30) {
    if (!_0x511e9a()) {
      return _0x585daf("NUDGE");
    }
    _0x439b30 = _0x439b30 || "FINISHED";
    const _0x267cfd = window.unityInstance;
    if (!_0x267cfd || !_0x267cfd.SendMessage) {
      _0x284730.warn("[anim-trace] no unityInstance.SendMessage — cannot nudge");
      _0x49d7af("NUDGE", ["nudge FAILED: no SendMessage bridge"]);
      _0xdbfe44();
      return "no SendMessage";
    }
    if (_0x2e66fd()) {
      _0x49d7af("NUDGE", ["nudge SKIPPED: save flushing, try again"]);
      _0xdbfe44();
      return "save flushing — try again";
    }
    let _0xf9423e = 0;
    _0x4b910c.forEach(function (_0x2e1f80) {
      try {
        _0x267cfd.SendMessage(_0x2e1f80, "SendEvent", _0x439b30);
        _0xf9423e++;
      } catch (_0x4446ae) {}
    });
    _0x49d7af("NUDGE", ["SendEvent('" + _0x439b30 + "') broadcast to " + _0xf9423e + "/" + _0x4b910c.length + " hosts"]);
    _0xdbfe44();
    _0x284730.log("[anim-trace] nudge SendEvent('" + _0x439b30 + "') -> " + _0xf9423e + " hosts");
    return "nudged " + _0xf9423e + " hosts with " + _0x439b30;
  }
  window.ssNudge = _0x4a8dba;
  const _0x1367ff = ["Spinner Boss"];
  const _0x16261d = ["FINISHED", "BIND"];
  function _0xc40497() {
    if (!_0x511e9a()) {
      return _0x585daf("WIDOW-NUDGE");
    }
    const _0x1c6f13 = window.unityInstance;
    if (!_0x1c6f13 || !_0x1c6f13.SendMessage) {
      _0x284730.warn("[anim-trace] no unityInstance.SendMessage — cannot widow-nudge");
      _0x49d7af("WIDOW-NUDGE", ["widow nudge FAILED: no SendMessage bridge"]);
      _0xdbfe44();
      return "no SendMessage";
    }
    if (_0x2e66fd()) {
      _0x49d7af("WIDOW-NUDGE", ["widow nudge SKIPPED: save flushing, try again"]);
      _0xdbfe44();
      return "save flushing — try again";
    }
    let _0xab3c1c = 0;
    _0x16261d.forEach(function (_0x4f8a9a) {
      _0x1367ff.forEach(function (_0x2380b6) {
        try {
          _0x1c6f13.SendMessage(_0x2380b6, "SendEvent", _0x4f8a9a);
          _0xab3c1c++;
        } catch (_0x4323b8) {}
      });
    });
    _0x49d7af("WIDOW-NUDGE", ["SendEvent FINISHED-then-BIND to " + _0xab3c1c + "/" + _0x1367ff.length * _0x16261d.length + " widow targets"]);
    _0x436282("Widow recovery click (" + _0xab3c1c + " calls)");
    _0xdbfe44();
    _0x284730.log("[anim-trace] widow nudge FINISHED-then-BIND -> " + _0xab3c1c + " calls");
    return "widow nudged (" + _0xab3c1c + " calls)";
  }
  window.ssWidowNudge = _0xc40497;
  const _0x6bdd64 = ["Death Sequence"];
  const _0x5345cf = ["FINISHED", "BIND"];
  function _0x5d526b() {
    if (!_0x511e9a()) {
      return _0x585daf("GMS-NUDGE");
    }
    const _0x43028d = window.unityInstance;
    if (!_0x43028d || !_0x43028d.SendMessage) {
      _0x284730.warn("[anim-trace] no unityInstance.SendMessage — cannot gms-nudge");
      _0x49d7af("GMS-NUDGE", ["gms nudge FAILED: no SendMessage bridge"]);
      _0xdbfe44();
      return "no SendMessage";
    }
    if (_0x2e66fd()) {
      _0x49d7af("GMS-NUDGE", ["gms nudge SKIPPED: save flushing, try again"]);
      _0xdbfe44();
      return "save flushing — try again";
    }
    let _0x34fe48 = 0;
    _0x5345cf.forEach(function (_0x454b76) {
      _0x6bdd64.forEach(function (_0x4d889c) {
        try {
          _0x43028d.SendMessage(_0x4d889c, "SendEvent", _0x454b76);
          _0x34fe48++;
        } catch (_0x36abd9) {}
      });
    });
    _0x49d7af("GMS-NUDGE", ["SendEvent FINISHED-then-BIND to " + _0x34fe48 + "/" + _0x6bdd64.length * _0x5345cf.length + " gms targets"]);
    _0x436282("GMS recovery click (" + _0x34fe48 + " calls)");
    _0xdbfe44();
    _0x284730.log("[anim-trace] gms nudge FINISHED-then-BIND -> " + _0x34fe48 + " calls");
    return "gms nudged (" + _0x34fe48 + " calls)";
  }
  window.ssGmsNudge = _0x5d526b;
  window.ssSpoolWatchdog = function () {
    return "off";
  };
  const _0x5cf049 = {
    mark: _0x436282,
    mirror: _0xdbfe44,
    push: _0x49d7af,
    buildReport: _0x113cad,
    report: _0x113cad,
    downloadReport: window.ssAnimReport,
    clear: window.ssAnimClear,
    ring: _0x51fefa,
    markers: _0x5ea234,
    frames: _0x3899c7,
    saveFlushing: _0x2e66fd,
    nudge: _0x4a8dba,
    widowNudge: _0xc40497,
    gmsNudge: _0x5d526b
  };
  if (window.__ssAnimTrace == null) {
    window.__ssAnimTrace = _0x5cf049;
  } else if (typeof window.__ssAnimTrace === "object" || typeof window.__ssAnimTrace === "function") {
    Object.keys(_0x5cf049).forEach(function (_0x3281ba) {
      if (!(_0x3281ba in window.__ssAnimTrace) || _0x3281ba === "nudge" || _0x3281ba === "widowNudge" || _0x3281ba === "gmsNudge") {
        window.__ssAnimTrace[_0x3281ba] = _0x5cf049[_0x3281ba];
      }
    });
  }
  _0x284730.log("[anim-trace] armed. Spool uses natural completion; automatic Spool nudges retired. Console API: ssAnimReport() / ssAnimClear() / ssNudge('FINISHED') / ssWidowNudge() / ssGmsNudge() / ssSpoolWatchdog(false). Manual ceremony controls require ?devtools=1.");
})();
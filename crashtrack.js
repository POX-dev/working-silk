(function () {
  var _0x2b8ba9 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x2cc65a = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x2b8ba9 || _0x2cc65a.indexOf(_0x2b8ba9) === -1) {}
})();
(function () {
  'use strict';

  if (window.__ssCrashtrackInstalled) {
    return;
  }
  window.__ssCrashtrackInstalled = true;
  const _0x2ef130 = "v5-1017";
  const _0x179f55 = 4278190080;
  const _0x454c59 = 268435456;
  const _0x25c056 = 134217728;
  const _0x4c8dec = 2147483648;
  const _0x576c22 = "ss_crashtrack_v2";
  const _0x1bd970 = "ss_last_crash_v1";
  const _0x518d2c = _0x576c22 + ":active:";
  const _0xacc2a7 = "https://github.com/30nnguyen/silksong-webport";
  const _0x3dc395 = _0xacc2a7 + "/issues/new";
  const _0x14f801 = _0x3dc395 + "/choose";
  const _0x1a330e = 6200;
  const _0x51445a = 300;
  const _0x522e73 = 120;
  const _0x31fcfa = 120;
  const _0x320657 = 40;
  const _0x304fc8 = 25;
  const _0x2b0b32 = 30;
  const _0x2a549e = 32;
  const _0x4dc71f = 1000;
  const _0x14eb72 = 1500;
  const _0x44a0dd = 7200000;
  const _0x36b49e = 8472564;
  const _0x51ebc5 = 10109112;
  const _0x3c93c5 = 10109116;
  const _0xff48ce = 10109128;
  const _0x241cdd = 10109408;
  const _0x1e8b98 = 10109536;
  const _0x2e1f21 = 10430724;
  const _0x32ab63 = 10463492;
  const _0x21bf5e = 10463508;
  const _0x42a57d = 22158;
  const _0x51faf5 = 22159;
  const _0x36ce5f = 11572960;
  const _0x42fa11 = /FMOD returns error code \d+|Cannot create FMOD::Sound instance|Trying to get length of sound which is not loaded yet|SendMessage:\s.*not found|Only custom filters can be played|Converting Vertex Colors from Color32|MenuButton missing flashEffect|Couldn't find a Game Manager|Manual synchronization of Unity Application\.persistentDataPath|Config option "(?:companyName|productName)" is missing/i;
  const _0x3aa5b2 = /CRC Mismatch|Failed to load|WebGPU.*(?:error|fail|lost)|WebGL.*(?:error|fail|lost)|device lost|context lost|Out of memory|abort\(|Invalid UnityFS|Exception|offline.*fail|QuotaExceeded|Cannot enlarge/i;
  const _0x1ab18a = /Cannot enlarge memory|Out of memory|memory access out of bounds|RuntimeError:|unreachable|Aborted\(|WebAssembly\.Memory\.grow|GPUDevice.*lost|Device lost|webglcontextlost/i;
  const _0x2386a8 = /StreamingAssets\/|Build\/|\.(?:wasm|data|bundle|webm|unityweb)(?:\?|$)|offline-manifest\.json/i;
  function _0x3b9ecf(_0x316461) {
    return Math.round(_0x316461 / 1048576 * 10) / 10;
  }
  function _0x41ef02(_0x2ba706, _0x1c0532) {
    if (_0x1c0532 > 0) {
      return Math.round(_0x2ba706 / _0x1c0532 * 1000) / 10;
    } else {
      return 0;
    }
  }
  function _0x32db75() {
    return Math.round(performance.now());
  }
  function _0x292302(_0xd23803) {
    try {
      const _0x49ff97 = String(_0xd23803 || "");
      const _0x565e16 = _0x49ff97.indexOf("?");
      const _0x52aa32 = _0x565e16 >= 0 ? _0x49ff97.slice(0, _0x565e16) : _0x49ff97;
      const _0x4c2a1e = _0x52aa32.split("/");
      if (_0x4c2a1e.length >= 2) {
        return _0x4c2a1e.slice(-2).join("/").slice(0, 140);
      }
      return _0x52aa32.slice(0, 140);
    } catch (_0x440735) {
      return String(_0xd23803 || "").slice(0, 140);
    }
  }
  function _0x43949b(_0x21a8d9) {
    if (!_0x21a8d9) {
      return "";
    }
    return String(_0x21a8d9).split("\n").slice(0, 4).map(function (_0x156b7c) {
      return _0x156b7c.trim().replace(/https?:\/\/[^/\s]+/g, "").slice(0, 180);
    }).join(" | ");
  }
  function _0x540b98(_0x1c3edd) {
    const _0x5d9382 = String(_0x1c3edd || "");
    if (/CrOS/i.test(_0x5d9382)) {
      const _0x112cb4 = /aarch64|arm/i.test(_0x5d9382) ? "ARM" : "x86_64";
      return "ChromeOS (" + _0x112cb4 + ")";
    }
    if (/Windows NT 10/i.test(_0x5d9382)) {
      return "Windows 10/11";
    }
    if (/Windows/i.test(_0x5d9382)) {
      return "Windows";
    }
    if (/Mac OS X/i.test(_0x5d9382)) {
      return "macOS";
    }
    if (/Android/i.test(_0x5d9382)) {
      return "Android";
    }
    if (/iPhone|iPad/i.test(_0x5d9382)) {
      return "iOS";
    }
    if (/Linux/i.test(_0x5d9382)) {
      return "Linux";
    }
    return "Unknown OS";
  }
  function _0x154478(_0x4a49f5, _0x23eb7b) {
    const _0xacc63b = String(_0x4a49f5 || "");
    const _0x5c93d0 = String(_0x23eb7b || "");
    const _0x1359fe = _0x5c93d0 === "WebGPU";
    if (/Edg\//i.test(_0xacc63b)) {
      if (_0x1359fe) {
        return "Microsoft Edge (WebGPU)";
      } else {
        return "Microsoft Edge (WebGL 2)";
      }
    }
    if (/Firefox\//i.test(_0xacc63b)) {
      return "Firefox (WebGL 2)";
    }
    if (/Safari\//i.test(_0xacc63b) && !/Chrome|Chromium|Edg|OPR/i.test(_0xacc63b)) {
      return "Safari";
    }
    if (/OPR\/|Brave|Vivaldi/i.test(_0xacc63b)) {
      return "Brave / Opera / Arc / Other Chromium";
    }
    if (/Chrome|Chromium/i.test(_0xacc63b)) {
      if (_0x1359fe) {
        return "Chrome / Chromium (WebGPU)";
      } else {
        return "Chrome / Chromium (WebGL 2)";
      }
    }
    return "Other (mention below)";
  }
  let _0x2046af = null;
  try {
    _0x2046af = JSON.parse(localStorage.getItem(_0x576c22) || "null");
  } catch (_0x2c43ed) {
    _0x2046af = null;
  }
  let _0x31b991 = null;
  try {
    _0x31b991 = JSON.parse(localStorage.getItem(_0x1bd970) || "null");
  } catch (_0x47827f) {
    _0x31b991 = null;
  }
  const _0x50a116 = {
    version: _0x2ef130,
    startedAtIso: new Date().toISOString(),
    startedEpochMs: Date.now(),
    origin: typeof location !== "undefined" && location.origin || "",
    href: typeof location !== "undefined" && location.origin + location.pathname || "",
    isIframe: function () {
      try {
        return window.self !== window.top;
      } catch (_0x556fd3) {
        return true;
      }
    }(),
    ua: navigator.userAgent,
    osLabel: _0x540b98(navigator.userAgent),
    deviceMemoryGB: navigator.deviceMemory || null,
    cores: navigator.hardwareConcurrency || null,
    screen: typeof screen !== "undefined" ? screen.width + "x" + screen.height : null,
    nativeDpr: window.devicePixelRatio || 1,
    renderScale: null,
    canvasSize: null,
    heapMaxMB: _0x3b9ecf(_0x179f55),
    build: {
      bootstrap: null,
      content: null,
      offlineMode: null,
      cached: null,
      total: null,
      sw: null,
      assetTier: null,
      assetFailovers: 0,
      assetFailReason: null,
      storageCaps: null,
      gfxReason: null,
      s3tc: null
    },
    gpu: {
      backend: "unknown",
      vendor: null,
      architecture: null,
      device: null,
      description: null,
      renderer: null,
      isFallback: null,
      maxBufferMB: null,
      deviceLost: null,
      webglLost: null,
      uncapturedCount: 0,
      oomErrorCount: 0,
      liveTexMB: 0,
      peakTexMB: 0,
      liveTexCount: 0,
      liveBufMB: 0
    },
    bootPhase: "init",
    visibility: typeof document !== "undefined" && document.visibilityState || "visible",
    frozenCount: 0,
    maxForegroundStallMs: 0,
    lastStallT: 0,
    lastScene: null,
    prevScene: null,
    gameState: -1,
    inMenu: true,
    profileId: 0,
    sceneTrail: [],
    lastFetch: null,
    memfs: {
      totalMB: 0,
      peakMB: 0,
      bundles: 0,
      inFlight: [],
      failed: 0,
      errors: []
    },
    sceneArchive: {
      state: null,
      mb: 0
    },
    samples: [],
    hires: [],
    saveEvents: [],
    events: [],
    errors: [],
    netErrors: [],
    peakMB: 0,
    peakEstTotalMB: 0,
    minOomLeftPct: null,
    minMaxSpanMB: null,
    fatal: null,
    endedReason: null,
    endedEpochMs: null,
    sessionId: Math.random().toString(36).slice(2) + "-" + Date.now()
  };
  let _0x55010a = null;
  if (_0x2046af && (_0x2046af.endedReason == null || _0x2046af.fatal) && ((_0x2046af.samples || []).length > 0 || (_0x2046af.errors || []).length > 0 || _0x2046af.fatal)) {
    _0x55010a = _0x2046af;
  }
  const _0x11db0a = _0x50a116;
  const _0x76826 = navigator.locks;
  let _0x4c3195 = null;
  let _0x15fcef = 0;
  let _0x43152b = 0;
  let _0x203bb1 = null;
  let _0x4a0f23 = 0;
  let _0x1212d8 = 0;
  let _0x117da5 = null;
  let _0x389050 = false;
  let _0x488e61 = null;
  let _0xf9c8e8 = false;
  function _0x403761() {
    if (!_0x76826 || _0x4c3195) {
      return;
    }
    const _0x46d2e6 = ++_0x15fcef;
    _0x76826.request(_0x518d2c + _0x11db0a.sessionId, function () {
      if (_0x46d2e6 !== _0x15fcef || _0x11db0a.endedReason) {
        return;
      }
      return new Promise(function (_0x1e5feb) {
        _0x4c3195 = _0x1e5feb;
      });
    }).catch(function () {});
  }
  function _0x44542b() {
    _0x15fcef++;
    if (!_0x4c3195) {
      return;
    }
    const _0x51c23b = _0x4c3195;
    _0x4c3195 = null;
    _0x51c23b();
  }
  function _0x14b662() {
    try {
      return window.unityInstance && window.unityInstance.Module || window.Module || null;
    } catch (_0x50b818) {
      return null;
    }
  }
  function _0x568ac1(_0x73c34f) {
    try {
      if (!_0x73c34f) {
        return null;
      }
      if (_0x73c34f.wasmMemory && _0x73c34f.wasmMemory.buffer && _0x73c34f.wasmMemory.buffer.byteLength > 0) {
        return _0x73c34f.wasmMemory.buffer;
      }
      if (_0x73c34f.HEAPU8 && _0x73c34f.HEAPU8.buffer && _0x73c34f.HEAPU8.buffer.byteLength > 0) {
        return _0x73c34f.HEAPU8.buffer;
      }
    } catch (_0x3c425f) {}
    return null;
  }
  function _0x260a05() {
    const _0x2a4b83 = _0x568ac1(_0x14b662());
    if (_0x2a4b83) {
      return _0x2a4b83.byteLength;
    } else {
      return 0;
    }
  }
  function _0x2d84b2(_0x1fec75, _0x1fd2c5) {
    try {
      localStorage.setItem(_0x1fec75, JSON.stringify(_0x1fd2c5));
      return true;
    } catch (_0x2939d0) {
      try {
        const _0x3e1ab9 = Object.assign({}, _0x1fd2c5, {
          samples: (_0x1fd2c5.samples || []).slice(-60),
          hires: (_0x1fd2c5.hires || []).slice(-30),
          events: (_0x1fd2c5.events || []).slice(-50)
        });
        localStorage.setItem(_0x1fec75, JSON.stringify(_0x3e1ab9));
        return true;
      } catch (_0x5ac6c8) {
        return false;
      }
    }
  }
  function _0x1df005() {
    _0x11db0a.ownerTracked = _0x4c3195 !== null;
    _0x11db0a.peakMB = _0x3b9ecf(_0x43152b);
    _0x11db0a.minOomLeftPct = _0x203bb1;
    if (_0x11db0a.samples.length > _0x51445a) {
      _0x11db0a.samples.splice(0, _0x11db0a.samples.length - _0x51445a);
    }
    if (_0x11db0a.hires.length > _0x522e73) {
      _0x11db0a.hires.splice(0, _0x11db0a.hires.length - _0x522e73);
    }
    if (_0x11db0a.events.length > _0x31fcfa) {
      _0x11db0a.events.splice(0, _0x11db0a.events.length - _0x31fcfa);
    }
    if (_0x11db0a.errors.length > _0x320657) {
      _0x11db0a.errors.splice(0, _0x11db0a.errors.length - _0x320657);
    }
    if (_0x11db0a.netErrors.length > _0x304fc8) {
      _0x11db0a.netErrors.splice(0, _0x11db0a.netErrors.length - _0x304fc8);
    }
    if (_0x11db0a.sceneTrail.length > _0x2b0b32) {
      _0x11db0a.sceneTrail.splice(0, _0x11db0a.sceneTrail.length - _0x2b0b32);
    }
    if (_0x11db0a.saveEvents.length > _0x2a549e) {
      _0x11db0a.saveEvents.splice(0, _0x11db0a.saveEvents.length - _0x2a549e);
    }
    _0x2d84b2(_0x576c22, _0x11db0a);
  }
  function _0xe67d5e(_0xf70693, _0x37e062) {
    const _0x172b01 = String(_0x37e062 == null ? "" : _0x37e062).slice(0, 420);
    const _0xe6fe9b = _0x11db0a.events[_0x11db0a.events.length - 1];
    if (_0xe6fe9b && _0xe6fe9b.kind === _0xf70693 && _0xe6fe9b.msg === _0x172b01) {
      _0xe6fe9b.count = (_0xe6fe9b.count || 1) + 1;
      _0xe6fe9b.lastT = _0x32db75();
      return;
    }
    _0x11db0a.events.push({
      t: _0x32db75(),
      kind: _0xf70693,
      msg: _0x172b01
    });
    if (_0x11db0a.events.length > _0x31fcfa) {
      _0x11db0a.events.splice(0, _0x11db0a.events.length - _0x31fcfa);
    }
    _0x1df005();
  }
  function _0x3a9b71(_0x1f2896, _0x4927e5, _0x2805f5) {
    const _0x4a84a9 = String(_0x4927e5 == null ? "" : _0x4927e5).slice(0, 480);
    const _0x1ae0af = _0x2805f5 ? _0x43949b(_0x2805f5) : "";
    const _0x55c580 = _0x11db0a.errors[_0x11db0a.errors.length - 1];
    if (_0x55c580 && _0x55c580.kind === _0x1f2896 && _0x55c580.msg === _0x4a84a9) {
      _0x55c580.count = (_0x55c580.count || 1) + 1;
      _0x55c580.lastT = _0x32db75();
      return;
    }
    const _0x10bacb = {
      t: _0x32db75(),
      kind: _0x1f2896,
      msg: _0x4a84a9,
      scene: _0x11db0a.lastScene || _0x11db0a.bootPhase
    };
    if (_0x1ae0af) {
      _0x10bacb.stack = _0x1ae0af;
    }
    _0x11db0a.errors.push(_0x10bacb);
    if (_0x11db0a.errors.length > _0x320657) {
      _0x11db0a.errors.splice(0, _0x11db0a.errors.length - _0x320657);
    }
    _0x1df005();
  }
  function _0x45cd93(_0x1e97a7, _0x3469cf, _0x1f0dd2) {
    const _0x519b35 = String(_0x3469cf == null ? "" : _0x3469cf).slice(0, 500);
    if (!_0x11db0a.fatal) {
      _0x11db0a.fatal = {
        kind: _0x1e97a7,
        msg: _0x519b35,
        scene: _0x11db0a.lastScene || _0x11db0a.bootPhase,
        t: _0x32db75(),
        epochMs: Date.now(),
        extra: _0x1f0dd2 || null
      };
    }
    _0x11db0a.endedEpochMs = Date.now();
    _0x3a9b71(_0x1e97a7, _0x519b35, _0x1f0dd2 && _0x1f0dd2.stack);
    try {
      _0x37d7d3(false);
    } catch (_0xca4d9a) {}
    _0x1df005();
    _0x31b991 = JSON.parse(JSON.stringify(_0x11db0a));
    _0x2d84b2(_0x1bd970, _0x31b991);
    if (!_0x389050 && !_0x488e61) {
      _0x488e61 = setTimeout(function () {
        _0x488e61 = null;
        if (_0x389050 || _0x11db0a.endedReason) {
          return;
        }
        _0x389050 = true;
        try {
          if (document.body) {
            _0x56e5fd(_0x11db0a, false);
          }
        } catch (_0x261c92) {}
      }, 350);
    }
  }
  (function _0x1445b6() {
    const _0x63d0f4 = typeof WeakSet === "function" ? new WeakSet() : null;
    function _0x309327(_0x363aae) {
      if (!_0x363aae) {
        return;
      }
      if (_0x363aae.vendor) {
        _0x11db0a.gpu.vendor = String(_0x363aae.vendor).slice(0, 80);
      }
      if (_0x363aae.architecture) {
        _0x11db0a.gpu.architecture = String(_0x363aae.architecture).slice(0, 80);
      }
      if (_0x363aae.device) {
        _0x11db0a.gpu.device = String(_0x363aae.device).slice(0, 100);
      }
      if (_0x363aae.description) {
        _0x11db0a.gpu.description = String(_0x363aae.description).slice(0, 140);
      }
      _0x1df005();
    }
    let _0x18da0b = 0;
    let _0x240908 = 0;
    let _0xa52611 = 0;
    let _0x385926 = 0;
    function _0x4d6380(_0xf219c, _0x559ade) {
      if (_0xf219c === 33776 || _0xf219c === 33777 || _0xf219c === 35916 || _0xf219c === 35917 || _0xf219c === 36283 || _0xf219c === 36284 || _0xf219c === 37492 || _0xf219c === 37493) {
        return 0.5;
      }
      if (_0xf219c === 33778 || _0xf219c === 33779 || _0xf219c === 35918 || _0xf219c === 35919 || _0xf219c === 36285 || _0xf219c === 36286 || _0xf219c === 36492 || _0xf219c === 36493 || _0xf219c === 36494 || _0xf219c === 36495 || _0xf219c === 37496 || _0xf219c === 37497 || _0xf219c === 37808 || _0xf219c === 37840) {
        return 1;
      }
      if (_0xf219c === 37812 || _0xf219c === 37844) {
        return 0.45;
      }
      if (_0xf219c === 37815 || _0xf219c === 37847) {
        return 0.25;
      }
      if (_0xf219c === 34836 || _0xf219c === 36208 || _0xf219c === 36226) {
        return 16;
      }
      if (_0xf219c === 34837) {
        return 12;
      }
      if (_0xf219c === 34842 || _0xf219c === 36214 || _0xf219c === 36232 || _0xf219c === 33328) {
        return 8;
      }
      if (_0xf219c === 34843) {
        return 6;
      }
      if (_0xf219c === 33321 || _0xf219c === 6403 || _0xf219c === 6406 || _0xf219c === 6409) {
        return 1;
      }
      if (_0xf219c === 33323 || _0xf219c === 33325 || _0xf219c === 32854 || _0xf219c === 32855 || _0xf219c === 36194 || _0xf219c === 33189 || _0xf219c === 6410) {
        return 2;
      }
      if (_0xf219c === 6407 || _0xf219c === 32849) {
        return 3;
      }
      if (_0x559ade === 5126) {
        return 16;
      }
      if (_0x559ade === 5131 || _0x559ade === 36193) {
        return 8;
      }
      if (_0x559ade === 32819 || _0x559ade === 32820 || _0x559ade === 33635) {
        return 2;
      }
      return 4;
    }
    function _0x424995(_0x31db48) {
      if (!_0x31db48 || _0x31db48.__ssGlMemTracked) {
        return;
      }
      _0x31db48.__ssGlMemTracked = true;
      try {
        _0x11db0a.build.s3tc = Boolean(_0x31db48.getExtension("WEBGL_compressed_texture_s3tc") || _0x31db48.getExtension("WEBGL_compressed_texture_s3tc_srgb"));
      } catch (_0xd14238) {}
      const _0x1a0e02 = typeof WeakMap === "function" ? new WeakMap() : null;
      const _0xb195b4 = typeof WeakMap === "function" ? new WeakMap() : null;
      if (!_0x1a0e02 || !_0xb195b4) {
        return;
      }
      function _0x302ecf(_0x301713, _0x5d3562) {
        if (!_0x301713) {
          return;
        }
        const _0x280881 = _0x1a0e02.get(_0x301713) || 0;
        const _0x383b0f = Math.max(0, Math.round(_0x5d3562 || 0));
        if (_0x280881 === _0x383b0f) {
          return;
        }
        if (_0x280881 === 0 && _0x383b0f > 0) {
          _0xa52611++;
        } else if (_0x280881 > 0 && _0x383b0f === 0) {
          _0xa52611 = Math.max(0, _0xa52611 - 1);
        }
        _0x1a0e02.set(_0x301713, _0x383b0f);
        _0x18da0b = Math.max(0, _0x18da0b - _0x280881 + _0x383b0f);
        if (_0x18da0b > _0x240908) {
          _0x240908 = _0x18da0b;
        }
        _0x4b3594();
      }
      function _0x44b2f2(_0x3b9be4, _0x5225f3) {
        if (!_0x3b9be4) {
          return;
        }
        const _0x22b2ed = _0xb195b4.get(_0x3b9be4) || 0;
        const _0x54d95c = Math.max(0, Math.round(_0x5225f3 || 0));
        if (_0x22b2ed === _0x54d95c) {
          return;
        }
        _0xb195b4.set(_0x3b9be4, _0x54d95c);
        _0x18da0b = Math.max(0, _0x18da0b - _0x22b2ed + _0x54d95c);
        if (_0x18da0b > _0x240908) {
          _0x240908 = _0x18da0b;
        }
        _0x4b3594();
      }
      function _0x1f3601(_0x34e61f) {
        try {
          if (_0x34e61f === _0x31db48.TEXTURE_2D || _0x34e61f >= _0x31db48.TEXTURE_CUBE_MAP_POSITIVE_X && _0x34e61f <= _0x31db48.TEXTURE_CUBE_MAP_NEGATIVE_Z) {
            return _0x31db48.getParameter(_0x34e61f === _0x31db48.TEXTURE_2D ? _0x31db48.TEXTURE_BINDING_2D : _0x31db48.TEXTURE_BINDING_CUBE_MAP);
          }
          if (_0x34e61f === _0x31db48.TEXTURE_2D_ARRAY) {
            return _0x31db48.getParameter(_0x31db48.TEXTURE_BINDING_2D_ARRAY);
          }
          if (_0x34e61f === _0x31db48.TEXTURE_3D) {
            return _0x31db48.getParameter(_0x31db48.TEXTURE_BINDING_3D);
          }
        } catch (_0x14c3bf) {}
        return null;
      }
      if (typeof _0x31db48.texStorage2D === "function") {
        const _0x1fda9d = _0x31db48.texStorage2D.bind(_0x31db48);
        _0x31db48.texStorage2D = function (_0x8c4a7b, _0x4e7972, _0x32d0ae, _0x2abb6c, _0x12083a) {
          const _0x2930ba = _0x1fda9d.apply(_0x31db48, arguments);
          try {
            const _0x4ef9fe = _0x1f3601(_0x8c4a7b);
            const _0x36de1a = _0x8c4a7b === _0x31db48.TEXTURE_CUBE_MAP ? 6 : 1;
            const _0x53dd4f = _0x4e7972 > 1 ? 1.33 : 1;
            _0x302ecf(_0x4ef9fe, (_0x2abb6c || 0) * (_0x12083a || 0) * _0x36de1a * _0x4d6380(_0x32d0ae, 0) * _0x53dd4f);
          } catch (_0x4d1f04) {}
          return _0x2930ba;
        };
      }
      if (typeof _0x31db48.texStorage3D === "function") {
        const _0x2f1f15 = _0x31db48.texStorage3D.bind(_0x31db48);
        _0x31db48.texStorage3D = function (_0xf20eed, _0x153d48, _0x4b4503, _0x39c302, _0x173f3b, _0x2d4140) {
          const _0x375d5b = _0x2f1f15.apply(_0x31db48, arguments);
          try {
            const _0x57451f = _0x1f3601(_0xf20eed);
            const _0x49c802 = _0x153d48 > 1 ? 1.33 : 1;
            _0x302ecf(_0x57451f, (_0x39c302 || 0) * (_0x173f3b || 0) * (_0x2d4140 || 1) * _0x4d6380(_0x4b4503, 0) * _0x49c802);
          } catch (_0x219eeb) {}
          return _0x375d5b;
        };
      }
      if (typeof _0x31db48.texImage2D === "function") {
        const _0x48c410 = _0x31db48.texImage2D.bind(_0x31db48);
        _0x31db48.texImage2D = function (_0x370cd8, _0x2761cc, _0x4b40c0) {
          const _0x2d7504 = _0x48c410.apply(_0x31db48, arguments);
          try {
            if (_0x2761cc === 0) {
              const _0x112dff = _0x1f3601(_0x370cd8);
              let _0xa9672d = 0;
              let _0x2710df = 0;
              let _0x76e0e2 = 0;
              if (arguments.length >= 9) {
                _0xa9672d = Number(arguments[3]) || 0;
                _0x2710df = Number(arguments[4]) || 0;
                _0x76e0e2 = Number(arguments[7]) || 0;
              } else if (arguments.length >= 6 && arguments[5]) {
                const _0x4654f7 = arguments[5];
                _0xa9672d = _0x4654f7.videoWidth || _0x4654f7.naturalWidth || _0x4654f7.width || 0;
                _0x2710df = _0x4654f7.videoHeight || _0x4654f7.naturalHeight || _0x4654f7.height || 0;
                _0x76e0e2 = Number(arguments[4]) || 0;
              }
              if (_0xa9672d > 0 && _0x2710df > 0) {
                const _0x4f87fc = _0x370cd8 >= _0x31db48.TEXTURE_CUBE_MAP_POSITIVE_X && _0x370cd8 <= _0x31db48.TEXTURE_CUBE_MAP_NEGATIVE_Z ? 6 : 1;
                _0x302ecf(_0x112dff, _0xa9672d * _0x2710df * _0x4f87fc * _0x4d6380(_0x4b40c0, _0x76e0e2));
              }
            }
          } catch (_0x332aad) {}
          return _0x2d7504;
        };
      }
      if (typeof _0x31db48.compressedTexImage2D === "function") {
        const _0x354b05 = _0x31db48.compressedTexImage2D.bind(_0x31db48);
        _0x31db48.compressedTexImage2D = function (_0x33bc7a, _0x32d5f7, _0x12c820, _0x32b4a7, _0x4a8ef5, _0x9c4b78, _0x24fce8) {
          const _0x361cf5 = _0x354b05.apply(_0x31db48, arguments);
          try {
            if (_0x32d5f7 === 0) {
              const _0xbf814e = _0x1f3601(_0x33bc7a);
              const _0x25a035 = _0x24fce8 && _0x24fce8.byteLength ? _0x24fce8.byteLength : (_0x32b4a7 || 0) * (_0x4a8ef5 || 0) * _0x4d6380(_0x12c820, 0);
              const _0x16a975 = _0x33bc7a >= _0x31db48.TEXTURE_CUBE_MAP_POSITIVE_X && _0x33bc7a <= _0x31db48.TEXTURE_CUBE_MAP_NEGATIVE_Z ? 6 : 1;
              _0x302ecf(_0xbf814e, _0x25a035 * _0x16a975);
            }
          } catch (_0x181cc7) {}
          return _0x361cf5;
        };
      }
      if (typeof _0x31db48.generateMipmap === "function") {
        const _0x592b65 = _0x31db48.generateMipmap.bind(_0x31db48);
        _0x31db48.generateMipmap = function (_0x1b72ef) {
          const _0x273ba4 = _0x592b65.apply(_0x31db48, arguments);
          try {
            const _0x432a93 = _0x1f3601(_0x1b72ef);
            const _0x171777 = _0x432a93 ? _0x1a0e02.get(_0x432a93) || 0 : 0;
            if (_0x171777 > 0 && !_0x432a93.__ssHasMipCount) {
              _0x432a93.__ssHasMipCount = true;
              _0x302ecf(_0x432a93, _0x171777 * 1.33);
            }
          } catch (_0x16cf15) {}
          return _0x273ba4;
        };
      }
      if (typeof _0x31db48.deleteTexture === "function") {
        const _0x264da6 = _0x31db48.deleteTexture.bind(_0x31db48);
        _0x31db48.deleteTexture = function (_0x327bf6) {
          try {
            _0x302ecf(_0x327bf6, 0);
          } catch (_0x99d3b4) {}
          return _0x264da6.apply(_0x31db48, arguments);
        };
      }
      if (typeof _0x31db48.renderbufferStorage === "function") {
        const _0x439d91 = _0x31db48.renderbufferStorage.bind(_0x31db48);
        _0x31db48.renderbufferStorage = function (_0x39dd7f, _0x214c9b, _0xc9e2b3, _0x27ebb2) {
          const _0x5de7bc = _0x439d91.apply(_0x31db48, arguments);
          try {
            const _0x686a5d = _0x31db48.getParameter(_0x31db48.RENDERBUFFER_BINDING);
            _0x44b2f2(_0x686a5d, (_0xc9e2b3 || 0) * (_0x27ebb2 || 0) * _0x4d6380(_0x214c9b, 0));
          } catch (_0xc17acf) {}
          return _0x5de7bc;
        };
      }
      if (typeof _0x31db48.renderbufferStorageMultisample === "function") {
        const _0x419da1 = _0x31db48.renderbufferStorageMultisample.bind(_0x31db48);
        _0x31db48.renderbufferStorageMultisample = function (_0x1910ec, _0x3d15e7, _0x3a7e4c, _0x1260c0, _0x49ff57) {
          const _0x2258ae = _0x419da1.apply(_0x31db48, arguments);
          try {
            const _0x486c87 = _0x31db48.getParameter(_0x31db48.RENDERBUFFER_BINDING);
            _0x44b2f2(_0x486c87, Math.max(1, _0x3d15e7 || 1) * (_0x1260c0 || 0) * (_0x49ff57 || 0) * _0x4d6380(_0x3a7e4c, 0));
          } catch (_0x33339a) {}
          return _0x2258ae;
        };
      }
      if (typeof _0x31db48.deleteRenderbuffer === "function") {
        const _0x42db3d = _0x31db48.deleteRenderbuffer.bind(_0x31db48);
        _0x31db48.deleteRenderbuffer = function (_0x502422) {
          try {
            _0x44b2f2(_0x502422, 0);
          } catch (_0x5a4816) {}
          return _0x42db3d.apply(_0x31db48, arguments);
        };
      }
    }
    function _0x346d83(_0xab2377) {
      if (!_0xab2377) {
        return 4;
      }
      const _0x4cd76b = String(_0xab2377).toLowerCase();
      if (_0x4cd76b.startsWith("bc1") || _0x4cd76b.startsWith("bc4") || _0x4cd76b.startsWith("etc2-rgb8") || _0x4cd76b.startsWith("eac-r11")) {
        return 0.5;
      }
      if (_0x4cd76b.startsWith("bc2") || _0x4cd76b.startsWith("bc3") || _0x4cd76b.startsWith("bc5") || _0x4cd76b.startsWith("bc6") || _0x4cd76b.startsWith("bc7") || _0x4cd76b.startsWith("etc2-rgba") || _0x4cd76b.startsWith("astc-4x4")) {
        return 1;
      }
      if (_0x4cd76b.includes("astc-6x6")) {
        return 0.45;
      }
      if (_0x4cd76b.includes("astc-8x8")) {
        return 0.25;
      }
      if (_0x4cd76b.includes("rgba16")) {
        return 8;
      }
      if (_0x4cd76b.includes("rgba32")) {
        return 16;
      }
      if (_0x4cd76b.includes("r8")) {
        return 1;
      }
      if (_0x4cd76b.includes("rg8") || _0x4cd76b.includes("r16")) {
        return 2;
      }
      return 4;
    }
    function _0x4b3594() {
      _0x11db0a.gpu.liveTexMB = _0x3b9ecf(_0x18da0b);
      _0x11db0a.gpu.peakTexMB = _0x3b9ecf(_0x240908);
      _0x11db0a.gpu.liveTexCount = _0xa52611;
      _0x11db0a.gpu.liveBufMB = _0x3b9ecf(_0x385926);
    }
    function _0x43aeb3(_0x23481b) {
      if (!_0x23481b) {
        return;
      }
      try {
        if (_0x23481b.limits && Number.isFinite(_0x23481b.limits.maxBufferSize)) {
          _0x11db0a.gpu.maxBufferMB = _0x3b9ecf(_0x23481b.limits.maxBufferSize);
        }
      } catch (_0x599a21) {}
      try {
        if (typeof _0x23481b.createTexture === "function" && !_0x23481b.__ssTexTracked) {
          _0x23481b.__ssTexTracked = true;
          const _0xcd0595 = _0x23481b.createTexture.bind(_0x23481b);
          _0x23481b.createTexture = function (_0x111ef7) {
            const _0x341f11 = _0xcd0595.apply(_0x23481b, arguments);
            try {
              let _0xdb018f = 1;
              let _0x33e4e0 = 1;
              let _0x14cb52 = 1;
              if (_0x111ef7 && _0x111ef7.size) {
                if (Array.isArray(_0x111ef7.size)) {
                  _0xdb018f = _0x111ef7.size[0] || 1;
                  _0x33e4e0 = _0x111ef7.size[1] || 1;
                  _0x14cb52 = _0x111ef7.size[2] || 1;
                } else {
                  _0xdb018f = _0x111ef7.size.width || 1;
                  _0x33e4e0 = _0x111ef7.size.height || 1;
                  _0x14cb52 = _0x111ef7.size.depthOrArrayLayers || 1;
                }
              }
              const _0x4658b0 = _0x111ef7 && _0x111ef7.mipLevelCount > 1 ? 1.33 : 1;
              const _0x1b4119 = Math.round(_0xdb018f * _0x33e4e0 * _0x14cb52 * _0x346d83(_0x111ef7 && _0x111ef7.format) * _0x4658b0);
              let _0x39a8c3 = true;
              _0x18da0b += _0x1b4119;
              _0xa52611++;
              if (_0x18da0b > _0x240908) {
                _0x240908 = _0x18da0b;
              }
              _0x4b3594();
              if (_0x341f11 && typeof _0x341f11.destroy === "function") {
                const _0x4f780e = _0x341f11.destroy.bind(_0x341f11);
                _0x341f11.destroy = function () {
                  if (_0x39a8c3) {
                    _0x39a8c3 = false;
                    _0x18da0b = Math.max(0, _0x18da0b - _0x1b4119);
                    _0xa52611 = Math.max(0, _0xa52611 - 1);
                    _0x4b3594();
                  }
                  return _0x4f780e();
                };
              }
            } catch (_0x35ddf8) {}
            return _0x341f11;
          };
        }
        if (typeof _0x23481b.createBuffer === "function" && !_0x23481b.__ssBufTracked) {
          _0x23481b.__ssBufTracked = true;
          const _0x2e811b = _0x23481b.createBuffer.bind(_0x23481b);
          _0x23481b.createBuffer = function (_0x5c4e96) {
            const _0x51ac5c = _0x2e811b.apply(_0x23481b, arguments);
            try {
              const _0x17a215 = _0x5c4e96 && Number(_0x5c4e96.size) || 0;
              let _0x167e41 = true;
              _0x385926 += _0x17a215;
              _0x4b3594();
              if (_0x51ac5c && typeof _0x51ac5c.destroy === "function") {
                const _0x461eea = _0x51ac5c.destroy.bind(_0x51ac5c);
                _0x51ac5c.destroy = function () {
                  if (_0x167e41) {
                    _0x167e41 = false;
                    _0x385926 = Math.max(0, _0x385926 - _0x17a215);
                    _0x4b3594();
                  }
                  return _0x461eea();
                };
              }
            } catch (_0x40f62d) {}
            return _0x51ac5c;
          };
        }
      } catch (_0x52f6c4) {}
      try {
        if (typeof _0x23481b.addEventListener === "function") {
          _0x23481b.addEventListener("uncapturederror", function (_0x19d0f6) {
            _0x11db0a.gpu.uncapturedCount = (_0x11db0a.gpu.uncapturedCount || 0) + 1;
            const _0xd36168 = _0x19d0f6 && _0x19d0f6.error;
            const _0x4f8d49 = _0xd36168 && _0xd36168.constructor && _0xd36168.constructor.name || "GPUError";
            const _0x4de925 = _0xd36168 && _0xd36168.message || String(_0xd36168 || "uncaptured WebGPU error");
            if (/out-of-memory|OutOfMemory/i.test(_0x4f8d49 + " " + _0x4de925)) {
              _0x11db0a.gpu.oomErrorCount = (_0x11db0a.gpu.oomErrorCount || 0) + 1;
            }
            if (_0x11db0a.gpu.uncapturedCount <= 15) {
              _0x3a9b71("gpu:uncaptured", _0x4f8d49 + ": " + _0x4de925);
            }
          });
        }
      } catch (_0x3985d5) {}
      try {
        if (_0x23481b.lost && typeof _0x23481b.lost.then === "function") {
          _0x23481b.lost.then(function (_0xb6a13f) {
            const _0x435fd0 = _0xb6a13f && _0xb6a13f.reason || "unknown";
            const _0x375d4f = _0xb6a13f && _0xb6a13f.message || "";
            _0x11db0a.gpu.deviceLost = {
              t: _0x32db75(),
              reason: _0x435fd0,
              msg: String(_0x375d4f).slice(0, 300)
            };
            _0xe67d5e("gpu:device_lost", "reason=" + _0x435fd0 + (_0x375d4f ? " msg=" + _0x375d4f : ""));
            if (!_0x11db0a.endedReason && _0x435fd0 !== "destroyed") {
              let _0x30b23e = false;
              try {
                const _0x35ec51 = new URLSearchParams(window.location.search);
                _0x30b23e = _0x35ec51.get("webgpu") === "1" || localStorage.getItem("ss_gfx_backend") === "webgpu";
                if (!_0x30b23e) {
                  localStorage.setItem("ss_webgpu_fallback", "gpu_lost");
                }
              } catch (_0x3fe466) {}
              const _0x15d0d7 = !_0x11db0a.lastScene && _0x11db0a.bootPhase !== "running";
              let _0x5a0083 = false;
              try {
                _0x5a0083 = sessionStorage.getItem("ss_webgl2_autoreload") === "1";
              } catch (_0x38f997) {}
              if (!_0x30b23e && _0x15d0d7 && !_0x5a0083) {
                try {
                  sessionStorage.setItem("ss_webgl2_autoreload", "1");
                } catch (_0x3862f2) {}
                _0x11db0a.endedReason = "AUTO_WEBGL2_FALLBACK";
                _0x44542b();
                try {
                  localStorage.removeItem(_0x576c22);
                } catch (_0x36bb9e) {}
                try {
                  const _0x6e00b6 = document.getElementById("loading-text");
                  if (_0x6e00b6) {
                    _0x6e00b6.textContent = "GPU lost on WebGPU — switching to WebGL 2.0…";
                  }
                } catch (_0x2584a8) {}
                setTimeout(function () {
                  try {
                    window.location.reload();
                  } catch (_0x488d72) {}
                }, 600);
                return;
              }
              _0x45cd93("GPU_WEBGPU_DEVICE_LOST", "WebGPU device lost (" + _0x435fd0 + ")" + (_0x375d4f ? ": " + _0x375d4f : ""), {
                reason: _0x435fd0
              });
            } else {
              _0x1df005();
            }
          }).catch(function () {});
        }
      } catch (_0x56c487) {}
    }
    function _0x2637ec(_0x148d42) {
      if (!_0x148d42) {
        return;
      }
      if (_0x63d0f4) {
        if (_0x63d0f4.has(_0x148d42)) {
          return;
        }
        _0x63d0f4.add(_0x148d42);
      }
      _0x11db0a.gpu.backend = "WebGPU";
      try {
        if (typeof _0x148d42.isFallbackAdapter === "boolean") {
          _0x11db0a.gpu.isFallback = _0x148d42.isFallbackAdapter;
        }
        if (_0x148d42.info) {
          _0x309327(_0x148d42.info);
        } else if (typeof _0x148d42.requestAdapterInfo === "function") {
          Promise.resolve(_0x148d42.requestAdapterInfo()).then(_0x309327).catch(function () {});
        }
      } catch (_0x33e299) {}
      if (typeof _0x148d42.requestDevice === "function") {
        const _0x15455d = _0x148d42.requestDevice.bind(_0x148d42);
        try {
          _0x148d42.requestDevice = function () {
            const _0x2f6c09 = _0x15455d.apply(_0x148d42, arguments);
            if (_0x2f6c09 && typeof _0x2f6c09.then === "function") {
              return _0x2f6c09.then(function (_0x3ca574) {
                try {
                  _0x43aeb3(_0x3ca574);
                } catch (_0x32828d) {}
                return _0x3ca574;
              }, function (_0x4ba4da) {
                _0x3a9b71("gpu:device_req_err", _0x4ba4da && _0x4ba4da.message ? _0x4ba4da.message : String(_0x4ba4da));
                throw _0x4ba4da;
              });
            }
            return _0x2f6c09;
          };
        } catch (_0x34036b) {}
      }
      _0x1df005();
    }
    try {
      if (navigator.gpu && typeof navigator.gpu.requestAdapter === "function") {
        const _0xb48864 = navigator.gpu.requestAdapter.bind(navigator.gpu);
        navigator.gpu.requestAdapter = function () {
          const _0x4c0b70 = _0xb48864.apply(navigator.gpu, arguments);
          if (_0x4c0b70 && typeof _0x4c0b70.then === "function") {
            return _0x4c0b70.then(function (_0x32ed8a) {
              try {
                _0x2637ec(_0x32ed8a);
              } catch (_0x4b7fe5) {}
              return _0x32ed8a;
            }, function (_0x5be442) {
              _0x3a9b71("gpu:adapter_req_err", _0x5be442 && _0x5be442.message ? _0x5be442.message : String(_0x5be442));
              throw _0x5be442;
            });
          }
          return _0x4c0b70;
        };
      }
    } catch (_0x57019b) {}
    try {
      if (typeof HTMLCanvasElement !== "undefined" && HTMLCanvasElement.prototype && typeof HTMLCanvasElement.prototype.getContext === "function") {
        const _0x101286 = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (_0x45eb1a) {
          const _0x44c869 = _0x101286.apply(this, arguments);
          try {
            const _0x3676e9 = String(_0x45eb1a || "").toLowerCase();
            if (_0x44c869 && (this.id === "unity-canvas" || _0x11db0a.gpu.backend === "unknown")) {
              if (_0x3676e9 === "webgpu") {
                _0x11db0a.gpu.backend = "WebGPU";
              } else if (_0x3676e9 === "webgl2" || _0x3676e9 === "webgl" || _0x3676e9 === "experimental-webgl") {
                if (_0x11db0a.gpu.backend === "unknown") {
                  _0x11db0a.gpu.backend = _0x3676e9 === "webgl2" ? "WebGL 2" : "WebGL 1";
                }
                if (!_0x11db0a.gpu.renderer && typeof _0x44c869.getExtension === "function") {
                  const _0x18b192 = _0x44c869.getExtension("WEBGL_debug_renderer_info");
                  if (_0x18b192) {
                    const _0x3dfde4 = _0x44c869.getParameter(_0x18b192.UNMASKED_RENDERER_WEBGL);
                    const _0x4f7838 = _0x44c869.getParameter(_0x18b192.UNMASKED_VENDOR_WEBGL);
                    if (_0x3dfde4) {
                      _0x11db0a.gpu.renderer = String(_0x3dfde4).slice(0, 140);
                    }
                    if (_0x4f7838 && !_0x11db0a.gpu.vendor) {
                      _0x11db0a.gpu.vendor = String(_0x4f7838).slice(0, 80);
                    }
                  } else {
                    const _0x1e2f0b = _0x44c869.getParameter(_0x44c869.RENDERER);
                    if (_0x1e2f0b) {
                      _0x11db0a.gpu.renderer = String(_0x1e2f0b).slice(0, 140);
                    }
                  }
                }
                if (this.id === "unity-canvas") {
                  _0x424995(_0x44c869);
                }
                if (this.id === "unity-canvas" && !this.__ssGlLostHooked) {
                  this.__ssGlLostHooked = true;
                  this.addEventListener("webglcontextlost", function (_0x5c3096) {
                    _0x11db0a.gpu.webglLost = {
                      t: _0x32db75(),
                      status: _0x5c3096 && _0x5c3096.statusMessage || "lost"
                    };
                    _0xe67d5e("gpu:webgl_lost", _0x11db0a.gpu.webglLost.status);
                    setTimeout(function () {
                      if (_0x11db0a.gpu.webglLost && !_0x11db0a.gpu.webglLost.restored && !_0x11db0a.endedReason) {
                        _0x45cd93("GPU_WEBGL_CONTEXT_LOST", "WebGL context lost and did not restore", null);
                      }
                    }, 2500);
                  });
                  this.addEventListener("webglcontextrestored", function () {
                    if (_0x11db0a.gpu.webglLost) {
                      _0x11db0a.gpu.webglLost.restored = _0x32db75();
                    }
                    _0xe67d5e("gpu:webgl_restored", "restored");
                  });
                }
              }
            }
          } catch (_0x203359) {}
          return _0x44c869;
        };
      }
    } catch (_0x3fc4e4) {}
  })();
  (function _0x2a9ea2() {
    function _0x62f4b(_0x46948e) {
      let _0x367143 = "";
      const _0x17b596 = Math.min(_0x46948e ? _0x46948e.length : 0, 8);
      for (let _0x20ea44 = 0; _0x20ea44 < _0x17b596; _0x20ea44++) {
        if (_0x20ea44) {
          _0x367143 += " ";
        }
        const _0x8978c6 = _0x46948e[_0x20ea44];
        if (_0x8978c6 instanceof Error) {
          _0x367143 += _0x8978c6.stack || _0x8978c6.name + ": " + _0x8978c6.message;
        } else if (typeof _0x8978c6 === "string") {
          _0x367143 += _0x8978c6;
        } else if (_0x8978c6 === null || _0x8978c6 === undefined || typeof _0x8978c6 === "number" || typeof _0x8978c6 === "boolean") {
          _0x367143 += String(_0x8978c6);
        } else {
          try {
            _0x367143 += String(_0x8978c6);
          } catch (_0x2677ca) {
            _0x367143 += "[Object]";
          }
        }
        if (_0x367143.length >= 480) {
          break;
        }
      }
      return _0x367143.slice(0, 480);
    }
    const _0x25cac0 = console.error ? console.error.bind(console) : null;
    const _0xc1bd22 = console.warn ? console.warn.bind(console) : null;
    if (_0x25cac0) {
      console.error = function () {
        if (!_0xf9c8e8) {
          _0xf9c8e8 = true;
          try {
            const _0x467ebf = _0x62f4b(arguments);
            if (_0x467ebf && !_0x42fa11.test(_0x467ebf)) {
              _0x3a9b71("console:error", _0x467ebf);
              if (_0x1ab18a.test(_0x467ebf)) {
                const _0x3c9268 = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(_0x467ebf) ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
                _0x45cd93(_0x3c9268, _0x467ebf);
              }
            }
          } catch (_0x5c4986) {} finally {
            _0xf9c8e8 = false;
          }
        }
        return _0x25cac0.apply(console, arguments);
      };
    }
    if (_0xc1bd22) {
      console.warn = function () {
        if (!_0xf9c8e8) {
          _0xf9c8e8 = true;
          try {
            const _0x7bfd85 = _0x62f4b(arguments);
            if (_0x7bfd85 && !_0x42fa11.test(_0x7bfd85) && _0x3aa5b2.test(_0x7bfd85)) {
              _0x3a9b71("console:warn", _0x7bfd85);
            }
          } catch (_0x233436) {} finally {
            _0xf9c8e8 = false;
          }
        }
        return _0xc1bd22.apply(console, arguments);
      };
    }
  })();
  (function _0x11c9d3() {
    if (typeof window.fetch === "function") {
      const _0x5c09b0 = window.fetch;
      window.fetch = function (_0x5e37cc, _0x4dd321) {
        const _0x4fbbe8 = typeof _0x5e37cc === "string" ? _0x5e37cc : _0x5e37cc && _0x5e37cc.url || "";
        const _0x346e36 = _0x2386a8.test(_0x4fbbe8);
        const _0x383ced = _0x346e36 ? _0x32db75() : 0;
        const _0x3125e9 = _0x5c09b0.apply(this, arguments);
        if (_0x346e36 && _0x3125e9 && typeof _0x3125e9.then === "function") {
          const _0x15bd55 = window.__ssAssetHost && typeof window.__ssAssetHost.hostTagFromUrl === "function" ? window.__ssAssetHost.hostTagFromUrl(_0x4fbbe8) : "";
          const _0xb478cf = (_0x15bd55 ? "[" + _0x15bd55 + "] " : "") + _0x292302(_0x4fbbe8);
          if (/\.bundle|\.webm/i.test(_0xb478cf)) {
            _0x11db0a.lastFetch = {
              t: _0x383ced,
              url: _0xb478cf,
              status: "pending"
            };
          }
          _0x3125e9.then(function (_0x3e9fca) {
            const _0x348ea9 = _0x3e9fca ? _0x3e9fca.status : 0;
            if (_0x11db0a.lastFetch && _0x11db0a.lastFetch.url === _0xb478cf) {
              _0x11db0a.lastFetch.status = _0x348ea9;
            }
            if (!_0x3e9fca || !_0x3e9fca.ok) {
              _0x11db0a.netErrors.push({
                t: _0x32db75(),
                url: _0xb478cf,
                status: _0x348ea9,
                ms: _0x32db75() - _0x383ced
              });
              if (_0x11db0a.netErrors.length > _0x304fc8) {
                _0x11db0a.netErrors.shift();
              }
              _0xe67d5e("net:http_" + _0x348ea9, _0xb478cf + " (" + (_0x32db75() - _0x383ced) + "ms)");
            }
          }, function (_0x1d8ebe) {
            const _0x212ca2 = _0x1d8ebe && _0x1d8ebe.message || String(_0x1d8ebe || "fetch failed");
            if (/AbortError|aborted/i.test(_0x212ca2)) {
              return;
            }
            if (_0x11db0a.lastFetch && _0x11db0a.lastFetch.url === _0xb478cf) {
              _0x11db0a.lastFetch.status = "ERR";
            }
            _0x11db0a.netErrors.push({
              t: _0x32db75(),
              url: _0xb478cf,
              status: 0,
              ms: _0x32db75() - _0x383ced,
              err: _0x212ca2.slice(0, 160)
            });
            if (_0x11db0a.netErrors.length > _0x304fc8) {
              _0x11db0a.netErrors.shift();
            }
            _0xe67d5e("net:err", _0xb478cf + ": " + _0x212ca2);
          });
        }
        return _0x3125e9;
      };
    }
    if (typeof document !== "undefined") {
      document.addEventListener("error", function (_0x4d8404) {
        const _0x136bb9 = _0x4d8404 && _0x4d8404.target;
        if (!_0x136bb9 || _0x136bb9.tagName !== "VIDEO") {
          return;
        }
        const _0x5231d6 = _0x136bb9.error;
        const _0x53e3aa = "src=" + _0x292302(_0x136bb9.currentSrc || _0x136bb9.src) + " code=" + (_0x5231d6 ? _0x5231d6.code : "?") + (_0x5231d6 && _0x5231d6.message ? " msg=" + _0x5231d6.message : "") + " rs=" + _0x136bb9.readyState + " ns=" + _0x136bb9.networkState;
        _0x3a9b71("video:error", _0x53e3aa);
      }, true);
      document.addEventListener("freeze", function () {
        _0x11db0a.frozenCount = (_0x11db0a.frozenCount || 0) + 1;
        _0xe67d5e("lifecycle:freeze", "browser froze tab (count=" + _0x11db0a.frozenCount + ")");
      });
      document.addEventListener("resume", function () {
        _0xe67d5e("lifecycle:resume", "browser resumed tab");
      });
      document.addEventListener("visibilitychange", function () {
        _0x11db0a.visibility = document.visibilityState;
      });
    }
    try {
      if (typeof ReportingObserver === "function") {
        const _0x1760fa = new ReportingObserver(function (_0x235264) {
          _0x235264.forEach(function (_0x58ff39) {
            const _0x36ef90 = _0x58ff39 && _0x58ff39.body;
            const _0x35d30a = _0x36ef90 && (_0x36ef90.message || _0x36ef90.reason || _0x36ef90.id) || JSON.stringify(_0x36ef90 || {});
            _0xe67d5e("report:" + (_0x58ff39.type || "obs"), String(_0x35d30a).slice(0, 260));
          });
        }, {
          types: ["intervention", "crash"],
          buffered: true
        });
        _0x1760fa.observe();
      }
    } catch (_0x49f972) {}
  })();
  function _0x56e488(_0x249533, _0x245da7) {
    let _0x243746 = 0;
    let _0x4ff3db = 0;
    const _0x5897d3 = new Set();
    const _0x2adca6 = [];
    for (let _0x55f67c = 0; _0x55f67c < 32; _0x55f67c++) {
      const _0x18a5c4 = _0x249533.getUint32(_0x241cdd + _0x55f67c * 4, true);
      if (_0x18a5c4 !== 0) {
        _0x2adca6.push(_0x18a5c4);
      }
    }
    let _0x159721 = 0;
    while (_0x2adca6.length > 0 && _0x159721 < 256) {
      const _0x5e1d01 = _0x2adca6.pop() >>> 0;
      _0x159721++;
      if (_0x5e1d01 < _0x36ce5f || (_0x5e1d01 & 3) !== 0 || _0x5e1d01 + 24 > _0x245da7) {
        continue;
      }
      if (_0x5897d3.has(_0x5e1d01)) {
        continue;
      }
      _0x5897d3.add(_0x5e1d01);
      const _0x2d5733 = _0x249533.getUint32(_0x5e1d01 + 4, true);
      if ((_0x2d5733 & 2) !== 0) {
        continue;
      }
      const _0x597fba = (_0x2d5733 & -8) >>> 0;
      if (_0x597fba < 256 || _0x5e1d01 + _0x597fba > _0x245da7) {
        continue;
      }
      _0x4ff3db += _0x597fba;
      if (_0x597fba > _0x243746) {
        _0x243746 = _0x597fba;
      }
      const _0x300dad = _0x249533.getUint32(_0x5e1d01 + 16, true);
      const _0x2e5c6d = _0x249533.getUint32(_0x5e1d01 + 20, true);
      if (_0x300dad !== 0 && !_0x5897d3.has(_0x300dad)) {
        _0x2adca6.push(_0x300dad);
      }
      if (_0x2e5c6d !== 0 && !_0x5897d3.has(_0x2e5c6d)) {
        _0x2adca6.push(_0x2e5c6d);
      }
    }
    return {
      largest: _0x243746,
      totalFree: Math.min(_0x245da7, _0x4ff3db)
    };
  }
  function _0x4145e8() {
    let _0x34577f = 0;
    let _0x51c6bc = 0;
    let _0x3436ab = [];
    let _0x9d0bad = 0;
    let _0x5d52f8 = [];
    let _0x57cec8 = 0;
    try {
      const _0x3e439c = window.__ssBundleCache1004;
      if (_0x3e439c) {
        _0x34577f = _0x3b9ecf(_0x3e439c.totalBytes || 0);
        _0x57cec8 = _0x3b9ecf(_0x3e439c.diskBackedBytes || 0);
        _0x51c6bc = _0x3e439c.materialized ? Object.keys(_0x3e439c.materialized).length : 0;
        _0x3436ab = _0x3e439c.inFlight ? Object.keys(_0x3e439c.inFlight).slice(0, 8) : [];
        _0x9d0bad = _0x3e439c.failed || 0;
        _0x5d52f8 = Array.isArray(_0x3e439c.errors) ? _0x3e439c.errors.slice(-10) : [];
      }
    } catch (_0x4c49a5) {}
    let _0x29deb6 = 0;
    let _0x4eede7 = 0;
    let _0x54ae6a = null;
    try {
      const _0x3b14bf = _0x14b662();
      const _0x42aabe = _0x3b14bf && _0x3b14bf.__ssSceneArchiveStatus || window.__ssSceneArchiveStatus;
      if (_0x42aabe) {
        _0x54ae6a = _0x42aabe.state || null;
        if (_0x42aabe.bytes > 0) {
          _0x29deb6 = _0x3b9ecf(_0x42aabe.bytes);
        }
        if (_0x42aabe.diskBytes > 0) {
          _0x4eede7 = _0x3b9ecf(_0x42aabe.diskBytes);
        }
      }
    } catch (_0x301b5d) {}
    let _0x55b96a = 0;
    let _0x5ebbdd = 0;
    try {
      const _0x4a4004 = window.__ssPagedCache || _0x14b662() && _0x14b662().__ssPagedCache;
      if (_0x4a4004 && typeof _0x4a4004.getStats === "function") {
        const _0x3814aa = _0x4a4004.getStats();
        _0x55b96a = _0x3b9ecf(_0x3814aa.usedBytes || 0);
        _0x5ebbdd = _0x3b9ecf(_0x3814aa.maxBytes || 0);
        if (_0x3814aa.diskBackedBytes > 0) {
          _0x57cec8 = _0x3b9ecf(_0x3814aa.diskBackedBytes);
        }
      }
    } catch (_0x428129) {}
    let _0x53728a = 0;
    let _0x53aaa7 = 0;
    let _0x412294 = 0;
    let _0x549b54 = 0;
    try {
      const _0x3159f2 = _0x14b662();
      if (_0x3159f2 && typeof _0x3159f2.__ssGetAudioStats === "function") {
        const _0x5f4cc5 = _0x3159f2.__ssGetAudioStats();
        _0x53728a = _0x3b9ecf(_0x5f4cc5.livePcmBytes || 0);
        _0x53aaa7 = _0x3b9ecf(_0x5f4cc5.evictablePcmBytes ?? (_0x5f4cc5.livePcmBytes || 0));
        _0x412294 = _0x3b9ecf(_0x5f4cc5.compressedBytes || 0);
        _0x549b54 = _0x5f4cc5.decodedCount || 0;
      }
    } catch (_0x1cefdf) {}
    const _0x10bc9e = _0x11db0a.gpu.liveTexMB || 0;
    const _0x5071e1 = _0x11db0a.gpu.liveBufMB || 0;
    _0x11db0a.memfs.totalMB = Math.round((_0x34577f + _0x55b96a) * 10) / 10;
    if (_0x11db0a.memfs.totalMB > _0x11db0a.memfs.peakMB) {
      _0x11db0a.memfs.peakMB = _0x11db0a.memfs.totalMB;
    }
    _0x11db0a.memfs.bundles = _0x51c6bc;
    _0x11db0a.memfs.inFlight = _0x3436ab;
    _0x11db0a.memfs.failed = _0x9d0bad;
    _0x11db0a.memfs.errors = _0x5d52f8;
    _0x11db0a.memfs.pagedCacheMB = _0x55b96a;
    _0x11db0a.memfs.diskBackedMB = Math.round(Math.max(_0x57cec8, _0x4eede7) * 10) / 10;
    _0x11db0a.sceneArchive.state = _0x54ae6a;
    _0x11db0a.sceneArchive.mb = _0x29deb6;
    _0x11db0a.sceneArchive.diskMB = _0x4eede7;
    return {
      memfsMB: _0x34577f,
      memfsBundles: _0x51c6bc,
      memfsFailed: _0x9d0bad,
      sceneArchiveMB: _0x29deb6,
      sceneArchiveState: _0x54ae6a,
      pagedCacheMB: _0x55b96a,
      pagedMaxMB: _0x5ebbdd,
      diskBackedMB: _0x11db0a.memfs.diskBackedMB,
      audioPcmMB: _0x53728a,
      evictablePcmMB: _0x53aaa7,
      audioCompMB: _0x412294,
      audioDecodedCount: _0x549b54,
      gpuTexMB: _0x10bc9e,
      gpuBufMB: _0x5071e1
    };
  }
  function _0x546940() {
    try {
      if (window.__ssAppliedRenderScale != null) {
        _0x11db0a.renderScale = window.__ssAppliedRenderScale;
      }
      if (window.__ssNativeDevicePixelRatio != null) {
        _0x11db0a.nativeDpr = window.__ssNativeDevicePixelRatio;
      }
      const _0x14e732 = document.getElementById("unity-canvas");
      if (_0x14e732 && _0x14e732.width && _0x14e732.height) {
        _0x11db0a.canvasSize = _0x14e732.width + "x" + _0x14e732.height;
      }
      const _0x2fa8f4 = document.getElementById("ss-boot-screen");
      const _0x2eac58 = document.getElementById("loading-text");
      const _0x4b4aa8 = document.getElementById("ss-boot-detail");
      if (_0x2fa8f4 && _0x2fa8f4.classList.contains("ss-boot-hidden")) {
        _0x11db0a.bootPhase = "running";
      } else if (_0x2eac58) {
        _0x11db0a.bootPhase = (_0x2eac58.textContent || "booting").slice(0, 60) + (_0x4b4aa8 && _0x4b4aa8.textContent ? " (" + _0x4b4aa8.textContent.slice(0, 40) + ")" : "");
      }
    } catch (_0xef8bdb) {}
    try {
      if (window.ssOffline && typeof window.ssOffline.getState === "function") {
        const _0x49e945 = window.ssOffline.getState();
        if (_0x49e945) {
          const _0x183ec0 = _0x49e945.bootstrapVersion || _0x49e945.shellVersion;
          if (_0x183ec0) {
            _0x11db0a.build.bootstrap = String(_0x183ec0).slice(0, 12);
          }
          if (_0x49e945.contentVersion) {
            _0x11db0a.build.content = String(_0x49e945.contentVersion).slice(0, 12);
          }
          const _0xc8b413 = _0x49e945.mode || (_0x49e945.fullCached ? "full" : _0x49e945.shellCached ? "shell" : _0x49e945.supported ? "online" : "unsupported");
          if (_0xc8b413) {
            _0x11db0a.build.offlineMode = _0xc8b413;
          }
          if (_0x49e945.cachedFiles != null) {
            _0x11db0a.build.cached = _0x49e945.cachedFiles;
          }
          if (_0x49e945.totalFiles != null) {
            _0x11db0a.build.total = _0x49e945.totalFiles;
          }
          _0x11db0a.build.sw = typeof _0x49e945.swControlling === "boolean" ? _0x49e945.swControlling : Boolean(typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller);
        }
      } else {
        _0x11db0a.build.sw = Boolean(typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller);
      }
    } catch (_0x3197ab) {}
    try {
      const _0x557b2b = window.__ssAssetHost || window.SSOfflineCore && window.SSOfflineCore.assetHost;
      if (_0x557b2b && typeof _0x557b2b.getState === "function") {
        const _0x1496b0 = _0x557b2b.getState();
        _0x11db0a.build.assetTier = _0x1496b0.activeTier || (_0x1496b0.preferFallback ? "oci" : "primary");
        _0x11db0a.build.assetFailovers = _0x1496b0.failoverCount || 0;
        _0x11db0a.build.assetFailReason = _0x1496b0.lastFailReason || null;
      }
      if (window.__ssGfxBackend && window.__ssGfxBackend.reason) {
        _0x11db0a.build.gfxReason = window.__ssGfxBackend.reason;
      }
      if (window.__ssNonS3tcDownsample) {
        const _0x43f507 = window.__ssNonS3tcDownsample;
        _0x11db0a.gpu.dsActive = Boolean(_0x43f507.active);
        if (_0x43f507.active) {
          _0x11db0a.gpu.dsCount = _0x43f507.downsampled || 0;
          _0x11db0a.gpu.dsSavedMB = _0x3b9ecf(_0x43f507.liveSavedBytes || 0);
        }
      }
      if (window.__ssStorageCaps) {
        const _0x5d48c5 = window.__ssStorageCaps;
        _0x11db0a.build.storageCaps = "caches=" + (_0x5d48c5.caches ? "ok" : "no") + ",sw=" + (_0x5d48c5.sw ? "ok" : "no") + ",ls=" + (_0x5d48c5.localStorage ? "ok" : "no");
      }
    } catch (_0x5e7b31) {}
    try {
      if (window.__ssEngineBridge && typeof window.__ssEngineBridge.getState === "function") {
        const _0x569615 = window.__ssEngineBridge.getState();
        if (_0x569615 && _0x569615.ready && _0x569615.gmPtr) {
          const _0x5989a7 = _0x569615.sceneName || null;
          const _0x5cc176 = _0x5989a7 && _0x5989a7 !== _0x11db0a.lastScene || _0x569615.gameState !== _0x11db0a.gameState && _0x569615.gameState >= 0;
          if (_0x5989a7 && _0x5989a7 !== _0x11db0a.lastScene) {
            if (_0x11db0a.lastScene) {
              _0x11db0a.prevScene = _0x11db0a.lastScene;
            }
            _0x11db0a.lastScene = _0x5989a7;
          }
          if (typeof _0x569615.gameState === "number") {
            _0x11db0a.gameState = _0x569615.gameState;
          }
          if (typeof _0x569615.inMenu === "boolean") {
            _0x11db0a.inMenu = _0x569615.inMenu;
          }
          if (typeof _0x569615.profileId === "number") {
            _0x11db0a.profileId = _0x569615.profileId;
          }
          if (_0x5cc176 && _0x5989a7) {
            const _0x49c227 = _0x117da5;
            _0x11db0a.sceneTrail.push({
              t: _0x32db75(),
              scene: _0x5989a7,
              gs: _0x569615.gameState,
              inMenu: _0x569615.inMenu ? 1 : 0,
              wasmMB: _0x49c227 ? _0x49c227.committedMB : _0x3b9ecf(_0x260a05()),
              memfsMB: _0x11db0a.memfs.totalMB,
              oomPct: _0x49c227 ? _0x49c227.oomLeftPct : null
            });
            if (_0x11db0a.sceneTrail.length > _0x2b0b32) {
              _0x11db0a.sceneTrail.shift();
            }
            _0x1df005();
          }
        }
      }
    } catch (_0x4f8a88) {}
  }
  function _0x37d7d3(_0x3f1d6b = true) {
    const _0x5c5463 = window.unityInstance || null;
    const _0x4ce70d = _0x14b662();
    let _0x14338d = _0x568ac1(_0x4ce70d);
    const _0x5ab853 = _0x14338d ? _0x14338d.byteLength : 0;
    const _0x2cba55 = _0x4145e8();
    if (!_0x5ab853) {
      const _0xefa88a = {
        ready: false,
        status: "booting",
        level: "ok",
        sampledAtMs: _0x32db75(),
        oomLeftPct: null,
        committedLeftPct: 100,
        heapMaxBytes: _0x179f55,
        heapMaxMB: _0x3b9ecf(_0x179f55),
        committedBytes: 0,
        committedMB: 0,
        reusableFreeBytes: _0x179f55,
        reusableFreeMB: _0x3b9ecf(_0x179f55),
        chargedBytes: 0,
        chargedMB: 0,
        linearAboveBreakBytes: _0x179f55,
        linearAboveBreakMB: _0x3b9ecf(_0x179f55),
        dlmallocFreeBytes: 0,
        dlmallocFreeMB: 0,
        unityUnusedReservedBytes: 0,
        unityUnusedReservedMB: 0,
        unityTotalReservedMB: 0,
        boehmHeapMB: null,
        boehmFreeMB: null,
        largestContiguousBytes: _0x179f55,
        largestContiguousMB: _0x3b9ecf(_0x179f55),
        memfsMB: _0x2cba55.memfsMB,
        memfsBundles: _0x2cba55.memfsBundles,
        sceneArchiveMB: _0x2cba55.sceneArchiveMB,
        estTotalMB: Math.round((_0x2cba55.memfsMB + _0x2cba55.sceneArchiveMB) * 10) / 10,
        jsUsedMB: null,
        jsLimitMB: null,
        jsHeadroomPct: null,
        fps: _0x1212d8,
        layoutVerified: false,
        accountingSource: "pre-boot"
      };
      _0x117da5 = _0xefa88a;
      return _0xefa88a;
    }
    let _0x18a4da = null;
    if (_0x3f1d6b && _0x5c5463 && typeof _0x5c5463.GetMetricsInfo === "function") {
      try {
        _0x18a4da = _0x5c5463.GetMetricsInfo();
      } catch (_0xadcb40) {
        _0x18a4da = null;
      }
    }
    const _0x43b700 = Boolean(_0x18a4da && Number.isFinite(_0x18a4da.totalWASMHeapSize) && Number.isFinite(_0x18a4da.usedWASMHeapSize) && _0x18a4da.totalWASMHeapSize > 0 && _0x18a4da.usedWASMHeapSize >= 0 && _0x18a4da.usedWASMHeapSize <= _0x18a4da.totalWASMHeapSize && _0x18a4da.totalWASMHeapSize <= _0x179f55);
    _0x14338d = _0x568ac1(_0x4ce70d);
    const _0x2ed536 = _0x14338d ? _0x14338d.byteLength : _0x5ab853;
    let _0x54d31f = false;
    let _0x194b36 = false;
    let _0x60f780 = 0;
    let _0x4c2f79 = 0;
    let _0x113e82 = 0;
    let _0x2cc06e = 0;
    let _0x4773a4 = 0;
    let _0x3c1b55 = 0;
    let _0x1432db = 0;
    let _0xf6d288 = 0;
    let _0x49a733 = null;
    if (_0x14338d && _0x2ed536 >= 10500000 && _0x2ed536 <= _0x179f55) {
      try {
        _0x49a733 = new DataView(_0x14338d);
        _0x60f780 = _0x49a733.getUint32(_0x36b49e, true);
        _0x4c2f79 = _0x49a733.getUint32(_0x51ebc5, true);
        _0x113e82 = _0x49a733.getUint32(_0x3c93c5, true);
        _0x2cc06e = _0x49a733.getUint32(_0xff48ce, true);
        _0x4773a4 = _0x49a733.getUint32(_0x1e8b98, true);
        _0x3c1b55 = _0x49a733.getUint32(_0x2e1f21, true);
        _0x1432db = _0x49a733.getUint32(_0x32ab63, true);
        _0xf6d288 = _0x49a733.getUint32(_0x21bf5e, true);
        const _0x8c59ae = !_0x43b700 || Math.abs(_0x18a4da.totalWASMHeapSize - _0x2ed536) <= 67108864 && _0x18a4da.usedWASMHeapSize <= _0x60f780 + 65536 && _0x60f780 - _0x18a4da.usedWASMHeapSize + 65536 >= _0x113e82;
        const _0x1932d6 = _0x113e82 === 0 || _0x2cc06e >= _0x36ce5f && (_0x2cc06e & 3) === 0 && _0x2cc06e + _0x113e82 <= _0x60f780;
        _0x54d31f = _0x60f780 >= _0x36ce5f && _0x60f780 <= _0x2ed536 && _0x1932d6 && _0x4c2f79 <= _0x60f780 && _0x4773a4 <= _0x2ed536 && _0x8c59ae;
        _0x194b36 = _0x54d31f && _0x1432db <= _0x60f780 && _0xf6d288 <= _0x1432db;
      } catch (_0x514ce7) {
        _0x54d31f = false;
        _0x194b36 = false;
      }
    }
    let _0x22630b;
    let _0x2d31eb;
    let _0x56c157;
    if (_0x43b700 && _0x54d31f) {
      _0x22630b = _0x60f780;
      _0x2d31eb = Math.min(_0x22630b, Math.max(0, _0x60f780 - _0x18a4da.usedWASMHeapSize));
      _0x56c157 = "dlmalloc+unity-profiler";
    } else if (_0x43b700 && _0x18a4da.totalWASMHeapSize <= _0x2ed536) {
      _0x22630b = _0x18a4da.totalWASMHeapSize;
      _0x2d31eb = Math.min(_0x22630b, Math.max(0, _0x18a4da.totalWASMHeapSize - _0x18a4da.usedWASMHeapSize));
      _0x56c157 = "unity-metrics";
    } else if (_0x54d31f) {
      _0x22630b = _0x60f780;
      const _0x254c01 = _0x49a733 ? _0x56e488(_0x49a733, _0x22630b) : {
        largest: 0,
        totalFree: 0
      };
      _0x2d31eb = Math.min(_0x22630b, _0x113e82 + _0x4c2f79 + _0x254c01.totalFree);
      _0x56c157 = "dlmalloc-globals";
    } else {
      _0x22630b = Math.min(_0x179f55, _0x2ed536);
      _0x2d31eb = 0;
      _0x56c157 = "linear-ceiling-only";
    }
    const _0x51ce59 = Math.max(0, _0x179f55 - _0x22630b);
    let _0x4ca4ac = 0;
    let _0x3ca410 = 0;
    if (_0x54d31f && _0x194b36 && _0x3c1b55 >= 1024 && _0x3c1b55 + 64 <= _0x60f780 && _0x4ce70d && _0x4ce70d.asm && _0x4ce70d.asm.kl && typeof _0x4ce70d.asm.kl.get === "function") {
      try {
        const _0x503e4c = _0x4ce70d.asm.kl.get(_0x51faf5);
        const _0x607d71 = _0x4ce70d.asm.kl.get(_0x42a57d);
        if (typeof _0x503e4c === "function" && typeof _0x607d71 === "function") {
          const _0x3fd05d = _0x503e4c();
          const _0x3f5410 = _0x607d71();
          if (typeof _0x3fd05d === "bigint" && typeof _0x3f5410 === "bigint" && _0x3f5410 >= 0x0n && _0x3fd05d >= _0x3f5410 && _0x3fd05d <= BigInt(_0x22630b)) {
            _0x3ca410 = Number(_0x3fd05d);
            const _0x1427dc = Math.max(0, _0x22630b - _0x2d31eb);
            const _0x1c83d4 = Math.min(_0x1427dc, _0x1432db);
            const _0x3dcfbe = Math.max(0, _0x1427dc - _0x1c83d4);
            _0x4ca4ac = Math.min(Number(_0x3f5410), _0x3dcfbe);
          }
        }
      } catch (_0x30aa0e) {
        _0x4ca4ac = 0;
      }
    }
    let _0x55d8ff = _0x51ce59;
    if (_0x54d31f) {
      const _0x375046 = _0x568ac1(_0x4ce70d);
      if (_0x375046 && _0x375046.byteLength >= _0x22630b) {
        try {
          const _0x604aa1 = _0x375046 === _0x14338d && _0x49a733 ? _0x49a733 : new DataView(_0x375046);
          const _0x5c21bc = _0x604aa1.getUint32(_0x36b49e, true);
          if (_0x5c21bc === _0x22630b) {
            const _0x432b64 = _0x56e488(_0x604aa1, _0x22630b).largest;
            const _0x2b88f6 = _0x2cc06e >= _0x36ce5f && _0x2cc06e + _0x113e82 <= _0x22630b && _0x22630b - (_0x2cc06e + _0x113e82) <= 128;
            const _0x2f165d = _0x2b88f6 ? _0x51ce59 + _0x113e82 : Math.max(_0x51ce59, _0x113e82);
            _0x55d8ff = Math.min(_0x179f55, Math.max(_0x2f165d, _0x432b64, _0x4c2f79));
          }
        } catch (_0x3c66a6) {}
      }
    }
    const _0x52f4e8 = Math.min(_0x179f55, Math.max(0, _0x51ce59 + _0x2d31eb + _0x4ca4ac));
    const _0x5b0414 = Math.max(0, _0x179f55 - _0x52f4e8);
    const _0x1dc07c = _0x41ef02(_0x52f4e8, _0x179f55);
    const _0x5ab1cf = _0x41ef02(Math.max(0, _0x179f55 - _0x2ed536), _0x179f55);
    const _0x4dc51c = Math.min(_0x179f55, Math.max(0, _0x51ce59 + Math.round(_0x2d31eb * 0.5)));
    const _0x3de801 = _0x41ef02(Math.max(0, _0x4dc51c - _0x454c59), _0x179f55 - _0x454c59);
    const _0x114e02 = _0x55d8ff < 805306368 ? _0x41ef02(Math.max(0, _0x55d8ff - 134217728), 671088640) : 100;
    const _0x138110 = typeof performance !== "undefined" && performance.memory || null;
    const _0x51e9c3 = _0x138110 && Number.isFinite(_0x138110.usedJSHeapSize) ? _0x138110.usedJSHeapSize : null;
    const _0x3f8e99 = _0x138110 && Number.isFinite(_0x138110.jsHeapSizeLimit) && _0x138110.jsHeapSizeLimit > 0 ? _0x138110.jsHeapSizeLimit : null;
    const _0x2ecbb5 = _0x51e9c3 !== null && _0x3f8e99 !== null ? _0x41ef02(Math.max(0, _0x3f8e99 - _0x51e9c3 - _0x25c056), Math.max(1, _0x3f8e99 - _0x25c056)) : null;
    const _0x3187ac = _0x3b9ecf(_0x2ed536);
    const _0x395bff = _0x3b9ecf(_0x5b0414);
    const _0x2a8e85 = _0x51e9c3 !== null ? _0x3b9ecf(_0x51e9c3) : null;
    const _0x4cd942 = Math.round(Math.max(_0x2a8e85 || 0, _0x2cba55.memfsMB + _0x2cba55.sceneArchiveMB + _0x2cba55.pagedCacheMB + _0x2cba55.audioCompMB) * 10) / 10;
    const _0x3b1dcb = _0x2cba55.gpuTexMB > 0 ? Math.round((_0x2cba55.gpuTexMB * 1.32 + _0x2cba55.gpuBufMB) * 10) / 10 : 0;
    const _0x3a1597 = Math.round((_0x3187ac + _0x4cd942 + _0x2cba55.audioPcmMB) * 10) / 10;
    const _0xf91367 = Math.round((_0x3a1597 + _0x3b1dcb + 520) * 10) / 10;
    const _0x4f3a39 = Math.round((_0x395bff + _0x4cd942 + _0x2cba55.audioPcmMB) * 10) / 10;
    if (_0xf91367 > _0x11db0a.peakEstTotalMB) {
      _0x11db0a.peakEstTotalMB = _0xf91367;
    }
    let _0x5657cf = null;
    const _0x4c3edf = /CrOS/i.test(_0x11db0a.ua || "");
    if (_0x11db0a.deviceMemoryGB && _0x11db0a.deviceMemoryGB <= 4) {
      const _0x4261af = Math.max(2400, _0x11db0a.deviceMemoryGB * 1024 * 0.78);
      _0x5657cf = _0x41ef02(Math.max(0, _0x4261af - _0xf91367), _0x4261af);
    } else if (_0x4c3edf && _0x11db0a.deviceMemoryGB && _0x11db0a.deviceMemoryGB <= 8) {
      const _0x17b5bf = 5200;
      _0x5657cf = _0x41ef02(Math.max(0, _0x17b5bf - _0xf91367), _0x17b5bf);
    }
    let _0x2dd4cd = _0x3de801;
    let _0x4710af = "WASM";
    if (_0x114e02 < _0x2dd4cd) {
      _0x2dd4cd = _0x114e02;
      _0x4710af = "Span";
    }
    if (_0x2ecbb5 !== null && _0x2ecbb5 < _0x2dd4cd) {
      _0x2dd4cd = _0x2ecbb5;
      _0x4710af = "JS";
    }
    if (_0x5657cf !== null && _0x5657cf < _0x2dd4cd) {
      _0x2dd4cd = _0x5657cf;
      _0x4710af = "RAM";
    }
    let _0x28b017 = null;
    try {
      if (window.__ssOom851 && typeof window.__ssOom851.getState === "function") {
        _0x28b017 = window.__ssOom851.getState();
      } else if (window.__ssOom851 && typeof window.__ssOom851 === "object") {
        _0x28b017 = {
          releasedCount: window.__ssOom851.releasedCount ?? null,
          trackedCount: window.__ssOom851.trackedCount ?? null
        };
      }
    } catch (_0x52d69a) {}
    let _0x1df6ff = "ok";
    let _0x22e870 = null;
    if (_0x2dd4cd < 15 || _0x55d8ff < 146800640) {
      _0x1df6ff = "critical";
      _0x22e870 = _0x4710af === "JS" ? "JS heap critical (" + _0x2dd4cd.toFixed(1) + "% left)" : _0x4710af === "RAM" ? "Device RAM critical (~" + (_0xf91367 / 1024).toFixed(1) + " GB used)" : _0x55d8ff < 146800640 ? "Contiguous WASM span critical (" + _0x3b9ecf(_0x55d8ff) + " MiB)" : "WASM headroom critical (" + _0x2dd4cd.toFixed(1) + "% left)";
    } else if (_0x2dd4cd < 28 || _0x55d8ff < 272629760) {
      _0x1df6ff = "warn";
      _0x22e870 = _0x4710af === "JS" ? "JS heap pressure (" + _0x2dd4cd.toFixed(1) + "% left)" : _0x4710af === "RAM" ? "Device RAM pressure (~" + (_0xf91367 / 1024).toFixed(1) + " GB used)" : _0x55d8ff < 272629760 ? "Fragmented heap (max span " + _0x3b9ecf(_0x55d8ff) + " MiB)" : "Elevated memory pressure (" + _0x2dd4cd.toFixed(1) + "% left)";
    }
    if (_0x203bb1 === null || _0x2dd4cd < _0x203bb1) {
      _0x203bb1 = _0x2dd4cd;
      _0x11db0a.minOomLeftPct = _0x203bb1;
    }
    const _0xe3af7d = _0x3b9ecf(_0x55d8ff);
    if (_0x11db0a.minMaxSpanMB === null || _0xe3af7d < _0x11db0a.minMaxSpanMB) {
      _0x11db0a.minMaxSpanMB = _0xe3af7d;
    }
    const _0x42325f = {
      ready: true,
      status: _0x1df6ff,
      level: _0x1df6ff,
      warning: _0x22e870,
      bottleneck: _0x4710af,
      sampledAtMs: _0x32db75(),
      oomLeftPct: _0x2dd4cd,
      wasmHeadroomPct: _0x3de801,
      rawWasmOomLeftPct: _0x1dc07c,
      minOomLeftPct: _0x203bb1,
      committedLeftPct: _0x5ab1cf,
      heapMaxBytes: _0x179f55,
      heapMaxMB: _0x3b9ecf(_0x179f55),
      committedBytes: _0x2ed536,
      committedMB: _0x3187ac,
      sbrkBytes: _0x22630b,
      sbrkMB: _0x3b9ecf(_0x22630b),
      reusableFreeBytes: _0x52f4e8,
      reusableFreeMB: _0x3b9ecf(_0x52f4e8),
      usableWasmFreeMB: _0x3b9ecf(_0x4dc51c),
      chargedBytes: _0x5b0414,
      chargedMB: _0x3b9ecf(_0x5b0414),
      linearAboveBreakBytes: _0x51ce59,
      linearAboveBreakMB: _0x3b9ecf(_0x51ce59),
      dlmallocFreeBytes: _0x2d31eb,
      dlmallocFreeMB: _0x3b9ecf(_0x2d31eb),
      unityUnusedReservedBytes: _0x4ca4ac,
      unityUnusedReservedMB: _0x3b9ecf(_0x4ca4ac),
      unityTotalReservedMB: _0x3b9ecf(_0x3ca410),
      boehmHeapMB: _0x194b36 ? _0x3b9ecf(_0x1432db) : null,
      boehmFreeMB: _0x194b36 ? _0x3b9ecf(_0xf6d288) : null,
      largestContiguousBytes: _0x55d8ff,
      largestContiguousMB: _0xe3af7d,
      memfsMB: _0x2cba55.memfsMB,
      pagedCacheMB: _0x2cba55.pagedCacheMB,
      diskBackedMB: _0x2cba55.diskBackedMB,
      memfsBundles: _0x2cba55.memfsBundles,
      sceneArchiveMB: _0x2cba55.sceneArchiveMB,
      audioPcmMB: _0x2cba55.audioPcmMB,
      evictablePcmMB: _0x2cba55.evictablePcmMB,
      audioCompMB: _0x2cba55.audioCompMB,
      gpuTexMB: _0x2cba55.gpuTexMB,
      gpuProcessEstMB: _0x3b1dcb,
      estTotalMB: _0x3a1597,
      estChromeTotalMB: _0xf91367,
      estRssMB: _0x4f3a39,
      jsUsedMB: _0x2a8e85,
      jsLimitMB: _0x3f8e99 !== null ? _0x3b9ecf(_0x3f8e99) : null,
      jsHeadroomPct: _0x2ecbb5,
      sysRamHeadroomPct: _0x5657cf,
      fps: _0x1212d8,
      layoutVerified: _0x54d31f,
      accountingSource: _0x56c157,
      conservative: !_0x43b700,
      oomHarness: _0x28b017
    };
    _0x117da5 = _0x42325f;
    return _0x42325f;
  }
  function _0x3e0fb2() {
    try {
      const _0x393251 = _0x14b662();
      const _0x27ee2d = _0x393251 && _0x393251.__unityIdbfsMount && _0x393251.__unityIdbfsMount.mount && _0x393251.__unityIdbfsMount.mount.idbPersistState;
      return Boolean(_0x27ee2d);
    } catch (_0x3888bd) {
      return false;
    }
  }
  let _0x8d6c87 = null;
  let _0x2bb7d0 = performance.now();
  let _0x23729a = performance.now();
  let _0x1cd081 = false;
  let _0x2bd64b = null;
  let _0x46aed3 = 0;
  (function _0x3a57ca() {
    const _0x5a9ab3 = performance.now();
    const _0x45db08 = _0x5a9ab3 - _0x23729a;
    _0x23729a = _0x5a9ab3;
    if (_0x45db08 >= 2000 && _0x11db0a.lastScene && _0x11db0a.visibility === "visible" && (typeof document === "undefined" || !document.hasFocus || document.hasFocus())) {
      const _0x38eb51 = Math.round(_0x45db08);
      if (_0x38eb51 > _0x11db0a.maxForegroundStallMs) {
        _0x11db0a.maxForegroundStallMs = _0x38eb51;
      }
      if (_0x38eb51 >= 3000) {
        _0x11db0a.lastStallT = _0x32db75();
        _0xe67d5e("stall", "main thread stalled " + _0x38eb51 + "ms in " + _0x11db0a.lastScene);
      }
    }
    if (_0x5a9ab3 - _0x2bb7d0 >= 500) {
      const _0x436bc5 = _0x14b662()?.__ssGameFrames;
      _0x1212d8 = Number.isSafeInteger(_0x436bc5) && _0x8d6c87 !== null && _0x436bc5 >= _0x8d6c87 ? Math.round((_0x436bc5 - _0x8d6c87) * 1000 / (_0x5a9ab3 - _0x2bb7d0)) : 0;
      _0x8d6c87 = Number.isSafeInteger(_0x436bc5) ? _0x436bc5 : null;
      _0x2bb7d0 = _0x5a9ab3;
    }
    const _0x398e77 = _0x260a05();
    if (_0x398e77) {
      if (_0x398e77 > _0x43152b) {
        _0x43152b = _0x398e77;
        if (_0x3b9ecf(_0x43152b) >= _0x46aed3 + 2) {
          _0x46aed3 = _0x3b9ecf(_0x43152b);
          _0x1df005();
        }
      }
      _0x11db0a.hires.push({
        t: _0x32db75(),
        heap: _0x3b9ecf(_0x398e77)
      });
      if (_0x11db0a.hires.length > _0x522e73) {
        _0x11db0a.hires.shift();
      }
      const _0x88dfb0 = _0x3e0fb2();
      if (_0x88dfb0 && !_0x1cd081) {
        _0x2bd64b = {
          heapBefore: _0x398e77,
          heapPeak: _0x398e77,
          startT: _0x32db75()
        };
        _0xe67d5e("save", "flush begin heap=" + _0x3b9ecf(_0x398e77) + "MB scene=" + (_0x11db0a.lastScene || "?"));
      }
      if (_0x2bd64b) {
        if (_0x398e77 > _0x2bd64b.heapPeak) {
          _0x2bd64b.heapPeak = _0x398e77;
        }
        if (_0x32db75() - _0x2bd64b.startT >= _0x14eb72 || !_0x88dfb0 && _0x1cd081) {
          const _0x55ba3b = {
            t: _0x2bd64b.startT,
            scene: _0x11db0a.lastScene || null,
            heapBefore: _0x3b9ecf(_0x2bd64b.heapBefore),
            heapPeak: _0x3b9ecf(_0x2bd64b.heapPeak),
            delta: _0x3b9ecf(_0x2bd64b.heapPeak - _0x2bd64b.heapBefore),
            over4080: _0x2bd64b.heapPeak >= _0x179f55 ? 1 : 0
          };
          _0x11db0a.saveEvents.push(_0x55ba3b);
          _0xe67d5e("save", "flush end before=" + _0x55ba3b.heapBefore + " peak=" + _0x55ba3b.heapPeak + " delta=" + _0x55ba3b.delta + "MB");
          _0x2bd64b = null;
        }
      }
      _0x1cd081 = _0x88dfb0;
    }
    requestAnimationFrame(_0x3a57ca);
  })();
  const _0x3c96db = new Set();
  function _0x11557d(_0x3f6db9) {
    _0x3c96db.forEach(function (_0x289f07) {
      try {
        _0x289f07(_0x3f6db9);
      } catch (_0x3ee242) {}
    });
  }
  setInterval(function () {
    let _0x49ab2c;
    try {
      _0x49ab2c = _0x37d7d3(false);
    } catch (_0x41c3a8) {
      return;
    }
    try {
      _0x546940();
    } catch (_0x494b52) {}
    const _0x5848f5 = _0x49ab2c.committedBytes;
    if (_0x5848f5 > _0x43152b) {
      _0x43152b = _0x5848f5;
    }
    _0x11db0a.samples.push({
      t: _0x32db75(),
      scene: _0x11db0a.lastScene || null,
      heap: _0x49ab2c.committedMB,
      sbrk: _0x49ab2c.sbrkMB,
      memfs: Math.round((_0x49ab2c.memfsMB + (_0x49ab2c.pagedCacheMB || 0)) * 10) / 10,
      audioMB: _0x49ab2c.audioPcmMB || 0,
      gpuTexMB: _0x49ab2c.gpuTexMB || 0,
      estTot: _0x49ab2c.estChromeTotalMB || _0x49ab2c.estTotalMB,
      peak: _0x3b9ecf(_0x43152b),
      oomLeftPct: _0x49ab2c.oomLeftPct,
      bn: _0x49ab2c.bottleneck || "WASM",
      freeMB: _0x49ab2c.usableWasmFreeMB ?? _0x49ab2c.reusableFreeMB,
      maxSpanMB: _0x49ab2c.largestContiguousMB,
      jsUsed: _0x49ab2c.jsUsedMB,
      jsLimit: _0x49ab2c.jsLimitMB,
      fps: _0x1212d8,
      pctMax: _0x5848f5 ? Math.round(_0x5848f5 / _0x179f55 * 1000) / 10 : 0,
      over2gb: _0x5848f5 > _0x4c8dec ? 1 : 0
    });
    _0x11557d(_0x49ab2c);
    const _0x294714 = performance.now();
    if (_0x294714 - _0x4a0f23 >= _0x4dc71f) {
      _0x4a0f23 = _0x294714;
      _0x1df005();
    }
  }, 1000);
  window.addEventListener("error", function (_0x1d9baa) {
    const _0x10f250 = _0x1d9baa && _0x1d9baa.error;
    const _0x2ead2b = _0x1d9baa && (_0x1d9baa.message || _0x10f250 && _0x10f250.message) || "error";
    const _0xb9d200 = _0x1d9baa && _0x1d9baa.filename ? " @" + _0x292302(_0x1d9baa.filename) + ":" + _0x1d9baa.lineno : "";
    const _0x5de475 = _0x2ead2b + _0xb9d200;
    _0x3a9b71("window:error", _0x5de475, _0x10f250 && _0x10f250.stack);
    if (_0x1ab18a.test(_0x2ead2b)) {
      const _0x795a49 = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(_0x2ead2b) ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
      _0x45cd93(_0x795a49, _0x5de475, {
        stack: _0x10f250 && _0x10f250.stack
      });
    }
  });
  window.addEventListener("unhandledrejection", function (_0x4b8314) {
    const _0x55b52c = _0x4b8314 && _0x4b8314.reason;
    const _0x43ccb0 = _0x55b52c && (_0x55b52c.message || String(_0x55b52c)) || "unhandled rejection";
    _0x3a9b71("promise:reject", _0x43ccb0, _0x55b52c && _0x55b52c.stack);
    if (_0x1ab18a.test(_0x43ccb0)) {
      const _0x4eac7f = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(_0x43ccb0) ? "WASM_OOM_OR_FRAGMENTATION" : "WASM_TRAP_OR_CSHARP_ABORT";
      _0x45cd93(_0x4eac7f, _0x43ccb0, {
        stack: _0x55b52c && _0x55b52c.stack
      });
    }
  });
  window.ssTrackBanner = function (_0xdfa2d4, _0x2929cd) {
    const _0x4fe1c7 = String(_0x2929cd || "info");
    const _0x41347e = String(_0xdfa2d4 == null ? "" : _0xdfa2d4);
    _0xe67d5e("banner:" + _0x4fe1c7, _0x41347e);
    if (_0x4fe1c7 === "error") {
      const _0x343d84 = /Cannot enlarge|Out of memory|WebAssembly\.Memory\.grow/i.test(_0x41347e) ? "WASM_OOM_OR_FRAGMENTATION" : /WebGPU|WebGL|device lost|context lost/i.test(_0x41347e) ? "GPU_WEBGPU_DEVICE_LOST" : "WASM_TRAP_OR_CSHARP_ABORT";
      _0x45cd93(_0x343d84, _0x41347e);
    }
  };
  window.ssTrackFatal = _0x45cd93;
  window.addEventListener("pagehide", function () {
    _0x11db0a.endedReason = "pagehide";
    _0x11db0a.endedEpochMs = Date.now();
    _0x1df005();
    _0x44542b();
  });
  window.addEventListener("beforeunload", function () {
    _0x11db0a.endedReason = "beforeunload";
    _0x11db0a.endedEpochMs = Date.now();
    _0x1df005();
  });
  window.addEventListener("pageshow", function () {
    if (_0x11db0a.endedReason) {
      _0x11db0a.endedReason = null;
      _0x11db0a.endedEpochMs = null;
      _0x403761();
      _0x1df005();
    }
  });
  _0x403761();
  _0x1df005();
  function _0x27117d(_0x203fa7, _0x5253f1) {
    const _0x2d7bca = _0x203fa7 || {};
    const _0x4a9e23 = _0x2d7bca.samples || [];
    const _0x4f20f9 = _0x4a9e23.length ? _0x4a9e23[_0x4a9e23.length - 1] : {};
    const _0xbc2c90 = _0x2d7bca.errors || [];
    const _0x418c8c = _0x2d7bca.netErrors || [];
    const _0x5d0cd0 = _0x2d7bca.gpu || {};
    const _0x1bbb7b = _0x2d7bca.memfs || {};
    const _0x2174d1 = _0x2d7bca.fatal || null;
    const _0x5c47f5 = (_0x2174d1 ? _0x2174d1.msg + "\n" : "") + _0xbc2c90.map(function (_0x3eafc4) {
      return _0x3eafc4.msg || "";
    }).join("\n") + "\n" + (_0x1bbb7b.errors || []).join("\n");
    const _0x201b68 = _0x4f20f9.oomLeftPct ?? _0x2d7bca.minOomLeftPct;
    const _0x108b40 = _0x4f20f9.maxSpanMB ?? _0x2d7bca.minMaxSpanMB;
    const _0x4af6b0 = Math.max(_0x2d7bca.peakEstTotalMB || 0, _0x4f20f9.estTot || 0, Math.round(((_0x4f20f9.heap || _0x2d7bca.peakMB || 0) + (_0x1bbb7b.totalMB || 0) + (_0x2d7bca.sceneArchive && _0x2d7bca.sceneArchive.mb || 0)) * 10) / 10);
    const _0x4b6012 = /CrOS/i.test(_0x2d7bca.ua || "");
    const _0x54dfba = _0x2d7bca.deviceMemoryGB;
    const _0x11d405 = _0xbc2c90.filter(function (_0x3a4f01) {
      return _0x3a4f01.kind !== "console:warn";
    });
    if (!_0x5253f1 && !_0x2174d1) {
      if (_0x201b68 != null && _0x201b68 < 15) {
        return {
          code: "ACTIVE_LOW_WASM_HEADROOM",
          confidence: "medium",
          summary: "Session is running, but WASM memory headroom is low (" + _0x201b68 + "% left).",
          tip: "Click ✦ Free Memory in Settings or lower Render Scale to avoid an OOM crash.",
          evidence: ["oomLeft=" + _0x201b68 + "%", "maxSpan=" + (_0x108b40 ?? "?") + "MB", "estTotal=" + _0x4af6b0 + "MB"]
        };
      }
      if (_0x11d405.length > 0 || _0x418c8c.length > 0) {
        return {
          code: "ACTIVE_SESSION_WITH_ERRORS",
          confidence: "medium",
          summary: "Session is running with " + _0x11d405.length + " logged error(s) and " + _0x418c8c.length + " network error(s).",
          tip: "Click Report on GitHub (Auto-Filled) if something broke visually or froze.",
          evidence: ["errors=" + _0x11d405.length, "netErrors=" + _0x418c8c.length, "scene=" + (_0x2d7bca.lastScene || _0x2d7bca.bootPhase || "?")]
        };
      }
      return {
        code: "ACTIVE_SESSION_HEALTHY",
        confidence: "high",
        summary: "Session is active with no crash or fatal errors recorded.",
        tip: "If a previous tab crashed, switch to the Last Crash tab above before reporting.",
        evidence: ["scene=" + (_0x2d7bca.lastScene || _0x2d7bca.bootPhase || "?"), "oomLeft=" + (_0x201b68 ?? "?") + "%", "estTotal=" + _0x4af6b0 + "MB"]
      };
    }
    if (_0x2174d1 && _0x2174d1.kind === "GPU_WEBGPU_DEVICE_LOST" || _0x5d0cd0.deviceLost) {
      const _0x34e376 = _0x5d0cd0.deviceLost || {};
      return {
        code: "GPU_WEBGPU_DEVICE_LOST",
        confidence: "high",
        summary: "WebGPU graphics device was lost (" + (_0x34e376.reason || "unknown") + ")" + (_0x5d0cd0.oomErrorCount ? " after " + _0x5d0cd0.oomErrorCount + " GPU OOM error(s)" : "") + ".",
        tip: "Try lowering Scale to 0.75x or 0.5x in Settings, closing GPU-heavy tabs, or updating Chrome / graphics drivers.",
        evidence: ["backend=" + (_0x5d0cd0.backend || "WebGPU"), "gpu=" + (_0x5d0cd0.description || _0x5d0cd0.device || _0x5d0cd0.renderer || _0x5d0cd0.vendor || "unknown"), "lostReason=" + (_0x34e376.reason || "?"), "gpuErrors=" + (_0x5d0cd0.uncapturedCount || 0)]
      };
    }
    if (_0x2174d1 && _0x2174d1.kind === "GPU_WEBGL_CONTEXT_LOST" || _0x5d0cd0.webglLost && !_0x5d0cd0.webglLost.restored) {
      return {
        code: "GPU_WEBGL_CONTEXT_LOST",
        confidence: "high",
        summary: "WebGL graphics context was lost and could not recover.",
        tip: "Lower Render Scale in Settings, close other GPU tabs, and reload.",
        evidence: ["backend=" + (_0x5d0cd0.backend || "WebGL"), "gpu=" + (_0x5d0cd0.renderer || "unknown")]
      };
    }
    if ((_0x1bbb7b.failed || 0) > 0 || _0x418c8c.length > 0 || /CRC Mismatch|Invalid UnityFS|Failed to load/i.test(_0x5c47f5)) {
      const _0x281eea = _0x418c8c[0];
      return {
        code: "ASSET_OR_NETWORK_FAILURE",
        confidence: "high",
        summary: "Game asset download or integrity check failed" + (_0x281eea ? " (" + _0x281eea.url + " HTTP " + _0x281eea.status + ")" : "") + ".",
        tip: "Open Settings -> click ↻ Refresh Files (or Clear Cache) and retry on a stable connection.",
        evidence: ["memfsFailed=" + (_0x1bbb7b.failed || 0), "netErrors=" + _0x418c8c.length, _0x281eea ? "firstNet=" + _0x281eea.url + " status=" + _0x281eea.status : "bundle/CRC error in log"]
      };
    }
    if (_0x2174d1 && _0x2174d1.kind === "WASM_OOM_OR_FRAGMENTATION" || /Cannot enlarge memory|Out of memory|abort\(OOM\)|WebAssembly\.Memory\.grow/i.test(_0x5c47f5) || _0x201b68 != null && _0x201b68 < 10 || _0x108b40 != null && _0x108b40 < 96) {
      return {
        code: "WASM_OOM_OR_FRAGMENTATION",
        confidence: "high",
        summary: "Hit the 4 GiB WebAssembly linear heap ceiling or fragmentation limit (oomLeft=" + (_0x201b68 ?? "?") + "%, maxSpan=" + (_0x108b40 ?? "?") + " MB).",
        tip: "Click ✦ Free Memory in Settings before major area transitions or lower Render Scale.",
        evidence: ["oomLeft=" + (_0x201b68 ?? "?") + "%", "maxSpan=" + (_0x108b40 ?? "?") + "MB", "wasmPeak=" + (_0x2d7bca.peakMB ?? "?") + "MB"]
      };
    }
    if (_0xbc2c90.some(function (_0x1367f4) {
      return _0x1367f4.kind === "video:error";
    })) {
      return {
        code: "VIDEO_CODEC_ERROR",
        confidence: "high",
        summary: "A cutscene video (.webm) failed to decode or play right before the crash.",
        tip: "Please report this with the auto-filled diagnostics so we can inspect the exact cutscene file.",
        evidence: [_0xbc2c90.find(function (_0x57f54d) {
          return _0x57f54d.kind === "video:error";
        }).msg]
      };
    }
    if (_0x2174d1 || _0xbc2c90.some(function (_0x1892df) {
      return _0x1892df.kind === "window:error" || _0x1892df.kind === "promise:reject" || /RuntimeError:|memory access out of bounds|unreachable|NullReferenceException|Aborted\(/i.test(_0x1892df.msg || "");
    })) {
      const _0xdf8953 = _0x2174d1 && _0x2174d1.msg || _0xbc2c90[_0xbc2c90.length - 1] && _0xbc2c90[_0xbc2c90.length - 1].msg || "fatal engine error";
      return {
        code: "WASM_TRAP_OR_CSHARP_ABORT",
        confidence: "high",
        summary: "Engine or WASM runtime threw a fatal error: " + _0xdf8953.slice(0, 140),
        tip: "Click Report on GitHub (Auto-Filled) — the exact error and room are already captured.",
        evidence: ["error=" + _0xdf8953.slice(0, 160), "scene=" + (_0x2d7bca.lastScene || _0x2d7bca.bootPhase || "?")]
      };
    }
    if (!_0x2d7bca.endedReason && (_0x201b68 == null || _0x201b68 >= 15) && (_0x4af6b0 >= 2000 || _0x54dfba != null && _0x54dfba <= 8 || _0x4b6012 || (_0x2d7bca.frozenCount || 0) > 0)) {
      return {
        code: "SYSTEM_RAM_TAB_KILL",
        confidence: _0x4b6012 || _0x54dfba != null && _0x54dfba <= 4 || _0x4af6b0 >= 2500 ? "high" : "medium",
        summary: "Browser/OS silently killed the tab (Aw, Snap! / OOM killer) with no JS/WASM/GPU error while total estimated process RAM reached ~" + _0x4af6b0 + " MB" + (_0x54dfba ? " on a ~" + _0x54dfba + " GB device" : "") + (_0x4b6012 ? " (ChromeOS)" : "") + ", even though WASM heap still had " + (_0x201b68 ?? "?") + "% left.",
        tip: "Close other tabs/apps, lower Scale to 0.75x or 0.5x in Settings, and click ✦ Free Memory before major boss exits or area transitions.",
        evidence: ["estTotal=" + _0x4af6b0 + "MB (WASM=" + (_0x4f20f9.heap ?? _0x2d7bca.peakMB ?? "?") + " + MEMFS=" + (_0x1bbb7b.totalMB ?? "?") + " + Data=" + ((_0x2d7bca.sceneArchive && _0x2d7bca.sceneArchive.mb) ?? "?") + ")", "wasmOomLeft=" + (_0x201b68 ?? "?") + "%", "devMem=" + (_0x54dfba ?? "?") + "GB", "os=" + (_0x2d7bca.osLabel || _0x540b98(_0x2d7bca.ua)), "frozen=" + (_0x2d7bca.frozenCount || 0)]
      };
    }
    if ((_0x2d7bca.maxForegroundStallMs || 0) >= 8000) {
      return {
        code: "MAIN_THREAD_FREEZE",
        confidence: "medium",
        summary: "Main thread froze for " + _0x2d7bca.maxForegroundStallMs + "ms before the session ended.",
        tip: "Click Report on GitHub (Auto-Filled) and mention what triggered the freeze.",
        evidence: ["maxStallMs=" + _0x2d7bca.maxForegroundStallMs, "scene=" + (_0x2d7bca.lastScene || _0x2d7bca.bootPhase || "?")]
      };
    }
    return {
      code: "UNCLEAN_HARD_CRASH_UNKNOWN",
      confidence: "low",
      summary: "Tab ended abruptly without a clean unload or JS/GPU error (possible browser crash, tab discard, or force-close).",
      tip: "Click Report on GitHub (Auto-Filled) and add what happened right before it closed.",
      evidence: ["scene=" + (_0x2d7bca.lastScene || _0x2d7bca.bootPhase || "?"), "estTotal=" + _0x4af6b0 + "MB", "oomLeft=" + (_0x201b68 ?? "?") + "%"]
    };
  }
  function _0x56a19e(_0x4b1ab3) {
    if (!_0x4b1ab3) {
      return "unknown";
    }
    const _0x27995f = [_0x4b1ab3.backend || "unknown"];
    const _0x13430e = _0x4b1ab3.description || _0x4b1ab3.renderer || _0x4b1ab3.device || _0x4b1ab3.vendor;
    if (_0x13430e) {
      _0x27995f.push(_0x13430e);
    }
    if (_0x4b1ab3.architecture && (!_0x13430e || _0x13430e.indexOf(_0x4b1ab3.architecture) === -1)) {
      _0x27995f.push(_0x4b1ab3.architecture);
    }
    if (_0x4b1ab3.isFallback) {
      _0x27995f.push("(SW fallback)");
    }
    if (_0x4b1ab3.maxBufferMB) {
      _0x27995f.push("maxBuf=" + _0x4b1ab3.maxBufferMB + "MB");
    }
    return _0x27995f.join(" | ");
  }
  function _0x5e20a3(_0xdf17ff) {
    if (!_0xdf17ff) {
      return "";
    }
    if (_0xdf17ff.prevScene && _0xdf17ff.lastScene && _0xdf17ff.prevScene !== _0xdf17ff.lastScene) {
      return _0xdf17ff.prevScene + " -> " + _0xdf17ff.lastScene;
    }
    return _0xdf17ff.lastScene || _0xdf17ff.bootPhase || "";
  }
  function _0x29d59f(_0x57a214, _0x55c97d) {
    _0x57a214 = _0x57a214 || _0x11db0a;
    if (typeof _0x55c97d === "boolean") {
      _0x55c97d = {
        isCrash: _0x55c97d
      };
    }
    const _0x4e38e5 = Boolean(_0x55c97d && _0x55c97d.compact);
    const _0x30488f = _0x55c97d && typeof _0x55c97d.isCrash === "boolean" ? _0x55c97d.isCrash : Boolean(!_0x57a214.endedReason && _0x57a214 !== _0x11db0a || _0x57a214.fatal);
    const _0x44a7b7 = _0x27117d(_0x57a214, _0x30488f);
    const _0x2b3e2e = _0x57a214.samples || [];
    const _0x3d798c = _0x2b3e2e.length ? _0x2b3e2e[_0x2b3e2e.length - 1] : {};
    const _0x146186 = _0x57a214.saveEvents || [];
    const _0x11aea0 = _0x57a214.errors || [];
    const _0x1a9dc3 = _0x57a214.netErrors || [];
    const _0x5aff80 = _0x57a214.sceneTrail || [];
    const _0x226274 = _0x57a214.memfs || {};
    const _0x2488a5 = _0x57a214.sceneArchive || {};
    const _0x1b8891 = _0x57a214.build || {};
    const _0x4ec120 = _0x57a214.gpu || {};
    const _0xd4284e = Math.round(Math.max(_0x3d798c.jsUsed || 0, (_0x226274.totalMB || 0) + (_0x2488a5.mb || 0)) * 10) / 10;
    const _0x5edca4 = _0x3d798c.estTot || Math.round(((_0x3d798c.heap || _0x57a214.peakMB || 0) + _0xd4284e) * 10) / 10;
    const _0x550e23 = _0x3d798c.freeMB != null ? Math.max(0, Math.round((4080 - _0x3d798c.freeMB) * 10) / 10) : null;
    const _0x44f1fc = _0x550e23 != null ? Math.round((_0x550e23 + _0xd4284e) * 10) / 10 : _0x5edca4;
    const _0x156f62 = [];
    _0x156f62.push("=== SILKSONG DIAGNOSTIC & CRASH REPORT (" + (_0x57a214.version || "legacy") + ") ===");
    _0x156f62.push("VERDICT : " + _0x44a7b7.code + " (" + _0x44a7b7.confidence + " confidence)");
    _0x156f62.push("WHY     : " + _0x44a7b7.summary);
    _0x156f62.push("SCENE   : " + (_0x5e20a3(_0x57a214) || "unknown") + "  (gameState=" + (_0x57a214.gameState ?? "?") + ", inMenu=" + (_0x57a214.inMenu ?? "?") + ", profile=" + (_0x57a214.profileId ?? "?") + ", boot=" + (_0x57a214.bootPhase || "?") + ")");
    _0x156f62.push("BUILD   : boot=" + (_0x1b8891.bootstrap || "?") + " content=" + (_0x1b8891.content || "?") + " | host=" + (_0x57a214.origin || "?") + (_0x57a214.isIframe ? " (iframe)" : "") + " | assets=" + (_0x1b8891.assetTier || "?") + (_0x1b8891.assetFailovers ? " (fb=" + _0x1b8891.assetFailovers + (_0x1b8891.assetFailReason ? ":" + _0x1b8891.assetFailReason : "") + ")" : "") + " | offline=" + (_0x1b8891.offlineMode || "?") + " (" + (_0x1b8891.cached ?? "?") + "/" + (_0x1b8891.total ?? "?") + ", sw=" + (_0x1b8891.sw ?? "?") + ")" + (_0x1b8891.storageCaps ? " | " + _0x1b8891.storageCaps : ""));
    _0x156f62.push("GPU     : " + _0x56a19e(_0x4ec120) + (_0x1b8891.gfxReason ? " | why=" + _0x1b8891.gfxReason : "") + (typeof _0x1b8891.s3tc === "boolean" ? " | s3tc=" + (_0x1b8891.s3tc ? "yes" : "no") : "") + (_0x4ec120.deviceLost ? " | LOST(" + _0x4ec120.deviceLost.reason + ")" : "") + (_0x4ec120.webglLost ? " | GL_LOST" : "") + (_0x4ec120.uncapturedCount ? " | gpuErrs=" + _0x4ec120.uncapturedCount + (_0x4ec120.oomErrorCount ? " (oom=" + _0x4ec120.oomErrorCount + ")" : "") : ""));
    _0x156f62.push("DEVICE  : " + (_0x57a214.osLabel || _0x540b98(_0x57a214.ua)) + " | devMem=" + (_0x57a214.deviceMemoryGB ?? "?") + "GB | cores=" + (_0x57a214.cores ?? "?") + " | screen=" + (_0x57a214.screen || "?") + " dpr=" + (_0x57a214.nativeDpr ?? "?") + " scale=" + (_0x57a214.renderScale ?? "?") + "x canvas=" + (_0x57a214.canvasSize || "?"));
    _0x156f62.push("RAM     : estChrome=~" + _0x5edca4 + "MB (peak " + (_0x57a214.peakEstTotalMB || _0x5edca4) + "MB) | WASM sbrk=" + (_0x3d798c.sbrk ?? "?") + "MB / commit=" + (_0x3d798c.heap ?? _0x57a214.peakMB ?? "?") + "MB [oomLeft=" + (_0x3d798c.oomLeftPct ?? "?") + "% (" + (_0x3d798c.bn || "WASM") + ", min " + (_0x57a214.minOomLeftPct ?? "?") + "%), free=" + (_0x3d798c.freeMB ?? "?") + "MB, maxSpan=" + (_0x3d798c.maxSpanMB ?? "?") + "MB] | Cache=" + (_0x226274.totalMB ?? 0) + "MB (paged=" + (_0x226274.pagedCacheMB ?? 0) + "MB, disk=" + (_0x226274.diskBackedMB ?? 0) + "MB, bundles=" + (_0x226274.bundles ?? 0) + ") | AudioPCM=" + (_0x3d798c.audioMB ?? "?") + "MB | GpuTex=" + (_0x4ec120.liveTexMB ?? _0x3d798c.gpuTexMB ?? "?") + "MB (peak " + (_0x4ec120.peakTexMB ?? "?") + "MB) | JS=" + (_0x3d798c.jsUsed ?? "?") + "/" + (_0x3d798c.jsLimit ?? "?") + "MB | fps=" + (_0x3d798c.fps ?? "?"));
    _0x156f62.push("SESSION : id=" + _0x57a214.sessionId + " | started=" + _0x57a214.startedAtIso + " | ended=" + (_0x57a214.endedReason || (_0x30488f ? "HARD TAB KILL (no clean unload)" : "ACTIVE (running)")) + " | vis=" + (_0x57a214.visibility || "?") + " | freezes=" + (_0x57a214.frozenCount || 0) + " | maxStall=" + (_0x57a214.maxForegroundStallMs || 0) + "ms");
    if (_0x57a214.fatal) {
      _0x156f62.push("FATAL   : +" + _0x57a214.fatal.t + "ms [" + _0x57a214.fatal.kind + "] @" + (_0x57a214.fatal.scene || "?") + " " + _0x57a214.fatal.msg);
    }
    if (_0x57a214.lastFetch) {
      _0x156f62.push("LAST_IO : +" + _0x57a214.lastFetch.t + "ms " + _0x57a214.lastFetch.url + " -> " + _0x57a214.lastFetch.status + (_0x226274.inFlight && _0x226274.inFlight.length ? " | inFlight=[" + _0x226274.inFlight.join(", ") + "]" : ""));
    }
    if (_0x5aff80.length) {
      _0x156f62.push("");
      _0x156f62.push("SCENE TRAIL (last " + Math.min(_0x5aff80.length, _0x4e38e5 ? 10 : 30) + "):");
      _0x5aff80.slice(_0x4e38e5 ? -10 : -30).forEach(function (_0x531a8e) {
        _0x156f62.push("  +" + _0x531a8e.t + "ms  " + _0x531a8e.scene + " (gs=" + _0x531a8e.gs + ", wasm=" + _0x531a8e.wasmMB + "MB, memfs=" + _0x531a8e.memfsMB + "MB, oom=" + (_0x531a8e.oomPct ?? "?") + "%)");
      });
    }
    if (_0x11aea0.length || _0x226274.errors && _0x226274.errors.length) {
      _0x156f62.push("");
      const _0x43185f = _0x11aea0.slice(_0x4e38e5 ? -10 : -40);
      _0x156f62.push("ERRORS & WARNINGS (" + _0x11aea0.length + " total" + (_0x4e38e5 && _0x11aea0.length > 10 ? ", last 10" : "") + "):");
      _0x43185f.forEach(function (_0x4cb731) {
        _0x156f62.push("  +" + _0x4cb731.t + "ms [" + _0x4cb731.kind + "]" + (_0x4cb731.count > 1 ? " x" + _0x4cb731.count : "") + " @" + (_0x4cb731.scene || "?") + " " + _0x4cb731.msg + (_0x4cb731.stack && !_0x4e38e5 ? "\n    stack: " + _0x4cb731.stack : ""));
      });
      (_0x226274.errors || []).forEach(function (_0x56915d) {
        _0x156f62.push("  [memfs] " + _0x56915d);
      });
    }
    if (_0x1a9dc3.length) {
      _0x156f62.push("");
      _0x156f62.push("FAILED FETCHES (" + _0x1a9dc3.length + "):");
      _0x1a9dc3.slice(_0x4e38e5 ? -6 : -25).forEach(function (_0x4896f3) {
        _0x156f62.push("  +" + _0x4896f3.t + "ms HTTP " + _0x4896f3.status + " " + _0x4896f3.url + " (" + _0x4896f3.ms + "ms)" + (_0x4896f3.err ? " " + _0x4896f3.err : ""));
      });
    }
    if (_0x146186.length) {
      _0x156f62.push("");
      _0x156f62.push("SAVE FLUSHES (" + _0x146186.length + "):");
      _0x146186.slice(_0x4e38e5 ? -4 : -16).forEach(function (_0xb1256d) {
        _0x156f62.push("  +" + _0xb1256d.t + "ms " + (_0xb1256d.scene || "?") + " " + _0xb1256d.heapBefore + "->" + _0xb1256d.heapPeak + "MB (+" + _0xb1256d.delta + "MB)" + (_0xb1256d.over4080 ? " *4080*" : ""));
      });
    }
    _0x156f62.push("");
    const _0x44d274 = _0x4e38e5 ? 6 : 20;
    _0x156f62.push("TAIL (last " + Math.min(_0x2b3e2e.length, _0x44d274) + " 1Hz: ms | scene | estTot | wasm | memfs | oom% | maxSpan | js | fps):");
    _0x2b3e2e.slice(-_0x44d274).forEach(function (_0x3f0ce3) {
      _0x156f62.push("  " + _0x3f0ce3.t + " | " + (_0x3f0ce3.scene || "-") + " | " + (_0x3f0ce3.estTot ?? "?") + " | " + _0x3f0ce3.heap + " | " + (_0x3f0ce3.memfs ?? "?") + " | " + (_0x3f0ce3.oomLeftPct ?? "?") + "% | " + (_0x3f0ce3.maxSpanMB ?? "?") + " | " + (_0x3f0ce3.jsUsed ?? "?") + " | " + _0x3f0ce3.fps);
    });
    if (!_0x4e38e5) {
      _0x156f62.push("");
      _0x156f62.push("USER AGENT: " + _0x57a214.ua);
      if ((_0x57a214.events || []).length) {
        _0x156f62.push("");
        _0x156f62.push("EVENTS (" + _0x57a214.events.length + "):");
        _0x57a214.events.slice(-60).forEach(function (_0x23b7ce) {
          _0x156f62.push("  +" + _0x23b7ce.t + "ms [" + _0x23b7ce.kind + "]" + (_0x23b7ce.count > 1 ? " x" + _0x23b7ce.count : "") + " " + _0x23b7ce.msg);
        });
      }
      if ((_0x57a214.hires || []).length) {
        _0x156f62.push("");
        _0x156f62.push("HI-RES TAIL (last 40 frames, ms / wasmMB):");
        _0x57a214.hires.slice(-40).forEach(function (_0xb91c6f) {
          _0x156f62.push("  " + _0xb91c6f.t + "  " + _0xb91c6f.heap);
        });
      }
    }
    let _0x3c5427 = _0x156f62.join("\n");
    if (_0x4e38e5 && _0x55c97d && _0x55c97d.maxChars && _0x3c5427.length > _0x55c97d.maxChars) {
      _0x3c5427 = _0x3c5427.slice(0, _0x55c97d.maxChars - 22) + "\n...[trimmed for URL]";
    }
    return _0x3c5427;
  }
  function _0x28ccce(_0xb54387, _0x18c8e8) {
    let _0x456067 = _0xb54387;
    let _0x4a97fe = _0x18c8e8;
    if (!_0x456067) {
      if (_0x11db0a.fatal) {
        _0x456067 = _0x11db0a;
        _0x4a97fe = true;
      } else if (_0x31b991 && _0x31b991.endedEpochMs && Date.now() - _0x31b991.endedEpochMs <= _0x44a0dd) {
        _0x456067 = _0x31b991;
        _0x4a97fe = true;
      } else {
        _0x456067 = _0x11db0a;
        _0x4a97fe = false;
      }
    }
    if (typeof _0x4a97fe !== "boolean") {
      _0x4a97fe = Boolean(_0x456067 !== _0x11db0a || _0x456067.fatal);
    }
    const _0x35d71d = _0x27117d(_0x456067, _0x4a97fe);
    const _0x21d9d5 = _0x5e20a3(_0x456067);
    const _0x7847ff = _0x456067.gpu || {};
    const _0x117dae = _0x7847ff.description || _0x7847ff.renderer || _0x7847ff.device || _0x7847ff.vendor || "Unknown GPU";
    const _0x2fcd51 = (_0x456067.osLabel || _0x540b98(_0x456067.ua)) + " · " + _0x117dae + (_0x456067.deviceMemoryGB ? " · ~" + _0x456067.deviceMemoryGB + " GB deviceMemory" : "") + (_0x456067.cores ? " · " + _0x456067.cores + " cores" : "") + (_0x456067.renderScale ? " · Scale " + _0x456067.renderScale + "x" : "");
    const _0x4902f3 = {
      template: "bug_report.yml",
      title: _0x4a97fe ? "[Bug]: Crash in " + (_0x21d9d5 || "game") + " (" + _0x35d71d.code + ")" : "[Bug]: " + (_0x21d9d5 ? "Issue in " + _0x21d9d5 : ""),
      location: _0x21d9d5 || "",
      renderer: _0x154478(_0x456067.ua, _0x7847ff.backend),
      system: _0x2fcd51
    };
    if (_0x4a97fe) {
      _0x4902f3.category = "Crash / Freeze / Out of Memory (OOM)";
    }
    for (let _0x2bc8aa = 3400; _0x2bc8aa >= 900; _0x2bc8aa -= 500) {
      const _0x1b8acc = new URLSearchParams(_0x4902f3);
      _0x1b8acc.set("diagnostics", _0x29d59f(_0x456067, {
        compact: true,
        isCrash: _0x4a97fe,
        maxChars: _0x2bc8aa
      }));
      const _0xc35357 = _0x3dc395 + "?" + _0x1b8acc.toString();
      if (_0xc35357.length <= _0x1a330e || _0x2bc8aa === 900) {
        return _0xc35357;
      }
    }
    return _0x14f801;
  }
  function _0x11091c(_0x37e382, _0x1a2166) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(_0x37e382).then(function () {
        if (_0x1a2166) {
          _0x1a2166();
        }
      }).catch(function () {
        _0x128d89(_0x37e382, _0x1a2166);
      });
    } else {
      _0x128d89(_0x37e382, _0x1a2166);
    }
  }
  function _0x128d89(_0xe12609, _0xb4a9ba) {
    try {
      const _0xd7d30c = document.createElement("textarea");
      _0xd7d30c.value = _0xe12609;
      _0xd7d30c.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
      (document.body || document.documentElement).appendChild(_0xd7d30c);
      _0xd7d30c.focus();
      _0xd7d30c.select();
      document.execCommand("copy");
      _0xd7d30c.remove();
      if (_0xb4a9ba) {
        _0xb4a9ba();
      }
    } catch (_0x5ddc3e) {}
  }
  function _0x7f50d3(_0x5e2ac6, _0xc240da, _0x2fd341) {
    const _0x263d88 = new Blob([_0x5e2ac6], {
      type: _0x2fd341
    });
    const _0x441000 = document.createElement("a");
    const _0x408ac8 = URL.createObjectURL(_0x263d88);
    try {
      _0x441000.href = _0x408ac8;
      _0x441000.download = _0xc240da;
      (document.body || document.documentElement).appendChild(_0x441000);
      _0x441000.click();
    } finally {
      _0x441000.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x408ac8);
        } catch (_0xc9b9a2) {}
      }, 60000);
    }
  }
  function _0x56e5fd(_0x1d21aa, _0x44af43) {
    const _0x32cf0b = document.getElementById("ss-crashtrack-modal");
    if (_0x32cf0b) {
      _0x32cf0b.remove();
    }
    let _0x14d770 = _0x1d21aa;
    let _0xd9aeea = !_0x44af43 || Boolean(_0x1d21aa && _0x1d21aa.fatal);
    const _0x1a6d83 = document.createElement("div");
    _0x1a6d83.id = "ss-crashtrack-modal";
    _0x1a6d83.style.cssText = "position:fixed;inset:0;z-index:100002;background:rgba(11,13,17,0.96);color:#e6edf3;font:12px/1.48 ui-monospace,'Cascadia Code',Consolas,monospace;padding:16px;overflow:auto;";
    const _0x53ff3e = document.createElement("div");
    _0x53ff3e.style.cssText = "position:sticky;top:0;display:flex;flex-wrap:wrap;align-items:center;gap:8px;background:#13171e;padding:10px 14px;margin:-16px -16px 14px;border-bottom:1px solid #262e3a;";
    const _0x2c6bb0 = document.createElement("b");
    _0x2c6bb0.style.cssText = "font:600 12px/1.2 ui-monospace,'Cascadia Code',Consolas,monospace;letter-spacing:0.08em;text-transform:uppercase;";
    const _0x5c2c4a = document.createElement("span");
    _0x5c2c4a.style.cssText = "color:#8b949e;font-size:11.5px;margin-right:auto;";
    const _0x5132d5 = "padding:6px 10px;cursor:pointer;border-radius:6px;font:11.5px/1.2 ui-monospace,Consolas,monospace;background:#151a22;color:#e6edf3;border:1px solid #262e3a;";
    const _0x3591e6 = document.createElement("div");
    _0x3591e6.style.cssText = "display:inline-flex;gap:4px;";
    const _0x1db6bc = document.createElement("button");
    _0x1db6bc.type = "button";
    _0x1db6bc.textContent = "Current Session";
    const _0x444b3b = document.createElement("button");
    _0x444b3b.type = "button";
    _0x444b3b.textContent = "Last Crash";
    const _0x6ee3ae = document.createElement("a");
    _0x6ee3ae.target = "_blank";
    _0x6ee3ae.rel = "noopener noreferrer";
    _0x6ee3ae.textContent = "Report on GitHub (Auto-Filled)";
    const _0x43a000 = document.createElement("button");
    _0x43a000.type = "button";
    _0x43a000.textContent = "Switch to WebGL 2.0 & Reload";
    _0x43a000.style.cssText = _0x5132d5 + "display:none;border-color:rgba(88,213,201,0.55);background:rgba(88,213,201,0.14);color:#7cebe0;font-weight:600;";
    _0x43a000.onclick = function () {
      try {
        localStorage.setItem("ss_gfx_backend", "webgl2");
        localStorage.removeItem("ss_webgpu_fallback");
        sessionStorage.removeItem("ss_webgl2_autoreload");
        localStorage.removeItem(_0x576c22);
      } catch (_0x36303c) {}
      try {
        window.location.reload();
      } catch (_0x554096) {}
    };
    const _0x392fe0 = document.createElement("button");
    _0x392fe0.type = "button";
    _0x392fe0.textContent = "Copy Report";
    _0x392fe0.style.cssText = _0x5132d5 + "border-color:rgba(88,213,201,0.45);color:#58d5c9;";
    const _0xb945dd = document.createElement("button");
    _0xb945dd.type = "button";
    _0xb945dd.textContent = "Download .txt";
    _0xb945dd.style.cssText = _0x5132d5;
    const _0x26c603 = document.createElement("button");
    _0x26c603.type = "button";
    _0x26c603.textContent = "Download .json";
    _0x26c603.style.cssText = _0x5132d5;
    const _0x309a54 = document.createElement("button");
    _0x309a54.type = "button";
    _0x309a54.textContent = "Close";
    _0x309a54.style.cssText = _0x5132d5;
    const _0x1f4733 = document.createElement("div");
    _0x1f4733.style.cssText = "margin:0 0 12px;padding:10px 12px;border-radius:6px;font-size:12px;";
    const _0xc31ffd = document.createElement("pre");
    _0xc31ffd.style.cssText = "white-space:pre-wrap;word-break:break-word;color:#9aa7b8;background:#0f131a;border:1px solid #262e3a;border-radius:6px;padding:12px;margin:0;";
    function _0x666621() {
      const _0x556afc = _0x27117d(_0x14d770, _0xd9aeea);
      const _0x46dc19 = _0x29d59f(_0x14d770, {
        compact: false,
        isCrash: _0xd9aeea
      });
      const _0x25d29d = _0x28ccce(_0x14d770, _0xd9aeea);
      _0x2c6bb0.textContent = _0xd9aeea ? "SESSION CRASH REPORT" : "DIAGNOSTICS";
      _0x2c6bb0.style.color = _0xd9aeea ? "#f85149" : "#58d5c9";
      _0x5c2c4a.textContent = _0x556afc.code + " · WASM peak " + (_0x14d770.peakMB ?? "?") + " MB · estTotal " + (_0x14d770.peakEstTotalMB ?? _0x14d770.peakMB ?? "?") + " MB";
      _0x6ee3ae.href = _0x25d29d;
      _0x6ee3ae.style.cssText = _0x5132d5 + "text-decoration:none;display:inline-flex;align-items:center;font-weight:600;" + (_0xd9aeea ? "border-color:rgba(248,81,73,0.65);background:rgba(248,81,73,0.18);color:#ffa198;" : "border-color:rgba(88,213,201,0.55);background:rgba(88,213,201,0.14);color:#7cebe0;");
      _0x6ee3ae.onclick = function () {
        _0x11091c(_0x46dc19);
      };
      _0x392fe0.onclick = function () {
        _0x11091c(_0x46dc19, function () {
          _0x392fe0.textContent = "Copied!";
          setTimeout(function () {
            _0x392fe0.textContent = "Copy Report";
          }, 2000);
        });
      };
      _0xb945dd.onclick = function () {
        _0x7f50d3(_0x46dc19, "silksong-diag-" + _0x14d770.sessionId + ".txt", "text/plain");
      };
      _0x26c603.onclick = function () {
        _0x7f50d3(JSON.stringify(_0x14d770, null, 1), "silksong-diag-" + _0x14d770.sessionId + ".json", "application/json");
      };
      const _0x495fff = _0xd9aeea || _0x556afc.code !== "ACTIVE_SESSION_HEALTHY";
      _0x1f4733.style.background = _0xd9aeea ? "rgba(248,81,73,0.12)" : _0x495fff ? "rgba(216,169,100,0.12)" : "rgba(88,213,201,0.08)";
      _0x1f4733.style.border = "1px solid " + (_0xd9aeea ? "rgba(248,81,73,0.45)" : _0x495fff ? "rgba(216,169,100,0.45)" : "rgba(88,213,201,0.35)");
      _0x1f4733.innerHTML = "";
      const _0x2ec247 = document.createElement("div");
      _0x2ec247.style.cssText = "font-weight:600;margin-bottom:4px;color:" + (_0xd9aeea ? "#ffa198" : "#e6edf3") + ";";
      _0x2ec247.textContent = (_0xd9aeea ? "Likely Cause: " : "Status: ") + _0x556afc.code + " — " + _0x556afc.summary;
      const _0x5130bb = document.createElement("div");
      _0x5130bb.style.cssText = "color:#c9d1d9;";
      _0x5130bb.textContent = "Tip: " + _0x556afc.tip + " (Clicking 'Report on GitHub (Auto-Filled)' pre-fills your room, GPU, memory breakdown, and error log automatically.)";
      _0x1f4733.appendChild(_0x2ec247);
      _0x1f4733.appendChild(_0x5130bb);
      if (_0x31b991 && _0x31b991.sessionId !== _0x11db0a.sessionId) {
        _0x3591e6.style.display = "inline-flex";
        _0x1db6bc.style.cssText = _0x5132d5 + (_0x14d770 === _0x11db0a ? "border-color:#58d5c9;color:#58d5c9;" : "opacity:0.7;");
        _0x444b3b.style.cssText = _0x5132d5 + (_0x14d770 === _0x31b991 ? "border-color:#f85149;color:#ffa198;" : "opacity:0.7;");
      } else {
        _0x3591e6.style.display = "none";
      }
      const _0x50f4e1 = _0x556afc.code === "GPU_WEBGPU_DEVICE_LOST" || _0xd9aeea && _0x14d770.gpu && _0x14d770.gpu.backend === "WebGPU";
      _0x43a000.style.display = _0x50f4e1 ? "inline-flex" : "none";
      _0xc31ffd.textContent = _0x46dc19;
    }
    _0x1db6bc.onclick = function () {
      _0x14d770 = _0x11db0a;
      _0xd9aeea = Boolean(_0x11db0a.fatal);
      _0x666621();
    };
    _0x444b3b.onclick = function () {
      if (!_0x31b991) {
        return;
      }
      _0x14d770 = _0x31b991;
      _0xd9aeea = true;
      _0x666621();
    };
    function _0x59020b(_0x5b3412) {
      if (_0x5b3412.key === "Escape") {
        _0x425d53();
      }
    }
    function _0x425d53() {
      document.removeEventListener("keydown", _0x59020b, true);
      _0x1a6d83.remove();
    }
    _0x309a54.onclick = _0x425d53;
    document.addEventListener("keydown", _0x59020b, true);
    _0x3591e6.appendChild(_0x1db6bc);
    _0x3591e6.appendChild(_0x444b3b);
    _0x53ff3e.appendChild(_0x2c6bb0);
    _0x53ff3e.appendChild(_0x5c2c4a);
    _0x53ff3e.appendChild(_0x3591e6);
    _0x53ff3e.appendChild(_0x43a000);
    _0x53ff3e.appendChild(_0x6ee3ae);
    _0x53ff3e.appendChild(_0x392fe0);
    _0x53ff3e.appendChild(_0xb945dd);
    _0x53ff3e.appendChild(_0x26c603);
    _0x53ff3e.appendChild(_0x309a54);
    _0x1a6d83.appendChild(_0x53ff3e);
    _0x1a6d83.appendChild(_0x1f4733);
    _0x1a6d83.appendChild(_0xc31ffd);
    (document.body || document.documentElement).appendChild(_0x1a6d83);
    _0x666621();
  }
  async function _0x1ba288(_0x4c6bbd) {
    if (_0x4c6bbd.ownerTracked && _0x76826 && !_0x4c6bbd.fatal) {
      try {
        const {
          held: _0x2685eb
        } = await _0x76826.query();
        if (_0x2685eb.some(function (_0x2ce9f0) {
          return _0x2ce9f0.name === _0x518d2c + _0x4c6bbd.sessionId;
        })) {
          return;
        }
      } catch (_0x419aec) {}
    }
    if (!_0x4c6bbd.endedEpochMs) {
      _0x4c6bbd.endedEpochMs = Date.now();
    }
    _0x31b991 = _0x4c6bbd;
    _0x2d84b2(_0x1bd970, _0x4c6bbd);
    if (document.body) {
      _0x56e5fd(_0x4c6bbd, false);
    } else {
      document.addEventListener("DOMContentLoaded", function () {
        _0x56e5fd(_0x4c6bbd, false);
      }, {
        once: true
      });
    }
    console.warn("[crashtrack] previous session crashed; verdict=" + _0x27117d(_0x4c6bbd, true).code + " peak=" + _0x4c6bbd.peakMB + "MB");
  }
  if (_0x55010a) {
    _0x1ba288(_0x55010a);
  }
  window.__ssOomMetrics = {
    sample: _0x37d7d3,
    latest: function () {
      return _0x117da5 || _0x37d7d3(false);
    },
    subscribe: function (_0x1ffd0c) {
      if (typeof _0x1ffd0c !== "function") {
        return function () {};
      }
      _0x3c96db.add(_0x1ffd0c);
      return function () {
        _0x3c96db.delete(_0x1ffd0c);
      };
    }
  };
  window.ssGetOomMetrics = _0x37d7d3;
  window.ssClassifyCrash = _0x27117d;
  window.ssBuildReport = _0x29d59f;
  window.ssBuildIssueUrl = _0x28ccce;
  window.ssGetLastCrash = function () {
    return _0x31b991;
  };
  window.ssDownloadReport = function () {
    try {
      _0x37d7d3(false);
      _0x546940();
    } catch (_0x4c3a5f) {}
    _0x56e5fd(_0x11db0a, true);
  };
  window.ssClearCrashLog = function () {
    _0x31b991 = null;
    try {
      localStorage.removeItem(_0x576c22);
    } catch (_0x184f64) {}
    try {
      localStorage.removeItem(_0x1bd970);
    } catch (_0x139b6c) {}
    console.log("[crashtrack] cleared");
  };
  console.log("[crashtrack] " + _0x2ef130 + " armed. heapMax=" + _0x3b9ecf(_0x179f55) + "MB. ssGetOomMetrics() / ssDownloadReport() / ssBuildIssueUrl() / ssClearCrashLog().");
})();
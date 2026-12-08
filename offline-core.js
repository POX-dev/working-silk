(function () {
  var _0x24ddc7 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x33bb27 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x24ddc7 || _0x33bb27.indexOf(_0x24ddc7) === -1) {}
})();
(function () {
  'use strict';

  const _0x265e7b = "X-SS-Offline-Bytes";
  const _0x136fd6 = "X-SS-Offline-Manifest-SHA256";
  const _0xcdb401 = "X-SS-Offline-Verified";
  const _0x4077f9 = "sha256-v1";
  const _0x5c3b06 = "https://objectstorage.uk-london-1.oraclecloud.com/n/lrrntbkpcfy3/b/silksong-assets/o/StreamingAssets";
  const _0x25cd65 = 3;
  const _0x259580 = /^aa\/(settings\.json|catalog\.bin|catalog\.hash)$/i;
  const _0x3c8eee = /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i;
  const _0x4689bb = 37748736;
  const _0x554392 = new Set([403, 407, 408, 425, 429, 451, 500, 502, 503, 504]);
  const _0x137750 = new Set([403, 407, 451]);
  const _0x23da9c = /\.(?:json|bin|hash|bundle|webm|unityweb|wasm|data|mp4|ogg|wav)$/i;
  function _0x499656(_0x10da06) {
    let _0x325d3e = _0x10da06;
    for (let _0x3d0449 = 0; _0x325d3e.includes("%"); _0x3d0449++) {
      if (_0x3d0449 === 8 || /%(?:2f|5c)/i.test(_0x325d3e)) {
        throw new TypeError("Unsafe encoded path");
      }
      _0x325d3e = decodeURIComponent(_0x325d3e);
    }
    return _0x325d3e;
  }
  function _0x1a3837(_0x1d7b3b) {
    if (typeof _0x1d7b3b !== "string" || !_0x1d7b3b || _0x1d7b3b.trim() !== _0x1d7b3b) {
      throw new TypeError("Expected a nonempty clean URL or path");
    }
    const _0x2de760 = _0x499656(_0x1d7b3b);
    if (/[?#\\\u0000-\u0020\u007f-\u009f]/.test(_0x2de760) || _0x2de760.split("/").includes("..")) {
      throw new TypeError("Queries, fragments, traversal, and unsafe characters are forbidden");
    }
    return _0x2de760;
  }
  function _0x1aa9d8(_0x5d87ea) {
    const _0x2d6e5f = ["localhost", "127.0.0.1", "[::1]"].includes(_0x5d87ea.hostname);
    if (_0x5d87ea.username || _0x5d87ea.password || _0x5d87ea.protocol !== "https:" && (_0x5d87ea.protocol !== "http:" || !_0x2d6e5f)) {
      throw new TypeError("Only HTTPS or localhost HTTP URLs without credentials are allowed");
    }
  }
  function _0x29dac0(_0x399e37) {
    const _0x3d9dba = _0x499656(_0x399e37);
    if (/[\\\u0000-\u001f\u007f-\u009f]/.test(_0x3d9dba) || _0x3d9dba.split("/").includes("..")) {
      throw new TypeError("Unsafe page pathname");
    }
  }
  function _0x855df5(_0x45fac0) {
    const _0x45af91 = new URL(_0x45fac0);
    _0x1aa9d8(_0x45af91);
    _0x45af91.search = "";
    _0x45af91.hash = "";
    _0x29dac0(_0x45af91.pathname);
    _0x29dac0(String(_0x45fac0).split(/[?#]/, 1)[0]);
    return new URL(".", _0x45af91);
  }
  function _0x552201(_0x5cb9bd, _0x6e1b7f, _0x539ed4 = false) {
    const _0x144129 = _0x1a3837(_0x5cb9bd);
    const _0x157607 = /^https?:\/\//i.test(_0x144129);
    if (_0x144129.startsWith("/") || _0x539ed4 && _0x157607 || !_0x157607 && _0x144129.includes(":")) {
      throw new TypeError("Expected a relative runtime path or explicit approved URL");
    }
    const _0x2b361e = new URL(_0x144129, _0x6e1b7f);
    _0x1aa9d8(_0x2b361e);
    if (!_0x157607 && (_0x2b361e.origin !== _0x6e1b7f.origin || !_0x2b361e.pathname.startsWith(_0x6e1b7f.pathname))) {
      throw new TypeError("Relative asset escapes the base directory");
    }
    return _0x2b361e.href;
  }
  function _0x267089(_0x4a9c7f, _0x432af5) {
    const _0x28e5a2 = _0x855df5(_0x432af5);
    if (!Array.isArray(_0x4a9c7f)) {
      throw new TypeError("Manifest entries must be an array");
    }
    const _0x33f3c6 = new Set();
    const _0x22f1b5 = new Set();
    let _0x24c4b4 = 0;
    const _0x361477 = _0x4a9c7f.map(_0x3b9f9c => {
      if (!_0x3b9f9c || !Number.isSafeInteger(_0x3b9f9c.bytes) || _0x3b9f9c.bytes < 0 || typeof _0x3b9f9c.sha256 !== "string" || !/^[a-f0-9]{64}$/i.test(_0x3b9f9c.sha256) || typeof _0x3b9f9c.mime !== "string" || !_0x3c8eee.test(_0x3b9f9c.mime)) {
        throw new TypeError("Invalid asset size, SHA-256 field, or MIME type");
      }
      const _0x108cdd = _0x552201(_0x3b9f9c.path, _0x28e5a2, true);
      const _0x2007de = _0x552201(_0x3b9f9c.url, _0x28e5a2);
      if (_0x33f3c6.has(_0x108cdd) || _0x22f1b5.has(_0x2007de)) {
        throw new TypeError("Duplicate asset path or URL");
      }
      _0x33f3c6.add(_0x108cdd);
      _0x22f1b5.add(_0x2007de);
      _0x24c4b4 += _0x3b9f9c.bytes;
      if (!Number.isSafeInteger(_0x24c4b4)) {
        throw new TypeError("Asset total exceeds safe integer range");
      }
      const _0x316078 = new URL(_0x2007de).origin !== _0x28e5a2.origin;
      return {
        entry: _0x3b9f9c,
        url: _0x2007de,
        crossOrigin: _0x316078
      };
    });
    return {
      prepared: _0x361477,
      totalBytes: _0x24c4b4,
      base: _0x28e5a2
    };
  }
  function _0x127341(_0x2c5ce, _0x2dc035) {
    if (!_0x2c5ce || _0x2c5ce.schema !== 1 || typeof _0x2c5ce.version !== "string" || !/^[a-f0-9]+$/i.test(_0x2c5ce.version) || !Number.isSafeInteger(_0x2c5ce.totalBytes) || _0x2c5ce.totalBytes < 0) {
      throw new TypeError("Invalid manifest schema, version, or totalBytes");
    }
    if (_0x2c5ce.scope !== undefined && (typeof _0x2c5ce.scope !== "string" || !_0x2c5ce.scope || _0x2c5ce.scope.trim() !== _0x2c5ce.scope)) {
      throw new TypeError("Invalid optional manifest scope");
    }
    const {
      totalBytes: _0x297e63
    } = _0x267089(_0x2c5ce.entries, _0x2dc035);
    if (_0x297e63 !== _0x2c5ce.totalBytes) {
      throw new TypeError("Manifest totalBytes is inconsistent");
    }
    return _0x2c5ce;
  }
  const _0x2599fe = new Uint32Array([1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298]);
  const _0x1032d1 = (_0x4eef55, _0x26e636) => _0x4eef55 >>> _0x26e636 | _0x4eef55 << 32 - _0x26e636;
  class _0x14da9f {
    constructor() {
      this.h = new Uint32Array([1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225]);
      this.buffer = new Uint8Array(64);
      this.w = new Uint32Array(64);
      this.length = 0;
      this.used = 0;
    }
    compress(_0x167ac6, _0x2f6967 = 0) {
      const _0x49c6ab = this.w;
      for (let _0x39dff5 = 0; _0x39dff5 < 16; _0x39dff5++) {
        const _0xdd48a9 = _0x2f6967 + _0x39dff5 * 4;
        _0x49c6ab[_0x39dff5] = _0x167ac6[_0xdd48a9] << 24 | _0x167ac6[_0xdd48a9 + 1] << 16 | _0x167ac6[_0xdd48a9 + 2] << 8 | _0x167ac6[_0xdd48a9 + 3];
      }
      for (let _0x360a88 = 16; _0x360a88 < 64; _0x360a88++) {
        const _0x5cb284 = _0x49c6ab[_0x360a88 - 15];
        const _0x6c680b = _0x49c6ab[_0x360a88 - 2];
        _0x49c6ab[_0x360a88] = _0x49c6ab[_0x360a88 - 16] + (_0x1032d1(_0x5cb284, 7) ^ _0x1032d1(_0x5cb284, 18) ^ _0x5cb284 >>> 3) + _0x49c6ab[_0x360a88 - 7] + (_0x1032d1(_0x6c680b, 17) ^ _0x1032d1(_0x6c680b, 19) ^ _0x6c680b >>> 10) >>> 0;
      }
      const _0x1c9264 = this.h;
      let _0xf653a5 = _0x1c9264[0];
      let _0x4d30a5 = _0x1c9264[1];
      let _0x396cd3 = _0x1c9264[2];
      let _0x4370bc = _0x1c9264[3];
      let _0x466ea7 = _0x1c9264[4];
      let _0xf2e871 = _0x1c9264[5];
      let _0x38b368 = _0x1c9264[6];
      let _0x53b39 = _0x1c9264[7];
      for (let _0x4abfd2 = 0; _0x4abfd2 < 64; _0x4abfd2++) {
        const _0x398238 = _0x53b39 + (_0x1032d1(_0x466ea7, 6) ^ _0x1032d1(_0x466ea7, 11) ^ _0x1032d1(_0x466ea7, 25)) + (_0x466ea7 & _0xf2e871 ^ ~_0x466ea7 & _0x38b368) + _0x2599fe[_0x4abfd2] + _0x49c6ab[_0x4abfd2] >>> 0;
        const _0x58b931 = (_0x1032d1(_0xf653a5, 2) ^ _0x1032d1(_0xf653a5, 13) ^ _0x1032d1(_0xf653a5, 22)) + (_0xf653a5 & _0x4d30a5 ^ _0xf653a5 & _0x396cd3 ^ _0x4d30a5 & _0x396cd3) >>> 0;
        _0x53b39 = _0x38b368;
        _0x38b368 = _0xf2e871;
        _0xf2e871 = _0x466ea7;
        _0x466ea7 = _0x4370bc + _0x398238 >>> 0;
        _0x4370bc = _0x396cd3;
        _0x396cd3 = _0x4d30a5;
        _0x4d30a5 = _0xf653a5;
        _0xf653a5 = _0x398238 + _0x58b931 >>> 0;
      }
      this.h[0] = this.h[0] + _0xf653a5 >>> 0;
      this.h[1] = this.h[1] + _0x4d30a5 >>> 0;
      this.h[2] = this.h[2] + _0x396cd3 >>> 0;
      this.h[3] = this.h[3] + _0x4370bc >>> 0;
      this.h[4] = this.h[4] + _0x466ea7 >>> 0;
      this.h[5] = this.h[5] + _0xf2e871 >>> 0;
      this.h[6] = this.h[6] + _0x38b368 >>> 0;
      this.h[7] = this.h[7] + _0x53b39 >>> 0;
    }
    update(_0x34d8c4) {
      this.length += _0x34d8c4.byteLength;
      for (let _0x47565f = 0; _0x47565f < _0x34d8c4.byteLength;) {
        if (this.used === 0 && _0x47565f + 64 <= _0x34d8c4.byteLength) {
          this.compress(_0x34d8c4, _0x47565f);
          _0x47565f += 64;
        } else {
          const _0x3a1146 = Math.min(64 - this.used, _0x34d8c4.byteLength - _0x47565f);
          this.buffer.set(_0x34d8c4.subarray(_0x47565f, _0x47565f + _0x3a1146), this.used);
          this.used += _0x3a1146;
          _0x47565f += _0x3a1146;
          if (this.used === 64) {
            this.compress(this.buffer);
            this.used = 0;
          }
        }
      }
    }
    digestHex() {
      let _0x19c2a1 = this.used;
      this.buffer[_0x19c2a1++] = 128;
      if (_0x19c2a1 > 56) {
        this.buffer.fill(0, _0x19c2a1);
        this.compress(this.buffer);
        _0x19c2a1 = 0;
      }
      this.buffer.fill(0, _0x19c2a1, 56);
      const _0x59bb75 = new DataView(this.buffer.buffer);
      _0x59bb75.setUint32(56, Math.floor(this.length / 536870912), false);
      _0x59bb75.setUint32(60, this.length * 8 >>> 0, false);
      this.compress(this.buffer);
      return Array.from(this.h, _0x421394 => _0x421394.toString(16).padStart(8, "0")).join("");
    }
  }
  function _0x2ffae6(_0x5511eb, _0x3c2f55 = false) {
    return _0x5511eb && _0x5511eb.status === 200 && (_0x3c2f55 || !_0x5511eb.redirected) && !["opaque", "opaqueredirect", "error"].includes(_0x5511eb.type) && _0x5511eb.body && !_0x5511eb.bodyUsed && !_0x5511eb.body.locked;
  }
  function _0x18fcdb(_0x128bb4) {
    const _0x1bba0c = String(_0x128bb4 || "").split(";")[0].trim().toLowerCase();
    if (_0x1bba0c === "image/vnd.microsoft.icon") {
      return "image/x-icon";
    }
    if (_0x1bba0c === "text/javascript") {
      return "application/javascript";
    }
    if (_0x1bba0c === "application/vnd.unity") {
      return "application/octet-stream";
    }
    return _0x1bba0c;
  }
  function _0xeacd70(_0x702f48, _0x20909a, _0xe5de76 = false) {
    const _0xf2d1d6 = _0x18fcdb(_0x702f48.headers.get("Content-Type"));
    const _0x1aaebb = _0x18fcdb(_0x20909a.mime);
    if (_0xf2d1d6 === _0x1aaebb) {
      return true;
    }
    if (_0xe5de76 && _0x1aaebb !== "text/html" && _0x1aaebb !== "application/xhtml+xml" && (_0xf2d1d6 === "application/octet-stream" || _0xf2d1d6 === "text/plain" || _0xf2d1d6 === "")) {
      return true;
    }
    return false;
  }
  async function _0x32d72f(_0x346907) {
    if (_0x346907 && _0x346907.body && !_0x346907.body.locked) {
      try {
        await _0x346907.body.cancel();
      } catch {}
    }
  }
  function _0x1b8153(_0x108493, _0x17a1e8) {
    return Boolean(_0x2ffae6(_0x108493) && _0xeacd70(_0x108493, _0x17a1e8) && _0x108493.headers.get(_0x265e7b) === String(_0x17a1e8.bytes) && _0x108493.headers.get(_0x136fd6) === _0x17a1e8.sha256.toLowerCase() && _0x108493.headers.get(_0xcdb401) === _0x4077f9 && _0x108493.headers.get("Content-Length") === String(_0x17a1e8.bytes));
  }
  async function _0x18672a(_0x3108ec, _0xd0e67a) {
    const _0x2b536e = _0x1b8153(_0x3108ec, _0xd0e67a);
    await _0x32d72f(_0x3108ec);
    return _0x2b536e;
  }
  function _0x189d99(_0xb0a6bf, _0x4d3300) {
    const _0x5c6c83 = new URL(_0xb0a6bf);
    _0x5c6c83.searchParams.set("__ss_cache_sha256", _0x4d3300.sha256.toLowerCase());
    return _0x5c6c83.href;
  }
  function _0x3ed8ea(_0x5d0aca, _0x307ff9) {
    try {
      if (_0x307ff9 && typeof _0x307ff9.path === "string" && _0x307ff9.path.startsWith("StreamingAssets/")) {
        return _0x307ff9.path.slice("StreamingAssets/".length);
      }
      if (!_0x5d0aca) {
        return null;
      }
      const _0x12504f = typeof self !== "undefined" && self.location && self.location.href || "https://localhost/";
      const _0x1a9498 = new URL(_0x5d0aca, _0x12504f);
      const _0x1d77aa = _0x1a9498.pathname.indexOf("/StreamingAssets/");
      if (_0x1d77aa >= 0) {
        return _0x1a9498.pathname.slice(_0x1d77aa + "/StreamingAssets/".length);
      }
      return null;
    } catch {
      return null;
    }
  }
  function _0x4a6fbe(_0x32ebc6) {
    return Boolean(_0x32ebc6 && _0x259580.test(_0x32ebc6));
  }
  function _0x5bcef4(_0x594473, _0x489e3f) {
    if (!_0x5c3b06) {
      return null;
    }
    try {
      const _0x53dfbf = _0x3ed8ea(_0x594473, _0x489e3f);
      if (!_0x53dfbf) {
        return null;
      }
      const _0x4b959d = _0x5c3b06.replace(/\/+$/, "") + "/" + _0x53dfbf;
      if (_0x4b959d !== _0x594473) {
        return _0x4b959d;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  }
  function _0x225dee(_0x189c55, _0x57ff4b, _0x21246b) {
    try {
      const _0x5b9d53 = _0x3ed8ea(_0x189c55, _0x57ff4b);
      if (!_0x4a6fbe(_0x5b9d53)) {
        return null;
      }
      const _0x3a2ca5 = _0x21246b || typeof self !== "undefined" && self.location && self.location.href || "";
      if (!_0x3a2ca5 || !/^https?:\/\//i.test(_0x3a2ca5)) {
        return null;
      }
      const _0x205f81 = _0x855df5(_0x3a2ca5);
      const _0x272a97 = _0x5b9d53.slice(3);
      const _0x3c62b3 = new URL("aa-meta/" + _0x272a97, _0x205f81).href;
      if (_0x3c62b3 !== _0x189c55) {
        return _0x3c62b3;
      } else {
        return null;
      }
    } catch {
      return null;
    }
  }
  function _0x593e0e(_0x148a5e) {
    try {
      const _0x9b88f0 = new URL(_0x148a5e, typeof self !== "undefined" && self.location && self.location.href || "https://localhost/").hostname.toLowerCase();
      if (_0x9b88f0.includes("workers.dev")) {
        return "r2";
      }
      if (_0x9b88f0.includes("oraclecloud.com")) {
        return "oci";
      }
      if (_0x9b88f0.includes("cloudfront.net")) {
        return "cf";
      }
      return _0x9b88f0 || "origin";
    } catch {
      return "unknown";
    }
  }
  function _0x4b24a2(_0x5a4488) {
    if (!_0x5a4488 || !_0x5a4488.byteLength) {
      return false;
    }
    const _0x1860b4 = Math.min(256, _0x5a4488.byteLength);
    let _0x5e0446 = "";
    for (let _0x383f30 = 0; _0x383f30 < _0x1860b4; _0x383f30++) {
      _0x5e0446 += String.fromCharCode(_0x5a4488[_0x383f30]);
    }
    return /^\s*(?:<!doctype\s+html\b|<html\b|<head\b|<title\b|<script\b)/i.test(_0x5e0446);
  }
  function _0x59d4ae(_0x191587, _0x32c635) {
    if (!_0x191587) {
      return "no_response";
    }
    if (["opaque", "opaqueredirect", "error"].includes(_0x191587.type)) {
      return "opaque_" + _0x191587.type;
    }
    const _0xa08895 = Number(_0x191587.status || 0);
    if (_0x137750.has(_0xa08895)) {
      return "http_" + _0xa08895;
    }
    if (_0xa08895 >= 500 || _0xa08895 === 408 || _0xa08895 === 425 || _0xa08895 === 429) {
      return "http_" + _0xa08895;
    }
    if (_0xa08895 < 200 || _0xa08895 >= 400) {
      return "http_" + _0xa08895;
    }
    const _0x49ea4d = _0x18fcdb(_0x191587.headers && _0x191587.headers.get ? _0x191587.headers.get("Content-Type") : "");
    const _0x1458b7 = _0x23da9c.test(String(_0x32c635 || ""));
    if (_0x1458b7 && (_0x49ea4d === "text/html" || _0x49ea4d === "application/xhtml+xml")) {
      return "html_block_page";
    }
    return null;
  }
  const _0x403121 = function _0xf8065c() {
    let _0xd1bc60 = "";
    let _0x61bf8a = false;
    let _0x530672 = 0;
    let _0x2b1d6b = 0;
    let _0x1b2e90 = null;
    let _0x7baa7b = "primary";
    let _0x4d76fd = "";
    const _0x5c07e3 = 600000;
    try {
      if (typeof sessionStorage !== "undefined" && sessionStorage.getItem("ss_asset_host_fb") === "1" && _0x5c3b06) {
        _0x61bf8a = true;
        _0x530672 = Date.now();
        _0x7baa7b = "oci";
        if (typeof globalThis !== "undefined") {
          globalThis.__ssActiveAssetBase = _0x5c3b06;
        }
      }
    } catch {}
    function _0x5ace21() {
      if (_0x5c3b06) {
        return _0x5c3b06.replace(/\/+$/, "");
      } else {
        return "";
      }
    }
    function _0xdbf56f(_0x3600fb) {
      if (typeof _0x3600fb === "string" && /^https?:\/\//i.test(_0x3600fb)) {
        _0xd1bc60 = _0x3600fb.replace(/\/+$/, "");
        if (!_0x61bf8a && typeof globalThis !== "undefined" && !globalThis.__ssActiveAssetBase) {
          globalThis.__ssActiveAssetBase = _0xd1bc60;
        }
      }
    }
    function _0xa3dce4() {
      if (!_0x5ace21()) {
        return false;
      }
      if (_0x61bf8a && _0x530672 && Date.now() - _0x530672 > _0x5c07e3) {}
      if (!_0x61bf8a) {
        try {
          if (typeof sessionStorage !== "undefined" && sessionStorage.getItem("ss_asset_host_fb") === "1") {
            _0x61bf8a = true;
            _0x7baa7b = "oci";
          }
        } catch {}
      }
      return _0x61bf8a;
    }
    function _0xafc7cc(_0x5f4782) {
      const _0x1e5ae7 = _0x5ace21();
      if (!_0x1e5ae7) {
        return false;
      }
      _0x61bf8a = true;
      _0x530672 = Date.now();
      _0x2b1d6b++;
      _0x1b2e90 = String(_0x5f4782 || "primary_failed").slice(0, 120);
      _0x7baa7b = "oci";
      try {
        if (typeof globalThis !== "undefined") {
          globalThis.__ssActiveAssetBase = _0x1e5ae7;
          const _0x4a6c61 = globalThis.unityInstance && globalThis.unityInstance.Module || globalThis.Module;
          if (_0x4a6c61) {
            if (typeof _0x4a6c61.streamingAssetsUrl === "string" && _0x4a6c61.streamingAssetsUrl !== _0x1e5ae7) {
              _0x4a6c61.streamingAssetsUrl = _0x1e5ae7;
            }
            if (typeof _0x4a6c61.sceneArchiveUrl === "string") {
              const _0x3ba779 = _0x5bcef4(_0x4a6c61.sceneArchiveUrl);
              if (_0x3ba779) {
                _0x4a6c61.sceneArchiveUrl = _0x3ba779;
              }
            }
          }
        }
      } catch {}
      try {
        if (typeof sessionStorage !== "undefined") {
          sessionStorage.setItem("ss_asset_host_fb", "1");
        }
      } catch {}
      try {
        if (typeof navigator !== "undefined" && navigator.serviceWorker && navigator.serviceWorker.controller && typeof window !== "undefined") {
          navigator.serviceWorker.controller.postMessage({
            type: "ASSET_HOST_FAILOVER",
            reason: _0x1b2e90
          });
        }
      } catch {}
      return true;
    }
    function _0x3e2e57(_0x370899) {
      if (_0x370899) {
        _0xdbf56f(_0x370899);
      }
      _0x61bf8a = false;
      _0x7baa7b = "primary";
      try {
        if (typeof globalThis !== "undefined" && _0xd1bc60) {
          globalThis.__ssActiveAssetBase = _0xd1bc60;
        }
      } catch {}
    }
    function _0x5b3a7a(_0x247dff, _0x98f978) {
      if (!_0x247dff || _0x247dff === "direct") {
        return;
      }
      _0x7baa7b = _0x247dff;
      if (_0x98f978) {
        _0x4d76fd = _0x98f978;
      }
      if (_0x247dff === "oci") {
        if (!_0x61bf8a) {
          _0xafc7cc("fallback_succeeded");
        }
      }
    }
    function _0xe95845(_0x1a91d3, _0x13984f) {
      if (!_0x1a91d3) {
        return _0x1a91d3;
      }
      const _0x597c82 = _0x3ed8ea(_0x1a91d3, _0x13984f);
      if (!_0x597c82) {
        return _0x1a91d3;
      }
      const _0x30082d = _0x5ace21();
      if (_0xa3dce4() && _0x30082d) {
        return _0x30082d + "/" + _0x597c82;
      }
      try {
        if (_0xd1bc60 && typeof self !== "undefined" && self.location) {
          const _0x4a9207 = new URL(_0x1a91d3, self.location.href);
          if (_0x4a9207.origin === self.location.origin) {
            return _0xd1bc60 + "/" + _0x597c82;
          }
        }
      } catch {}
      return _0x1a91d3;
    }
    function _0x2882c1(_0x262657, _0x1804c2, _0x10b4b0) {
      const _0x4fc10d = [];
      const _0x1e5f8e = new Set();
      const _0x561c01 = _0x10b4b0 || typeof self !== "undefined" && self.location && self.location.href || "https://localhost/";
      let _0x3eaf21 = "";
      try {
        _0x3eaf21 = new URL(_0x561c01).origin;
      } catch {}
      function _0x565b91(_0x362e9b, _0x335649) {
        if (!_0x362e9b || _0x1e5f8e.has(_0x362e9b)) {
          return;
        }
        _0x1e5f8e.add(_0x362e9b);
        let _0x38a063 = false;
        try {
          _0x38a063 = _0x3eaf21 ? new URL(_0x362e9b, _0x561c01).origin !== _0x3eaf21 : /^https?:\/\//i.test(_0x362e9b);
        } catch {}
        _0x4fc10d.push({
          url: _0x362e9b,
          tier: _0x335649,
          crossOrigin: _0x38a063
        });
      }
      const _0x5ddb28 = _0x3ed8ea(_0x262657, _0x1804c2);
      if (!_0x5ddb28) {
        _0x565b91(_0x262657, "direct");
        return _0x4fc10d;
      }
      const _0xcb3398 = _0x5ace21();
      const _0x4b1a32 = _0xcb3398 ? _0xcb3398 + "/" + _0x5ddb28 : null;
      const _0x10589e = _0xd1bc60 ? _0xd1bc60 + "/" + _0x5ddb28 : null;
      const _0x5b1770 = _0x225dee(_0x262657, _0x1804c2, _0x561c01);
      const _0x576aee = Boolean(_0x4b1a32 && _0x262657 === _0x4b1a32);
      const _0x50062b = Boolean(_0x3eaf21 && (() => {
        try {
          return new URL(_0x262657, _0x561c01).origin === _0x3eaf21;
        } catch {
          return false;
        }
      })());
      if (_0xa3dce4() && _0x4b1a32) {
        _0x565b91(_0x4b1a32, "oci");
        if (_0x10589e && _0x10589e !== _0x4b1a32) {
          _0x565b91(_0x10589e, "primary");
        }
        if (!_0x576aee && !_0x50062b) {
          _0x565b91(_0x262657, "primary");
        }
        if (_0x5b1770) {
          _0x565b91(_0x5b1770, "cf-meta");
        }
      } else {
        if (!_0x50062b) {
          _0x565b91(_0x262657, _0x576aee ? "oci" : "primary");
        }
        if (_0x10589e && _0x10589e !== _0x262657) {
          _0x565b91(_0x10589e, "primary");
        }
        if (_0x4b1a32) {
          _0x565b91(_0x4b1a32, "oci");
        }
        if (_0x5b1770) {
          _0x565b91(_0x5b1770, "cf-meta");
        }
        if (_0x50062b) {
          _0x565b91(_0x262657, "same-origin");
        }
      }
      return _0x4fc10d;
    }
    function _0x468c42() {
      return {
        primaryBase: _0xd1bc60,
        fallbackBase: _0x5ace21(),
        activeBase: _0xa3dce4() && _0x5ace21() ? _0x5ace21() : _0xd1bc60 || "",
        activeTier: _0x7baa7b,
        preferFallback: _0xa3dce4(),
        failoverCount: _0x2b1d6b,
        lastFailReason: _0x1b2e90,
        lastWorkingUrl: _0x4d76fd
      };
    }
    return {
      setPrimaryBase: _0xdbf56f,
      fallbackBase: _0x5ace21,
      isPreferringFallback: _0xa3dce4,
      markPrimaryFailed: _0xafc7cc,
      markPrimaryHealthy: _0x3e2e57,
      markTierSuccess: _0x5b3a7a,
      resolveUrl: _0xe95845,
      candidateUrls: _0x2882c1,
      extractStreamingSuffix: _0x3ed8ea,
      isAaMetaSuffix: _0x4a6fbe,
      cfMetaAssetUrl: _0x225dee,
      isBlockedOrInvalidResponse: _0x59d4ae,
      isHtmlBytes: _0x4b24a2,
      hostTagFromUrl: _0x593e0e,
      getState: _0x468c42
    };
  }();
  try {
    if (typeof globalThis !== "undefined") {
      globalThis.__ssAssetHost = _0x403121;
    }
  } catch {}
  function _0x51778c(_0x29f8b6, _0x429118, _0x5e24a9) {
    const _0x574cb9 = [_0x29f8b6];
    try {
      const _0x3c5e2f = _0x5e24a9 || (typeof self !== "undefined" && self.location ? self.location.href : "");
      if (_0x3c5e2f) {
        const _0x5a8567 = new URL(_0x29f8b6, _0x3c5e2f);
        const _0x19cc64 = _0x429118 && _0x429118.path ? _0x429118.path : _0x5a8567.pathname.replace(/^\/+/, "");
        const _0x1075ff = new URL(_0x19cc64, _0x3c5e2f).href;
        if (_0x1075ff !== _0x29f8b6) {
          _0x574cb9.push(_0x1075ff);
        }
      }
      const _0xf3f59a = _0x5bcef4(_0x29f8b6, _0x429118);
      if (_0xf3f59a && !_0x574cb9.includes(_0xf3f59a)) {
        _0x574cb9.push(_0xf3f59a);
      }
      const _0x44485b = _0x225dee(_0x29f8b6, _0x429118, _0x3c5e2f);
      if (_0x44485b && !_0x574cb9.includes(_0x44485b)) {
        _0x574cb9.push(_0x44485b);
      }
    } catch {}
    return _0x574cb9;
  }
  async function _0x4fb847(_0x41fd22, _0x49c31e, _0x3b28b8, _0x337eed) {
    const _0x5af4f9 = _0x51778c(_0x49c31e, _0x3b28b8, _0x337eed);
    for (const _0x1216f3 of _0x5af4f9) {
      for (const _0x4f1f13 of [_0x189d99(_0x1216f3, _0x3b28b8), _0x1216f3]) {
        const _0x24a1e5 = await _0x41fd22.match(_0x4f1f13, {
          ignoreVary: true
        });
        if (_0x1b8153(_0x24a1e5, _0x3b28b8)) {
          return _0x24a1e5;
        }
        await _0x32d72f(_0x24a1e5);
      }
    }
    return null;
  }
  async function _0x2c9118(_0x3ef9eb, _0x503b4d, _0x2a531d, _0x383017) {
    const _0x3c7434 = [];
    let _0x3b78d8 = 0;
    let _0x195d44 = 0;
    const _0x51db95 = Math.min(16, Math.max(1, _0x503b4d.length));
    const _0x3c03ab = new Array(_0x503b4d.length);
    let _0x381e76 = 0;
    await Promise.all(Array.from({
      length: _0x51db95
    }, async () => {
      while (true) {
        const _0xb20711 = _0x381e76++;
        if (_0xb20711 >= _0x503b4d.length) {
          return;
        }
        const _0x257c8b = _0x503b4d[_0xb20711];
        const _0x15f756 = _0x2a531d ? await _0x4fb847(_0x3ef9eb, _0x257c8b.url, _0x257c8b.entry, _0x383017) : await _0x3ef9eb.match(new Request(_0x257c8b.url), {
          ignoreVary: true
        });
        _0x3c03ab[_0xb20711] = await _0x18672a(_0x15f756, _0x257c8b.entry);
      }
    }));
    for (let _0x3cdee3 = 0; _0x3cdee3 < _0x503b4d.length; _0x3cdee3++) {
      if (_0x3c03ab[_0x3cdee3]) {
        _0x3b78d8 += _0x503b4d[_0x3cdee3].entry.bytes;
        _0x195d44++;
      } else {
        _0x3c7434.push(_0x503b4d[_0x3cdee3].entry);
      }
    }
    return {
      missing: _0x3c7434,
      completedBytes: _0x3b78d8,
      completedCount: _0x195d44,
      totalCount: _0x503b4d.length
    };
  }
  async function _0x16c66b({
    cache: _0xb075c,
    entries: _0x2b8ca9,
    baseURL: _0x2eb049,
    contentAddressed = false
  }) {
    const {
      prepared: _0x590a2c,
      totalBytes: _0x1923c6
    } = _0x267089(_0x2b8ca9, _0x2eb049);
    const _0x20f0b7 = await _0x2c9118(_0xb075c, _0x590a2c, contentAddressed, _0x2eb049);
    return {
      ..._0x20f0b7,
      totalBytes: _0x1923c6
    };
  }
  function _0xbb3f8d(_0x1567b9, {
    crossOrigin = false
  } = {}) {
    const _0x188edb = new Headers();
    for (const _0x267a6a of ["Content-Type", "Content-Language", "ETag", "Last-Modified", "Cache-Control", "Expires", "Accept-Ranges", "Access-Control-Allow-Origin", "Access-Control-Expose-Headers", "Timing-Allow-Origin", "Content-Security-Policy", "Cross-Origin-Opener-Policy", "Cross-Origin-Embedder-Policy", "Cross-Origin-Resource-Policy", "Referrer-Policy", "X-Content-Type-Options"]) {
      if (_0x1567b9.headers.has(_0x267a6a)) {
        _0x188edb.set(_0x267a6a, _0x1567b9.headers.get(_0x267a6a));
      }
    }
    if (crossOrigin) {
      if (!_0x188edb.has("Access-Control-Allow-Origin")) {
        _0x188edb.set("Access-Control-Allow-Origin", "*");
      }
      const _0x5f54da = ["Content-Range", "Content-Length", "Accept-Ranges", "ETag", "Last-Modified"];
      const _0x51a30f = (_0x188edb.get("Access-Control-Expose-Headers") || "").split(",").map(_0x11d868 => _0x11d868.trim()).filter(Boolean);
      if (!_0x51a30f.includes("*")) {
        const _0x230d9e = Array.from(new Set([..._0x51a30f, ..._0x5f54da]));
        _0x188edb.set("Access-Control-Expose-Headers", _0x230d9e.join(", "));
      }
    }
    _0x188edb.set("Accept-Ranges", "bytes");
    return _0x188edb;
  }
  async function _0x1ef8ca({
    cache: _0x6d449c,
    entry: _0x4df3be,
    url: _0x2352cb,
    response: _0x10c076,
    crossOrigin = false,
    contentAddressed = false,
    signal: _0x5810dc,
    onChunkBytes: _0x4942f6
  }) {
    if (!_0x2ffae6(_0x10c076, crossOrigin) || !_0xeacd70(_0x10c076, _0x4df3be, crossOrigin)) {
      await _0x32d72f(_0x10c076);
      throw new Error("Invalid asset response: " + _0x4df3be.path);
    }
    let _0x50941d = 0;
    let _0x5e1ca6 = "";
    const _0x1e667c = new _0x14da9f();
    let _0x5ab148 = 0;
    const _0x5d7ac8 = ["text/html", "application/xhtml+xml"].includes(_0x4df3be.mime.toLowerCase());
    const _0x2c560a = new TransformStream({
      async transform(_0x5d9107, _0x225417) {
        if (_0x5810dc && _0x5810dc.aborted) {
          throw _0x5810dc.reason || new DOMException("Aborted", "AbortError");
        }
        _0x50941d += _0x5d9107.byteLength;
        if (_0x50941d > _0x4df3be.bytes) {
          throw new Error("Asset exceeds expected size: " + _0x4df3be.path);
        }
        if (!_0x5d7ac8 && _0x5e1ca6.length < 256) {
          _0x5e1ca6 += String.fromCharCode(..._0x5d9107.subarray(0, 256 - _0x5e1ca6.length));
          if (/^\s*(?:<!doctype\s+html\b|<html\b)/i.test(_0x5e1ca6)) {
            throw new Error("HTML received for a non-HTML asset: " + _0x4df3be.path);
          }
        }
        if (typeof window === "undefined") {
          _0x1e667c.update(_0x5d9107);
        } else {
          for (let _0x3a2438 = 0; _0x3a2438 < _0x5d9107.byteLength; _0x3a2438 += 65536) {
            if (_0x5810dc && _0x5810dc.aborted) {
              throw _0x5810dc.reason || new DOMException("Aborted", "AbortError");
            }
            const _0x34190d = performance.now();
            _0x1e667c.update(_0x5d9107.subarray(_0x3a2438, _0x3a2438 + 65536));
            _0x5ab148 += performance.now() - _0x34190d;
            if (_0x5ab148 >= 4) {
              await new Promise(_0x12829a => setTimeout(_0x12829a, 0));
              _0x5ab148 = 0;
            }
          }
        }
        if (_0x4942f6) {
          _0x4942f6(_0x50941d);
        }
        _0x225417.enqueue(_0x5d9107);
      },
      flush() {
        if (_0x50941d !== _0x4df3be.bytes) {
          throw new Error("Asset has incorrect byte length: " + _0x4df3be.path);
        }
        if (_0x1e667c.digestHex() !== _0x4df3be.sha256.toLowerCase()) {
          throw new Error("Asset SHA-256 mismatch: " + _0x4df3be.path);
        }
      }
    });
    const _0x77d27e = _0xbb3f8d(_0x10c076, {
      crossOrigin: crossOrigin
    });
    _0x77d27e.set("Content-Type", _0x4df3be.mime);
    _0x77d27e.set("Content-Length", String(_0x4df3be.bytes));
    _0x77d27e.set(_0x265e7b, String(_0x4df3be.bytes));
    _0x77d27e.set(_0x136fd6, _0x4df3be.sha256.toLowerCase());
    _0x77d27e.set(_0xcdb401, _0x4077f9);
    const _0x3c8a3e = new AbortController();
    const _0x17fbc3 = () => _0x3c8a3e.abort(_0x5810dc.reason || new DOMException("Aborted", "AbortError"));
    if (_0x5810dc) {
      if (_0x5810dc.aborted) {
        _0x17fbc3();
      } else {
        _0x5810dc.addEventListener("abort", _0x17fbc3, {
          once: true
        });
      }
    }
    const _0x1b257b = new Request(contentAddressed ? _0x189d99(_0x2352cb, _0x4df3be) : _0x2352cb);
    const _0x3ea6fb = _0x10c076.body.pipeTo(_0x2c560a.writable, {
      signal: _0x3c8a3e.signal
    });
    const _0x210b13 = Promise.resolve().then(() => _0x6d449c.put(_0x1b257b, new Response(_0x2c560a.readable, {
      headers: _0x77d27e
    })));
    try {
      await Promise.all([_0x3ea6fb, _0x210b13]);
    } catch (_0x1110b7) {
      _0x3c8a3e.abort(_0x1110b7);
      if (!_0x2c560a.readable.locked) {
        await _0x2c560a.readable.cancel(_0x1110b7).catch(() => {});
      }
      await Promise.allSettled([_0x3ea6fb, _0x210b13]);
      throw _0x1110b7;
    } finally {
      if (_0x5810dc) {
        _0x5810dc.removeEventListener("abort", _0x17fbc3);
      }
    }
  }
  function _0x597f44(_0x272787, _0x2d0891) {
    if (_0x2d0891) {
      return new Request(_0x272787, {
        cache: "no-store",
        redirect: "follow",
        mode: "cors",
        credentials: "omit"
      });
    }
    return new Request(_0x272787, {
      cache: "no-store",
      redirect: "error",
      mode: "cors",
      credentials: "same-origin",
      headers: {
        "X-SS-Offline-Bypass": "1"
      }
    });
  }
  function _0x3685f5(_0x15eff4, _0x1f65fe) {
    if (!_0x15eff4 || _0x15eff4 <= 0) {
      return Promise.resolve();
    }
    return new Promise((_0x5a9247, _0x46fce8) => {
      if (_0x1f65fe && _0x1f65fe.aborted) {
        _0x46fce8(_0x1f65fe.reason || new DOMException("Aborted", "AbortError"));
        return;
      }
      const _0x19f007 = () => {
        clearTimeout(_0x3b9c1f);
        _0x46fce8(_0x1f65fe.reason || new DOMException("Aborted", "AbortError"));
      };
      const _0x3b9c1f = setTimeout(() => {
        if (_0x1f65fe) {
          _0x1f65fe.removeEventListener("abort", _0x19f007);
        }
        _0x5a9247();
      }, _0x15eff4);
      if (_0x1f65fe) {
        _0x1f65fe.addEventListener("abort", _0x19f007, {
          once: true
        });
      }
    });
  }
  function _0x53fe68(_0x34c4b1) {
    if (!_0x34c4b1) {
      return false;
    }
    if (_0x34c4b1.name === "QuotaExceededError") {
      return false;
    }
    if (_0x34c4b1.name === "AbortError" && !_0x34c4b1.isStallTimeout) {
      return false;
    }
    if (_0x34c4b1.retryable === true || _0x34c4b1.isStallTimeout === true) {
      return true;
    }
    if (_0x34c4b1 instanceof TypeError) {
      return true;
    }
    const _0x740923 = String(_0x34c4b1.message || "");
    return /Failed to fetch|network|fetch|reset|interrupted|incorrect byte length|terminated|Invalid asset response|HTML received for a non-HTML|Asset HTTP (?:403|407|408|425|429|451|5\d\d)|timeout|stalled/i.test(_0x740923);
  }
  function _0x29dfe8(_0x5da8a3, _0x2587ea, _0x5ea16d, _0x77a3e8, _0x18efba) {
    if (!_0x5ea16d || _0x5ea16d.name === "AbortError" && !_0x5ea16d.isStallTimeout || _0x5ea16d.name === "QuotaExceededError" || _0x77a3e8 <= 1) {
      return _0x5ea16d;
    }
    const _0x29f3a3 = String(_0x5da8a3 && _0x5da8a3.path ? _0x5da8a3.path : _0x2587ea).split("/").pop() || "asset";
    const _0x18e856 = String(_0x5ea16d && _0x5ea16d.message || _0x5ea16d || "Network error");
    const _0x1eb242 = Array.isArray(_0x18efba) && _0x18efba.length ? _0x18efba.join(", ") : (() => {
      try {
        return new URL(_0x2587ea).host;
      } catch {
        return "";
      }
    })();
    if (_0x5ea16d instanceof TypeError || /Failed to fetch|Invalid asset response|HTML received|Asset HTTP|timeout|stalled/i.test(_0x18e856)) {
      const _0x5f5b82 = _0x1eb242 ? " (tried " + _0x1eb242 + ")" : "";
      const _0x31ea6d = new Error("Failed to fetch " + _0x29f3a3 + _0x5f5b82 + " after " + _0x77a3e8 + " attempts: " + _0x18e856);
      _0x31ea6d.cause = _0x5ea16d;
      return _0x31ea6d;
    }
    return _0x5ea16d;
  }
  async function _0x59f948({
    cache: _0x2b1e64,
    entries: _0x20b41f,
    baseURL: _0x44edf6,
    contentAddressed = false,
    fetcher = globalThis.fetch,
    concurrency = 1,
    maxRetries = 0,
    retryDelaysMs = [600, 1600, 3600],
    signal: _0x788da6,
    onProgress: _0xa7e7dc
  }) {
    const {
      prepared: _0x14ce4a,
      totalBytes: _0x50b772
    } = _0x267089(_0x20b41f, _0x44edf6);
    const _0x4b4f97 = await _0x2c9118(_0x2b1e64, _0x14ce4a, contentAddressed, _0x44edf6);
    let _0xa7916b = false;
    try {
      _0xa7916b = Boolean(typeof globalThis !== "undefined" && globalThis.__ssActiveAssetBase && _0x5c3b06 && globalThis.__ssActiveAssetBase.indexOf(_0x5c3b06.replace(/\/+$/, "")) === 0 || typeof sessionStorage !== "undefined" && sessionStorage.getItem("ss_asset_host_fb") === "1");
    } catch {}
    const _0x4fab69 = new Set(_0x4b4f97.missing);
    const _0xff6599 = _0x14ce4a.filter(_0x1ca039 => _0x4fab69.has(_0x1ca039.entry));
    const _0x26546b = _0x14ce4a.length;
    let _0x44dc9d = _0x4b4f97.completedCount;
    let _0x3b0062 = _0x4b4f97.completedBytes;
    const _0x322cb0 = new Map();
    const _0x47267b = () => {
      let _0x418573 = 0;
      for (const _0xbbace3 of _0x322cb0.values()) {
        _0x418573 += _0xbbace3;
      }
      return Math.min(_0x50b772, _0x3b0062 + _0x418573);
    };
    const _0x55c0ca = _0x4cabc1 => {
      if (_0xa7e7dc) {
        _0xa7e7dc({
          completedBytes: _0x3b0062,
          downloadedBytes: _0x47267b(),
          totalBytes: _0x50b772,
          completedCount: _0x44dc9d,
          totalCount: _0x26546b,
          path: _0x4cabc1
        });
      }
    };
    _0x55c0ca(null);
    if (!_0xff6599.length) {
      return;
    }
    if (_0x788da6 && _0x788da6.aborted) {
      throw _0x788da6.reason || new DOMException("Aborted", "AbortError");
    }
    const _0x3c77f2 = Math.min(Math.max(1, Math.trunc(Number(concurrency) || 1)), _0xff6599.length);
    const _0x89ac56 = Math.max(0, Math.min(6, Math.trunc(Number(maxRetries) || 0)));
    const _0x57a5d2 = _0xff6599.filter(_0x4e1eaa => _0x4e1eaa.entry.bytes < _0x4689bb);
    const _0x4af5cb = _0xff6599.filter(_0x1558ab => _0x1558ab.entry.bytes >= _0x4689bb);
    let _0x127f0f = false;
    let _0x43f0ee = null;
    const _0x47c831 = new AbortController();
    const _0x5e58eb = () => _0x47c831.abort(_0x788da6.reason || new DOMException("Aborted", "AbortError"));
    if (_0x788da6) {
      _0x788da6.addEventListener("abort", _0x5e58eb, {
        once: true
      });
    }
    function _0x1fca12() {
      if (!_0x127f0f && _0x4af5cb.length && (!_0x57a5d2.length || _0x3c77f2 === 1)) {
        _0x127f0f = true;
        return {
          item: _0x4af5cb.shift(),
          isLarge: true
        };
      }
      if (_0x57a5d2.length) {
        return {
          item: _0x57a5d2.shift(),
          isLarge: false
        };
      }
      if (!_0x127f0f && _0x4af5cb.length) {
        _0x127f0f = true;
        return {
          item: _0x4af5cb.shift(),
          isLarge: true
        };
      }
      return null;
    }
    let _0x265870 = [];
    function _0x5d66cb() {
      const _0x12e114 = _0x265870;
      _0x265870 = [];
      for (const _0x3d6dbb of _0x12e114) {
        _0x3d6dbb();
      }
    }
    async function _0x3f8fcf() {
      while (true) {
        if (_0x43f0ee) {
          return;
        }
        if (_0x47c831.signal.aborted) {
          _0x43f0ee = _0x47c831.signal.reason || new DOMException("Aborted", "AbortError");
          return;
        }
        const _0x1c117a = _0x1fca12();
        if (!_0x1c117a) {
          if (!_0x57a5d2.length && !_0x4af5cb.length) {
            return;
          }
          await new Promise(_0x497e2d => _0x265870.push(_0x497e2d));
          continue;
        }
        const {
          item: _0x3d3de2,
          isLarge: _0x45f807
        } = _0x1c117a;
        const {
          entry: _0x495321,
          url: _0xf632d4,
          crossOrigin: _0x13ec30
        } = _0x3d3de2;
        const _0x5cc7eb = _0x403121.candidateUrls(_0xf632d4, _0x495321, _0x44edf6);
        if (_0xa7916b) {
          const _0x2610dc = _0x5cc7eb.findIndex(_0x139462 => _0x139462.tier === "oci");
          if (_0x2610dc > 0) {
            const [_0x4b5c6a] = _0x5cc7eb.splice(_0x2610dc, 1);
            _0x5cc7eb.unshift(_0x4b5c6a);
          }
        }
        let _0x342baf = 0;
        let _0x19c625 = 0;
        const _0x1702cb = [];
        const _0x11bb5f = Math.max(_0x89ac56 + 1, _0x5cc7eb.length + _0x89ac56);
        try {
          while (true) {
            _0x19c625++;
            const _0x1cf5cd = _0x5cc7eb[Math.min(_0x342baf, _0x5cc7eb.length - 1)] || {
              url: _0xf632d4,
              tier: "primary",
              crossOrigin: _0x13ec30
            };
            const _0x163fe5 = _0x1cf5cd.url;
            const _0x22fc1b = _0x1cf5cd.crossOrigin;
            try {
              const _0x9f29 = new URL(_0x163fe5, _0x44edf6).host;
              if (_0x9f29 && !_0x1702cb.includes(_0x9f29)) {
                _0x1702cb.push(_0x9f29);
              }
            } catch {}
            const _0x12f772 = new AbortController();
            const _0x3a579c = 30000;
            let _0x3c6ebe = null;
            let _0x4bdf3a = false;
            const _0x3223d5 = () => {
              if (_0x3c6ebe) {
                clearTimeout(_0x3c6ebe);
              }
              _0x3c6ebe = setTimeout(() => {
                _0x4bdf3a = true;
                const _0x4464a0 = new Error("Download stalled for " + _0x3a579c / 1000 + "s: " + _0x495321.path);
                _0x4464a0.isStallTimeout = true;
                _0x4464a0.retryable = true;
                try {
                  _0x12f772.abort(_0x4464a0);
                } catch {}
              }, _0x3a579c);
            };
            const _0x244a41 = () => {
              try {
                _0x12f772.abort(_0x47c831.signal.reason || new DOMException("Aborted", "AbortError"));
              } catch {}
            };
            if (_0x47c831.signal.aborted) {
              _0x244a41();
            } else {
              _0x47c831.signal.addEventListener("abort", _0x244a41, {
                once: true
              });
            }
            _0x3223d5();
            try {
              const _0x2d4c8d = _0x597f44(_0x163fe5, _0x22fc1b);
              const _0x57254f = await fetcher(_0x2d4c8d, {
                signal: _0x12f772.signal
              });
              const _0x5d5bd0 = _0x59d4ae(_0x57254f, _0x495321.path);
              if (_0x5d5bd0) {
                const _0x14a86d = new Error("Asset " + _0x5d5bd0 + ": " + _0x495321.path);
                _0x14a86d.retryable = true;
                await _0x32d72f(_0x57254f);
                throw _0x14a86d;
              }
              await _0x1ef8ca({
                cache: _0x2b1e64,
                entry: _0x495321,
                url: _0xf632d4,
                response: _0x57254f,
                crossOrigin: _0x22fc1b,
                contentAddressed: contentAddressed,
                signal: _0x12f772.signal,
                onChunkBytes(_0x2b192c) {
                  _0x3223d5();
                  _0x322cb0.set(_0xf632d4, _0x2b192c);
                  _0x55c0ca(_0x495321.path);
                }
              });
              if (_0x1cf5cd.tier === "oci") {
                _0xa7916b = true;
                _0x403121.markPrimaryFailed("offline_sync_failover");
              } else {
                _0x403121.markTierSuccess(_0x1cf5cd.tier, _0x163fe5);
              }
              break;
            } catch (_0x329bdb) {
              _0x322cb0.delete(_0xf632d4);
              if (_0x4bdf3a && (!_0x329bdb || _0x329bdb.name === "AbortError")) {
                const _0x518c06 = new Error("Download stalled for " + _0x3a579c / 1000 + "s: " + _0x495321.path);
                _0x518c06.isStallTimeout = true;
                _0x518c06.retryable = true;
                _0x329bdb = _0x518c06;
              }
              const _0x4acf78 = Boolean(_0x47c831.signal.aborted || _0x788da6 && _0x788da6.aborted);
              if (!_0x4acf78 && _0x53fe68(_0x329bdb)) {
                if (_0x342baf + 1 < _0x5cc7eb.length) {
                  if (_0x1cf5cd.tier === "primary") {
                    _0x403121.markPrimaryFailed(_0x329bdb && _0x329bdb.message ? _0x329bdb.message : "primary_err");
                  }
                  _0x342baf++;
                  continue;
                }
                if (_0x19c625 < _0x11bb5f) {
                  try {
                    _0x55c0ca(_0x495321.path);
                  } catch {}
                  const _0x2f4ecc = Array.isArray(retryDelaysMs) && retryDelaysMs.length ? retryDelaysMs[Math.min(_0x19c625 - 1, retryDelaysMs.length - 1)] : _0x19c625 * 1000;
                  await _0x3685f5(_0x2f4ecc, _0x47c831.signal);
                  continue;
                }
              }
              throw _0x29dfe8(_0x495321, _0x163fe5, _0x329bdb, _0x19c625, _0x1702cb);
            } finally {
              if (_0x3c6ebe) {
                clearTimeout(_0x3c6ebe);
              }
              _0x47c831.signal.removeEventListener("abort", _0x244a41);
            }
          }
          _0x322cb0.delete(_0xf632d4);
          _0x3b0062 += _0x495321.bytes;
          _0x44dc9d++;
          _0x55c0ca(_0x495321.path);
        } catch (_0x1ef2c2) {
          _0x322cb0.delete(_0xf632d4);
          if (!_0x43f0ee) {
            _0x43f0ee = _0x1ef2c2;
            _0x47c831.abort(_0x1ef2c2);
          }
          try {
            _0x55c0ca(_0x495321.path);
          } catch {}
          return;
        } finally {
          if (_0x45f807) {
            _0x127f0f = false;
            _0x5d66cb();
          }
        }
      }
    }
    try {
      await Promise.all(Array.from({
        length: _0x3c77f2
      }, () => _0x3f8fcf()));
    } finally {
      if (_0x788da6) {
        _0x788da6.removeEventListener("abort", _0x5e58eb);
      }
      _0x5d66cb();
    }
    if (_0x43f0ee) {
      throw _0x43f0ee;
    }
  }
  async function _0x392099({
    cache: _0x2be141,
    entries: _0x21aeab,
    baseURL: _0x323355,
    retained = []
  }) {
    const _0x248b85 = new Set();
    for (const _0x39589d of [_0x21aeab, ...retained]) {
      const {
        prepared: _0xb3e590
      } = _0x267089(_0x39589d, _0x323355);
      for (const {
        url: _0x3e1bfd,
        entry: _0x45a95b
      } of _0xb3e590) {
        for (const _0x657171 of _0x51778c(_0x3e1bfd, _0x45a95b, _0x323355)) {
          _0x248b85.add(_0x657171);
          _0x248b85.add(_0x189d99(_0x657171, _0x45a95b));
        }
      }
    }
    let _0x4eeaa0 = 0;
    for (const _0x86242a of await _0x2be141.keys()) {
      if (!_0x248b85.has(_0x86242a.url) && (await _0x2be141.delete(_0x86242a))) {
        _0x4eeaa0++;
      }
    }
    return _0x4eeaa0;
  }
  async function _0x27ed7e(_0x2fb7fa, _0x4665f3, {
    head = false
  } = {}) {
    if (_0x4665f3 == null) {
      return _0x2fb7fa;
    }
    if (!_0x2ffae6(_0x2fb7fa)) {
      throw new TypeError("Ranges require a complete readable 200 response");
    }
    const _0x127d4b = _0x2fb7fa.headers.get(_0x265e7b);
    const _0x1969e6 = _0x127d4b !== null && /^(?:0|[1-9]\d*)$/.test(_0x127d4b) ? Number(_0x127d4b) : NaN;
    let _0x46aa16 = null;
    let _0xf80d18;
    if (head && Number.isSafeInteger(_0x1969e6) && _0x1969e6 >= 0) {
      _0xf80d18 = _0x1969e6;
      await _0x32d72f(_0x2fb7fa);
    } else {
      _0x46aa16 = await _0x2fb7fa.blob();
      _0xf80d18 = _0x46aa16.size;
    }
    const _0x471d60 = _0x2fb7fa.headers.has("Access-Control-Allow-Origin");
    const _0x176caa = _0xbb3f8d(_0x2fb7fa, {
      crossOrigin: _0x471d60
    });
    _0x176caa.set("Accept-Ranges", "bytes");
    const _0xa212b5 = typeof _0x4665f3 === "string" && /^bytes=(\d*)-(\d*)$/i.exec(_0x4665f3);
    let _0x31e5c3;
    let _0x49dbfe;
    if (_0xa212b5 && (_0xa212b5[1] || _0xa212b5[2])) {
      if (_0xa212b5[1]) {
        _0x31e5c3 = Number(_0xa212b5[1]);
        _0x49dbfe = _0xa212b5[2] ? Number(_0xa212b5[2]) : _0xf80d18 - 1;
      } else {
        const _0x2ca214 = Number(_0xa212b5[2]);
        if (Number.isSafeInteger(_0x2ca214) && _0x2ca214 > 0) {
          _0x31e5c3 = Math.max(0, _0xf80d18 - _0x2ca214);
          _0x49dbfe = _0xf80d18 - 1;
        }
      }
    }
    if (!Number.isSafeInteger(_0x31e5c3) || !Number.isSafeInteger(_0x49dbfe) || _0x31e5c3 < 0 || _0x31e5c3 >= _0xf80d18 || _0x49dbfe < _0x31e5c3) {
      _0x176caa.set("Content-Range", "bytes */" + _0xf80d18);
      _0x176caa.set("Content-Length", "0");
      return new Response(null, {
        status: 416,
        headers: _0x176caa
      });
    }
    _0x49dbfe = Math.min(_0x49dbfe, _0xf80d18 - 1);
    _0x176caa.set("Content-Range", "bytes " + _0x31e5c3 + "-" + _0x49dbfe + "/" + _0xf80d18);
    _0x176caa.set("Content-Length", String(_0x49dbfe - _0x31e5c3 + 1));
    return new Response(head ? null : _0x46aa16.slice(_0x31e5c3, _0x49dbfe + 1, _0x46aa16.type), {
      status: 206,
      headers: _0x176caa
    });
  }
  const _0x14ea4e = {
    cacheAssets: _0x59f948,
    verifyCache: _0x16c66b,
    putVerifiedResponse: _0x1ef8ca,
    pruneContentCache: _0x392099,
    matchContentEntry: _0x4fb847,
    savedEntryComplete: _0x18672a,
    prepareEntries: _0x267089,
    rangeResponse: _0x27ed7e,
    validateManifest: _0x127341,
    pageDirectoryURL: _0x855df5,
    assetHost: _0x403121,
    isBlockedOrInvalidResponse: _0x59d4ae,
    isHtmlBytes: _0x4b24a2,
    extractStreamingSuffix: _0x3ed8ea,
    cfMetaAssetUrl: _0x225dee,
    hostTagFromUrl: _0x593e0e
  };
  Object.defineProperty(_0x14ea4e, "schemaVersion", {
    value: 2,
    enumerable: false
  });
  Object.defineProperty(_0x14ea4e, "shellEpoch", {
    value: _0x25cd65,
    enumerable: false
  });
  globalThis.SSOfflineCore = _0x14ea4e;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = _0x14ea4e;
  }
})();
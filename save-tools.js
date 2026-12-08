(function () {
  var _0x407365 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x224715 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x407365 || _0x224715.indexOf(_0x407365) === -1) {}
})();
(function () {
  'use strict';

  if (window.__ssSaveToolsInstalled) {
    return;
  }
  window.__ssSaveToolsInstalled = true;
  const _0x74f263 = 67108864;
  const _0x142e36 = 50;
  const _0x18a4ed = 2500;
  const _0x2434a0 = /^user\d+(?:_[\d.]+)?\.dat$/i;
  const _0x5cca9a = /^user\d+\.dat$/i;
  const _0x231205 = function (_0x2bf896, _0x501ac7) {
    return Object.prototype.hasOwnProperty.call(_0x2bf896, _0x501ac7);
  };
  const _0x4c218a = new TextEncoder();
  const _0x402d7d = new TextDecoder("utf-8", {
    fatal: true
  });
  let _0x2561f2 = false;
  function _0xdcfa2a() {
    return window.unityInstance && window.unityInstance.Module || window.Module;
  }
  function _0x1ca059() {
    const _0x2ae6bf = _0xdcfa2a();
    if (!_0x2ae6bf) {
      throw new Error("Unity Module not found — is the application loaded?");
    }
    const _0x4600b0 = _0x2ae6bf.__unityIdbfsMount;
    if (!_0x4600b0 || !_0x4600b0.mount || !_0x4600b0.mount.type) {
      throw new Error("__unityIdbfsMount not ready — the save filesystem isn't mounted yet. Get past the title screen and try again.");
    }
    return _0x4600b0;
  }
  function _0xec791c(_0x4b101d) {
    return Boolean(_0x4b101d && _0x4b101d.contents != null && typeof _0x4b101d.contents === "object" && !ArrayBuffer.isView(_0x4b101d.contents) && !(_0x4b101d.contents instanceof ArrayBuffer) && !Array.isArray(_0x4b101d.contents));
  }
  function _0x547741(_0x31d8ce) {
    if (!_0x31d8ce || !_0x31d8ce.contents) {
      return new Uint8Array(0);
    }
    const _0x1ba362 = _0x31d8ce.contents;
    let _0xf10bd6;
    if (_0x1ba362 instanceof Uint8Array) {
      _0xf10bd6 = _0x1ba362;
    } else if (_0x1ba362 instanceof ArrayBuffer) {
      _0xf10bd6 = new Uint8Array(_0x1ba362);
    } else if (ArrayBuffer.isView(_0x1ba362)) {
      _0xf10bd6 = new Uint8Array(_0x1ba362.buffer, _0x1ba362.byteOffset, _0x1ba362.byteLength);
    } else if (Array.isArray(_0x1ba362)) {
      _0xf10bd6 = new Uint8Array(_0x1ba362);
    } else {
      throw new Error("Save file does not contain a byte array.");
    }
    const _0x509782 = Number.isInteger(_0x31d8ce.usedBytes) && _0x31d8ce.usedBytes >= 0 ? Math.min(_0x31d8ce.usedBytes, _0xf10bd6.length) : _0xf10bd6.length;
    return _0xf10bd6.subarray(0, _0x509782);
  }
  const _0x189e3c = function () {
    const _0x26b151 = new Uint8Array(256);
    const _0x57c85d = new Uint8Array(256);
    const _0x5178e4 = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77];
    (function _0x2e17f2() {
      let _0x3dface = 1;
      let _0x23cb24 = 1;
      do {
        _0x3dface = _0x3dface ^ _0x3dface << 1 ^ (_0x3dface & 128 ? 283 : 0);
        _0x3dface &= 255;
        _0x23cb24 ^= _0x23cb24 << 1;
        _0x23cb24 ^= _0x23cb24 << 2;
        _0x23cb24 ^= _0x23cb24 << 4;
        _0x23cb24 &= 255;
        if (_0x23cb24 & 128) {
          _0x23cb24 ^= 9;
        }
        _0x23cb24 &= 255;
        const _0x4f12b9 = _0x23cb24 ^ (_0x23cb24 << 1 | _0x23cb24 >> 7) & 255 ^ (_0x23cb24 << 2 | _0x23cb24 >> 6) & 255 ^ (_0x23cb24 << 3 | _0x23cb24 >> 5) & 255 ^ (_0x23cb24 << 4 | _0x23cb24 >> 4) & 255;
        const _0x53f817 = (_0x4f12b9 ^ 99) & 255;
        _0x26b151[_0x3dface] = _0x53f817;
        _0x57c85d[_0x53f817] = _0x3dface;
      } while (_0x3dface !== 1);
      _0x26b151[0] = 99;
      _0x57c85d[99] = 0;
    })();
    function _0x168a74(_0x7a20b5) {
      return (_0x7a20b5 << 1 ^ (_0x7a20b5 & 128 ? 27 : 0)) & 255;
    }
    function _0x2941c6(_0x2f62c0, _0x16b16c) {
      let _0x2993e9 = 0;
      for (let _0x15ae7d = 0; _0x15ae7d < 8; _0x15ae7d++) {
        if (_0x16b16c & 1) {
          _0x2993e9 ^= _0x2f62c0;
        }
        const _0x408d08 = _0x2f62c0 & 128;
        _0x2f62c0 = _0x2f62c0 << 1 & 255;
        if (_0x408d08) {
          _0x2f62c0 ^= 27;
        }
        _0x16b16c >>= 1;
      }
      return _0x2993e9 & 255;
    }
    function _0x517373(_0x274ac2) {
      const _0x4a4b66 = new Array(60);
      for (let _0x6be81b = 0; _0x6be81b < 8; _0x6be81b++) {
        _0x4a4b66[_0x6be81b] = _0x274ac2[_0x6be81b * 4] << 24 | _0x274ac2[_0x6be81b * 4 + 1] << 16 | _0x274ac2[_0x6be81b * 4 + 2] << 8 | _0x274ac2[_0x6be81b * 4 + 3];
      }
      for (let _0x10506f = 8; _0x10506f < 60; _0x10506f++) {
        let _0x199941 = _0x4a4b66[_0x10506f - 1];
        if (_0x10506f % 8 === 0) {
          _0x199941 = (_0x199941 << 8 | _0x199941 >>> 24) >>> 0;
          _0x199941 = _0x26b151[_0x199941 >>> 24 & 255] << 24 ^ _0x26b151[_0x199941 >>> 16 & 255] << 16 ^ _0x26b151[_0x199941 >>> 8 & 255] << 8 ^ _0x26b151[_0x199941 & 255];
          _0x199941 ^= _0x5178e4[_0x10506f / 8 - 1] << 24;
        } else if (_0x10506f % 8 === 4) {
          _0x199941 = _0x26b151[_0x199941 >>> 24 & 255] << 24 ^ _0x26b151[_0x199941 >>> 16 & 255] << 16 ^ _0x26b151[_0x199941 >>> 8 & 255] << 8 ^ _0x26b151[_0x199941 & 255];
        }
        _0x4a4b66[_0x10506f] = (_0x4a4b66[_0x10506f - 8] ^ _0x199941) >>> 0;
      }
      return _0x4a4b66;
    }
    function _0x296f62(_0x1bb297, _0x26ad91, _0x383d0b) {
      for (let _0x2ae530 = 0; _0x2ae530 < 4; _0x2ae530++) {
        const _0x5a19c1 = _0x26ad91[_0x383d0b * 4 + _0x2ae530];
        _0x1bb297[_0x2ae530] ^= _0x5a19c1 >>> 24 & 255;
        _0x1bb297[4 + _0x2ae530] ^= _0x5a19c1 >>> 16 & 255;
        _0x1bb297[8 + _0x2ae530] ^= _0x5a19c1 >>> 8 & 255;
        _0x1bb297[12 + _0x2ae530] ^= _0x5a19c1 & 255;
      }
    }
    function _0x45246c(_0x36c2d0) {
      let _0x202c2d;
      _0x202c2d = _0x36c2d0[4];
      _0x36c2d0[4] = _0x36c2d0[5];
      _0x36c2d0[5] = _0x36c2d0[6];
      _0x36c2d0[6] = _0x36c2d0[7];
      _0x36c2d0[7] = _0x202c2d;
      _0x202c2d = _0x36c2d0[8];
      _0x36c2d0[8] = _0x36c2d0[10];
      _0x36c2d0[10] = _0x202c2d;
      _0x202c2d = _0x36c2d0[9];
      _0x36c2d0[9] = _0x36c2d0[11];
      _0x36c2d0[11] = _0x202c2d;
      _0x202c2d = _0x36c2d0[15];
      _0x36c2d0[15] = _0x36c2d0[14];
      _0x36c2d0[14] = _0x36c2d0[13];
      _0x36c2d0[13] = _0x36c2d0[12];
      _0x36c2d0[12] = _0x202c2d;
    }
    function _0x9a1c0e(_0x5c488a) {
      let _0x17c224;
      _0x17c224 = _0x5c488a[7];
      _0x5c488a[7] = _0x5c488a[6];
      _0x5c488a[6] = _0x5c488a[5];
      _0x5c488a[5] = _0x5c488a[4];
      _0x5c488a[4] = _0x17c224;
      _0x17c224 = _0x5c488a[8];
      _0x5c488a[8] = _0x5c488a[10];
      _0x5c488a[10] = _0x17c224;
      _0x17c224 = _0x5c488a[9];
      _0x5c488a[9] = _0x5c488a[11];
      _0x5c488a[11] = _0x17c224;
      _0x17c224 = _0x5c488a[12];
      _0x5c488a[12] = _0x5c488a[13];
      _0x5c488a[13] = _0x5c488a[14];
      _0x5c488a[14] = _0x5c488a[15];
      _0x5c488a[15] = _0x17c224;
    }
    function _0x1c22f4(_0x2e273f) {
      for (let _0x4288bd = 0; _0x4288bd < 4; _0x4288bd++) {
        const _0x520af1 = _0x2e273f[_0x4288bd];
        const _0x37f9f7 = _0x2e273f[4 + _0x4288bd];
        const _0x4e0e70 = _0x2e273f[8 + _0x4288bd];
        const _0x4983b3 = _0x2e273f[12 + _0x4288bd];
        _0x2e273f[_0x4288bd] = _0x168a74(_0x520af1) ^ (_0x168a74(_0x37f9f7) ^ _0x37f9f7) ^ _0x4e0e70 ^ _0x4983b3;
        _0x2e273f[4 + _0x4288bd] = _0x520af1 ^ _0x168a74(_0x37f9f7) ^ (_0x168a74(_0x4e0e70) ^ _0x4e0e70) ^ _0x4983b3;
        _0x2e273f[8 + _0x4288bd] = _0x520af1 ^ _0x37f9f7 ^ _0x168a74(_0x4e0e70) ^ (_0x168a74(_0x4983b3) ^ _0x4983b3);
        _0x2e273f[12 + _0x4288bd] = _0x168a74(_0x520af1) ^ _0x520af1 ^ _0x37f9f7 ^ _0x4e0e70 ^ _0x168a74(_0x4983b3);
      }
    }
    function _0x41848b(_0x328d3d) {
      for (let _0x41562a = 0; _0x41562a < 4; _0x41562a++) {
        const _0xa80332 = _0x328d3d[_0x41562a];
        const _0x4cdd29 = _0x328d3d[4 + _0x41562a];
        const _0x5eacfa = _0x328d3d[8 + _0x41562a];
        const _0x4db0a4 = _0x328d3d[12 + _0x41562a];
        _0x328d3d[_0x41562a] = _0x2941c6(_0xa80332, 14) ^ _0x2941c6(_0x4cdd29, 11) ^ _0x2941c6(_0x5eacfa, 13) ^ _0x2941c6(_0x4db0a4, 9);
        _0x328d3d[4 + _0x41562a] = _0x2941c6(_0xa80332, 9) ^ _0x2941c6(_0x4cdd29, 14) ^ _0x2941c6(_0x5eacfa, 11) ^ _0x2941c6(_0x4db0a4, 13);
        _0x328d3d[8 + _0x41562a] = _0x2941c6(_0xa80332, 13) ^ _0x2941c6(_0x4cdd29, 9) ^ _0x2941c6(_0x5eacfa, 14) ^ _0x2941c6(_0x4db0a4, 11);
        _0x328d3d[12 + _0x41562a] = _0x2941c6(_0xa80332, 11) ^ _0x2941c6(_0x4cdd29, 13) ^ _0x2941c6(_0x5eacfa, 9) ^ _0x2941c6(_0x4db0a4, 14);
      }
    }
    function _0x5262dd(_0x33a05b, _0x32eb00) {
      const _0xdba08a = new Uint8Array(16);
      for (let _0x32178e = 0; _0x32178e < 16; _0x32178e++) {
        _0xdba08a[_0x32178e % 4 * 4 + Math.floor(_0x32178e / 4)] = _0x33a05b[_0x32178e];
      }
      _0x296f62(_0xdba08a, _0x32eb00, 0);
      for (let _0x534cb1 = 1; _0x534cb1 < 14; _0x534cb1++) {
        for (let _0xfd6aaa = 0; _0xfd6aaa < 16; _0xfd6aaa++) {
          _0xdba08a[_0xfd6aaa] = _0x26b151[_0xdba08a[_0xfd6aaa]];
        }
        _0x45246c(_0xdba08a);
        _0x1c22f4(_0xdba08a);
        _0x296f62(_0xdba08a, _0x32eb00, _0x534cb1);
      }
      for (let _0x1ea412 = 0; _0x1ea412 < 16; _0x1ea412++) {
        _0xdba08a[_0x1ea412] = _0x26b151[_0xdba08a[_0x1ea412]];
      }
      _0x45246c(_0xdba08a);
      _0x296f62(_0xdba08a, _0x32eb00, 14);
      const _0x3a80d7 = new Uint8Array(16);
      for (let _0x3acc5f = 0; _0x3acc5f < 16; _0x3acc5f++) {
        _0x3a80d7[_0x3acc5f] = _0xdba08a[_0x3acc5f % 4 * 4 + Math.floor(_0x3acc5f / 4)];
      }
      return _0x3a80d7;
    }
    function _0x447f91(_0x2b91b7, _0x122216) {
      const _0x2385de = new Uint8Array(16);
      for (let _0x713140 = 0; _0x713140 < 16; _0x713140++) {
        _0x2385de[_0x713140 % 4 * 4 + Math.floor(_0x713140 / 4)] = _0x2b91b7[_0x713140];
      }
      _0x296f62(_0x2385de, _0x122216, 14);
      for (let _0x1e82cd = 13; _0x1e82cd >= 1; _0x1e82cd--) {
        _0x9a1c0e(_0x2385de);
        for (let _0x31c298 = 0; _0x31c298 < 16; _0x31c298++) {
          _0x2385de[_0x31c298] = _0x57c85d[_0x2385de[_0x31c298]];
        }
        _0x296f62(_0x2385de, _0x122216, _0x1e82cd);
        _0x41848b(_0x2385de);
      }
      _0x9a1c0e(_0x2385de);
      for (let _0x2aa84d = 0; _0x2aa84d < 16; _0x2aa84d++) {
        _0x2385de[_0x2aa84d] = _0x57c85d[_0x2385de[_0x2aa84d]];
      }
      _0x296f62(_0x2385de, _0x122216, 0);
      const _0x4f9e00 = new Uint8Array(16);
      for (let _0x53d7c6 = 0; _0x53d7c6 < 16; _0x53d7c6++) {
        _0x4f9e00[_0x53d7c6] = _0x2385de[_0x53d7c6 % 4 * 4 + Math.floor(_0x53d7c6 / 4)];
      }
      return _0x4f9e00;
    }
    return {
      ecbEncrypt: function (_0x5710da, _0x2a17da) {
        if (!_0x5710da.length || _0x5710da.length % 16) {
          throw new Error("Invalid AES block length.");
        }
        const _0x40084b = _0x517373(_0x2a17da);
        const _0x193ed9 = new Uint8Array(_0x5710da.length);
        for (let _0x383d28 = 0; _0x383d28 < _0x5710da.length; _0x383d28 += 16) {
          _0x193ed9.set(_0x5262dd(_0x5710da.subarray(_0x383d28, _0x383d28 + 16), _0x40084b), _0x383d28);
        }
        return _0x193ed9;
      },
      ecbDecrypt: function (_0x59b4c2, _0x454529) {
        if (!_0x59b4c2.length || _0x59b4c2.length % 16) {
          throw new Error("Invalid AES ciphertext length.");
        }
        const _0xebc3ee = _0x517373(_0x454529);
        const _0x33921b = new Uint8Array(_0x59b4c2.length);
        for (let _0x1f933b = 0; _0x1f933b < _0x59b4c2.length; _0x1f933b += 16) {
          _0x33921b.set(_0x447f91(_0x59b4c2.subarray(_0x1f933b, _0x1f933b + 16), _0xebc3ee), _0x1f933b);
        }
        return _0x33921b;
      }
    };
  }();
  const _0x3c6fb0 = _0x4c218a.encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
  const _0x1034c3 = [0, 1, 0, 0, 0, 255, 255, 255, 255, 1, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0];
  function _0x4327c7(_0x2ac222) {
    const _0x54aadd = [];
    for (let _0x4673f8 = 0; _0x4673f8 < _0x2ac222.length; _0x4673f8 += 32768) {
      _0x54aadd.push(String.fromCharCode.apply(null, _0x2ac222.subarray(_0x4673f8, _0x4673f8 + 32768)));
    }
    return btoa(_0x54aadd.join(""));
  }
  function _0x757449(_0x3dcfcd) {
    const _0x1dce5b = atob(_0x3dcfcd);
    const _0x1c03b8 = new Uint8Array(_0x1dce5b.length);
    for (let _0x4b5c03 = 0; _0x4b5c03 < _0x1dce5b.length; _0x4b5c03++) {
      _0x1c03b8[_0x4b5c03] = _0x1dce5b.charCodeAt(_0x4b5c03);
    }
    return _0x1c03b8;
  }
  function _0x54a2(_0x521b20) {
    const _0x3e5814 = 16 - _0x521b20.length % 16;
    const _0x2820a5 = new Uint8Array(_0x521b20.length + _0x3e5814);
    _0x2820a5.set(_0x521b20);
    _0x2820a5.fill(_0x3e5814, _0x521b20.length);
    return _0x2820a5;
  }
  function _0x3c5b1f(_0xc6f632) {
    if (!_0xc6f632.length || _0xc6f632.length % 16) {
      throw new Error("Invalid padded plaintext length.");
    }
    const _0x4e36bf = _0xc6f632[_0xc6f632.length - 1];
    if (_0x4e36bf < 1 || _0x4e36bf > 16 || _0x4e36bf > _0xc6f632.length) {
      throw new Error("Corrupt save: invalid PKCS7 padding.");
    }
    for (let _0x1630e3 = _0xc6f632.length - _0x4e36bf; _0x1630e3 < _0xc6f632.length; _0x1630e3++) {
      if (_0xc6f632[_0x1630e3] !== _0x4e36bf) {
        throw new Error("Corrupt save: inconsistent PKCS7 padding.");
      }
    }
    return _0xc6f632.subarray(0, _0xc6f632.length - _0x4e36bf);
  }
  function _0x431e62(_0x2ca7a7) {
    if (!Number.isSafeInteger(_0x2ca7a7) || _0x2ca7a7 < 0 || _0x2ca7a7 > _0x74f263) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x1a71ef = [];
    do {
      const _0x2c70e4 = _0x2ca7a7 % 128;
      _0x2ca7a7 = Math.floor(_0x2ca7a7 / 128);
      _0x1a71ef.push(_0x2c70e4 | (_0x2ca7a7 ? 128 : 0));
    } while (_0x2ca7a7);
    return _0x1a71ef;
  }
  function _0xdc9f90(_0xb9d86e) {
    if (!_0xb9d86e || _0xb9d86e.length < _0x1034c3.length + 3) {
      return false;
    }
    for (let _0x1fbfb0 = 0; _0x1fbfb0 < _0x1034c3.length; _0x1fbfb0++) {
      if (_0xb9d86e[_0x1fbfb0] !== _0x1034c3[_0x1fbfb0]) {
        return false;
      }
    }
    return _0xb9d86e[_0xb9d86e.length - 1] === 11;
  }
  function _0xa261c1(_0x57a217) {
    if (!_0x57a217 || _0x57a217.length < _0x1034c3.length + 1 + 24 + 1) {
      throw new Error("Save file is too short.");
    }
    for (let _0x4a7c91 = 0; _0x4a7c91 < _0x1034c3.length; _0x4a7c91++) {
      if (_0x57a217[_0x4a7c91] !== _0x1034c3[_0x4a7c91]) {
        throw new Error("Invalid save header.");
      }
    }
    const _0x21d8a5 = _0x57a217.length - 1;
    if (_0x57a217[_0x21d8a5] !== 11) {
      throw new Error("Missing save terminator.");
    }
    let _0x462b80 = _0x1034c3.length;
    let _0x23b9ff = 0;
    let _0x4aa650 = false;
    for (let _0x8625a3 = 0; _0x8625a3 < 5; _0x8625a3++) {
      if (_0x462b80 >= _0x21d8a5) {
        throw new Error("Truncated save length prefix.");
      }
      const _0x305da0 = _0x57a217[_0x462b80++];
      _0x23b9ff += (_0x305da0 & 127) * Math.pow(128, _0x8625a3);
      if (!(_0x305da0 & 128)) {
        _0x4aa650 = true;
        break;
      }
    }
    if (!_0x4aa650) {
      throw new Error("Invalid save length prefix.");
    }
    if (_0x23b9ff > _0x74f263) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    if (_0x23b9ff !== _0x21d8a5 - _0x462b80) {
      throw new Error("Save base64 byte count does not match its length prefix.");
    }
    if (!_0x23b9ff || _0x23b9ff % 4) {
      throw new Error("Invalid save base64 length.");
    }
    const _0x5d47d5 = _0x402d7d.decode(_0x57a217.subarray(_0x462b80, _0x21d8a5));
    if (/[^A-Za-z0-9+/=]/.test(_0x5d47d5)) {
      throw new Error("Invalid save base64 characters.");
    }
    const _0x4e5fab = _0x5d47d5.indexOf("=");
    if (_0x4e5fab !== -1 && (_0x4e5fab < _0x5d47d5.length - 2 || !/^={1,2}$/.test(_0x5d47d5.slice(_0x4e5fab)))) {
      throw new Error("Invalid save base64 padding.");
    }
    let _0x32b825;
    try {
      _0x32b825 = _0x757449(_0x5d47d5);
    } catch (_0x2dded7) {
      throw new Error("Invalid save base64 encoding.");
    }
    if (!_0x32b825.length || _0x32b825.length % 16) {
      throw new Error("Corrupt save: AES ciphertext is not a whole number of blocks.");
    }
    return _0x402d7d.decode(_0x3c5b1f(_0x189e3c.ecbDecrypt(_0x32b825, _0x3c6fb0)));
  }
  function _0x1c0715(_0x32d205) {
    if (typeof _0x32d205 !== "string") {
      throw new Error("Save payload must serialize to a JSON string.");
    }
    if (_0x32d205.length > _0x74f263) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x436fdd = _0x4c218a.encode(_0x32d205);
    const _0x3b73ed = _0x436fdd.length + 16 - _0x436fdd.length % 16;
    if (Math.ceil(_0x3b73ed / 3) * 4 > _0x74f263) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x3b4a9f = _0x189e3c.ecbEncrypt(_0x54a2(_0x436fdd), _0x3c6fb0);
    const _0x3ab2b2 = _0x4327c7(_0x3b4a9f);
    if (_0x3ab2b2.length > _0x74f263) {
      throw new Error("Save base64 payload exceeds the 64 MiB limit.");
    }
    const _0x23746f = _0x4c218a.encode(_0x3ab2b2);
    const _0xda1dd0 = _0x431e62(_0x23746f.length);
    const _0x2b3b08 = new Uint8Array(_0x1034c3.length + _0xda1dd0.length + _0x23746f.length + 1);
    let _0xcb8d86 = 0;
    _0x2b3b08.set(_0x1034c3, _0xcb8d86);
    _0xcb8d86 += _0x1034c3.length;
    _0x2b3b08.set(_0xda1dd0, _0xcb8d86);
    _0xcb8d86 += _0xda1dd0.length;
    _0x2b3b08.set(_0x23746f, _0xcb8d86);
    _0xcb8d86 += _0x23746f.length;
    _0x2b3b08[_0xcb8d86] = 11;
    return _0x2b3b08;
  }
  function _0x3e8b95() {
    const _0x4c44a5 = _0x1ca059();
    const _0x3cd369 = [];
    function _0x589035(_0x3292fe, _0x5f2b46, _0x763e4d) {
      if (_0x763e4d > 6 || !_0xec791c(_0x3292fe)) {
        return;
      }
      for (const _0x2fd8fa in _0x3292fe.contents) {
        if (!_0x231205(_0x3292fe.contents, _0x2fd8fa) || _0x2fd8fa === "." || _0x2fd8fa === "..") {
          continue;
        }
        const _0x38c9da = _0x3292fe.contents[_0x2fd8fa];
        const _0x58d46d = _0x5f2b46 + "/" + _0x2fd8fa;
        if (_0xec791c(_0x38c9da)) {
          if (/restore_?points|backup/i.test(_0x2fd8fa)) {
            continue;
          }
          _0x589035(_0x38c9da, _0x58d46d, _0x763e4d + 1);
        } else if (_0x38c9da && _0x2434a0.test(_0x2fd8fa)) {
          _0x3cd369.push({
            path: _0x58d46d,
            node: _0x38c9da,
            parent: _0x3292fe,
            name: _0x2fd8fa
          });
        }
      }
    }
    _0x589035(_0x4c44a5, "/idbfs", 0);
    _0x3cd369.sort(function (_0x149cc0, _0x292abe) {
      return _0x149cc0.name.localeCompare(_0x292abe.name, undefined, {
        numeric: true
      });
    });
    return _0x3cd369;
  }
  function _0x5bae91(_0x27c4a7) {
    const _0x121ba0 = _0x3e8b95();
    if (!_0x121ba0.length) {
      throw new Error("No player-slot saves (userN.dat) found under /idbfs. Create/enter a save slot first, then retry.");
    }
    if (_0x27c4a7 == null || _0x27c4a7 === "") {
      return _0x121ba0.find(function (_0x256780) {
        return _0x5cca9a.test(_0x256780.name);
      }) || _0x121ba0[0];
    }
    if (typeof _0x27c4a7 !== "string") {
      throw new Error("Save name/path must be a string.");
    }
    const _0x32e3f2 = _0x27c4a7.replace(/\\/g, "/");
    const _0x39ea6f = _0x32e3f2.lastIndexOf("/");
    const _0x1779ba = _0x32e3f2.slice(_0x39ea6f + 1).toLowerCase();
    const _0x1a8c13 = _0x39ea6f >= 0 ? _0x32e3f2.slice(0, _0x39ea6f).toLowerCase() : null;
    function _0x34e3da(_0x235df6) {
      return _0x1a8c13 === null || _0x235df6.path.slice(0, _0x235df6.path.lastIndexOf("/")).toLowerCase() === _0x1a8c13;
    }
    let _0x252d56 = _0x121ba0.filter(function (_0x207ee5) {
      return _0x34e3da(_0x207ee5) && _0x207ee5.name.toLowerCase() === _0x1779ba;
    });
    if (!_0x252d56.length && _0x5cca9a.test(_0x1779ba)) {
      const _0x4e3a7d = _0x1779ba.replace(/\.dat$/i, "");
      const _0x6bcf29 = new RegExp("^" + _0x4e3a7d + "_[\\d.]+\\.dat$", "i");
      _0x252d56 = _0x121ba0.filter(function (_0x3b11a0) {
        return _0x34e3da(_0x3b11a0) && _0x6bcf29.test(_0x3b11a0.name);
      });
    }
    if (!_0x252d56.length) {
      throw new Error("Save '" + _0x27c4a7 + "' not found. Available slots:\n  " + _0x121ba0.map(function (_0x1c37d2) {
        return _0x1c37d2.path;
      }).join("\n  "));
    }
    if (new Set(_0x252d56.map(function (_0x2b8e58) {
      return _0x2b8e58.parent;
    })).size > 1) {
      throw new Error("Save directory is ambiguous; pass a full save path.");
    }
    return _0x252d56[0];
  }
  function _0x4978d4(_0x551511) {
    const _0x2182f6 = _0x3e8b95();
    const _0x21d954 = Array.from(new Set(_0x2182f6.map(function (_0x361fe2) {
      return _0x361fe2.parent;
    })));
    if (_0x551511 != null && typeof _0x551511 !== "string") {
      throw new Error("Save name/path must be a string.");
    }
    const _0x17b257 = (_0x551511 || "").replace(/\\/g, "/");
    const _0x55049d = _0x17b257.indexOf("/") !== -1;
    if (!_0x55049d && _0x21d954.length > 1) {
      throw new Error("Save directory is ambiguous; pass an existing full bare-slot path.");
    }
    if (_0x55049d) {
      const _0x527866 = _0x2182f6.find(function (_0x2faeb9) {
        return _0x2faeb9.path.toLowerCase() === _0x17b257.toLowerCase();
      });
      if (_0x527866) {
        if (!_0x5cca9a.test(_0x527866.name)) {
          throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
        }
        return {
          path: _0x527866.path,
          name: _0x527866.name,
          parent: _0x527866.parent,
          node: _0x527866.node,
          directoryPlan: null
        };
      }
      const _0x52781f = _0x17b257.replace(/\/+/g, "/");
      const _0x37ddb0 = _0x52781f.lastIndexOf("/");
      const _0xbb833a = _0x52781f.slice(0, _0x37ddb0);
      const _0xdb58cd = _0x52781f.slice(_0x37ddb0 + 1);
      if (_0x5cca9a.test(_0xdb58cd) && /^user[1-4]\.dat$/i.test(_0xdb58cd)) {
        const _0x2cf680 = _0x2182f6.find(function (_0x31a8be) {
          const _0x5da288 = _0x31a8be.path.slice(0, _0x31a8be.path.lastIndexOf("/"));
          return _0x5cca9a.test(_0x31a8be.name) && _0x5da288.toLowerCase() === _0xbb833a.toLowerCase();
        }) || _0x2182f6.find(function (_0x68dcd9) {
          const _0x4cff20 = _0x68dcd9.path.slice(0, _0x68dcd9.path.lastIndexOf("/"));
          return _0x4cff20.toLowerCase() === _0xbb833a.toLowerCase();
        });
        if (_0x2cf680) {
          const _0x5caa89 = _0x2cf680.path.slice(0, _0x2cf680.path.lastIndexOf("/"));
          const _0x479671 = _0xdb58cd.toLowerCase();
          return {
            path: _0x5caa89 + "/" + _0x479671,
            name: _0x479671,
            parent: _0x2cf680.parent,
            node: null,
            directoryPlan: null
          };
        }
      }
      throw new Error("Choose an existing full bare-slot path or a bare slot such as user1.dat.");
    }
    let _0xafb46d = _0x17b257;
    if (!_0xafb46d && _0x2182f6.length) {
      _0xafb46d = _0x5bae91().name.replace(/(_[\d.]+)?\.dat$/i, ".dat");
    }
    _0xafb46d = _0xafb46d || "user1.dat";
    if (!_0x5cca9a.test(_0xafb46d)) {
      throw new Error("Choose a bare player slot, e.g. user1.dat.");
    }
    const _0x1dc45e = _0x2182f6.find(function (_0x396f1d) {
      return _0x396f1d.name.toLowerCase() === _0xafb46d.toLowerCase();
    });
    if (_0x1dc45e) {
      return {
        path: _0x1dc45e.path,
        name: _0x1dc45e.name,
        parent: _0x1dc45e.parent,
        node: _0x1dc45e.node,
        directoryPlan: null
      };
    }
    if (!/^user[1-4]\.dat$/i.test(_0xafb46d)) {
      throw new Error("Choose user1.dat, user2.dat, user3.dat or user4.dat.");
    }
    _0xafb46d = _0xafb46d.toLowerCase();
    if (_0x21d954.length === 1) {
      const _0x509b4a = _0x2182f6[0].path.slice(0, _0x2182f6[0].path.lastIndexOf("/"));
      return {
        path: _0x509b4a + "/" + _0xafb46d,
        name: _0xafb46d,
        parent: _0x21d954[0],
        node: null,
        directoryPlan: null
      };
    }
    const _0x3c9315 = _0x1ca059();
    const _0x82977f = Object.keys(_0x3c9315.contents).filter(function (_0x9e29e5) {
      return _0x9e29e5 !== "." && _0x9e29e5 !== "..";
    });
    if (_0x82977f.length !== 1 || !/^[0-9a-f]{32}$/i.test(_0x82977f[0]) || !_0xec791c(_0x3c9315.contents[_0x82977f[0]])) {
      throw new Error("Save directory is ambiguous or not ready; no slot was created.");
    }
    const _0xf2eac2 = _0x3c9315.contents[_0x82977f[0]];
    const _0x32bfc3 = "/idbfs/" + _0x82977f[0];
    const _0x356a2b = _0xf2eac2.contents.default;
    if (_0x356a2b && !_0xec791c(_0x356a2b)) {
      throw new Error("Save destination is not a directory.");
    }
    return {
      path: _0x32bfc3 + "/default/" + _0xafb46d,
      name: _0xafb46d,
      parent: _0x356a2b || null,
      node: null,
      directoryPlan: _0x356a2b ? null : {
        parent: _0xf2eac2,
        path: _0x32bfc3,
        name: "default"
      }
    };
  }
  function _0x259314(_0x23c736, _0x2aa85a, _0xa57bcf) {
    if (_0x23c736 && typeof _0x23c736[_0x2aa85a] === "function") {
      return _0x23c736[_0x2aa85a].bind(_0x23c736);
    }
    if (_0x23c736 && _0x23c736.FS && typeof _0x23c736.FS[_0xa57bcf] === "function") {
      return _0x23c736.FS[_0xa57bcf].bind(_0x23c736.FS);
    }
    return null;
  }
  function _0x2890d6() {
    const _0x27e0ed = [];
    function _0x3b595f(_0x23bb18, _0x2ca3c8, _0x1f356b, _0x308d9f) {
      const _0x2802b6 = _0x27e0ed.find(function (_0x50233c) {
        return _0x50233c.parent === _0x23bb18 && _0x50233c.name === _0x2ca3c8;
      });
      if (_0x2802b6) {
        return _0x2802b6;
      }
      const _0x5a4aad = _0x231205(_0x23bb18.contents, _0x2ca3c8);
      const _0x339966 = _0x5a4aad ? _0x23bb18.contents[_0x2ca3c8] : null;
      if (_0x5a4aad && (!_0x339966 || _0xec791c(_0x339966))) {
        throw new Error("Import target '" + _0x2ca3c8 + "' is not a file.");
      }
      const _0x2320ad = {
        existed: _0x5a4aad,
        prevContents: _0x5a4aad ? _0x547741(_0x339966).slice() : null,
        usedBytes: _0x5a4aad ? _0x339966.usedBytes : undefined,
        timestamp: _0x5a4aad ? _0x339966.timestamp : undefined,
        isModified: _0x5a4aad ? _0x339966.isModified : undefined,
        parent: _0x23bb18,
        name: _0x2ca3c8,
        fullPath: typeof _0x1f356b === "string" ? _0x1f356b : null,
        expectDir: Boolean(_0x308d9f),
        node: _0x339966,
        entryDescriptor: Object.getOwnPropertyDescriptor(_0x23bb18.contents, _0x2ca3c8),
        descriptors: {}
      };
      if (_0x5a4aad) {
        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (_0x2ae129) {
          _0x2320ad.descriptors[_0x2ae129] = Object.getOwnPropertyDescriptor(_0x339966, _0x2ae129);
        });
      }
      _0x27e0ed.push(_0x2320ad);
      return _0x2320ad;
    }
    function _0x4f9ed3(_0x28c838, _0x30e232) {
      const _0x3c1680 = _0x28c838.descriptors[_0x30e232];
      if (!_0x3c1680) {
        delete _0x28c838.node[_0x30e232];
        return;
      }
      const _0x1a5320 = Object.assign({}, _0x3c1680);
      if ("value" in _0x1a5320) {
        if (_0x30e232 === "contents") {
          _0x1a5320.value = _0x3c1680.writable || _0x3c1680.configurable ? _0x28c838.prevContents : _0x3c1680.value;
        } else {
          _0x1a5320.value = _0x28c838[_0x30e232];
        }
      }
      Object.defineProperty(_0x28c838.node, _0x30e232, _0x1a5320);
    }
    function _0x38ba2a() {
      let _0x30688c = null;
      for (let _0x45f9f6 = _0x27e0ed.length - 1; _0x45f9f6 >= 0; _0x45f9f6--) {
        const _0x54f3c8 = _0x27e0ed[_0x45f9f6];
        if (!_0x54f3c8.existed) {
          try {
            if (_0x54f3c8.fullPath && _0x231205(_0x54f3c8.parent.contents, _0x54f3c8.name)) {
              const _0x2b6b45 = _0xdcfa2a();
              const _0xc243ba = _0x54f3c8.expectDir ? _0x259314(_0x2b6b45, "FS_rmdir", "rmdir") : _0x259314(_0x2b6b45, "FS_unlink", "unlink");
              if (_0xc243ba) {
                try {
                  _0xc243ba(_0x54f3c8.fullPath);
                } catch (_0x101a09) {}
              }
            }
            if (_0x231205(_0x54f3c8.parent.contents, _0x54f3c8.name)) {
              delete _0x54f3c8.parent.contents[_0x54f3c8.name];
            }
            try {
              const _0x1cce2e = _0x1ca059().mount;
              if (_0x1cce2e && _0x54f3c8.fullPath) {
                if (_0x1cce2e.__ssDirtyPaths) {
                  _0x1cce2e.__ssDirtyPaths.delete(_0x54f3c8.fullPath);
                }
                if (_0x1cce2e.__ssDeletedPaths) {
                  _0x1cce2e.__ssDeletedPaths.delete(_0x54f3c8.fullPath);
                }
              }
            } catch (_0x3eb6c6) {}
          } catch (_0x231da4) {
            if (!_0x30688c) {
              _0x30688c = _0x231da4;
            }
          }
          continue;
        }
        ["contents", "usedBytes", "timestamp", "isModified"].forEach(function (_0x467e67) {
          try {
            _0x4f9ed3(_0x54f3c8, _0x467e67);
          } catch (_0x25b16f) {
            if (!_0x30688c) {
              _0x30688c = _0x25b16f;
            }
          }
        });
        try {
          Object.defineProperty(_0x54f3c8.parent.contents, _0x54f3c8.name, _0x54f3c8.entryDescriptor);
        } catch (_0x3ffcfc) {
          if (!_0x30688c) {
            _0x30688c = _0x3ffcfc;
          }
        }
        try {
          const _0x5a02bb = _0x1ca059().mount;
          if (_0x5a02bb && _0x54f3c8.fullPath) {
            if (_0x5a02bb.__ssDirtyPaths) {
              _0x5a02bb.__ssDirtyPaths.delete(_0x54f3c8.fullPath);
            }
            if (_0x5a02bb.__ssDeletedPaths) {
              _0x5a02bb.__ssDeletedPaths.delete(_0x54f3c8.fullPath);
            }
          }
        } catch (_0x4ff74b) {}
      }
      if (_0x30688c) {
        throw _0x30688c;
      }
    }
    return {
      snapshot: _0x3b595f,
      rollback: _0x38ba2a
    };
  }
  function _0x4b6299(_0x509524, _0x2a8a1d, _0x206487) {
    const _0x190759 = new Blob([_0x509524], {
      type: _0x206487 || "application/octet-stream"
    });
    const _0xa9bbd9 = document.createElement("a");
    const _0x1c77c1 = URL.createObjectURL(_0x190759);
    try {
      _0xa9bbd9.href = _0x1c77c1;
      _0xa9bbd9.download = _0x2a8a1d;
      (document.body || document.documentElement).appendChild(_0xa9bbd9);
      _0xa9bbd9.click();
    } finally {
      _0xa9bbd9.remove();
      setTimeout(function () {
        try {
          URL.revokeObjectURL(_0x1c77c1);
        } catch (_0x3c11ed) {}
      }, 60000);
    }
  }
  function _0xb49d1e(_0x309274) {
    return Boolean(_0x309274.mount.idbPersistState || _0x309274.mount.syncing);
  }
  function _0x5ca6c2(_0x2871d9, _0x4b34a2) {
    const _0x91ebec = _0x2871d9.mount;
    if (typeof _0x91ebec.type.syncfs !== "function") {
      throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
    }
    _0x91ebec.type.syncfs(_0x91ebec, false, _0x4b34a2);
  }
  function _0xe174f6(_0x4d4d92) {
    return _0x4d4d92 !== null && typeof _0x4d4d92 === "object";
  }
  function _0x413087(_0x27df76) {
    let _0x5c6651;
    if (_0x27df76 instanceof Uint8Array || _0x27df76 instanceof ArrayBuffer) {
      const _0x4a9db4 = _0x27df76 instanceof Uint8Array ? _0x27df76 : new Uint8Array(_0x27df76);
      _0x5c6651 = JSON.parse(_0xdc9f90(_0x4a9db4) ? _0xa261c1(_0x4a9db4) : _0x402d7d.decode(_0x4a9db4));
    } else if (_0xe174f6(_0x27df76)) {
      _0x5c6651 = _0x27df76;
    } else if (typeof _0x27df76 === "string") {
      try {
        _0x5c6651 = JSON.parse(_0x27df76);
      } catch (_0x42655d) {
        throw new Error("Input is not valid JSON: " + _0x42655d.message);
      }
    } else {
      throw new Error("Unsupported import input type: " + typeof _0x27df76);
    }
    if (!_0xe174f6(_0x5c6651)) {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} object.");
    }
    if (typeof _0x5c6651.data === "string" && _0x5c6651.data.length > 32) {
      let _0x546367 = null;
      try {
        _0x546367 = _0x757449(_0x5c6651.data);
      } catch (_0x2956e9) {}
      if (_0x546367 && _0xdc9f90(_0x546367)) {
        console.log("[ssSave] input is a .dat wrapper — decrypting its embedded save.");
        _0x5c6651 = JSON.parse(_0xa261c1(_0x546367));
      }
    }
    if (_0xe174f6(_0x5c6651) && _0xe174f6(_0x5c6651.saveGameData)) {
      console.log("[ssSave] unwrapping saveGameData -> bare slot save.");
      _0x5c6651 = _0x5c6651.saveGameData;
    }
    if (_0x5c6651 === null || typeof _0x5c6651 !== "object" || _0x5c6651.playerData === null || typeof _0x5c6651.playerData !== "object") {
      throw new Error("This doesn't look like a valid save — expected a {playerData, sceneData} object (optionally wrapped in saveGameData).");
    }
    console.log("[ssSave] re-encrypting normalized player save.");
    return _0x1c0715(JSON.stringify(_0x5c6651));
  }
  function _0x40d2ee(_0x6eaa86, _0x258e20, _0x5c726f) {
    const _0x417ee7 = typeof _0x5c726f === "function" ? _0x5c726f : null;
    const _0x446751 = performance.now();
    const _0x2bd318 = [];
    let _0x1e3866 = false;
    let _0x16a3d6 = false;
    let _0x148f52 = false;
    let _0x2b96fc = false;
    let _0x4f165f = null;
    function _0x3051a3(_0x488ff6, _0x3c90c1) {
      if (_0x16a3d6) {
        return;
      }
      _0x16a3d6 = true;
      let _0x35162a = _0x488ff6 ? _0x488ff6 instanceof Error ? _0x488ff6 : new Error(String(_0x488ff6)) : null;
      try {
        if (_0x35162a && _0x4f165f) {
          _0x4f165f.rollback();
        }
      } catch (_0x3b03bb) {
        const _0x25e5a7 = new Error("Import failed and MEMFS rollback reported an error: " + _0x3b03bb.message);
        _0x25e5a7.cause = _0x35162a;
        _0x25e5a7.rollbackError = _0x3b03bb;
        _0x35162a = _0x25e5a7;
      } finally {
        if (_0x2b96fc) {
          window.__ssSaveImporting = Math.max(0, (Number(window.__ssSaveImporting) || 1) - 1);
          _0x2b96fc = false;
        }
        if (_0x148f52) {
          _0x2561f2 = false;
          _0x148f52 = false;
        }
      }
      if (_0x35162a) {
        console.error("[ssSave] import failed:", _0x35162a);
      } else {
        console.log("[ssSave] ✓ flushed to IndexedDB (live refresh enabled — no tab reload needed).");
      }
      if (_0x417ee7) {
        try {
          _0x417ee7(_0x35162a, _0x2bd318.slice());
        } catch (_0x3c45b9) {
          console.error("[ssSave] onComplete error:", _0x3c45b9);
        }
      } else if (_0x35162a && _0x3c90c1) {
        throw _0x35162a;
      }
    }
    function _0x203a9f(_0x5554e6) {
      if (_0x16a3d6) {
        return;
      }
      try {
        if (_0x1e3866 && performance.now() - _0x446751 >= _0x18a4ed) {
          throw new Error("Save filesystem remained busy for 2500 ms; import was not started.");
        }
        const _0x402035 = _0x1ca059();
        if (_0x2561f2 || _0xb49d1e(_0x402035)) {
          if (!_0x417ee7) {
            throw new Error("Save filesystem is busy flushing/populating or another import is in flight. Retry when idle, or supply an onComplete callback to wait briefly.");
          }
          _0x1e3866 = true;
          setTimeout(function () {
            _0x203a9f(false);
          }, _0x142e36);
          return;
        }
        _0x2561f2 = true;
        _0x148f52 = true;
        window.__ssSaveImporting = (Number(window.__ssSaveImporting) || 0) + 1;
        _0x2b96fc = true;
        if (typeof _0x402035.mount.type.syncfs !== "function") {
          throw new Error("IDBFS.syncfs not available on mount.type — cannot persist.");
        }
        const _0x2b00d9 = _0x413087(_0x6eaa86);
        const _0x275edd = _0x4978d4(_0x258e20);
        const _0x3b8a4c = _0xdcfa2a();
        const _0x18d411 = _0x259314(_0x3b8a4c, "FS_createDataFile", "createDataFile");
        if (!_0x275edd.node && !_0x18d411) {
          throw new Error("Save filesystem cannot create a slot yet.");
        }
        _0x4f165f = _0x2890d6();
        if (_0x275edd.directoryPlan) {
          const _0x30acc1 = _0x275edd.directoryPlan;
          const _0x560bf4 = _0x259314(_0x3b8a4c, "FS_createPath", "createPath");
          if (!_0x560bf4) {
            throw new Error("Save filesystem cannot create its directory yet.");
          }
          _0x4f165f.snapshot(_0x30acc1.parent, _0x30acc1.name, _0x30acc1.path + "/" + _0x30acc1.name, true);
          _0x560bf4(_0x30acc1.path, _0x30acc1.name, true, true);
          _0x275edd.parent = _0x30acc1.parent.contents[_0x30acc1.name];
          if (!_0xec791c(_0x275edd.parent)) {
            throw new Error("Save directory creation failed.");
          }
        }
        const _0x3bacfb = _0x275edd.parent;
        if (!_0xec791c(_0x3bacfb) || !_0x5cca9a.test(_0x275edd.name)) {
          throw new Error("Refusing to write outside a bare player slot.");
        }
        const _0x3eec77 = _0x275edd.name.replace(/\.dat$/i, "");
        const _0x366977 = new RegExp("^" + _0x3eec77.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(_[\\d.]+)?\\.dat$", "i");
        const _0x4e38fa = Object.keys(_0x3bacfb.contents).filter(function (_0x1265f0) {
          return _0x366977.test(_0x1265f0);
        });
        if (!_0x4e38fa.includes(_0x275edd.name)) {
          _0x4e38fa.push(_0x275edd.name);
        }
        const _0x1de00a = _0x275edd.path.slice(0, _0x275edd.path.lastIndexOf("/"));
        _0x4e38fa.forEach(function (_0x4d83b8) {
          _0x4f165f.snapshot(_0x3bacfb, _0x4d83b8, _0x1de00a + "/" + _0x4d83b8, false);
        });
        if (!_0x231205(_0x3bacfb.contents, _0x275edd.name)) {
          const _0x333058 = _0x275edd.path.slice(0, _0x275edd.path.lastIndexOf("/"));
          _0x18d411(_0x333058, _0x275edd.name, _0x2b00d9.slice(), true, true);
        }
        const _0x1d10b0 = _0x4e38fa.map(function (_0x19940) {
          const _0xb8993f = _0x3bacfb.contents[_0x19940];
          if (!_0xb8993f || _0xec791c(_0xb8993f)) {
            throw new Error("Save slot creation/lookup failed: " + _0x19940);
          }
          return {
            name: _0x19940,
            node: _0xb8993f
          };
        });
        _0x1d10b0.forEach(function (_0x52f6ac) {
          _0x2bd318.push(_0x52f6ac.name);
        });
        _0x1d10b0.forEach(function (_0x21dd2f) {
          _0x21dd2f.node.contents = _0x2b00d9.slice();
          _0x21dd2f.node.usedBytes = _0x2b00d9.length;
          _0x21dd2f.node.timestamp = Date.now();
          if (_0x21dd2f.node.mount) {
            _0x21dd2f.node.isModified = true;
          }
          if (_0x402035.mount && _0x402035.mount.type && typeof _0x402035.mount.type.__ssNoteDirty === "function") {
            _0x402035.mount.type.__ssNoteDirty(_0x402035.mount, _0x1de00a + "/" + _0x21dd2f.name);
          }
          console.log("[ssSave] wrote " + _0x2b00d9.length + " bytes -> " + _0x21dd2f.name);
        });
        _0x5ca6c2(_0x402035, function (_0x2069a4) {
          _0x3051a3(_0x2069a4 || null, false);
        });
      } catch (_0x56e64b) {
        if (_0x16a3d6) {
          throw _0x56e64b;
        }
        _0x3051a3(_0x56e64b, _0x5554e6);
      }
    }
    _0x203a9f(true);
    return _0x2bd318;
  }
  window.ssSave = {
    list: function () {
      const _0x1ac959 = _0x3e8b95();
      if (!_0x1ac959.length) {
        console.log("[ssSave] no .dat files found under /idbfs");
        return [];
      }
      console.log("[ssSave] found " + _0x1ac959.length + " file(s):");
      _0x1ac959.forEach(function (_0x44e4c3) {
        console.log("   " + _0x44e4c3.path + "   (" + _0x547741(_0x44e4c3.node).length + " bytes)");
      });
      return _0x1ac959.map(function (_0x4cf0a1) {
        return _0x4cf0a1.path;
      });
    },
    read: function (_0x437b1b) {
      const _0x45e526 = _0x5bae91(_0x437b1b);
      const _0x398d40 = _0xa261c1(_0x547741(_0x45e526.node));
      console.log("[ssSave] decoded " + _0x45e526.path + " (" + _0x398d40.length + " chars). Preview:");
      console.log(_0x398d40.slice(0, 300) + (_0x398d40.length > 300 ? " …" : ""));
      return _0x398d40;
    },
    readRaw: function (_0x13dafb) {
      const _0x1c8045 = _0x5bae91(_0x13dafb);
      return {
        name: _0x1c8045.name,
        path: _0x1c8045.path,
        bytes: _0x547741(_0x1c8045.node).slice()
      };
    },
    download: function (_0x5c5204) {
      const _0xf14d1e = _0x5bae91(_0x5c5204);
      const _0x3845d0 = _0xa261c1(_0x547741(_0xf14d1e.node));
      const _0x12a6c4 = _0xf14d1e.name.replace(/\.dat$/i, "");
      _0x4b6299(_0x3845d0, _0x12a6c4 + ".json", "application/json");
      console.log("[ssSave] downloaded " + _0x12a6c4 + ".json (" + _0x3845d0.length + " chars) from " + _0xf14d1e.path);
      return _0x3845d0;
    },
    downloadRaw: function (_0x4201df) {
      const _0x16d5e4 = _0x5bae91(_0x4201df);
      _0x4b6299(_0x547741(_0x16d5e4.node).slice(), _0x16d5e4.name + ".bak", "application/octet-stream");
      console.log("[ssSave] backed up raw " + _0x16d5e4.path + " -> " + _0x16d5e4.name + ".bak");
    },
    import: _0x40d2ee
  };
  const _0x51bbdd = "ABSENT";
  function _0x26885d(_0x5c5232, _0x44b484) {
    if (!_0x5c5232 || typeof _0x5c5232 !== "object" || !_0x231205(_0x5c5232, _0x44b484)) {
      return _0x51bbdd;
    }
    const _0x18c76e = _0x5c5232[_0x44b484];
    if (typeof _0x18c76e === "boolean" || typeof _0x18c76e === "number") {
      return _0x18c76e;
    } else {
      return "TYPE_MISMATCH";
    }
  }
  window.ssUiState = function (_0xec8e4e) {
    if (_0xec8e4e !== undefined && typeof _0xec8e4e !== "string") {
      return {
        ok: false,
        code: "NOT_STRING"
      };
    }
    try {
      _0x1ca059();
    } catch (_0x1200a8) {
      return {
        ok: false,
        code: "NO_BRIDGE"
      };
    }
    let _0x245a20;
    try {
      _0x245a20 = _0x5bae91(_0xec8e4e);
    } catch (_0x4f9d0f) {
      return {
        ok: false,
        code: "NO_SLOT"
      };
    }
    let _0xc9715d;
    try {
      _0xc9715d = _0xa261c1(_0x547741(_0x245a20.node));
    } catch (_0x25eba7) {
      return {
        ok: false,
        code: "DECODE_FAIL"
      };
    }
    if (typeof _0xc9715d !== "string" || _0xc9715d.length > 15000000) {
      return {
        ok: false,
        code: "OVERSIZED"
      };
    }
    let _0x4fbff4;
    try {
      _0x4fbff4 = JSON.parse(_0xc9715d);
    } catch (_0x135574) {
      return {
        ok: false,
        code: "PARSE_FAIL"
      };
    }
    if (!_0xe174f6(_0x4fbff4) || !_0xe174f6(_0x4fbff4.playerData)) {
      return {
        ok: false,
        code: "NO_PLAYERDATA"
      };
    }
    const _0x49368c = _0x4fbff4.playerData;
    return {
      ok: true,
      slot: _0x245a20.name,
      hasDash: _0x26885d(_0x49368c, "hasDash"),
      seenDash: _0x26885d(_0x49368c, "HasSeenDash"),
      nails: _0x26885d(_0x49368c, "nailUpgrades"),
      hearts: _0x26885d(_0x49368c, "heartPieces"),
      maxHearts: _0x26885d(_0x49368c, "maxHealthBase")
    };
  };
  console.log("%c[ssSave] ready. Task 956 (serialized imports, MEMFS rollback, slot-safe)", "color:#0f0;font-weight:bold");
  console.log("  ssSave.list()                 — show save files");
  console.log("  ssSave.download()             — export first save as .json");
  console.log("  ssSave.read('user1.dat')       — print decrypted JSON");
  console.log("  ssSave.readRaw('user1.dat')    — copy encrypted bytes without decrypting");
  console.log("  ssSave.import(input, slot, cb) — normalize, encrypt, write and flush");
})();
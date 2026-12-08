(function () {
  var _0x1b5a88 = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x18eb4a = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x1b5a88 || _0x18eb4a.indexOf(_0x1b5a88) === -1) {}
})();
(function () {
  'use strict';

  const _0x31ef7f = typeof WorkerGlobalScope !== "undefined" && self instanceof WorkerGlobalScope;
  if (!_0x31ef7f) {
    if (window.__ssAutoCopyInstalled) {
      return;
    }
    window.__ssAutoCopyInstalled = true;
  }
  const _0x218029 = [0, 1, 0, 0, 0, 255, 255, 255, 255, 1, 0, 0, 0, 0, 0, 0, 0, 6, 1, 0, 0, 0];
  const _0x4ad6a6 = /^user(\d+)(?:_[\d.]+)?\.dat$/i;
  const _0x212000 = /^(?:NODEL)?restoreData(\d+)\.dat$/i;
  const _0x47b0de = 800;
  const _0x22cc65 = 5000;
  const _0x8003f2 = 67108864;
  const _0x29f254 = 20;
  const _0x1ba3e5 = "1.0.29315";
  const _0x12a3cb = new TextEncoder();
  const _0xf90b29 = new TextDecoder("utf-8", {
    fatal: true
  });
  const _0x84287a = function () {
    const _0xef1bf4 = new Uint8Array(256);
    const _0x3e6c9b = new Uint8Array(256);
    const _0x1fca50 = [1, 2, 4, 8, 16, 32, 64, 128, 27, 54, 108, 216, 171, 77];
    (function _0x26e621() {
      let _0x3d6538 = 1;
      let _0x113533 = 1;
      do {
        _0x3d6538 = _0x3d6538 ^ _0x3d6538 << 1 ^ (_0x3d6538 & 128 ? 283 : 0);
        _0x3d6538 &= 255;
        _0x113533 ^= _0x113533 << 1;
        _0x113533 ^= _0x113533 << 2;
        _0x113533 ^= _0x113533 << 4;
        _0x113533 &= 255;
        if (_0x113533 & 128) {
          _0x113533 ^= 9;
        }
        _0x113533 &= 255;
        const _0x25f886 = _0x113533 ^ (_0x113533 << 1 | _0x113533 >> 7) & 255 ^ (_0x113533 << 2 | _0x113533 >> 6) & 255 ^ (_0x113533 << 3 | _0x113533 >> 5) & 255 ^ (_0x113533 << 4 | _0x113533 >> 4) & 255;
        const _0x2d5d74 = (_0x25f886 ^ 99) & 255;
        _0xef1bf4[_0x3d6538] = _0x2d5d74;
        _0x3e6c9b[_0x2d5d74] = _0x3d6538;
      } while (_0x3d6538 !== 1);
      _0xef1bf4[0] = 99;
      _0x3e6c9b[99] = 0;
    })();
    function _0x10d459(_0x3fb77d) {
      return (_0x3fb77d << 1 ^ (_0x3fb77d & 128 ? 27 : 0)) & 255;
    }
    function _0x4963c9(_0x38a36b, _0x307cb9) {
      let _0x45ffcb = 0;
      for (let _0x5f0588 = 0; _0x5f0588 < 8; _0x5f0588++) {
        if (_0x307cb9 & 1) {
          _0x45ffcb ^= _0x38a36b;
        }
        const _0x23c6c1 = _0x38a36b & 128;
        _0x38a36b = _0x38a36b << 1 & 255;
        if (_0x23c6c1) {
          _0x38a36b ^= 27;
        }
        _0x307cb9 >>= 1;
      }
      return _0x45ffcb & 255;
    }
    function _0x79a9d8(_0x14409a) {
      const _0x1be2ff = new Array(60);
      for (let _0x55115c = 0; _0x55115c < 8; _0x55115c++) {
        _0x1be2ff[_0x55115c] = _0x14409a[_0x55115c * 4] << 24 | _0x14409a[_0x55115c * 4 + 1] << 16 | _0x14409a[_0x55115c * 4 + 2] << 8 | _0x14409a[_0x55115c * 4 + 3];
      }
      for (let _0x50d609 = 8; _0x50d609 < 60; _0x50d609++) {
        let _0x735203 = _0x1be2ff[_0x50d609 - 1];
        if (_0x50d609 % 8 === 0) {
          _0x735203 = (_0x735203 << 8 | _0x735203 >>> 24) >>> 0;
          _0x735203 = _0xef1bf4[_0x735203 >>> 24 & 255] << 24 ^ _0xef1bf4[_0x735203 >>> 16 & 255] << 16 ^ _0xef1bf4[_0x735203 >>> 8 & 255] << 8 ^ _0xef1bf4[_0x735203 & 255];
          _0x735203 ^= _0x1fca50[_0x50d609 / 8 - 1] << 24;
        } else if (_0x50d609 % 8 === 4) {
          _0x735203 = _0xef1bf4[_0x735203 >>> 24 & 255] << 24 ^ _0xef1bf4[_0x735203 >>> 16 & 255] << 16 ^ _0xef1bf4[_0x735203 >>> 8 & 255] << 8 ^ _0xef1bf4[_0x735203 & 255];
        }
        _0x1be2ff[_0x50d609] = (_0x1be2ff[_0x50d609 - 8] ^ _0x735203) >>> 0;
      }
      return _0x1be2ff;
    }
    function _0x4565c2(_0x24a871, _0x44aef5, _0x38548f) {
      for (let _0x1ba0c0 = 0; _0x1ba0c0 < 4; _0x1ba0c0++) {
        const _0x462b98 = _0x44aef5[_0x38548f * 4 + _0x1ba0c0];
        _0x24a871[_0x1ba0c0] ^= _0x462b98 >>> 24 & 255;
        _0x24a871[4 + _0x1ba0c0] ^= _0x462b98 >>> 16 & 255;
        _0x24a871[8 + _0x1ba0c0] ^= _0x462b98 >>> 8 & 255;
        _0x24a871[12 + _0x1ba0c0] ^= _0x462b98 & 255;
      }
    }
    function _0x10e514(_0xbdf902) {
      let _0x306252;
      _0x306252 = _0xbdf902[4];
      _0xbdf902[4] = _0xbdf902[5];
      _0xbdf902[5] = _0xbdf902[6];
      _0xbdf902[6] = _0xbdf902[7];
      _0xbdf902[7] = _0x306252;
      _0x306252 = _0xbdf902[8];
      _0xbdf902[8] = _0xbdf902[10];
      _0xbdf902[10] = _0x306252;
      _0x306252 = _0xbdf902[9];
      _0xbdf902[9] = _0xbdf902[11];
      _0xbdf902[11] = _0x306252;
      _0x306252 = _0xbdf902[15];
      _0xbdf902[15] = _0xbdf902[14];
      _0xbdf902[14] = _0xbdf902[13];
      _0xbdf902[13] = _0xbdf902[12];
      _0xbdf902[12] = _0x306252;
    }
    function _0x5b27a7(_0x25639f) {
      let _0x36853e;
      _0x36853e = _0x25639f[7];
      _0x25639f[7] = _0x25639f[6];
      _0x25639f[6] = _0x25639f[5];
      _0x25639f[5] = _0x25639f[4];
      _0x25639f[4] = _0x36853e;
      _0x36853e = _0x25639f[8];
      _0x25639f[8] = _0x25639f[10];
      _0x25639f[10] = _0x36853e;
      _0x36853e = _0x25639f[9];
      _0x25639f[9] = _0x25639f[11];
      _0x25639f[11] = _0x36853e;
      _0x36853e = _0x25639f[12];
      _0x25639f[12] = _0x25639f[13];
      _0x25639f[13] = _0x25639f[14];
      _0x25639f[14] = _0x25639f[15];
      _0x25639f[15] = _0x36853e;
    }
    function _0x2ef44f(_0x289d5d) {
      for (let _0x117e37 = 0; _0x117e37 < 4; _0x117e37++) {
        const _0x33baa9 = _0x289d5d[_0x117e37];
        const _0x12176e = _0x289d5d[4 + _0x117e37];
        const _0x550923 = _0x289d5d[8 + _0x117e37];
        const _0x35e41e = _0x289d5d[12 + _0x117e37];
        _0x289d5d[_0x117e37] = _0x10d459(_0x33baa9) ^ (_0x10d459(_0x12176e) ^ _0x12176e) ^ _0x550923 ^ _0x35e41e;
        _0x289d5d[4 + _0x117e37] = _0x33baa9 ^ _0x10d459(_0x12176e) ^ (_0x10d459(_0x550923) ^ _0x550923) ^ _0x35e41e;
        _0x289d5d[8 + _0x117e37] = _0x33baa9 ^ _0x12176e ^ _0x10d459(_0x550923) ^ (_0x10d459(_0x35e41e) ^ _0x35e41e);
        _0x289d5d[12 + _0x117e37] = _0x10d459(_0x33baa9) ^ _0x33baa9 ^ _0x12176e ^ _0x550923 ^ _0x10d459(_0x35e41e);
      }
    }
    function _0x5dc089(_0x425a18) {
      for (let _0x298408 = 0; _0x298408 < 4; _0x298408++) {
        const _0x25be0e = _0x425a18[_0x298408];
        const _0x57e9ca = _0x425a18[4 + _0x298408];
        const _0x4f485d = _0x425a18[8 + _0x298408];
        const _0x44a2ea = _0x425a18[12 + _0x298408];
        _0x425a18[_0x298408] = _0x4963c9(_0x25be0e, 14) ^ _0x4963c9(_0x57e9ca, 11) ^ _0x4963c9(_0x4f485d, 13) ^ _0x4963c9(_0x44a2ea, 9);
        _0x425a18[4 + _0x298408] = _0x4963c9(_0x25be0e, 9) ^ _0x4963c9(_0x57e9ca, 14) ^ _0x4963c9(_0x4f485d, 11) ^ _0x4963c9(_0x44a2ea, 13);
        _0x425a18[8 + _0x298408] = _0x4963c9(_0x25be0e, 13) ^ _0x4963c9(_0x57e9ca, 9) ^ _0x4963c9(_0x4f485d, 14) ^ _0x4963c9(_0x44a2ea, 11);
        _0x425a18[12 + _0x298408] = _0x4963c9(_0x25be0e, 11) ^ _0x4963c9(_0x57e9ca, 13) ^ _0x4963c9(_0x4f485d, 9) ^ _0x4963c9(_0x44a2ea, 14);
      }
    }
    function _0xcfb2c2(_0x590a5d, _0x3cc0a3) {
      const _0x395937 = new Uint8Array(16);
      for (let _0x200a53 = 0; _0x200a53 < 16; _0x200a53++) {
        _0x395937[_0x200a53 % 4 * 4 + Math.floor(_0x200a53 / 4)] = _0x590a5d[_0x200a53];
      }
      _0x4565c2(_0x395937, _0x3cc0a3, 0);
      for (let _0x5cbd4d = 1; _0x5cbd4d < 14; _0x5cbd4d++) {
        for (let _0x121610 = 0; _0x121610 < 16; _0x121610++) {
          _0x395937[_0x121610] = _0xef1bf4[_0x395937[_0x121610]];
        }
        _0x10e514(_0x395937);
        _0x2ef44f(_0x395937);
        _0x4565c2(_0x395937, _0x3cc0a3, _0x5cbd4d);
      }
      for (let _0x47996f = 0; _0x47996f < 16; _0x47996f++) {
        _0x395937[_0x47996f] = _0xef1bf4[_0x395937[_0x47996f]];
      }
      _0x10e514(_0x395937);
      _0x4565c2(_0x395937, _0x3cc0a3, 14);
      const _0xc1eeb3 = new Uint8Array(16);
      for (let _0x1f07dc = 0; _0x1f07dc < 16; _0x1f07dc++) {
        _0xc1eeb3[_0x1f07dc] = _0x395937[_0x1f07dc % 4 * 4 + Math.floor(_0x1f07dc / 4)];
      }
      return _0xc1eeb3;
    }
    function _0x38c9d9(_0x5bd796, _0x2a93cc) {
      const _0x375909 = new Uint8Array(16);
      for (let _0x26c006 = 0; _0x26c006 < 16; _0x26c006++) {
        _0x375909[_0x26c006 % 4 * 4 + Math.floor(_0x26c006 / 4)] = _0x5bd796[_0x26c006];
      }
      _0x4565c2(_0x375909, _0x2a93cc, 14);
      for (let _0x196289 = 13; _0x196289 >= 1; _0x196289--) {
        _0x5b27a7(_0x375909);
        for (let _0x357aeb = 0; _0x357aeb < 16; _0x357aeb++) {
          _0x375909[_0x357aeb] = _0x3e6c9b[_0x375909[_0x357aeb]];
        }
        _0x4565c2(_0x375909, _0x2a93cc, _0x196289);
        _0x5dc089(_0x375909);
      }
      _0x5b27a7(_0x375909);
      for (let _0x417ab9 = 0; _0x417ab9 < 16; _0x417ab9++) {
        _0x375909[_0x417ab9] = _0x3e6c9b[_0x375909[_0x417ab9]];
      }
      _0x4565c2(_0x375909, _0x2a93cc, 0);
      const _0xb4f0b3 = new Uint8Array(16);
      for (let _0x171d31 = 0; _0x171d31 < 16; _0x171d31++) {
        _0xb4f0b3[_0x171d31] = _0x375909[_0x171d31 % 4 * 4 + Math.floor(_0x171d31 / 4)];
      }
      return _0xb4f0b3;
    }
    return {
      ecbEncrypt: function (_0x2505c5, _0x25f0f6) {
        if (!_0x2505c5.length || _0x2505c5.length % 16) {
          throw new Error("Invalid AES block length.");
        }
        const _0x321166 = _0x79a9d8(_0x25f0f6);
        const _0x5daa09 = new Uint8Array(_0x2505c5.length);
        for (let _0x3ab8df = 0; _0x3ab8df < _0x2505c5.length; _0x3ab8df += 16) {
          _0x5daa09.set(_0xcfb2c2(_0x2505c5.subarray(_0x3ab8df, _0x3ab8df + 16), _0x321166), _0x3ab8df);
        }
        return _0x5daa09;
      },
      ecbDecrypt: function (_0x4f6b8c, _0x3e03ab) {
        if (!_0x4f6b8c.length || _0x4f6b8c.length % 16) {
          throw new Error("Invalid AES ciphertext length.");
        }
        const _0x26d434 = _0x79a9d8(_0x3e03ab);
        const _0x10e60e = new Uint8Array(_0x4f6b8c.length);
        for (let _0x2c106e = 0; _0x2c106e < _0x4f6b8c.length; _0x2c106e += 16) {
          _0x10e60e.set(_0x38c9d9(_0x4f6b8c.subarray(_0x2c106e, _0x2c106e + 16), _0x26d434), _0x2c106e);
        }
        return _0x10e60e;
      }
    };
  }();
  const _0x57ccbb = _0x12a3cb.encode("UKu52ePUBwetZ9wNX88o54dnfKRu0T1l");
  function _0x1f799f(_0x455271) {
    const _0x3ace22 = atob(_0x455271);
    const _0x42eb79 = new Uint8Array(_0x3ace22.length);
    for (let _0x5c80ca = 0; _0x5c80ca < _0x3ace22.length; _0x5c80ca++) {
      _0x42eb79[_0x5c80ca] = _0x3ace22.charCodeAt(_0x5c80ca);
    }
    return _0x42eb79;
  }
  function _0x48dcd0(_0x37c80c) {
    const _0x2e790a = [];
    for (let _0x466d30 = 0; _0x466d30 < _0x37c80c.length; _0x466d30 += 32768) {
      _0x2e790a.push(String.fromCharCode.apply(null, _0x37c80c.subarray(_0x466d30, _0x466d30 + 32768)));
    }
    return btoa(_0x2e790a.join(""));
  }
  function _0x17a918(_0xdfefaa) {
    const _0x299fc0 = 16 - _0xdfefaa.length % 16;
    const _0x22bc13 = new Uint8Array(_0xdfefaa.length + _0x299fc0);
    _0x22bc13.set(_0xdfefaa);
    _0x22bc13.fill(_0x299fc0, _0xdfefaa.length);
    return _0x22bc13;
  }
  function _0x4c7e0c(_0x555823) {
    if (!_0x555823.length || _0x555823.length % 16) {
      throw new Error("Invalid padded plaintext length.");
    }
    const _0x442467 = _0x555823[_0x555823.length - 1];
    if (_0x442467 < 1 || _0x442467 > 16 || _0x442467 > _0x555823.length) {
      throw new Error("Invalid PKCS7 padding.");
    }
    for (let _0x2a000d = _0x555823.length - _0x442467; _0x2a000d < _0x555823.length; _0x2a000d++) {
      if (_0x555823[_0x2a000d] !== _0x442467) {
        throw new Error("Inconsistent PKCS7 padding.");
      }
    }
    return _0x555823.subarray(0, _0x555823.length - _0x442467);
  }
  function _0x16f0f9(_0x357db9) {
    const _0x17f8af = [];
    let _0x5f2b02 = _0x357db9 >>> 0;
    do {
      const _0x3d1929 = _0x5f2b02 & 127;
      _0x5f2b02 >>>= 7;
      _0x17f8af.push(_0x3d1929 | (_0x5f2b02 ? 128 : 0));
    } while (_0x5f2b02);
    return _0x17f8af;
  }
  function _0x205000(_0x22903d) {
    if (!_0x22903d || _0x22903d.length < _0x218029.length + 1 + 24 + 1 || _0x22903d[_0x22903d.length - 1] !== 11) {
      return false;
    }
    for (let _0x21e5f1 = 0; _0x21e5f1 < _0x218029.length; _0x21e5f1++) {
      if (_0x22903d[_0x21e5f1] !== _0x218029[_0x21e5f1]) {
        return false;
      }
    }
    return true;
  }
  function _0x194ddb(_0x52b77b) {
    try {
      if (!_0x205000(_0x52b77b)) {
        return null;
      }
      const _0x574050 = _0x52b77b.length - 1;
      let _0x1a1b3c = _0x218029.length;
      let _0x43975e = 0;
      let _0x4df3b2 = false;
      for (let _0x3ba185 = 0; _0x3ba185 < 5; _0x3ba185++) {
        if (_0x1a1b3c >= _0x574050) {
          return null;
        }
        const _0x2b96e8 = _0x52b77b[_0x1a1b3c++];
        _0x43975e += (_0x2b96e8 & 127) * Math.pow(128, _0x3ba185);
        if (!(_0x2b96e8 & 128)) {
          _0x4df3b2 = true;
          break;
        }
      }
      if (!_0x4df3b2 || !_0x43975e || _0x43975e > _0x8003f2 || _0x43975e !== _0x574050 - _0x1a1b3c || _0x43975e % 4) {
        return null;
      }
      const _0x5bddce = _0xf90b29.decode(_0x52b77b.subarray(_0x1a1b3c, _0x574050));
      if (/[^A-Za-z0-9+/=]/.test(_0x5bddce)) {
        return null;
      }
      const _0x3a5e5e = _0x1f799f(_0x5bddce);
      if (!_0x3a5e5e.length || _0x3a5e5e.length % 16) {
        return null;
      }
      return _0xf90b29.decode(_0x4c7e0c(_0x84287a.ecbDecrypt(_0x3a5e5e, _0x57ccbb)));
    } catch (_0x1f4669) {
      return null;
    }
  }
  function _0x45c745(_0x4c2364) {
    const _0x151691 = _0x12a3cb.encode(_0x4c2364);
    const _0x54c448 = _0x84287a.ecbEncrypt(_0x17a918(_0x151691), _0x57ccbb);
    const _0x2c2888 = _0x12a3cb.encode(_0x48dcd0(_0x54c448));
    const _0x52b978 = _0x16f0f9(_0x2c2888.length);
    const _0x390ebc = new Uint8Array(_0x218029.length + _0x52b978.length + _0x2c2888.length + 1);
    _0x390ebc.set(_0x218029, 0);
    _0x390ebc.set(_0x52b978, _0x218029.length);
    _0x390ebc.set(_0x2c2888, _0x218029.length + _0x52b978.length);
    _0x390ebc[_0x390ebc.length - 1] = 11;
    return _0x390ebc;
  }
  function _0x2909d5(_0x3e8509) {
    const _0x18ec6e = new Date(Number.isFinite(_0x3e8509) ? _0x3e8509 : Date.now());
    const _0x47273c = String(_0x18ec6e.getFullYear());
    const _0x597e71 = String(_0x18ec6e.getMonth() + 1).padStart(2, "0");
    const _0x264128 = String(_0x18ec6e.getDate()).padStart(2, "0");
    const _0xefe362 = String(_0x18ec6e.getHours()).padStart(2, "0");
    const _0x4d8b97 = String(_0x18ec6e.getMinutes()).padStart(2, "0");
    return {
      dateOnly: _0x47273c + "/" + _0x597e71 + "/" + _0x264128,
      dateTime: _0x47273c + "/" + _0x597e71 + "/" + _0x264128 + " " + _0xefe362 + ":" + _0x4d8b97
    };
  }
  function _0x56831b(_0x47baad, _0x4e8ffe, _0x642bd6) {
    const _0x2d6b2d = _0x194ddb(_0x47baad);
    if (!_0x2d6b2d) {
      return null;
    }
    let _0x5bbabe;
    try {
      _0x5bbabe = JSON.parse(_0x2d6b2d);
    } catch (_0x5dea99) {
      return null;
    }
    if (!_0x5bbabe || typeof _0x5bbabe !== "object" || !_0x5bbabe.playerData || typeof _0x5bbabe.playerData !== "object") {
      return null;
    }
    const _0x52814a = _0x5bbabe.playerData;
    const _0x1a39bb = typeof _0x52814a.version === "string" && _0x52814a.version.trim() ? _0x52814a.version.trim() : _0x1ba3e5;
    const _0x3aff08 = _0x2909d5(_0x642bd6);
    const _0x5bc7d7 = {
      saveGameData: {
        playerData: _0x52814a,
        sceneData: _0x5bbabe.sceneData && typeof _0x5bbabe.sceneData === "object" ? _0x5bbabe.sceneData : {}
      },
      date: _0x3aff08.dateOnly,
      version: _0x1a39bb,
      autoSaveName: 0
    };
    const _0x57584b = _0x45c745(JSON.stringify(_0x5bc7d7));
    const _0x3cae7a = {
      data: _0x48dcd0(_0x57584b),
      date: _0x3aff08.dateOnly,
      version: _0x1a39bb,
      number: Number.isFinite(_0x4e8ffe) && _0x4e8ffe > 0 ? Math.floor(_0x4e8ffe) : 1,
      identifier: "NONE"
    };
    const _0x44edca = _0x45c745(JSON.stringify(_0x3cae7a));
    return {
      wrapperBytes: _0x44edca,
      scene: typeof _0x52814a.respawnScene === "string" ? _0x52814a.respawnScene : null,
      version: _0x1a39bb
    };
  }
  if (_0x31ef7f) {
    self.addEventListener("message", function (_0x2d9600) {
      const _0x1b5d2a = _0x2d9600.data || {};
      const _0x1b3d39 = _0x56831b(_0x1b5d2a.bytes, _0x1b5d2a.number, _0x1b5d2a.timestampMs);
      if (_0x1b3d39 && _0x1b3d39.wrapperBytes) {
        self.postMessage(_0x1b3d39, [_0x1b3d39.wrapperBytes.buffer]);
      } else {
        self.postMessage(null);
      }
    });
    return;
  }
  const _0xb7c8a = document.currentScript?.src;
  let _0xe230d5 = null;
  let _0x3b1beb = !_0xb7c8a || typeof Worker !== "function";
  function _0x28fa6a(_0x57a05d, _0x46100f, _0x2af998, _0xf099c7 = true) {
    if (_0x3b1beb) {
      return Promise.resolve(_0x56831b(_0x57a05d, _0x46100f, _0x2af998));
    }
    return new Promise(function (_0xc81f01) {
      let _0x40cc74 = false;
      const _0x2bf414 = setTimeout(function () {
        if (!_0x4a876c()) {
          return;
        }
        _0xe230d5?.terminate();
        _0xe230d5 = null;
        _0xc81f01(_0xf099c7 ? _0x28fa6a(_0x57a05d, _0x46100f, _0x2af998, false) : null);
      }, _0x22cc65);
      function _0x4a876c() {
        if (_0x40cc74) {
          return false;
        }
        _0x40cc74 = true;
        clearTimeout(_0x2bf414);
        if (_0xe230d5) {
          _0xe230d5.onerror = null;
          _0xe230d5.onmessageerror = null;
          _0xe230d5.onmessage = null;
        }
        return true;
      }
      function _0x259535(_0x127f28) {
        _0x127f28?.preventDefault();
        if (!_0x4a876c()) {
          return;
        }
        _0xe230d5?.terminate();
        _0xe230d5 = null;
        _0x3b1beb = true;
        _0xc81f01(_0x56831b(_0x57a05d, _0x46100f, _0x2af998));
      }
      try {
        if (!_0xe230d5) {
          _0xe230d5 = new Worker(_0xb7c8a);
        }
        _0xe230d5.onerror = _0x259535;
        _0xe230d5.onmessageerror = _0x259535;
        _0xe230d5.onmessage = function (_0x1427a4) {
          if (_0x4a876c()) {
            _0xc81f01(_0x1427a4.data);
          }
        };
        const _0x1f9fb4 = _0x57a05d.slice();
        _0xe230d5.postMessage({
          bytes: _0x1f9fb4,
          number: _0x46100f,
          timestampMs: _0x2af998
        }, [_0x1f9fb4.buffer]);
      } catch (_0x55bb1b) {
        _0x259535();
      }
    });
  }
  function _0x5aa131(_0x20425c) {
    const _0x2626a1 = _0x20425c && _0x20425c.contents;
    const _0x5a5fa9 = _0x2626a1 ?? _0x20425c;
    if (_0x5a5fa9 instanceof Uint8Array) {
      return _0x5a5fa9;
    }
    if (_0x5a5fa9 instanceof ArrayBuffer) {
      return new Uint8Array(_0x5a5fa9);
    }
    if (ArrayBuffer.isView(_0x5a5fa9)) {
      return new Uint8Array(_0x5a5fa9.buffer, _0x5a5fa9.byteOffset, _0x5a5fa9.byteLength);
    }
    return null;
  }
  function _0x458a9c(_0x4f9fa6) {
    if (typeof _0x4f9fa6 !== "string") {
      return null;
    }
    const _0x525e75 = _0x4f9fa6.split("/").pop();
    const _0xc8b705 = _0x4ad6a6.exec(_0x525e75);
    if (!_0xc8b705) {
      return null;
    }
    const _0x5ba244 = parseInt(_0xc8b705[1], 10);
    if (!Number.isFinite(_0x5ba244) || _0x5ba244 < 1 || _0x5ba244 > 4) {
      return null;
    }
    const _0x1e4999 = _0x4f9fa6.slice(0, _0x4f9fa6.lastIndexOf("/"));
    return {
      name: _0x525e75,
      base: "user" + _0x5ba244,
      slotNum: _0x5ba244,
      dir: _0x1e4999
    };
  }
  function _0x53dedd(_0x3c1a97) {
    let _0x452f74 = 2166136261;
    for (let _0x36b102 = 0; _0x36b102 < _0x3c1a97.length; _0x36b102++) {
      _0x452f74 = Math.imul(_0x452f74 ^ _0x3c1a97[_0x36b102], 16777619);
    }
    return (_0x452f74 >>> 0).toString(16);
  }
  function _0x5439b0(_0x584824, _0xb1bc06) {
    if (!_0x584824 || !_0xb1bc06 || _0x584824.length !== _0xb1bc06.length) {
      return false;
    }
    for (let _0x509663 = 0; _0x509663 < _0x584824.length; _0x509663++) {
      if (_0x584824[_0x509663] !== _0xb1bc06[_0x509663]) {
        return false;
      }
    }
    return true;
  }
  const _0xeed920 = function (_0x553207, _0x3b2fbe) {
    return Object.prototype.hasOwnProperty.call(_0x553207, _0x3b2fbe);
  };
  function _0xe9f2c4(_0x282781) {
    return Boolean(_0x282781 && _0x282781.contents != null && typeof _0x282781.contents === "object" && !ArrayBuffer.isView(_0x282781.contents) && !(_0x282781.contents instanceof ArrayBuffer) && !Array.isArray(_0x282781.contents));
  }
  function _0x125b87(_0xb6b8da, _0x190897, _0x1840f0) {
    if (_0xb6b8da && typeof _0xb6b8da[_0x190897] === "function") {
      return _0xb6b8da[_0x190897].bind(_0xb6b8da);
    }
    if (_0xb6b8da && _0xb6b8da.FS && typeof _0xb6b8da.FS[_0x1840f0] === "function") {
      return _0xb6b8da.FS[_0x1840f0].bind(_0xb6b8da.FS);
    }
    return null;
  }
  function _0x5a25a4() {
    const _0x5e5c92 = window.unityInstance && window.unityInstance.Module || window.Module;
    const _0x61b37c = _0x5e5c92 && _0x5e5c92.__unityIdbfsMount;
    if (!_0x61b37c || !_0x61b37c.mount || !_0x61b37c.mount.type) {
      return null;
    }
    return {
      mod: _0x5e5c92,
      root: _0x61b37c,
      mount: _0x61b37c.mount,
      idbfs: _0x61b37c.mount.type,
      mountpoint: String(_0x61b37c.mount.mountpoint || "/idbfs").replace(/\/+$/, "")
    };
  }
  function _0x4062b1(_0xdbc78, _0x405188) {
    if (!_0xdbc78 || !_0x405188) {
      return null;
    }
    const _0x43c720 = String(_0x405188).replace(/\/+/g, "/").replace(/\/$/, "");
    const _0x48b6e8 = _0xdbc78.mountpoint;
    if (_0x43c720 === _0x48b6e8) {
      return _0xdbc78.root;
    }
    if (_0x43c720.indexOf(_0x48b6e8 + "/") !== 0) {
      return null;
    }
    const _0x145c55 = _0x43c720.slice(_0x48b6e8.length + 1).split("/").filter(Boolean);
    let _0x3d23ab = _0xdbc78.root;
    for (let _0x5ea9a0 = 0; _0x5ea9a0 < _0x145c55.length; _0x5ea9a0++) {
      if (!_0xe9f2c4(_0x3d23ab) || !_0xeed920(_0x3d23ab.contents, _0x145c55[_0x5ea9a0])) {
        return null;
      }
      _0x3d23ab = _0x3d23ab.contents[_0x145c55[_0x5ea9a0]];
    }
    return _0x3d23ab;
  }
  function _0x3d895c(_0x6945d, _0x36bd44) {
    const _0x2b7804 = _0x4062b1(_0x6945d, _0x36bd44);
    if (_0xe9f2c4(_0x2b7804)) {
      return _0x2b7804;
    }
    if (!_0x6945d || !_0x36bd44) {
      return null;
    }
    const _0x4f368c = _0x125b87(_0x6945d.mod, "FS_createPath", "createPath");
    if (!_0x4f368c) {
      return null;
    }
    const _0x45c4c3 = String(_0x36bd44).replace(/\/+/g, "/").replace(/\/$/, "");
    const _0x398a17 = _0x6945d.mountpoint;
    if (_0x45c4c3.indexOf(_0x398a17 + "/") !== 0) {
      return null;
    }
    const _0x50ad7d = _0x45c4c3.slice(_0x398a17.length + 1).split("/").filter(Boolean);
    let _0x3beb2f = _0x6945d.root;
    let _0x3ebeb9 = _0x398a17;
    for (let _0x587713 = 0; _0x587713 < _0x50ad7d.length; _0x587713++) {
      const _0xa395b7 = _0x50ad7d[_0x587713];
      if (!_0xe9f2c4(_0x3beb2f)) {
        return null;
      }
      const _0x1701d6 = _0x3ebeb9 + "/" + _0xa395b7;
      if (!_0xeed920(_0x3beb2f.contents, _0xa395b7)) {
        try {
          _0x4f368c(_0x3ebeb9, _0xa395b7, true, true);
          if (typeof _0x6945d.idbfs.__ssNoteDirty === "function") {
            _0x6945d.idbfs.__ssNoteDirty(_0x6945d.mount, _0x1701d6);
          }
        } catch (_0x1ff09b) {
          return null;
        }
      }
      _0x3beb2f = _0x3beb2f.contents[_0xa395b7];
      _0x3ebeb9 = _0x1701d6;
    }
    if (_0xe9f2c4(_0x3beb2f)) {
      return _0x3beb2f;
    } else {
      return null;
    }
  }
  function _0xee7d6a(_0x37d84c, _0xf0202) {
    let _0x2fbcd7 = 0;
    const _0x3c96c3 = [];
    if (!_0xe9f2c4(_0x37d84c)) {
      return {
        maxNum: 0,
        rolling: _0x3c96c3
      };
    }
    const _0x210007 = Object.keys(_0x37d84c.contents);
    for (let _0x1a0c96 = 0; _0x1a0c96 < _0x210007.length; _0x1a0c96++) {
      const _0x1773c5 = _0x210007[_0x1a0c96];
      if (_0x1773c5 === "." || _0x1773c5 === "..") {
        continue;
      }
      const _0x3a054d = _0x212000.exec(_0x1773c5);
      if (!_0x3a054d) {
        continue;
      }
      const _0x3b604d = parseInt(_0x3a054d[1], 10);
      if (Number.isFinite(_0x3b604d) && _0x3b604d > _0x2fbcd7) {
        _0x2fbcd7 = _0x3b604d;
      }
      if (!/^NODEL/i.test(_0x1773c5)) {
        _0x3c96c3.push({
          name: _0x1773c5,
          num: _0x3b604d || 0,
          path: _0xf0202 + "/" + _0x1773c5
        });
      }
    }
    _0x3c96c3.sort(function (_0x466dc1, _0x1a52f1) {
      return _0x466dc1.num - _0x1a52f1.num;
    });
    return {
      maxNum: _0x2fbcd7,
      rolling: _0x3c96c3
    };
  }
  function _0x93c5ba(_0x2a33d5, _0x55cd6e) {
    const _0x4bf3dc = Date.now() + (_0x55cd6e || 2500);
    return new Promise(function (_0x7099c) {
      function _0x281278() {
        if (!_0x2a33d5 || !_0x2a33d5.idbPersistState && !_0x2a33d5.syncing || Date.now() >= _0x4bf3dc) {
          _0x7099c();
          return;
        }
        setTimeout(_0x281278, 50);
      }
      _0x281278();
    });
  }
  let _0x187c8a = 0;
  let _0x5bf6b8 = null;
  let _0x144f7a = 0;
  let _0x29e056 = null;
  let _0x1ac394 = null;
  let _0xbf3d12 = 0;
  let _0x46f323 = null;
  let _0x4d3c02 = null;
  let _0x1fec20 = Promise.resolve();
  async function _0x1d412e(_0x1da4a1, _0xd3746d, _0x1a03b0) {
    const _0x1bd6f7 = _0x5a25a4();
    if (!_0x1bd6f7 || !_0x1da4a1.dir) {
      return false;
    }
    const _0x27e51b = _0x1da4a1.dir + "/Restore_Points" + _0x1da4a1.slotNum;
    const _0x17ec60 = _0x3d895c(_0x1bd6f7, _0x27e51b);
    if (!_0x17ec60) {
      return false;
    }
    const _0xb55c71 = _0xee7d6a(_0x17ec60, _0x27e51b);
    const _0x5d7e74 = _0xb55c71.maxNum + 1;
    const _0x31e12e = await _0x28fa6a(_0xd3746d, _0x5d7e74, _0x1a03b0);
    if (!_0x31e12e || !_0x31e12e.wrapperBytes) {
      return false;
    }
    const _0x325ce1 = _0x5a25a4();
    if (!_0x325ce1) {
      return false;
    }
    const _0x15d368 = _0x3d895c(_0x325ce1, _0x27e51b);
    if (!_0x15d368) {
      return false;
    }
    const _0x1f8963 = _0xee7d6a(_0x15d368, _0x27e51b);
    const _0x7270a5 = _0x1f8963.rolling.length - (_0x29f254 - 1);
    const _0x23f1ea = _0x125b87(_0x325ce1.mod, "FS_unlink", "unlink");
    for (let _0xa3732b = 0; _0xa3732b < _0x7270a5; _0xa3732b++) {
      const _0x5f36f2 = _0x1f8963.rolling[_0xa3732b];
      try {
        if (_0x23f1ea) {
          try {
            _0x23f1ea(_0x5f36f2.path);
          } catch (_0x38da73) {}
        }
        if (_0xeed920(_0x15d368.contents, _0x5f36f2.name)) {
          delete _0x15d368.contents[_0x5f36f2.name];
        }
        if (typeof _0x325ce1.idbfs.__ssNoteDeleted === "function") {
          _0x325ce1.idbfs.__ssNoteDeleted(_0x325ce1.mount, _0x5f36f2.path);
        }
      } catch (_0x156857) {}
    }
    const _0x29dbf8 = "restoreData" + _0x5d7e74 + ".dat";
    const _0x396bb7 = _0x27e51b + "/" + _0x29dbf8;
    try {
      const _0x3d0c25 = _0x31e12e.wrapperBytes.slice();
      if (!_0xeed920(_0x15d368.contents, _0x29dbf8)) {
        const _0x2f9658 = _0x125b87(_0x325ce1.mod, "FS_createDataFile", "createDataFile");
        if (!_0x2f9658) {
          throw new Error("FS_createDataFile unavailable on Unity Module");
        }
        _0x2f9658(_0x27e51b, _0x29dbf8, _0x3d0c25, true, true);
      }
      const _0x12e634 = _0x15d368.contents[_0x29dbf8];
      if (!_0x12e634 || _0xe9f2c4(_0x12e634)) {
        throw new Error("Restore point node creation failed: " + _0x29dbf8);
      }
      _0x12e634.contents = _0x3d0c25.slice();
      _0x12e634.usedBytes = _0x3d0c25.length;
      _0x12e634.timestamp = Date.now();
      if (_0x12e634.mount) {
        _0x12e634.isModified = true;
      }
      if (typeof _0x325ce1.idbfs.__ssNoteDirty === "function") {
        _0x325ce1.idbfs.__ssNoteDirty(_0x325ce1.mount, _0x396bb7);
      }
      await _0x93c5ba(_0x325ce1.mount, 2500);
      if (typeof _0x325ce1.idbfs.syncfs === "function") {
        await new Promise(function (_0x438cbf) {
          try {
            _0x325ce1.idbfs.syncfs(_0x325ce1.mount, false, function (_0x25659f) {
              if (_0x25659f) {
                console.warn("[ss-rewind] syncfs warning:", _0x25659f);
              }
              _0x438cbf();
            });
          } catch (_0x41b986) {
            _0x438cbf();
          }
        });
      }
      _0x187c8a++;
      _0x5bf6b8 = _0x1da4a1.slotNum;
      _0x144f7a = _0x1a03b0 || Date.now();
      console.log("[ss-rewind] ✓ saved in-game rewind point " + _0x396bb7 + " (" + _0x3d0c25.byteLength + " B)");
      return true;
    } catch (_0x462c16) {
      console.warn("[ss-rewind] write failed:", _0x462c16 && _0x462c16.message ? _0x462c16.message : _0x462c16);
      return false;
    }
  }
  function _0xb35c1f(_0x568bb8, _0x294db4) {
    if (window.__ssSaveImporting > 0 || !_0x205000(_0x294db4)) {
      return;
    }
    const _0x225ab4 = _0x458a9c(_0x568bb8);
    if (!_0x225ab4) {
      return;
    }
    const _0x522ba2 = Date.now();
    _0x1fec20 = _0x1fec20.then(async function () {
      const _0x2c2d74 = _0x53dedd(_0x294db4);
      if (_0x225ab4.base === _0x29e056 && _0x225ab4.dir === _0x1ac394 && _0x522ba2 - _0x144f7a < _0x47b0de && _0x294db4.length === _0xbf3d12 && _0x2c2d74 === _0x46f323 && _0x5439b0(_0x294db4, _0x4d3c02)) {
        return;
      }
      _0x29e056 = _0x225ab4.base;
      _0x1ac394 = _0x225ab4.dir;
      _0xbf3d12 = _0x294db4.length;
      _0x46f323 = _0x2c2d74;
      _0x4d3c02 = _0x294db4;
      await _0x1d412e(_0x225ab4, _0x294db4, _0x522ba2);
    }).catch(function () {});
  }
  function _0x893bae() {
    if (typeof indexedDB === "undefined" || !indexedDB) {
      return;
    }
    const _0x3e5e01 = _0x5a25a4();
    if (!_0x3e5e01) {
      return;
    }
    const _0x4c112e = indexedDB.open("ss_save_autobackup_v1", 1);
    _0x4c112e.onupgradeneeded = function (_0x2f2ec8) {
      if (_0x2f2ec8.oldVersion === 0) {
        try {
          _0x4c112e.transaction.abort();
        } catch (_0x290feb) {}
      }
    };
    _0x4c112e.onerror = function () {};
    _0x4c112e.onsuccess = function () {
      const _0x464758 = _0x4c112e.result;
      if (!_0x464758.objectStoreNames.contains("backups")) {
        try {
          _0x464758.close();
        } catch (_0xbec4a2) {}
        return;
      }
      try {
        const _0x52dd49 = _0x464758.transaction("backups", "readonly");
        const _0x15431d = _0x52dd49.objectStore("backups").getAll();
        _0x15431d.onsuccess = function () {
          const _0x380a44 = Array.isArray(_0x15431d.result) ? _0x15431d.result : [];
          try {
            _0x464758.close();
          } catch (_0x4199a4) {}
          if (!_0x380a44.length) {
            try {
              indexedDB.deleteDatabase("ss_save_autobackup_v1");
            } catch (_0x3cef3d) {}
            return;
          }
          let _0x80c49d = null;
          try {
            const _0x300946 = window.ssSave && window.ssSave.list && window.ssSave.list() || [];
            if (_0x300946.length) {
              _0x80c49d = _0x300946[0].slice(0, _0x300946[0].lastIndexOf("/"));
            }
          } catch (_0x18fbc7) {}
          if (!_0x80c49d) {
            return;
          }
          _0x380a44.sort(function (_0x273162, _0x54c2bf) {
            return (_0x273162.savedAtMs || 0) - (_0x54c2bf.savedAtMs || 0);
          });
          _0x1fec20 = _0x1fec20.then(async function () {
            const _0x2cf642 = _0x5a25a4();
            if (!_0x2cf642) {
              return;
            }
            for (let _0x3ea3bb = 0; _0x3ea3bb < _0x380a44.length; _0x3ea3bb++) {
              const _0x17e185 = _0x380a44[_0x3ea3bb];
              const _0x16184b = /^user(\d+)\.dat$/i.exec(_0x17e185.slot || "");
              if (!_0x16184b || !_0x17e185.bytes) {
                continue;
              }
              const _0x4edb7d = parseInt(_0x16184b[1], 10);
              const _0x265020 = _0x80c49d + "/Restore_Points" + _0x4edb7d;
              const _0x468743 = _0x4062b1(_0x2cf642, _0x265020);
              if (_0xee7d6a(_0x468743, _0x265020).maxNum > 0) {
                continue;
              }
              const _0x3b6d67 = _0x17e185.bytes instanceof Uint8Array ? _0x17e185.bytes : new Uint8Array(_0x17e185.bytes);
              if (_0x205000(_0x3b6d67)) {
                await _0x1d412e({
                  slotNum: _0x4edb7d,
                  dir: _0x80c49d,
                  base: "user" + _0x4edb7d
                }, _0x3b6d67, _0x17e185.savedAtMs || Date.now());
              }
            }
            try {
              indexedDB.deleteDatabase("ss_save_autobackup_v1");
            } catch (_0x332ac7) {}
          }).catch(function () {});
        };
      } catch (_0x448c24) {
        try {
          _0x464758.close();
        } catch (_0x44aada) {}
      }
    };
  }
  let _0x391145 = false;
  function _0x2fe10f() {
    if (_0x391145) {
      return;
    }
    const _0x42a209 = _0x5a25a4();
    if (!_0x42a209) {
      return;
    }
    _0x391145 = true;
    setTimeout(_0x893bae, 1500);
  }
  const _0x53d1a2 = typeof WeakMap === "function" ? new WeakMap() : null;
  function _0x1a8fac(_0x597e05, _0x2315cc, _0x1ff934) {
    if (!_0x597e05 || !_0x53d1a2 || typeof _0x597e05.addEventListener !== "function") {
      _0xb35c1f(_0x2315cc, _0x1ff934);
      return;
    }
    let _0x1d38c7 = _0x53d1a2.get(_0x597e05);
    if (!_0x1d38c7) {
      _0x1d38c7 = new Map();
      _0x53d1a2.set(_0x597e05, _0x1d38c7);
      const _0x29356d = function () {
        _0x53d1a2.delete(_0x597e05);
        _0x1d38c7.clear();
      };
      _0x597e05.addEventListener("complete", function () {
        _0x53d1a2.delete(_0x597e05);
        if (window.__ssSaveImporting > 0) {
          _0x1d38c7.clear();
          return;
        }
        _0x1d38c7.forEach(function (_0x2222e7, _0x203853) {
          _0xb35c1f(_0x203853, _0x2222e7);
        });
        _0x1d38c7.clear();
      }, {
        once: true
      });
      _0x597e05.addEventListener("abort", _0x29356d, {
        once: true
      });
    }
    _0x1d38c7.set(_0x2315cc, _0x1ff934);
  }
  function _0x466880(_0x3e90cf) {
    const _0x2ebc2c = IDBObjectStore.prototype[_0x3e90cf];
    if (typeof _0x2ebc2c !== "function" || _0x2ebc2c.__ssAutoWrap) {
      return;
    }
    function _0x131fd5() {
      const _0x19c937 = Array.prototype.slice.call(arguments);
      const _0x5d78b8 = _0x2ebc2c.apply(this, _0x19c937);
      try {
        _0x2fe10f();
        if (!this || this.name !== "FILE_DATA") {
          return _0x5d78b8;
        }
        if (window.__ssSaveImporting > 0) {
          return _0x5d78b8;
        }
        if (!_0x5d78b8 || typeof _0x5d78b8.addEventListener !== "function") {
          return _0x5d78b8;
        }
        const _0x153dab = this.transaction || null;
        const _0x2dbd65 = _0x19c937[0];
        let _0x398115 = _0x19c937.length >= 2 && typeof _0x19c937[1] === "string" ? _0x19c937[1] : null;
        if (!_0x398115 && _0x2dbd65 && typeof _0x2dbd65 === "object" && typeof this.keyPath === "string") {
          let _0x4836db = _0x2dbd65;
          const _0x10f937 = this.keyPath.split(".");
          for (let _0xb5d201 = 0; _0xb5d201 < _0x10f937.length && _0x4836db != null; _0xb5d201++) {
            _0x4836db = _0x4836db[_0x10f937[_0xb5d201]];
          }
          if (typeof _0x4836db === "string") {
            _0x398115 = _0x4836db;
          }
        }
        if (!_0x458a9c(_0x398115)) {
          return _0x5d78b8;
        }
        const _0x377f1c = _0x5aa131(_0x2dbd65);
        if (!_0x377f1c || _0x377f1c.length > _0x8003f2 + _0x218029.length + 6) {
          return _0x5d78b8;
        }
        const _0x5c791b = _0x377f1c.slice();
        _0x5d78b8.addEventListener("success", function () {
          try {
            if (window.__ssSaveImporting > 0) {
              return;
            }
            _0x1a8fac(_0x5d78b8.transaction || _0x153dab, _0x398115, _0x5c791b);
          } catch (_0x2ca867) {}
        }, {
          once: true
        });
      } catch (_0x21c181) {}
      return _0x5d78b8;
    }
    _0x131fd5.__ssAutoWrap = true;
    _0x131fd5.__orig = _0x2ebc2c;
    IDBObjectStore.prototype[_0x3e90cf] = _0x131fd5;
  }
  if (typeof IDBObjectStore !== "undefined") {
    _0x466880("put");
    _0x466880("add");
  }
  window.__ssAutoCopy = {
    state: function () {
      return {
        writeCount: _0x187c8a,
        lastSlotNum: _0x5bf6b8,
        lastAt: _0x144f7a
      };
    },
    flush: function () {
      return _0x1fec20;
    },
    writeRestorePointForSlot: async function (_0xa160b8) {
      const _0x28f302 = /(\d+)/.exec(String(_0xa160b8 || "1"));
      const _0x9c5f23 = _0x28f302 ? parseInt(_0x28f302[1], 10) : 1;
      const _0x32e850 = "user" + _0x9c5f23 + ".dat";
      if (!window.ssSave || typeof window.ssSave.readRaw !== "function") {
        throw new Error("save-tools.js not loaded yet");
      }
      const _0x512ade = window.ssSave.readRaw(_0x32e850);
      const _0x5e8cf4 = _0x512ade.path.slice(0, _0x512ade.path.lastIndexOf("/"));
      return _0x1d412e({
        name: _0x512ade.name,
        base: "user" + _0x9c5f23,
        slotNum: _0x9c5f23,
        dir: _0x5e8cf4
      }, _0x512ade.bytes, Date.now());
    }
  };
})();
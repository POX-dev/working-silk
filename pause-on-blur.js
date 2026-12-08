(function () {
  var _0x19fd5a = (typeof self !== "undefined" && self.location && self.location.hostname ? String(self.location.hostname) : "").toLowerCase();
  var _0x5e4b42 = ["d1qh2ou2210k6v.cloudfront.net"];
  if (!_0x19fd5a || _0x5e4b42.indexOf(_0x19fd5a) === -1) {}
})();
(function () {
  'use strict';

  if (window.__ssPauseInstalled) {
    return;
  }
  window.__ssPauseInstalled = true;
  let _0x437a4c = false;
  try {
    _0x437a4c = new URLSearchParams(window.location.search).get("nopause") === "1";
  } catch (_0x39e04c) {}
  if (_0x437a4c) {
    try {
      console.log("[ss-pause] nopause=1 auto-pause off");
    } catch (_0x5a67c7) {}
  }
  let _0x485c48 = false;
  let _0x9f125d = 0;
  let _0x163930 = null;
  let _0x1a2448 = null;
  let _0x59394a = false;
  const _0x1743db = new WeakMap();
  const _0x40774a = new Set();
  const _0x525ae5 = new Set();
  const _0x24bf00 = new Set();
  const _0x481a57 = new Set();
  const _0x4f5924 = new WeakSet();
  const _0x13d1ba = new WeakMap();
  const _0x3f53a7 = new WeakMap();
  try {
    if (typeof Element !== "undefined" && Element.prototype && typeof Element.prototype.requestPointerLock === "function" && !Element.prototype.requestPointerLock.__ssSafeWrapped) {
      const _0x437872 = Element.prototype.requestPointerLock;
      const _0x36bf13 = function () {
        const _0x47a23a = _0x437872.apply(this, arguments);
        if (_0x47a23a && typeof _0x47a23a.catch === "function") {
          _0x47a23a.catch(function () {});
        }
        return _0x47a23a;
      };
      _0x36bf13.__ssSafeWrapped = true;
      Element.prototype.requestPointerLock = _0x36bf13;
    }
  } catch (_0x2d9fa1) {}
  const _0x414059 = function () {
    return window.unityInstance && window.unityInstance.Module || window.Module;
  };
  function _0x103695(_0x4bb768, _0x274f34) {
    const _0x2ec926 = _0x4bb768.pausedResumeWaiter;
    if (!_0x2ec926) {
      return;
    }
    _0x4bb768.pausedResumeWaiter = null;
    if (_0x274f34) {
      _0x2ec926.reject(_0x274f34);
    } else {
      _0x2ec926.resolve();
    }
  }
  function _0x35b3bf(_0x5d5670) {
    if (!_0x5d5670.pausedResumeWaiter) {
      let _0x48c955;
      let _0x453a24;
      const _0x591109 = new Promise(function (_0x5be5ef, _0x515233) {
        _0x48c955 = _0x5be5ef;
        _0x453a24 = _0x515233;
      });
      _0x591109.catch(function () {});
      _0x5d5670.pausedResumeWaiter = {
        promise: _0x591109,
        resolve: _0x48c955,
        reject: _0x453a24
      };
    }
    return _0x5d5670.pausedResumeWaiter.promise;
  }
  function _0x256fa7(_0x1f5be5, _0x2b045e) {
    const _0x9477c6 = ++_0x1f5be5.audioGeneration;
    _0x1f5be5.ownedSuspend = true;
    const _0x47808f = _0x1f5be5.audioTail.then(async function () {
      if (_0x9477c6 !== _0x1f5be5.audioGeneration) {
        return;
      }
      const _0x3b80d2 = _0x1f5be5.ctx;
      if (_0x3b80d2.state === "closed") {
        _0x40774a.delete(_0x1f5be5);
        const _0x12db9e = new DOMException("AudioContext closed", "InvalidStateError");
        _0x103695(_0x1f5be5, _0x12db9e);
        throw _0x12db9e;
      }
      if (_0x3b80d2.state !== _0x2b045e) {
        let _0x58930b;
        const _0x2692d9 = new Promise(function (_0x3e3374, _0x2f7a74) {
          _0x58930b = function () {
            if (_0x3b80d2.state === "closed") {
              _0x2f7a74(new DOMException("AudioContext closed", "InvalidStateError"));
            } else if (_0x3b80d2.state === _0x2b045e) {
              _0x3e3374();
            }
          };
          _0x3b80d2.addEventListener("statechange", _0x58930b);
        });
        try {
          await Promise.all([_0x2692d9, _0x2b045e === "running" ? _0x1f5be5.rawResume() : _0x1f5be5.rawSuspend()]);
        } finally {
          _0x3b80d2.removeEventListener("statechange", _0x58930b);
        }
      }
      if (_0x9477c6 === _0x1f5be5.audioGeneration && _0x2b045e === "running" && !_0x485c48) {
        _0x1f5be5.ownedSuspend = false;
        _0x103695(_0x1f5be5, null);
      }
    });
    _0x1f5be5.audioPending = _0x47808f;
    _0x1f5be5.audioTail = _0x47808f.catch(function (_0x7dfa39) {
      if (_0x1f5be5.ctx && _0x1f5be5.ctx.state === "closed") {
        _0x103695(_0x1f5be5, _0x7dfa39);
      }
    });
    return _0x47808f;
  }
  function _0x26128c(_0x1f984a) {
    if (!_0x1f984a || typeof _0x1f984a.suspend !== "function" || typeof _0x1f984a.resume !== "function") {
      return _0x1f984a;
    }
    const _0x3d9069 = _0x1f984a.suspend.bind(_0x1f984a);
    const _0x37eca9 = _0x1f984a.resume.bind(_0x1f984a);
    const _0x52eb89 = {
      ctx: _0x1f984a,
      rawSuspend: _0x3d9069,
      rawResume: _0x37eca9,
      unityOnStateChange: typeof _0x1f984a.onstatechange === "function" ? _0x1f984a.onstatechange : null,
      ownedSuspend: false,
      sawRunning: _0x1f984a.state === "running",
      audioGeneration: 0,
      audioTail: Promise.resolve(),
      audioPending: Promise.resolve(),
      pausedResumeWaiter: null
    };
    try {
      Object.defineProperty(_0x1f984a, "onstatechange", {
        configurable: true,
        enumerable: true,
        get: function () {
          return _0x52eb89.unityOnStateChange;
        },
        set: function (_0x1eccd3) {
          _0x52eb89.unityOnStateChange = typeof _0x1eccd3 === "function" ? _0x1eccd3 : null;
        }
      });
      _0x1f984a.addEventListener("statechange", function (_0x5c8acc) {
        const _0x42fc15 = _0x1f984a.state;
        if (_0x42fc15 === "closed") {
          _0x40774a.delete(_0x52eb89);
          _0x103695(_0x52eb89, new DOMException("AudioContext closed", "InvalidStateError"));
        }
        if (_0x52eb89.ownedSuspend) {
          return;
        }
        if (_0x52eb89.unityOnStateChange) {
          _0x52eb89.unityOnStateChange.call(_0x1f984a, _0x5c8acc);
        }
        if (_0x42fc15 === "running") {
          _0x52eb89.sawRunning = true;
          _0x103695(_0x52eb89, null);
          if (_0x485c48) {
            _0x256fa7(_0x52eb89, "suspended");
          }
        }
      });
      _0x1f984a.resume = function () {
        if (_0x485c48) {
          return _0x35b3bf(_0x52eb89);
        }
        if (_0x52eb89.ownedSuspend) {
          return _0x52eb89.audioPending;
        } else {
          return _0x37eca9();
        }
      };
    } catch (_0x1282a7) {}
    _0x40774a.add(_0x52eb89);
    return _0x1f984a;
  }
  function _0x484c24(_0x1e7485) {
    const _0x2487db = window[_0x1e7485];
    if (typeof _0x2487db !== "function" || _0x2487db.__ssPauseWrapped) {
      return;
    }
    const _0x10d7f = function () {
      const _0x1247d7 = Reflect.construct(_0x2487db, arguments, new.target || _0x2487db);
      return _0x26128c(_0x1247d7);
    };
    _0x10d7f.prototype = _0x2487db.prototype;
    try {
      Object.setPrototypeOf(_0x10d7f, _0x2487db);
    } catch (_0x3f21cd) {}
    _0x10d7f.__ssPauseWrapped = true;
    window[_0x1e7485] = _0x10d7f;
  }
  _0x484c24("AudioContext");
  _0x484c24("webkitAudioContext");
  const _0x130ba0 = typeof HTMLMediaElement !== "undefined" ? HTMLMediaElement.prototype : null;
  const _0x33819e = _0x130ba0 && typeof _0x130ba0.play === "function" ? _0x130ba0.play : null;
  const _0x5f2d85 = _0x130ba0 && typeof _0x130ba0.pause === "function" ? _0x130ba0.pause : null;
  const _0x4281d2 = _0x130ba0 && typeof _0x130ba0.load === "function" ? _0x130ba0.load : null;
  function _0x59b2ef(_0xd79655) {
    const _0x18b3f5 = _0x13d1ba.get(_0xd79655);
    if (!_0x18b3f5) {
      return;
    }
    _0x13d1ba.delete(_0xd79655);
    _0x18b3f5.reject(new DOMException("The play() request was interrupted", "AbortError"));
  }
  function _0x339d2d(_0x43c799) {
    if (!_0x43c799 || typeof _0x43c799 !== "object" && typeof _0x43c799 !== "function") {
      return 0;
    }
    const _0x6129fb = (_0x3f53a7.get(_0x43c799) || 0) + 1;
    _0x3f53a7.set(_0x43c799, _0x6129fb);
    return _0x6129fb;
  }
  function _0x454d95(_0x38b761) {
    _0x339d2d(_0x38b761);
    _0x525ae5.delete(_0x38b761);
    _0x24bf00.delete(_0x38b761);
    _0x481a57.delete(_0x38b761);
    _0x59b2ef(_0x38b761);
  }
  function _0x512563(_0x308648) {
    if (!_0x308648) {
      return false;
    }
    if (_0x308648.srcObject) {
      return true;
    }
    const _0x3c43c5 = _0x308648.getAttribute("src");
    if (_0x3c43c5 !== null) {
      return _0x3c43c5.trim() !== "";
    }
    if (_0x308648.currentSrc) {
      return true;
    }
    try {
      const _0x55a957 = _0x308648.querySelectorAll("source[src]");
      for (let _0x10d429 = 0; _0x10d429 < _0x55a957.length; _0x10d429++) {
        const _0x11c7b6 = _0x55a957[_0x10d429].getAttribute("src");
        if (_0x11c7b6 && _0x11c7b6.trim() !== "") {
          return true;
        }
      }
    } catch (_0x14df52) {}
    return false;
  }
  function _0x12131b(_0x1e60cb) {
    if (!_0x1e60cb || !_0x512563(_0x1e60cb)) {
      return null;
    }
    const _0x3e7e88 = _0x1e60cb.getAttribute("src");
    let _0x4dc51d = null;
    if (_0x3e7e88 === null && !_0x1e60cb.srcObject) {
      try {
        const _0x33eb1f = _0x1e60cb.querySelector("source[src]");
        if (_0x33eb1f) {
          _0x4dc51d = _0x33eb1f.getAttribute("src");
        }
      } catch (_0x5b9f17) {}
    }
    return {
      srcObject: _0x1e60cb.srcObject || null,
      attrSrc: _0x3e7e88,
      childSrc: _0x4dc51d,
      currentSrc: _0x1e60cb.currentSrc || ""
    };
  }
  function _0x4b1c22(_0x7723e3, _0x3a37ef) {
    if (!_0x3a37ef || !_0x7723e3 || !_0x512563(_0x7723e3)) {
      return false;
    }
    if (_0x3a37ef.srcObject || _0x7723e3.srcObject) {
      return _0x7723e3.srcObject === _0x3a37ef.srcObject;
    }
    const _0x4d2419 = _0x7723e3.getAttribute("src");
    if (_0x3a37ef.attrSrc !== null || _0x4d2419 !== null) {
      return _0x4d2419 === _0x3a37ef.attrSrc;
    }
    if (_0x3a37ef.childSrc !== null) {
      try {
        const _0x17bbe7 = _0x7723e3.querySelector("source[src]");
        return Boolean(_0x17bbe7 && _0x17bbe7.getAttribute("src") === _0x3a37ef.childSrc);
      } catch (_0x37e881) {
        return false;
      }
    }
    return Boolean(_0x7723e3.currentSrc && _0x7723e3.currentSrc === _0x3a37ef.currentSrc);
  }
  function _0x471df8(_0x27758b) {
    _0x525ae5.add(_0x27758b);
    if (_0x4f5924.has(_0x27758b)) {
      return;
    }
    _0x4f5924.add(_0x27758b);
    _0x27758b.addEventListener("ended", function () {
      if (_0x27758b.ended) {
        _0x454d95(_0x27758b);
      }
    });
    _0x27758b.addEventListener("error", function () {
      if (_0x27758b.error) {
        _0x454d95(_0x27758b);
      }
    });
  }
  function _0x12ae98(_0x325d3a) {
    let _0xac85ff = _0x13d1ba.get(_0x325d3a);
    if (!_0xac85ff) {
      let _0x1f3b8d;
      let _0x365203;
      const _0x7e69d7 = new Promise(function (_0x25603a, _0x3eec02) {
        _0x1f3b8d = _0x25603a;
        _0x365203 = _0x3eec02;
      });
      _0x7e69d7.catch(function () {});
      _0xac85ff = {
        promise: _0x7e69d7,
        resolve: _0x1f3b8d,
        reject: _0x365203
      };
      _0x13d1ba.set(_0x325d3a, _0xac85ff);
    }
    return _0xac85ff.promise;
  }
  function _0x35d77a(_0x20d7ad, _0x1fe0e3, _0xa15aa8, _0x53c1c0, _0x3a0180) {
    if (!_0x1fe0e3 || typeof _0x1fe0e3.then !== "function") {
      if (_0x3a0180) {
        _0x3a0180.resolve();
      }
      return;
    }
    _0x1fe0e3.then(function () {
      if ((_0x3f53a7.get(_0x20d7ad) || 0) === _0xa15aa8) {
        _0x481a57.delete(_0x20d7ad);
        if (_0x485c48 && !_0x20d7ad.ended && _0x4b1c22(_0x20d7ad, _0x53c1c0)) {
          _0x471df8(_0x20d7ad);
          _0x24bf00.add(_0x20d7ad);
          if (_0x5f2d85) {
            _0x59394a = true;
            try {
              _0x5f2d85.call(_0x20d7ad);
            } catch (_0x5caf95) {}
            _0x59394a = false;
          }
        }
      }
      if (_0x3a0180) {
        _0x3a0180.resolve();
      }
    }, function (_0x57d1d5) {
      const _0x56f447 = (_0x3f53a7.get(_0x20d7ad) || 0) === _0xa15aa8;
      if (_0x56f447 && _0x20d7ad.error) {
        _0x454d95(_0x20d7ad);
      } else if (_0x56f447 && _0x57d1d5 && _0x57d1d5.name === "NotAllowedError" && !_0x20d7ad.ended && _0x4b1c22(_0x20d7ad, _0x53c1c0)) {
        _0x471df8(_0x20d7ad);
        if (_0x485c48) {
          _0x481a57.delete(_0x20d7ad);
          _0x24bf00.add(_0x20d7ad);
        } else {
          _0x481a57.add(_0x20d7ad);
        }
      }
      if (_0x3a0180) {
        _0x3a0180.reject(_0x57d1d5);
      }
    });
  }
  if (_0x130ba0 && _0x33819e && _0x5f2d85 && !_0x130ba0.__ssPauseMediaWrapped) {
    try {
      Object.defineProperty(_0x130ba0, "__ssPauseMediaWrapped", {
        value: true
      });
      _0x130ba0.play = function () {
        const _0x4c634f = this;
        _0x471df8(_0x4c634f);
        const _0x5e5e60 = _0x339d2d(_0x4c634f);
        const _0x1b3d8f = _0x12131b(_0x4c634f);
        if (_0x485c48) {
          _0x481a57.delete(_0x4c634f);
          _0x24bf00.add(_0x4c634f);
          _0x59394a = true;
          try {
            _0x5f2d85.call(_0x4c634f);
          } catch (_0x4ef870) {}
          _0x59394a = false;
          return _0x12ae98(_0x4c634f);
        }
        const _0x371064 = _0x33819e.apply(_0x4c634f, arguments);
        _0x35d77a(_0x4c634f, _0x371064, _0x5e5e60, _0x1b3d8f, null);
        return _0x371064;
      };
      _0x130ba0.pause = function () {
        if (!_0x59394a) {
          _0x454d95(this);
        }
        return _0x5f2d85.apply(this, arguments);
      };
      if (_0x4281d2) {
        _0x130ba0.load = function () {
          _0x454d95(this);
          return _0x4281d2.apply(this, arguments);
        };
      }
      const _0x3a6790 = Object.getOwnPropertyDescriptor(_0x130ba0, "src");
      if (_0x3a6790 && typeof _0x3a6790.set === "function" && typeof _0x3a6790.get === "function") {
        Object.defineProperty(_0x130ba0, "src", {
          configurable: _0x3a6790.configurable !== false,
          enumerable: _0x3a6790.enumerable !== false,
          get: _0x3a6790.get,
          set: function (_0x3ff6ac) {
            _0x454d95(this);
            return _0x3a6790.set.call(this, _0x3ff6ac);
          }
        });
      }
      const _0xee5581 = Object.getOwnPropertyDescriptor(_0x130ba0, "srcObject");
      if (_0xee5581 && typeof _0xee5581.set === "function" && typeof _0xee5581.get === "function") {
        Object.defineProperty(_0x130ba0, "srcObject", {
          configurable: _0xee5581.configurable !== false,
          enumerable: _0xee5581.enumerable !== false,
          get: _0xee5581.get,
          set: function (_0x1a3ca8) {
            _0x454d95(this);
            return _0xee5581.set.call(this, _0x1a3ca8);
          }
        });
      }
      if (typeof Element !== "undefined" && Element.prototype) {
        const _0x18443a = Element.prototype.removeAttribute;
        if (typeof _0x18443a === "function" && !_0x18443a.__ssMediaSrcWrapped) {
          const _0x3a164d = function (_0x2ace93) {
            if (this instanceof HTMLMediaElement && typeof _0x2ace93 === "string" && _0x2ace93.toLowerCase() === "src") {
              _0x454d95(this);
            }
            return _0x18443a.apply(this, arguments);
          };
          _0x3a164d.__ssMediaSrcWrapped = true;
          Element.prototype.removeAttribute = _0x3a164d;
        }
        const _0x2f0213 = Element.prototype.setAttribute;
        if (typeof _0x2f0213 === "function" && !_0x2f0213.__ssMediaSrcWrapped) {
          const _0x2e495f = function (_0x11d320) {
            if (this instanceof HTMLMediaElement && typeof _0x11d320 === "string" && _0x11d320.toLowerCase() === "src") {
              _0x454d95(this);
            }
            return _0x2f0213.apply(this, arguments);
          };
          _0x2e495f.__ssMediaSrcWrapped = true;
          Element.prototype.setAttribute = _0x2e495f;
        }
      }
      const _0x4d942f = Object.getOwnPropertyDescriptor(_0x130ba0, "playbackRate");
      if (_0x4d942f && typeof _0x4d942f.set === "function" && typeof _0x4d942f.get === "function") {
        Object.defineProperty(_0x130ba0, "playbackRate", {
          configurable: _0x4d942f.configurable !== false,
          enumerable: _0x4d942f.enumerable !== false,
          get: _0x4d942f.get,
          set: function (_0xa06203) {
            const _0xffea3e = Number(_0xa06203);
            if (!Number.isFinite(_0xffea3e)) {
              return;
            }
            let _0x423bd5 = _0xffea3e;
            if (_0x423bd5 < 0) {
              _0x423bd5 = 0;
            } else if (_0x423bd5 > 0 && _0x423bd5 < 0.0625) {
              _0x423bd5 = 0.0625;
            } else if (_0x423bd5 > 16) {
              _0x423bd5 = 16;
            }
            try {
              _0x4d942f.set.call(this, _0x423bd5);
            } catch (_0x359554) {}
          }
        });
      }
    } catch (_0x46d7af) {}
  }
  if (typeof document !== "undefined" && typeof HTMLMediaElement !== "undefined") {
    document.addEventListener("play", function (_0x218710) {
      const _0x4a05b0 = _0x218710 && _0x218710.target;
      if (!(_0x4a05b0 instanceof HTMLMediaElement) || _0x4a05b0.ended) {
        return;
      }
      _0x471df8(_0x4a05b0);
      if (_0x485c48 && _0x5f2d85 && !_0x4a05b0.paused) {
        _0x24bf00.add(_0x4a05b0);
        _0x59394a = true;
        try {
          _0x5f2d85.call(_0x4a05b0);
        } catch (_0xe9e8dd) {}
        _0x59394a = false;
      }
    }, true);
  }
  function _0x53075c() {
    _0x40774a.forEach(function (_0x36633b) {
      if (_0x36633b.ownedSuspend || _0x36633b.sawRunning && _0x36633b.ctx.state === "running") {
        _0x256fa7(_0x36633b, "suspended");
      }
    });
    if (_0x481a57.size > 0) {
      const _0x4c4c0f = Array.from(_0x481a57);
      _0x481a57.clear();
      for (let _0x269fbc = 0; _0x269fbc < _0x4c4c0f.length; _0x269fbc++) {
        const _0x546f8b = _0x4c4c0f[_0x269fbc];
        if (!_0x546f8b || _0x546f8b.ended || !_0x512563(_0x546f8b)) {
          _0x454d95(_0x546f8b);
        } else {
          _0x471df8(_0x546f8b);
          _0x24bf00.add(_0x546f8b);
        }
      }
    }
    if (_0x5f2d85) {
      _0x59394a = true;
      try {
        _0x525ae5.forEach(function (_0x3cec3d) {
          if (!_0x3cec3d || _0x3cec3d.ended || !_0x512563(_0x3cec3d)) {
            _0x454d95(_0x3cec3d);
            return;
          }
          if (!_0x3cec3d.paused) {
            _0x24bf00.add(_0x3cec3d);
            try {
              _0x5f2d85.call(_0x3cec3d);
            } catch (_0xb9dd5) {}
          }
        });
      } finally {
        _0x59394a = false;
      }
    }
  }
  function _0x13d571() {
    _0x40774a.forEach(function (_0x13b70c) {
      if (_0x13b70c.ownedSuspend) {
        _0x256fa7(_0x13b70c, "running");
      } else if (_0x13b70c.pausedResumeWaiter) {
        const _0xd5245f = _0x13b70c.pausedResumeWaiter;
        _0x13b70c.pausedResumeWaiter = null;
        if (_0x13b70c.ctx.state === "running") {
          _0xd5245f.resolve();
        } else if (_0x13b70c.ctx.state === "closed") {
          _0xd5245f.reject(new DOMException("AudioContext closed", "InvalidStateError"));
        } else if (_0x13b70c.ctx.state === "suspended" || _0x13b70c.ctx.state === "interrupted") {
          try {
            _0x13b70c.rawResume().then(_0xd5245f.resolve, _0xd5245f.reject);
          } catch (_0xb389f0) {
            _0xd5245f.reject(_0xb389f0);
          }
        }
      }
    });
    if (_0x33819e && _0x24bf00.size > 0) {
      const _0x104e13 = Array.from(_0x24bf00);
      _0x24bf00.clear();
      for (let _0x2ab7c9 = 0; _0x2ab7c9 < _0x104e13.length; _0x2ab7c9++) {
        const _0x1ebe4d = _0x104e13[_0x2ab7c9];
        if (!_0x1ebe4d || _0x1ebe4d.ended || !_0x512563(_0x1ebe4d)) {
          _0x454d95(_0x1ebe4d);
          continue;
        }
        if (!_0x485c48 && _0x1ebe4d.paused) {
          const _0x2c3e54 = _0x13d1ba.get(_0x1ebe4d);
          if (_0x2c3e54) {
            _0x13d1ba.delete(_0x1ebe4d);
          }
          const _0x2b3adb = _0x339d2d(_0x1ebe4d);
          const _0x34eaa9 = _0x12131b(_0x1ebe4d);
          try {
            const _0x5f4632 = _0x33819e.call(_0x1ebe4d);
            _0x35d77a(_0x1ebe4d, _0x5f4632, _0x2b3adb, _0x34eaa9, _0x2c3e54 || null);
          } catch (_0x3f8af8) {
            if (_0x2c3e54) {
              _0x2c3e54.reject(_0x3f8af8);
            }
          }
        }
      }
    }
  }
  function _0x1cc2ff() {
    if (_0x485c48) {
      return;
    }
    _0x40774a.forEach(function (_0xb9c292) {
      if ((_0xb9c292.ctx.state === "suspended" || _0xb9c292.ctx.state === "interrupted") && !_0xb9c292.ownedSuspend) {
        try {
          _0xb9c292.rawResume().catch(function () {});
        } catch (_0x45a21e) {}
      }
    });
    if (_0x33819e && _0x481a57.size > 0) {
      const _0x16e1b5 = Array.from(_0x481a57);
      _0x481a57.clear();
      for (let _0x3a131d = 0; _0x3a131d < _0x16e1b5.length; _0x3a131d++) {
        const _0x38cff6 = _0x16e1b5[_0x3a131d];
        if (!_0x38cff6 || _0x38cff6.ended || !_0x512563(_0x38cff6)) {
          _0x454d95(_0x38cff6);
          continue;
        }
        if (_0x38cff6.paused) {
          _0x471df8(_0x38cff6);
          const _0x5bc792 = _0x339d2d(_0x38cff6);
          const _0x1c07f9 = _0x12131b(_0x38cff6);
          try {
            const _0x4b7f17 = _0x33819e.call(_0x38cff6);
            _0x35d77a(_0x38cff6, _0x4b7f17, _0x5bc792, _0x1c07f9, null);
          } catch (_0x40d7ca) {}
        }
      }
    }
  }
  window.addEventListener("pointerdown", _0x1cc2ff, true);
  window.addEventListener("mousedown", _0x1cc2ff, true);
  window.addEventListener("touchstart", _0x1cc2ff, true);
  window.addEventListener("keydown", _0x1cc2ff, true);
  const _0x34aa05 = window.setInterval;
  window.setInterval = function (_0x565aa7, _0x45c02c) {
    let _0x4d30bc = false;
    try {
      _0x4d30bc = typeof _0x565aa7 === "function" && String(_0x565aa7).indexOf("dynCall_vi") !== -1;
    } catch (_0x1e2336) {}
    if (_0x4d30bc) {
      _0x9f125d++;
      const _0x2f9f99 = _0x565aa7;
      _0x565aa7 = function () {
        if (_0x485c48) {
          return;
        }
        return _0x2f9f99.apply(this, arguments);
      };
    }
    const _0x45869c = [_0x565aa7, _0x45c02c].concat(Array.prototype.slice.call(arguments, 2));
    return _0x34aa05.apply(window, _0x45869c);
  };
  const _0x3732de = document.createElement("style");
  _0x3732de.textContent = "\n#ss-pause-veil{\n  position:fixed;inset:0;z-index:200000;display:none;flex-direction:column;\n  align-items:center;justify-content:center;gap:8px;\n  background:rgba(11,13,17,.84);\n  color:#e6edf3;text-align:center;user-select:none;cursor:pointer;\n  font-family:ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n}\n#ss-pause-veil.ss-on{display:flex}\n#ss-pause-veil b{\n  display:block;font:600 22px/1.2 ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n  letter-spacing:.18em;text-indent:.18em;text-transform:uppercase;color:#58d5c9;\n}\n#ss-pause-veil span{\n  display:block;font:12px/1.4 ui-monospace,\"Cascadia Code\",\"JetBrains Mono\",Consolas,monospace;\n  color:#8b949e;\n}";
  (document.head || document.documentElement).appendChild(_0x3732de);
  const _0x480a6a = document.createElement("div");
  _0x480a6a.id = "ss-pause-veil";
  const _0x67130e = document.createElement("b");
  _0x67130e.textContent = "PAUSED";
  const _0xdb7f12 = document.createElement("span");
  _0xdb7f12.textContent = "click to resume";
  _0x480a6a.appendChild(_0x67130e);
  _0x480a6a.appendChild(_0xdb7f12);
  function _0x4e50d0() {
    try {
      window.focus();
    } catch (_0x2021f2) {}
    _0x3c9596();
  }
  _0x480a6a.addEventListener("pointerdown", _0x4e50d0);
  _0x480a6a.addEventListener("mousedown", _0x4e50d0);
  _0x480a6a.addEventListener("click", _0x4e50d0);
  function _0x5372a3() {
    if (document.body && !_0x480a6a.isConnected) {
      document.body.appendChild(_0x480a6a);
    }
  }
  if (document.body) {
    _0x5372a3();
  } else {
    document.addEventListener("DOMContentLoaded", _0x5372a3, {
      once: true
    });
  }
  function _0x561a01(_0x346f2f) {
    if (!_0x346f2f || typeof _0x346f2f !== "object" && typeof _0x346f2f !== "function") {
      return false;
    }
    const _0x168a7c = _0x1743db.get(_0x346f2f);
    if (_0x168a7c && _0x346f2f.preMainLoop === _0x168a7c.fn) {
      _0x163930 = _0x346f2f;
      _0x1a2448 = _0x168a7c.fn;
      return true;
    }
    const _0x384367 = typeof _0x346f2f.preMainLoop === "function" ? _0x346f2f.preMainLoop : null;
    const _0x84da22 = function () {
      if (_0x485c48) {
        return false;
      }
      if (_0x384367) {
        return _0x384367.apply(this, arguments);
      } else {
        return true;
      }
    };
    try {
      _0x346f2f.preMainLoop = _0x84da22;
      if (_0x346f2f.preMainLoop !== _0x84da22) {
        return false;
      }
    } catch (_0x19570c) {
      return false;
    }
    _0x1743db.set(_0x346f2f, {
      fn: _0x84da22,
      prev: _0x384367
    });
    _0x163930 = _0x346f2f;
    _0x1a2448 = _0x84da22;
    try {
      _0x346f2f.__ssPauseGate = true;
    } catch (_0x1ee701) {}
    return true;
  }
  function _0x8c58f7() {
    _0x485c48 = true;
    _0x561a01(_0x414059());
    _0x53075c();
    _0x480a6a.classList.add("ss-on");
  }
  function _0x3c9596() {
    _0x561a01(_0x414059());
    _0x485c48 = false;
    _0x13d571();
    _0x480a6a.classList.remove("ss-on");
  }
  const _0x3ba65a = function () {
    return document.hidden || typeof document.hasFocus === "function" && !document.hasFocus();
  };
  _0x34aa05.call(window, function () {
    try {
      const _0x5e7e10 = _0x414059();
      if (_0x5e7e10 && (_0x5e7e10 !== _0x163930 || _0x5e7e10.preMainLoop !== _0x1a2448)) {
        _0x561a01(_0x5e7e10);
      }
    } catch (_0x5a20a2) {}
  }, 100);
  window.addEventListener("blur", function () {
    if (!_0x437a4c) {
      _0x8c58f7();
    }
  });
  window.addEventListener("focus", function () {
    if (!_0x3ba65a()) {
      _0x3c9596();
    }
  });
  document.addEventListener("visibilitychange", function () {
    if (_0x3ba65a()) {
      if (!_0x437a4c) {
        _0x8c58f7();
      }
    } else {
      _0x3c9596();
    }
  });
  function _0x161d77() {
    _0x561a01(_0x414059());
    if (!_0x437a4c) {
      if (_0x3ba65a()) {
        _0x8c58f7();
      } else {
        _0x3c9596();
      }
    }
  }
  _0x161d77();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", _0x161d77, {
      once: true
    });
  }
  window.__ssPause = {
    pause: _0x8c58f7,
    resume: _0x3c9596,
    state: function () {
      const _0x548267 = _0x414059();
      const _0x58b285 = _0x548267 && _0x1743db.get(_0x548267);
      const _0x417659 = Boolean(_0x58b285 && _0x548267.preMainLoop === _0x58b285.fn);
      let _0x1e2767 = null;
      _0x40774a.forEach(function (_0x1844d3) {
        if (!_0x1e2767) {
          _0x1e2767 = _0x1844d3;
        }
      });
      return {
        paused: _0x485c48,
        hasModule: Boolean(_0x548267),
        gateArmed: _0x417659,
        engineTicksWrapped: _0x9f125d,
        nopause: _0x437a4c,
        gateSays: _0x417659 ? _0x485c48 ? false : _0x58b285.prev ? null : true : null,
        audioContexts: _0x40774a.size,
        audioState: _0x1e2767 ? _0x1e2767.ctx.state : null,
        ownedAudioSuspend: Boolean(_0x1e2767 && _0x1e2767.ownedSuspend),
        sawAudioRunning: Boolean(_0x1e2767 && _0x1e2767.sawRunning),
        knownMediaCount: _0x525ae5.size,
        pausedMediaCount: _0x24bf00.size,
        autoplayBlockedMediaCount: _0x481a57.size
      };
    }
  };
})();
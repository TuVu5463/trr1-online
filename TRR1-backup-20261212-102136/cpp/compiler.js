var clangWasm = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __esm = (fn, res, err2) => function __init() {
    if (err2) throw err2[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err2 = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // node_modules/fflate/esm/browser.js
  var browser_exports = {};
  __export(browser_exports, {
    AsyncCompress: () => AsyncGzip,
    AsyncDecompress: () => AsyncDecompress,
    AsyncDeflate: () => AsyncDeflate,
    AsyncGunzip: () => AsyncGunzip,
    AsyncGzip: () => AsyncGzip,
    AsyncInflate: () => AsyncInflate,
    AsyncUnzipInflate: () => AsyncUnzipInflate,
    AsyncUnzlib: () => AsyncUnzlib,
    AsyncZipDeflate: () => AsyncZipDeflate,
    AsyncZlib: () => AsyncZlib,
    Compress: () => Gzip,
    DecodeUTF8: () => DecodeUTF8,
    Decompress: () => Decompress,
    Deflate: () => Deflate,
    EncodeUTF8: () => EncodeUTF8,
    FlateErrorCode: () => FlateErrorCode,
    Gunzip: () => Gunzip,
    Gzip: () => Gzip,
    Inflate: () => Inflate,
    Unzip: () => Unzip,
    UnzipInflate: () => UnzipInflate,
    UnzipPassThrough: () => UnzipPassThrough,
    Unzlib: () => Unzlib,
    Zip: () => Zip,
    ZipDeflate: () => ZipDeflate,
    ZipPassThrough: () => ZipPassThrough,
    Zlib: () => Zlib,
    compress: () => gzip,
    compressSync: () => gzipSync,
    decompress: () => decompress,
    decompressSync: () => decompressSync,
    deflate: () => deflate,
    deflateSync: () => deflateSync,
    gunzip: () => gunzip,
    gunzipSync: () => gunzipSync,
    gzip: () => gzip,
    gzipSync: () => gzipSync,
    inflate: () => inflate,
    inflateSync: () => inflateSync,
    strFromU8: () => strFromU8,
    strToU8: () => strToU8,
    unzip: () => unzip,
    unzipSync: () => unzipSync,
    unzlib: () => unzlib,
    unzlibSync: () => unzlibSync,
    zip: () => zip,
    zipSync: () => zipSync,
    zlib: () => zlib,
    zlibSync: () => zlibSync
  });
  function StrmOpt(opts, cb) {
    if (typeof opts == "function")
      cb = opts, opts = {};
    this.ondata = cb;
    return opts;
  }
  function deflate(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bDflt
    ], function(ev) {
      return pbf(deflateSync(ev.data[0], ev.data[1]));
    }, 0, cb);
  }
  function deflateSync(data, opts) {
    return dopt(data, opts || {}, 0, 0);
  }
  function inflate(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bInflt
    ], function(ev) {
      return pbf(inflateSync(ev.data[0], gopt(ev.data[1])));
    }, 1, cb);
  }
  function inflateSync(data, opts) {
    return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  function gzip(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bDflt,
      gze,
      function() {
        return [gzipSync];
      }
    ], function(ev) {
      return pbf(gzipSync(ev.data[0], ev.data[1]));
    }, 2, cb);
  }
  function gzipSync(data, opts) {
    if (!opts)
      opts = {};
    var c = crc(), l = data.length;
    c.p(data);
    var d = dopt(data, opts, gzhl(opts), 8), s = d.length;
    return gzh(d, opts), wbytes(d, s - 8, c.d()), wbytes(d, s - 4, l), d;
  }
  function gunzip(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bInflt,
      guze,
      function() {
        return [gunzipSync];
      }
    ], function(ev) {
      return pbf(gunzipSync(ev.data[0], ev.data[1]));
    }, 3, cb);
  }
  function gunzipSync(data, opts) {
    var st = gzs(data);
    if (st + 8 > data.length)
      err(6, "invalid gzip data");
    return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(gzl(data)), opts && opts.dictionary);
  }
  function zlib(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bDflt,
      zle,
      function() {
        return [zlibSync];
      }
    ], function(ev) {
      return pbf(zlibSync(ev.data[0], ev.data[1]));
    }, 4, cb);
  }
  function zlibSync(data, opts) {
    if (!opts)
      opts = {};
    var a = adler();
    a.p(data);
    var d = dopt(data, opts, opts.dictionary ? 6 : 2, 4);
    return zlh(d, opts), wbytes(d, d.length - 4, a.d()), d;
  }
  function unzlib(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return cbify(data, opts, [
      bInflt,
      zule,
      function() {
        return [unzlibSync];
      }
    ], function(ev) {
      return pbf(unzlibSync(ev.data[0], gopt(ev.data[1])));
    }, 5, cb);
  }
  function unzlibSync(data, opts) {
    return inflt(data.subarray(zls(data, opts && opts.dictionary), -4), { i: 2 }, opts && opts.out, opts && opts.dictionary);
  }
  function decompress(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzip(data, opts, cb) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflate(data, opts, cb) : unzlib(data, opts, cb);
  }
  function decompressSync(data, opts) {
    return data[0] == 31 && data[1] == 139 && data[2] == 8 ? gunzipSync(data, opts) : (data[0] & 15) != 8 || data[0] >> 4 > 7 || (data[0] << 8 | data[1]) % 31 ? inflateSync(data, opts) : unzlibSync(data, opts);
  }
  function strToU8(str, latin1) {
    if (latin1) {
      var ar_1 = new u8(str.length);
      for (var i2 = 0; i2 < str.length; ++i2)
        ar_1[i2] = str.charCodeAt(i2);
      return ar_1;
    }
    if (te)
      return te.encode(str);
    var l = str.length;
    var ar = new u8(str.length + (str.length >> 1));
    var ai = 0;
    var w = function(v) {
      ar[ai++] = v;
    };
    for (var i2 = 0; i2 < l; ++i2) {
      if (ai + 5 > ar.length) {
        var n = new u8(ai + 8 + (l - i2 << 1));
        n.set(ar);
        ar = n;
      }
      var c = str.charCodeAt(i2);
      if (c < 128 || latin1)
        w(c);
      else if (c < 2048)
        w(192 | c >> 6), w(128 | c & 63);
      else if (c > 55295 && c < 57344)
        c = 65536 + (c & 1023 << 10) | str.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
      else
        w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
    }
    return slc(ar, 0, ai);
  }
  function strFromU8(dat, latin1) {
    if (latin1) {
      var r = "";
      for (var i2 = 0; i2 < dat.length; i2 += 16384)
        r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
      return r;
    } else if (td) {
      return td.decode(dat);
    } else {
      var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
      if (r.length)
        err(8);
      return s;
    }
  }
  function zip(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    var r = {};
    fltn(data, "", r, opts);
    var k = Object.keys(r);
    var lft = k.length, o = 0, tot = 0;
    var slft = lft, files = new Array(lft);
    var term = [];
    var tAll = function() {
      for (var i3 = 0; i3 < term.length; ++i3)
        term[i3]();
    };
    var cbd = function(a, b) {
      mt(function() {
        cb(a, b);
      });
    };
    mt(function() {
      cbd = cb;
    });
    var cbf = function() {
      var out = new u8(tot + 22), oe = o, cdl = tot - o;
      tot = 0;
      for (var i3 = 0; i3 < slft; ++i3) {
        var f = files[i3];
        try {
          var l = f.c.length;
          wzh(out, tot, f, f.f, f.u, l);
          var badd = 30 + f.f.length + exfl(f.extra);
          var loc = tot + badd;
          out.set(f.c, loc);
          wzh(out, o, f, f.f, f.u, l, tot, f.m), o += 16 + badd + (f.m ? f.m.length : 0), tot = loc + l;
        } catch (e) {
          return cbd(e, null);
        }
      }
      wzf(out, o, files.length, cdl, oe);
      cbd(null, out);
    };
    if (!lft)
      cbf();
    var _loop_1 = function(i3) {
      var fn = k[i3];
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var c = crc(), size = file.length;
      c.p(file);
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m && m.length;
      var exl = exfl(p.extra);
      var compression = p.level == 0 ? 0 : 8;
      var cbl = function(e, d) {
        if (e) {
          tAll();
          cbd(e, null);
        } else {
          var l = d.length;
          files[i3] = mrg(p, {
            size,
            crc: c.d(),
            c: d,
            f,
            m,
            u: s != fn.length || m && com.length != ms,
            compression
          });
          o += 30 + s + exl + l;
          tot += 76 + 2 * (s + exl) + (ms || 0) + l;
          if (!--lft)
            cbf();
        }
      };
      if (s > 65535)
        cbl(err(11, 0, 1), null);
      if (!compression)
        cbl(null, file);
      else if (size < 16e4) {
        try {
          cbl(null, deflateSync(file, p));
        } catch (e) {
          cbl(e, null);
        }
      } else
        term.push(deflate(file, p, cbl));
    };
    for (var i2 = 0; i2 < slft; ++i2) {
      _loop_1(i2);
    }
    return tAll;
  }
  function zipSync(data, opts) {
    if (!opts)
      opts = {};
    var r = {};
    var files = [];
    fltn(data, "", r, opts);
    var o = 0;
    var tot = 0;
    for (var fn in r) {
      var _a2 = r[fn], file = _a2[0], p = _a2[1];
      var compression = p.level == 0 ? 0 : 8;
      var f = strToU8(fn), s = f.length;
      var com = p.comment, m = com && strToU8(com), ms = m && m.length;
      var exl = exfl(p.extra);
      if (s > 65535)
        err(11);
      var d = compression ? deflateSync(file, p) : file, l = d.length;
      var c = crc();
      c.p(file);
      files.push(mrg(p, {
        size: file.length,
        crc: c.d(),
        c: d,
        f,
        m,
        u: s != fn.length || m && com.length != ms,
        o,
        compression
      }));
      o += 30 + s + exl + l;
      tot += 76 + 2 * (s + exl) + (ms || 0) + l;
    }
    var out = new u8(tot + 22), oe = o, cdl = tot - o;
    for (var i2 = 0; i2 < files.length; ++i2) {
      var f = files[i2];
      wzh(out, f.o, f, f.f, f.u, f.c.length);
      var badd = 30 + f.f.length + exfl(f.extra);
      out.set(f.c, f.o + badd);
      wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m), o += 16 + badd + (f.m ? f.m.length : 0);
    }
    wzf(out, o, files.length, cdl, oe);
    return out;
  }
  function unzip(data, opts, cb) {
    if (!cb)
      cb = opts, opts = {};
    if (typeof cb != "function")
      err(7);
    var term = [];
    var tAll = function() {
      for (var i3 = 0; i3 < term.length; ++i3)
        term[i3]();
    };
    var files = {};
    var cbd = function(a, b) {
      mt(function() {
        cb(a, b);
      });
    };
    mt(function() {
      cbd = cb;
    });
    var e = data.length - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (!e || data.length - e > 65558) {
        cbd(err(13, 0, 1), null);
        return tAll;
      }
    }
    ;
    var lft = b2(data, e + 8);
    if (lft) {
      var c = lft;
      var o = b4(data, e + 16);
      var z = b4(data, e - 20) == 117853008;
      if (z) {
        var ze = b4(data, e - 12);
        z = b4(data, ze) == 101075792;
        if (z) {
          c = lft = b4(data, ze + 32);
          o = b4(data, ze + 48);
        }
      }
      var fltr = opts && opts.filter;
      var _loop_3 = function(i3) {
        var _a2 = zh(data, o, z), c_1 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
        o = no;
        var cbl = function(e2, d) {
          if (e2) {
            tAll();
            cbd(e2, null);
          } else {
            if (d)
              files[fn] = d;
            if (!--lft)
              cbd(null, files);
          }
        };
        if (!fltr || fltr({
          name: fn,
          size: sc,
          originalSize: su,
          compression: c_1
        })) {
          if (!c_1)
            cbl(null, slc(data, b, b + sc));
          else if (c_1 == 8) {
            var infl = data.subarray(b, b + sc);
            if (su < 524288 || sc > 0.8 * su) {
              try {
                cbl(null, inflateSync(infl, { out: new u8(su) }));
              } catch (e2) {
                cbl(e2, null);
              }
            } else
              term.push(inflate(infl, { size: su }, cbl));
          } else
            cbl(err(14, "unknown compression type " + c_1, 1), null);
        } else
          cbl(null, null);
      };
      for (var i2 = 0; i2 < c; ++i2) {
        _loop_3(i2);
      }
    } else
      cbd(null, {});
    return tAll;
  }
  function unzipSync(data, opts) {
    var files = {};
    var e = data.length - 22;
    for (; b4(data, e) != 101010256; --e) {
      if (!e || data.length - e > 65558)
        err(13);
    }
    ;
    var c = b2(data, e + 8);
    if (!c)
      return {};
    var o = b4(data, e + 16);
    var z = b4(data, e - 20) == 117853008;
    if (z) {
      var ze = b4(data, e - 12);
      z = b4(data, ze) == 101075792;
      if (z) {
        c = b4(data, ze + 32);
        o = b4(data, ze + 48);
      }
    }
    var fltr = opts && opts.filter;
    for (var i2 = 0; i2 < c; ++i2) {
      var _a2 = zh(data, o, z), c_2 = _a2[0], sc = _a2[1], su = _a2[2], fn = _a2[3], no = _a2[4], off = _a2[5], b = slzh(data, off);
      o = no;
      if (!fltr || fltr({
        name: fn,
        size: sc,
        originalSize: su,
        compression: c_2
      })) {
        if (!c_2)
          files[fn] = slc(data, b, b + sc);
        else if (c_2 == 8)
          files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
        else
          err(14, "unknown compression type " + c_2);
      }
    }
    return files;
  }
  var ch2, wk, u8, u16, i32, fleb, fdeb, clim, freb, _a, fl, revfl, _b, fd, revfd, rev, x, i, hMap, flt, i, i, i, i, fdt, i, flm, flrm, fdm, fdrm, max, bits, bits16, shft, slc, FlateErrorCode, ec, err, inflt, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, deo, et, dflt, crct, crc, adler, dopt, mrg, wcln, ch, cbfs, wrkr, bInflt, bDflt, gze, guze, zle, zule, pbf, gopt, cbify, astrm, astrmify, b2, b4, b8, wbytes, gzh, gzs, gzl, gzhl, zlh, zls, Deflate, AsyncDeflate, Inflate, AsyncInflate, Gzip, AsyncGzip, Gunzip, AsyncGunzip, Zlib, AsyncZlib, Unzlib, AsyncUnzlib, Decompress, AsyncDecompress, fltn, te, td, tds, dutf8, DecodeUTF8, EncodeUTF8, dbf, slzh, zh, z64hs, exfl, wzh, wzf, ZipPassThrough, ZipDeflate, AsyncZipDeflate, Zip, UnzipPassThrough, UnzipInflate, AsyncUnzipInflate, Unzip, mt;
  var init_browser = __esm({
    "node_modules/fflate/esm/browser.js"() {
      ch2 = {};
      wk = (function(c, id, msg, transfer, cb) {
        var w = new Worker(ch2[id] || (ch2[id] = URL.createObjectURL(new Blob([
          c + ';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'
        ], { type: "text/javascript" }))));
        w.onmessage = function(e) {
          var d = e.data, ed = d.$e$;
          if (ed) {
            var err2 = new Error(ed[0]);
            err2["code"] = ed[1];
            err2.stack = ed[2];
            cb(err2, null);
          } else
            cb(null, d);
        };
        w.postMessage(msg, transfer);
        return w;
      });
      u8 = Uint8Array;
      u16 = Uint16Array;
      i32 = Int32Array;
      fleb = new u8([
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        0,
        1,
        1,
        1,
        1,
        2,
        2,
        2,
        2,
        3,
        3,
        3,
        3,
        4,
        4,
        4,
        4,
        5,
        5,
        5,
        5,
        0,
        /* unused */
        0,
        0,
        /* impossible */
        0
      ]);
      fdeb = new u8([
        0,
        0,
        0,
        0,
        1,
        1,
        2,
        2,
        3,
        3,
        4,
        4,
        5,
        5,
        6,
        6,
        7,
        7,
        8,
        8,
        9,
        9,
        10,
        10,
        11,
        11,
        12,
        12,
        13,
        13,
        /* unused */
        0,
        0
      ]);
      clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
      freb = function(eb, start) {
        var b = new u16(31);
        for (var i2 = 0; i2 < 31; ++i2) {
          b[i2] = start += 1 << eb[i2 - 1];
        }
        var r = new i32(b[30]);
        for (var i2 = 1; i2 < 30; ++i2) {
          for (var j = b[i2]; j < b[i2 + 1]; ++j) {
            r[j] = j - b[i2] << 5 | i2;
          }
        }
        return { b, r };
      };
      _a = freb(fleb, 2);
      fl = _a.b;
      revfl = _a.r;
      fl[28] = 258, revfl[258] = 28;
      _b = freb(fdeb, 0);
      fd = _b.b;
      revfd = _b.r;
      rev = new u16(32768);
      for (i = 0; i < 32768; ++i) {
        x = (i & 43690) >> 1 | (i & 21845) << 1;
        x = (x & 52428) >> 2 | (x & 13107) << 2;
        x = (x & 61680) >> 4 | (x & 3855) << 4;
        rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
      }
      hMap = (function(cd, mb, r) {
        var s = cd.length;
        var i2 = 0;
        var l = new u16(mb);
        for (; i2 < s; ++i2) {
          if (cd[i2])
            ++l[cd[i2] - 1];
        }
        var le = new u16(mb);
        for (i2 = 1; i2 < mb; ++i2) {
          le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
        }
        var co;
        if (r) {
          co = new u16(1 << mb);
          var rvb = 15 - mb;
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              var sv = i2 << 4 | cd[i2];
              var r_1 = mb - cd[i2];
              var v = le[cd[i2] - 1]++ << r_1;
              for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
                co[rev[v] >> rvb] = sv;
              }
            }
          }
        } else {
          co = new u16(s);
          for (i2 = 0; i2 < s; ++i2) {
            if (cd[i2]) {
              co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
            }
          }
        }
        return co;
      });
      flt = new u8(288);
      for (i = 0; i < 144; ++i)
        flt[i] = 8;
      for (i = 144; i < 256; ++i)
        flt[i] = 9;
      for (i = 256; i < 280; ++i)
        flt[i] = 7;
      for (i = 280; i < 288; ++i)
        flt[i] = 8;
      fdt = new u8(32);
      for (i = 0; i < 32; ++i)
        fdt[i] = 5;
      flm = /* @__PURE__ */ hMap(flt, 9, 0);
      flrm = /* @__PURE__ */ hMap(flt, 9, 1);
      fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
      fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
      max = function(a) {
        var m = a[0];
        for (var i2 = 1; i2 < a.length; ++i2) {
          if (a[i2] > m)
            m = a[i2];
        }
        return m;
      };
      bits = function(d, p, m) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
      };
      bits16 = function(d, p) {
        var o = p / 8 | 0;
        return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
      };
      shft = function(p) {
        return (p + 7) / 8 | 0;
      };
      slc = function(v, s, e) {
        if (s == null || s < 0)
          s = 0;
        if (e == null || e > v.length)
          e = v.length;
        return new u8(v.subarray(s, e));
      };
      FlateErrorCode = {
        UnexpectedEOF: 0,
        InvalidBlockType: 1,
        InvalidLengthLiteral: 2,
        InvalidDistance: 3,
        StreamFinished: 4,
        NoStreamHandler: 5,
        InvalidHeader: 6,
        NoCallback: 7,
        InvalidUTF8: 8,
        ExtraFieldTooLong: 9,
        InvalidDate: 10,
        FilenameTooLong: 11,
        StreamFinishing: 12,
        InvalidZipData: 13,
        UnknownCompressionMethod: 14
      };
      ec = [
        "unexpected EOF",
        "invalid block type",
        "invalid length/literal",
        "invalid distance",
        "stream finished",
        "no stream handler",
        ,
        // determined by compression function
        "no callback",
        "invalid UTF-8 data",
        "extra field too long",
        "date not in range 1980-2099",
        "filename too long",
        "stream finishing",
        "invalid zip data"
        // determined by unknown compression method
      ];
      err = function(ind, msg, nt) {
        var e = new Error(msg || ec[ind]);
        e.code = ind;
        if (Error.captureStackTrace)
          Error.captureStackTrace(e, err);
        if (!nt)
          throw e;
        return e;
      };
      inflt = function(dat, st, buf, dict) {
        var sl = dat.length, dl = dict ? dict.length : 0;
        if (!sl || st.f && !st.l)
          return buf || new u8(0);
        var noBuf = !buf;
        var resize = noBuf || st.i != 2;
        var noSt = st.i;
        if (noBuf)
          buf = new u8(sl * 3);
        var cbuf = function(l2) {
          var bl = buf.length;
          if (l2 > bl) {
            var nbuf = new u8(Math.max(bl * 2, l2));
            nbuf.set(buf);
            buf = nbuf;
          }
        };
        var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
        var tbts = sl * 8;
        do {
          if (!lm) {
            final = bits(dat, pos, 1);
            var type = bits(dat, pos + 1, 3);
            pos += 3;
            if (!type) {
              var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
              if (t > sl) {
                if (noSt)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + l);
              buf.set(dat.subarray(s, t), bt);
              st.b = bt += l, st.p = pos = t * 8, st.f = final;
              continue;
            } else if (type == 1)
              lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
            else if (type == 2) {
              var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
              var tl = hLit + bits(dat, pos + 5, 31) + 1;
              pos += 14;
              var ldt = new u8(tl);
              var clt = new u8(19);
              for (var i2 = 0; i2 < hcLen; ++i2) {
                clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
              }
              pos += hcLen * 3;
              var clb = max(clt), clbmsk = (1 << clb) - 1;
              var clm = hMap(clt, clb, 1);
              for (var i2 = 0; i2 < tl; ) {
                var r = clm[bits(dat, pos, clbmsk)];
                pos += r & 15;
                var s = r >> 4;
                if (s < 16) {
                  ldt[i2++] = s;
                } else {
                  var c = 0, n = 0;
                  if (s == 16)
                    n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
                  else if (s == 17)
                    n = 3 + bits(dat, pos, 7), pos += 3;
                  else if (s == 18)
                    n = 11 + bits(dat, pos, 127), pos += 7;
                  while (n--)
                    ldt[i2++] = c;
                }
              }
              var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
              lbt = max(lt);
              dbt = max(dt);
              lm = hMap(lt, lbt, 1);
              dm = hMap(dt, dbt, 1);
            } else
              err(1);
            if (pos > tbts) {
              if (noSt)
                err(0);
              break;
            }
          }
          if (resize)
            cbuf(bt + 131072);
          var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
          var lpos = pos;
          for (; ; lpos = pos) {
            var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
            pos += c & 15;
            if (pos > tbts) {
              if (noSt)
                err(0);
              break;
            }
            if (!c)
              err(2);
            if (sym < 256)
              buf[bt++] = sym;
            else if (sym == 256) {
              lpos = pos, lm = null;
              break;
            } else {
              var add = sym - 254;
              if (sym > 264) {
                var i2 = sym - 257, b = fleb[i2];
                add = bits(dat, pos, (1 << b) - 1) + fl[i2];
                pos += b;
              }
              var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
              if (!d)
                err(3);
              pos += d & 15;
              var dt = fd[dsym];
              if (dsym > 3) {
                var b = fdeb[dsym];
                dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
              }
              if (pos > tbts) {
                if (noSt)
                  err(0);
                break;
              }
              if (resize)
                cbuf(bt + 131072);
              var end = bt + add;
              if (bt < dt) {
                var shift = dl - dt, dend = Math.min(dt, end);
                if (shift + bt < 0)
                  err(3);
                for (; bt < dend; ++bt)
                  buf[bt] = dict[shift + bt];
              }
              for (; bt < end; ++bt)
                buf[bt] = buf[bt - dt];
            }
          }
          st.l = lm, st.p = lpos, st.b = bt, st.f = final;
          if (lm)
            final = 1, st.m = lbt, st.d = dm, st.n = dbt;
        } while (!final);
        return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
      };
      wbits = function(d, p, v) {
        v <<= p & 7;
        var o = p / 8 | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
      };
      wbits16 = function(d, p, v) {
        v <<= p & 7;
        var o = p / 8 | 0;
        d[o] |= v;
        d[o + 1] |= v >> 8;
        d[o + 2] |= v >> 16;
      };
      hTree = function(d, mb) {
        var t = [];
        for (var i2 = 0; i2 < d.length; ++i2) {
          if (d[i2])
            t.push({ s: i2, f: d[i2] });
        }
        var s = t.length;
        var t2 = t.slice();
        if (!s)
          return { t: et, l: 0 };
        if (s == 1) {
          var v = new u8(t[0].s + 1);
          v[t[0].s] = 1;
          return { t: v, l: 1 };
        }
        t.sort(function(a, b) {
          return a.f - b.f;
        });
        t.push({ s: -1, f: 25001 });
        var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
        t[0] = { s: -1, f: l.f + r.f, l, r };
        while (i1 != s - 1) {
          l = t[t[i0].f < t[i22].f ? i0++ : i22++];
          r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
          t[i1++] = { s: -1, f: l.f + r.f, l, r };
        }
        var maxSym = t2[0].s;
        for (var i2 = 1; i2 < s; ++i2) {
          if (t2[i2].s > maxSym)
            maxSym = t2[i2].s;
        }
        var tr = new u16(maxSym + 1);
        var mbt = ln(t[i1 - 1], tr, 0);
        if (mbt > mb) {
          var i2 = 0, dt = 0;
          var lft = mbt - mb, cst = 1 << lft;
          t2.sort(function(a, b) {
            return tr[b.s] - tr[a.s] || a.f - b.f;
          });
          for (; i2 < s; ++i2) {
            var i2_1 = t2[i2].s;
            if (tr[i2_1] > mb) {
              dt += cst - (1 << mbt - tr[i2_1]);
              tr[i2_1] = mb;
            } else
              break;
          }
          dt >>= lft;
          while (dt > 0) {
            var i2_2 = t2[i2].s;
            if (tr[i2_2] < mb)
              dt -= 1 << mb - tr[i2_2]++ - 1;
            else
              ++i2;
          }
          for (; i2 >= 0 && dt; --i2) {
            var i2_3 = t2[i2].s;
            if (tr[i2_3] == mb) {
              --tr[i2_3];
              ++dt;
            }
          }
          mbt = mb;
        }
        return { t: new u8(tr), l: mbt };
      };
      ln = function(n, l, d) {
        return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
      };
      lc = function(c) {
        var s = c.length;
        while (s && !c[--s])
          ;
        var cl = new u16(++s);
        var cli = 0, cln = c[0], cls = 1;
        var w = function(v) {
          cl[cli++] = v;
        };
        for (var i2 = 1; i2 <= s; ++i2) {
          if (c[i2] == cln && i2 != s)
            ++cls;
          else {
            if (!cln && cls > 2) {
              for (; cls > 138; cls -= 138)
                w(32754);
              if (cls > 2) {
                w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
                cls = 0;
              }
            } else if (cls > 3) {
              w(cln), --cls;
              for (; cls > 6; cls -= 6)
                w(8304);
              if (cls > 2)
                w(cls - 3 << 5 | 8208), cls = 0;
            }
            while (cls--)
              w(cln);
            cls = 1;
            cln = c[i2];
          }
        }
        return { c: cl.subarray(0, cli), n: s };
      };
      clen = function(cf, cl) {
        var l = 0;
        for (var i2 = 0; i2 < cl.length; ++i2)
          l += cf[i2] * cl[i2];
        return l;
      };
      wfblk = function(out, pos, dat) {
        var s = dat.length;
        var o = shft(pos + 2);
        out[o] = s & 255;
        out[o + 1] = s >> 8;
        out[o + 2] = out[o] ^ 255;
        out[o + 3] = out[o + 1] ^ 255;
        for (var i2 = 0; i2 < s; ++i2)
          out[o + i2 + 4] = dat[i2];
        return (o + 4 + s) * 8;
      };
      wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
        wbits(out, p++, final);
        ++lf[256];
        var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
        var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
        var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
        var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
        var lcfreq = new u16(19);
        for (var i2 = 0; i2 < lclt.length; ++i2)
          ++lcfreq[lclt[i2] & 31];
        for (var i2 = 0; i2 < lcdt.length; ++i2)
          ++lcfreq[lcdt[i2] & 31];
        var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
        var nlcc = 19;
        for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
          ;
        var flen = bl + 5 << 3;
        var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
        var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
        if (bs >= 0 && flen <= ftlen && flen <= dtlen)
          return wfblk(out, p, dat.subarray(bs, bs + bl));
        var lm, ll, dm, dl;
        wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
        if (dtlen < ftlen) {
          lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
          var llm = hMap(lct, mlcb, 0);
          wbits(out, p, nlc - 257);
          wbits(out, p + 5, ndc - 1);
          wbits(out, p + 10, nlcc - 4);
          p += 14;
          for (var i2 = 0; i2 < nlcc; ++i2)
            wbits(out, p + 3 * i2, lct[clim[i2]]);
          p += 3 * nlcc;
          var lcts = [lclt, lcdt];
          for (var it = 0; it < 2; ++it) {
            var clct = lcts[it];
            for (var i2 = 0; i2 < clct.length; ++i2) {
              var len = clct[i2] & 31;
              wbits(out, p, llm[len]), p += lct[len];
              if (len > 15)
                wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
            }
          }
        } else {
          lm = flm, ll = flt, dm = fdm, dl = fdt;
        }
        for (var i2 = 0; i2 < li; ++i2) {
          var sym = syms[i2];
          if (sym > 255) {
            var len = sym >> 18 & 31;
            wbits16(out, p, lm[len + 257]), p += ll[len + 257];
            if (len > 7)
              wbits(out, p, sym >> 23 & 31), p += fleb[len];
            var dst = sym & 31;
            wbits16(out, p, dm[dst]), p += dl[dst];
            if (dst > 3)
              wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
          } else {
            wbits16(out, p, lm[sym]), p += ll[sym];
          }
        }
        wbits16(out, p, lm[256]);
        return p + ll[256];
      };
      deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
      et = /* @__PURE__ */ new u8(0);
      dflt = function(dat, lvl, plvl, pre, post, st) {
        var s = st.z || dat.length;
        var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
        var w = o.subarray(pre, o.length - post);
        var lst = st.l;
        var pos = (st.r || 0) & 7;
        if (lvl) {
          if (pos)
            w[0] = st.r >> 3;
          var opt = deo[lvl - 1];
          var n = opt >> 13, c = opt & 8191;
          var msk_1 = (1 << plvl) - 1;
          var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
          var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
          var hsh = function(i3) {
            return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
          };
          var syms = new i32(25e3);
          var lf = new u16(288), df = new u16(32);
          var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, wi = st.w || 0, bs = 0;
          for (; i2 + 2 < s; ++i2) {
            var hv = hsh(i2);
            var imod = i2 & 32767, pimod = head[hv];
            prev[imod] = pimod;
            head[hv] = imod;
            if (wi <= i2) {
              var rem = s - i2;
              if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
                pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
                li = lc_1 = eb = 0, bs = i2;
                for (var j = 0; j < 286; ++j)
                  lf[j] = 0;
                for (var j = 0; j < 30; ++j)
                  df[j] = 0;
              }
              var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
              if (rem > 2 && hv == hsh(i2 - dif)) {
                var maxn = Math.min(n, rem) - 1;
                var maxd = Math.min(32767, i2);
                var ml = Math.min(258, rem);
                while (dif <= maxd && --ch_1 && imod != pimod) {
                  if (dat[i2 + l] == dat[i2 + l - dif]) {
                    var nl = 0;
                    for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                      ;
                    if (nl > l) {
                      l = nl, d = dif;
                      if (nl > maxn)
                        break;
                      var mmd = Math.min(dif, nl - 2);
                      var md = 0;
                      for (var j = 0; j < mmd; ++j) {
                        var ti = i2 - dif + j & 32767;
                        var pti = prev[ti];
                        var cd = ti - pti & 32767;
                        if (cd > md)
                          md = cd, pimod = ti;
                      }
                    }
                  }
                  imod = pimod, pimod = prev[imod];
                  dif += imod - pimod & 32767;
                }
              }
              if (d) {
                syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
                var lin = revfl[l] & 31, din = revfd[d] & 31;
                eb += fleb[lin] + fdeb[din];
                ++lf[257 + lin];
                ++df[din];
                wi = i2 + l;
                ++lc_1;
              } else {
                syms[li++] = dat[i2];
                ++lf[dat[i2]];
              }
            }
          }
          for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
            syms[li++] = dat[i2];
            ++lf[dat[i2]];
          }
          pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
          if (!lst) {
            st.r = pos & 7 | w[pos / 8 | 0] << 3;
            pos -= 7;
            st.h = head, st.p = prev, st.i = i2, st.w = wi;
          }
        } else {
          for (var i2 = st.w || 0; i2 < s + lst; i2 += 65535) {
            var e = i2 + 65535;
            if (e >= s) {
              w[pos / 8 | 0] = lst;
              e = s;
            }
            pos = wfblk(w, pos + 1, dat.subarray(i2, e));
          }
          st.i = s;
        }
        return slc(o, 0, pre + shft(pos) + post);
      };
      crct = /* @__PURE__ */ (function() {
        var t = new Int32Array(256);
        for (var i2 = 0; i2 < 256; ++i2) {
          var c = i2, k = 9;
          while (--k)
            c = (c & 1 && -306674912) ^ c >>> 1;
          t[i2] = c;
        }
        return t;
      })();
      crc = function() {
        var c = -1;
        return {
          p: function(d) {
            var cr = c;
            for (var i2 = 0; i2 < d.length; ++i2)
              cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
            c = cr;
          },
          d: function() {
            return ~c;
          }
        };
      };
      adler = function() {
        var a = 1, b = 0;
        return {
          p: function(d) {
            var n = a, m = b;
            var l = d.length | 0;
            for (var i2 = 0; i2 != l; ) {
              var e = Math.min(i2 + 2655, l);
              for (; i2 < e; ++i2)
                m += n += d[i2];
              n = (n & 65535) + 15 * (n >> 16), m = (m & 65535) + 15 * (m >> 16);
            }
            a = n, b = m;
          },
          d: function() {
            a %= 65521, b %= 65521;
            return (a & 255) << 24 | (a & 65280) << 8 | (b & 255) << 8 | b >> 8;
          }
        };
      };
      dopt = function(dat, opt, pre, post, st) {
        if (!st) {
          st = { l: 1 };
          if (opt.dictionary) {
            var dict = opt.dictionary.subarray(-32768);
            var newDat = new u8(dict.length + dat.length);
            newDat.set(dict);
            newDat.set(dat, dict.length);
            dat = newDat;
            st.w = dict.length;
          }
        }
        return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
      };
      mrg = function(a, b) {
        var o = {};
        for (var k in a)
          o[k] = a[k];
        for (var k in b)
          o[k] = b[k];
        return o;
      };
      wcln = function(fn, fnStr, td2) {
        var dt = fn();
        var st = fn.toString();
        var ks = st.slice(st.indexOf("[") + 1, st.lastIndexOf("]")).replace(/\s+/g, "").split(",");
        for (var i2 = 0; i2 < dt.length; ++i2) {
          var v = dt[i2], k = ks[i2];
          if (typeof v == "function") {
            fnStr += ";" + k + "=";
            var st_1 = v.toString();
            if (v.prototype) {
              if (st_1.indexOf("[native code]") != -1) {
                var spInd = st_1.indexOf(" ", 8) + 1;
                fnStr += st_1.slice(spInd, st_1.indexOf("(", spInd));
              } else {
                fnStr += st_1;
                for (var t in v.prototype)
                  fnStr += ";" + k + ".prototype." + t + "=" + v.prototype[t].toString();
              }
            } else
              fnStr += st_1;
          } else
            td2[k] = v;
        }
        return fnStr;
      };
      ch = [];
      cbfs = function(v) {
        var tl = [];
        for (var k in v) {
          if (v[k].buffer) {
            tl.push((v[k] = new v[k].constructor(v[k])).buffer);
          }
        }
        return tl;
      };
      wrkr = function(fns, init, id, cb) {
        if (!ch[id]) {
          var fnStr = "", td_1 = {}, m = fns.length - 1;
          for (var i2 = 0; i2 < m; ++i2)
            fnStr = wcln(fns[i2], fnStr, td_1);
          ch[id] = { c: wcln(fns[m], fnStr, td_1), e: td_1 };
        }
        var td2 = mrg({}, ch[id].e);
        return wk(ch[id].c + ";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];onmessage=" + init.toString() + "}", id, td2, cbfs(td2), cb);
      };
      bInflt = function() {
        return [u8, u16, i32, fleb, fdeb, clim, fl, fd, flrm, fdrm, rev, ec, hMap, max, bits, bits16, shft, slc, err, inflt, inflateSync, pbf, gopt];
      };
      bDflt = function() {
        return [u8, u16, i32, fleb, fdeb, clim, revfl, revfd, flm, flt, fdm, fdt, rev, deo, et, hMap, wbits, wbits16, hTree, ln, lc, clen, wfblk, wblk, shft, slc, dflt, dopt, deflateSync, pbf];
      };
      gze = function() {
        return [gzh, gzhl, wbytes, crc, crct];
      };
      guze = function() {
        return [gzs, gzl];
      };
      zle = function() {
        return [zlh, wbytes, adler];
      };
      zule = function() {
        return [zls];
      };
      pbf = function(msg) {
        return postMessage(msg, [msg.buffer]);
      };
      gopt = function(o) {
        return o && {
          out: o.size && new u8(o.size),
          dictionary: o.dictionary
        };
      };
      cbify = function(dat, opts, fns, init, id, cb) {
        var w = wrkr(fns, init, id, function(err2, dat2) {
          w.terminate();
          cb(err2, dat2);
        });
        w.postMessage([dat, opts], opts.consume ? [dat.buffer] : []);
        return function() {
          w.terminate();
        };
      };
      astrm = function(strm) {
        strm.ondata = function(dat, final) {
          return postMessage([dat, final], [dat.buffer]);
        };
        return function(ev) {
          if (ev.data[0]) {
            strm.push(ev.data[0], ev.data[1]);
            postMessage([ev.data[0].length]);
          } else
            strm.flush(ev.data[1]);
        };
      };
      astrmify = function(fns, strm, opts, init, id, flush, ext) {
        var t;
        var w = wrkr(fns, init, id, function(err2, dat) {
          if (err2)
            w.terminate(), strm.ondata.call(strm, err2);
          else if (!Array.isArray(dat))
            ext(dat);
          else if (dat.length == 1) {
            strm.queuedSize -= dat[0];
            if (strm.ondrain)
              strm.ondrain(dat[0]);
          } else {
            if (dat[1])
              w.terminate();
            strm.ondata.call(strm, err2, dat[0], dat[1]);
          }
        });
        w.postMessage(opts);
        strm.queuedSize = 0;
        strm.push = function(d, f) {
          if (!strm.ondata)
            err(5);
          if (t)
            strm.ondata(err(4, 0, 1), null, !!f);
          strm.queuedSize += d.length;
          w.postMessage([d, t = f], d.buffer instanceof ArrayBuffer ? [d.buffer] : []);
        };
        strm.terminate = function() {
          w.terminate();
        };
        if (flush) {
          strm.flush = function(sync) {
            w.postMessage([0, sync]);
          };
        }
      };
      b2 = function(d, b) {
        return d[b] | d[b + 1] << 8;
      };
      b4 = function(d, b) {
        return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
      };
      b8 = function(d, b) {
        return b4(d, b) + b4(d, b + 4) * 4294967296;
      };
      wbytes = function(d, b, v) {
        for (; v; ++b)
          d[b] = v, v >>>= 8;
      };
      gzh = function(c, o) {
        var fn = o.filename;
        c[0] = 31, c[1] = 139, c[2] = 8, c[8] = o.level < 2 ? 4 : o.level == 9 ? 2 : 0, c[9] = 3;
        if (o.mtime != 0)
          wbytes(c, 4, Math.floor(new Date(o.mtime || Date.now()) / 1e3));
        if (fn) {
          c[3] = 8;
          for (var i2 = 0; i2 <= fn.length; ++i2)
            c[i2 + 10] = fn.charCodeAt(i2);
        }
      };
      gzs = function(d) {
        if (d[0] != 31 || d[1] != 139 || d[2] != 8)
          err(6, "invalid gzip data");
        var flg = d[3];
        var st = 10;
        if (flg & 4)
          st += (d[10] | d[11] << 8) + 2;
        for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
          ;
        return st + (flg & 2);
      };
      gzl = function(d) {
        var l = d.length;
        return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
      };
      gzhl = function(o) {
        return 10 + (o.filename ? o.filename.length + 1 : 0);
      };
      zlh = function(c, o) {
        var lv = o.level, fl2 = lv == 0 ? 0 : lv < 6 ? 1 : lv == 9 ? 3 : 2;
        c[0] = 120, c[1] = fl2 << 6 | (o.dictionary && 32);
        c[1] |= 31 - (c[0] << 8 | c[1]) % 31;
        if (o.dictionary) {
          var h = adler();
          h.p(o.dictionary);
          wbytes(c, 2, h.d());
        }
      };
      zls = function(d, dict) {
        if ((d[0] & 15) != 8 || d[0] >> 4 > 7 || (d[0] << 8 | d[1]) % 31)
          err(6, "invalid zlib data");
        if ((d[1] >> 5 & 1) == +!dict)
          err(6, "invalid zlib data: " + (d[1] & 32 ? "need" : "unexpected") + " dictionary");
        return (d[1] >> 3 & 4) + 2;
      };
      Deflate = /* @__PURE__ */ (function() {
        function Deflate2(opts, cb) {
          if (typeof opts == "function")
            cb = opts, opts = {};
          this.ondata = cb;
          this.o = opts || {};
          this.s = { l: 0, i: 32768, w: 32768, z: 32768 };
          this.b = new u8(98304);
          if (this.o.dictionary) {
            var dict = this.o.dictionary.subarray(-32768);
            this.b.set(dict, 32768 - dict.length);
            this.s.i = 32768 - dict.length;
          }
        }
        Deflate2.prototype.p = function(c, f) {
          this.ondata(dopt(c, this.o, 0, 0, this.s), f);
        };
        Deflate2.prototype.push = function(chunk, final) {
          if (!this.ondata)
            err(5);
          if (this.s.l)
            err(4);
          var endLen = chunk.length + this.s.z;
          if (endLen > this.b.length) {
            if (endLen > 2 * this.b.length - 32768) {
              var newBuf = new u8(endLen & -32768);
              newBuf.set(this.b.subarray(0, this.s.z));
              this.b = newBuf;
            }
            var split = this.b.length - this.s.z;
            this.b.set(chunk.subarray(0, split), this.s.z);
            this.s.z = this.b.length;
            this.p(this.b, false);
            this.b.set(this.b.subarray(-32768));
            this.b.set(chunk.subarray(split), 32768);
            this.s.z = chunk.length - split + 32768;
            this.s.i = 32766, this.s.w = 32768;
          } else {
            this.b.set(chunk, this.s.z);
            this.s.z += chunk.length;
          }
          this.s.l = final & 1;
          if (this.s.z > this.s.w + 8191 || final) {
            this.p(this.b, final || false);
            this.s.w = this.s.i, this.s.i -= 2;
          }
          if (final) {
            this.s = this.o = {};
            this.b = et;
          }
        };
        Deflate2.prototype.flush = function(sync) {
          if (!this.ondata)
            err(5);
          if (this.s.l)
            err(4);
          this.p(this.b, false);
          this.s.w = this.s.i, this.s.i -= 2;
          if (sync) {
            var c = new u8(6);
            c[0] = this.s.r >> 3;
            var ep = wfblk(c, this.s.r, et);
            this.s.r = 0;
            this.ondata(c.subarray(0, ep >> 3), false);
          }
        };
        return Deflate2;
      })();
      AsyncDeflate = /* @__PURE__ */ (function() {
        function AsyncDeflate2(opts, cb) {
          astrmify([
            bDflt,
            function() {
              return [astrm, Deflate];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Deflate(ev.data);
            onmessage = astrm(strm);
          }, 6, 1);
        }
        return AsyncDeflate2;
      })();
      Inflate = /* @__PURE__ */ (function() {
        function Inflate2(opts, cb) {
          if (typeof opts == "function")
            cb = opts, opts = {};
          this.ondata = cb;
          var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
          this.s = { i: 0, b: dict ? dict.length : 0 };
          this.o = new u8(32768);
          this.p = new u8(0);
          if (dict)
            this.o.set(dict);
        }
        Inflate2.prototype.e = function(c) {
          if (!this.ondata)
            err(5);
          if (this.d)
            err(4);
          if (!this.p.length)
            this.p = c;
          else if (c.length) {
            var n = new u8(this.p.length + c.length);
            n.set(this.p), n.set(c, this.p.length), this.p = n;
          }
        };
        Inflate2.prototype.c = function(final) {
          this.s.i = +(this.d = final || false);
          var bts = this.s.b;
          var dt = inflt(this.p, this.s, this.o);
          this.ondata(slc(dt, bts, this.s.b), this.d);
          this.o = slc(dt, this.s.b - 32768), this.s.b = this.o.length;
          this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
        };
        Inflate2.prototype.push = function(chunk, final) {
          this.e(chunk), this.c(final);
        };
        return Inflate2;
      })();
      AsyncInflate = /* @__PURE__ */ (function() {
        function AsyncInflate2(opts, cb) {
          astrmify([
            bInflt,
            function() {
              return [astrm, Inflate];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Inflate(ev.data);
            onmessage = astrm(strm);
          }, 7, 0);
        }
        return AsyncInflate2;
      })();
      Gzip = /* @__PURE__ */ (function() {
        function Gzip2(opts, cb) {
          this.c = crc();
          this.l = 0;
          this.v = 1;
          Deflate.call(this, opts, cb);
        }
        Gzip2.prototype.push = function(chunk, final) {
          this.c.p(chunk);
          this.l += chunk.length;
          Deflate.prototype.push.call(this, chunk, final);
        };
        Gzip2.prototype.p = function(c, f) {
          var raw = dopt(c, this.o, this.v && gzhl(this.o), f && 8, this.s);
          if (this.v)
            gzh(raw, this.o), this.v = 0;
          if (f)
            wbytes(raw, raw.length - 8, this.c.d()), wbytes(raw, raw.length - 4, this.l);
          this.ondata(raw, f);
        };
        Gzip2.prototype.flush = function(sync) {
          Deflate.prototype.flush.call(this, sync);
        };
        return Gzip2;
      })();
      AsyncGzip = /* @__PURE__ */ (function() {
        function AsyncGzip2(opts, cb) {
          astrmify([
            bDflt,
            gze,
            function() {
              return [astrm, Deflate, Gzip];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Gzip(ev.data);
            onmessage = astrm(strm);
          }, 8, 1);
        }
        return AsyncGzip2;
      })();
      Gunzip = /* @__PURE__ */ (function() {
        function Gunzip2(opts, cb) {
          this.v = 1;
          this.r = 0;
          Inflate.call(this, opts, cb);
        }
        Gunzip2.prototype.push = function(chunk, final) {
          Inflate.prototype.e.call(this, chunk);
          this.r += chunk.length;
          if (this.v) {
            var p = this.p.subarray(this.v - 1);
            var s = p.length > 3 ? gzs(p) : 4;
            if (s > p.length) {
              if (!final)
                return;
            } else if (this.v > 1 && this.onmember) {
              this.onmember(this.r - p.length);
            }
            this.p = p.subarray(s), this.v = 0;
          }
          Inflate.prototype.c.call(this, 0);
          if (this.s.f && !this.s.l) {
            this.v = shft(this.s.p) + 9;
            this.s = { i: 0 };
            this.o = new u8(0);
            this.push(new u8(0), final);
          } else if (final) {
            Inflate.prototype.c.call(this, final);
          }
        };
        return Gunzip2;
      })();
      AsyncGunzip = /* @__PURE__ */ (function() {
        function AsyncGunzip2(opts, cb) {
          var _this = this;
          astrmify([
            bInflt,
            guze,
            function() {
              return [astrm, Inflate, Gunzip];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Gunzip(ev.data);
            strm.onmember = function(offset) {
              return postMessage(offset);
            };
            onmessage = astrm(strm);
          }, 9, 0, function(offset) {
            return _this.onmember && _this.onmember(offset);
          });
        }
        return AsyncGunzip2;
      })();
      Zlib = /* @__PURE__ */ (function() {
        function Zlib2(opts, cb) {
          this.c = adler();
          this.v = 1;
          Deflate.call(this, opts, cb);
        }
        Zlib2.prototype.push = function(chunk, final) {
          this.c.p(chunk);
          Deflate.prototype.push.call(this, chunk, final);
        };
        Zlib2.prototype.p = function(c, f) {
          var raw = dopt(c, this.o, this.v && (this.o.dictionary ? 6 : 2), f && 4, this.s);
          if (this.v)
            zlh(raw, this.o), this.v = 0;
          if (f)
            wbytes(raw, raw.length - 4, this.c.d());
          this.ondata(raw, f);
        };
        Zlib2.prototype.flush = function(sync) {
          Deflate.prototype.flush.call(this, sync);
        };
        return Zlib2;
      })();
      AsyncZlib = /* @__PURE__ */ (function() {
        function AsyncZlib2(opts, cb) {
          astrmify([
            bDflt,
            zle,
            function() {
              return [astrm, Deflate, Zlib];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Zlib(ev.data);
            onmessage = astrm(strm);
          }, 10, 1);
        }
        return AsyncZlib2;
      })();
      Unzlib = /* @__PURE__ */ (function() {
        function Unzlib2(opts, cb) {
          Inflate.call(this, opts, cb);
          this.v = opts && opts.dictionary ? 2 : 1;
        }
        Unzlib2.prototype.push = function(chunk, final) {
          Inflate.prototype.e.call(this, chunk);
          if (this.v) {
            if (this.p.length < 6 && !final)
              return;
            this.p = this.p.subarray(zls(this.p, this.v - 1)), this.v = 0;
          }
          if (final) {
            if (this.p.length < 4)
              err(6, "invalid zlib data");
            this.p = this.p.subarray(0, -4);
          }
          Inflate.prototype.c.call(this, final);
        };
        return Unzlib2;
      })();
      AsyncUnzlib = /* @__PURE__ */ (function() {
        function AsyncUnzlib2(opts, cb) {
          astrmify([
            bInflt,
            zule,
            function() {
              return [astrm, Inflate, Unzlib];
            }
          ], this, StrmOpt.call(this, opts, cb), function(ev) {
            var strm = new Unzlib(ev.data);
            onmessage = astrm(strm);
          }, 11, 0);
        }
        return AsyncUnzlib2;
      })();
      Decompress = /* @__PURE__ */ (function() {
        function Decompress2(opts, cb) {
          this.o = StrmOpt.call(this, opts, cb) || {};
          this.G = Gunzip;
          this.I = Inflate;
          this.Z = Unzlib;
        }
        Decompress2.prototype.i = function() {
          var _this = this;
          this.s.ondata = function(dat, final) {
            _this.ondata(dat, final);
          };
        };
        Decompress2.prototype.push = function(chunk, final) {
          if (!this.ondata)
            err(5);
          if (!this.s) {
            if (this.p && this.p.length) {
              var n = new u8(this.p.length + chunk.length);
              n.set(this.p), n.set(chunk, this.p.length);
            } else
              this.p = chunk;
            if (this.p.length > 2) {
              this.s = this.p[0] == 31 && this.p[1] == 139 && this.p[2] == 8 ? new this.G(this.o) : (this.p[0] & 15) != 8 || this.p[0] >> 4 > 7 || (this.p[0] << 8 | this.p[1]) % 31 ? new this.I(this.o) : new this.Z(this.o);
              this.i();
              this.s.push(this.p, final);
              this.p = null;
            }
          } else
            this.s.push(chunk, final);
        };
        return Decompress2;
      })();
      AsyncDecompress = /* @__PURE__ */ (function() {
        function AsyncDecompress2(opts, cb) {
          Decompress.call(this, opts, cb);
          this.queuedSize = 0;
          this.G = AsyncGunzip;
          this.I = AsyncInflate;
          this.Z = AsyncUnzlib;
        }
        AsyncDecompress2.prototype.i = function() {
          var _this = this;
          this.s.ondata = function(err2, dat, final) {
            _this.ondata(err2, dat, final);
          };
          this.s.ondrain = function(size) {
            _this.queuedSize -= size;
            if (_this.ondrain)
              _this.ondrain(size);
          };
        };
        AsyncDecompress2.prototype.push = function(chunk, final) {
          this.queuedSize += chunk.length;
          Decompress.prototype.push.call(this, chunk, final);
        };
        return AsyncDecompress2;
      })();
      fltn = function(d, p, t, o) {
        for (var k in d) {
          var val = d[k], n = p + k, op = o;
          if (Array.isArray(val))
            op = mrg(o, val[1]), val = val[0];
          if (ArrayBuffer.isView(val))
            t[n] = [val, op];
          else {
            t[n += "/"] = [new u8(0), op];
            fltn(val, n, t, o);
          }
        }
      };
      te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
      td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
      tds = 0;
      try {
        td.decode(et, { stream: true });
        tds = 1;
      } catch (e) {
      }
      dutf8 = function(d) {
        for (var r = "", i2 = 0; ; ) {
          var c = d[i2++];
          var eb = (c > 127) + (c > 223) + (c > 239);
          if (i2 + eb > d.length)
            return { s: r, r: slc(d, i2 - 1) };
          if (!eb)
            r += String.fromCharCode(c);
          else if (eb == 3) {
            c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
          } else if (eb & 1)
            r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
          else
            r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
        }
      };
      DecodeUTF8 = /* @__PURE__ */ (function() {
        function DecodeUTF82(cb) {
          this.ondata = cb;
          if (tds)
            this.t = new TextDecoder();
          else
            this.p = et;
        }
        DecodeUTF82.prototype.push = function(chunk, final) {
          if (!this.ondata)
            err(5);
          final = !!final;
          if (this.t) {
            this.ondata(this.t.decode(chunk, { stream: true }), final);
            if (final) {
              if (this.t.decode().length)
                err(8);
              this.t = null;
            }
            return;
          }
          if (!this.p)
            err(4);
          var dat = new u8(this.p.length + chunk.length);
          dat.set(this.p);
          dat.set(chunk, this.p.length);
          var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
          if (final) {
            if (r.length)
              err(8);
            this.p = null;
          } else
            this.p = r;
          this.ondata(s, final);
        };
        return DecodeUTF82;
      })();
      EncodeUTF8 = /* @__PURE__ */ (function() {
        function EncodeUTF82(cb) {
          this.ondata = cb;
        }
        EncodeUTF82.prototype.push = function(chunk, final) {
          if (!this.ondata)
            err(5);
          if (this.d)
            err(4);
          this.ondata(strToU8(chunk), this.d = final || false);
        };
        return EncodeUTF82;
      })();
      dbf = function(l) {
        return l == 1 ? 3 : l < 6 ? 2 : l == 9 ? 1 : 0;
      };
      slzh = function(d, b) {
        return b + 30 + b2(d, b + 26) + b2(d, b + 28);
      };
      zh = function(d, b, z) {
        var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = strFromU8(d.subarray(b + 46, b + 46 + fnl), !(b2(d, b + 8) & 2048)), es = b + 46 + fnl;
        var _a2 = z64hs(d, es, efl, z, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
        return [b2(d, b + 10), sc, su, fn, es + efl + b2(d, b + 32), off];
      };
      z64hs = function(d, b, l, z, sc, su, off) {
        var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
        var nf = nsc + nsu + noff;
        if (z && nf) {
          for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
            if (b2(d, b) == 1) {
              return [
                nsc ? b8(d, b + 4 + 8 * nsu) : sc,
                nsu ? b8(d, b + 4) : su,
                noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
                1
              ];
            }
          }
          if (z < 2)
            err(13);
        }
        return [sc, su, off, 0];
      };
      exfl = function(ex) {
        var le = 0;
        if (ex) {
          for (var k in ex) {
            var l = ex[k].length;
            if (l > 65535)
              err(9);
            le += l + 4;
          }
        }
        return le;
      };
      wzh = function(d, b, f, fn, u, c, ce, co) {
        var fl2 = fn.length, ex = f.extra, col = co && co.length;
        var exl = exfl(ex);
        wbytes(d, b, ce != null ? 33639248 : 67324752), b += 4;
        if (ce != null)
          d[b++] = 20, d[b++] = f.os;
        d[b] = 20, b += 2;
        d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
        d[b++] = f.compression & 255, d[b++] = f.compression >> 8;
        var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
        if (y < 0 || y > 119)
          err(10);
        wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
        if (c != -1) {
          wbytes(d, b, f.crc);
          wbytes(d, b + 4, c < 0 ? -c - 2 : c);
          wbytes(d, b + 8, f.size);
        }
        wbytes(d, b + 12, fl2);
        wbytes(d, b + 14, exl), b += 16;
        if (ce != null) {
          wbytes(d, b, col);
          wbytes(d, b + 6, f.attrs);
          wbytes(d, b + 10, ce), b += 14;
        }
        d.set(fn, b);
        b += fl2;
        if (exl) {
          for (var k in ex) {
            var exf = ex[k], l = exf.length;
            wbytes(d, b, +k);
            wbytes(d, b + 2, l);
            d.set(exf, b + 4), b += 4 + l;
          }
        }
        if (col)
          d.set(co, b), b += col;
        return b;
      };
      wzf = function(o, b, c, d, e) {
        wbytes(o, b, 101010256);
        wbytes(o, b + 8, c);
        wbytes(o, b + 10, c);
        wbytes(o, b + 12, d);
        wbytes(o, b + 16, e);
      };
      ZipPassThrough = /* @__PURE__ */ (function() {
        function ZipPassThrough2(filename) {
          this.filename = filename;
          this.c = crc();
          this.size = 0;
          this.compression = 0;
        }
        ZipPassThrough2.prototype.process = function(chunk, final) {
          this.ondata(null, chunk, final);
        };
        ZipPassThrough2.prototype.push = function(chunk, final) {
          if (!this.ondata)
            err(5);
          this.c.p(chunk);
          this.size += chunk.length;
          if (final)
            this.crc = this.c.d();
          this.process(chunk, final || false);
        };
        return ZipPassThrough2;
      })();
      ZipDeflate = /* @__PURE__ */ (function() {
        function ZipDeflate2(filename, opts) {
          var _this = this;
          if (!opts)
            opts = {};
          ZipPassThrough.call(this, filename);
          this.d = new Deflate(opts, function(dat, final) {
            _this.ondata(null, dat, final);
          });
          this.compression = 8;
          this.flag = dbf(opts.level);
        }
        ZipDeflate2.prototype.process = function(chunk, final) {
          try {
            this.d.push(chunk, final);
          } catch (e) {
            this.ondata(e, null, final);
          }
        };
        ZipDeflate2.prototype.push = function(chunk, final) {
          ZipPassThrough.prototype.push.call(this, chunk, final);
        };
        return ZipDeflate2;
      })();
      AsyncZipDeflate = /* @__PURE__ */ (function() {
        function AsyncZipDeflate2(filename, opts) {
          var _this = this;
          if (!opts)
            opts = {};
          ZipPassThrough.call(this, filename);
          this.d = new AsyncDeflate(opts, function(err2, dat, final) {
            _this.ondata(err2, dat, final);
          });
          this.compression = 8;
          this.flag = dbf(opts.level);
          this.terminate = this.d.terminate;
        }
        AsyncZipDeflate2.prototype.process = function(chunk, final) {
          this.d.push(chunk, final);
        };
        AsyncZipDeflate2.prototype.push = function(chunk, final) {
          ZipPassThrough.prototype.push.call(this, chunk, final);
        };
        return AsyncZipDeflate2;
      })();
      Zip = /* @__PURE__ */ (function() {
        function Zip2(cb) {
          this.ondata = cb;
          this.u = [];
          this.d = 1;
        }
        Zip2.prototype.add = function(file) {
          var _this = this;
          if (!this.ondata)
            err(5);
          if (this.d & 2)
            this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, false);
          else {
            var f = strToU8(file.filename), fl_1 = f.length;
            var com = file.comment, o = com && strToU8(com);
            var u = fl_1 != file.filename.length || o && com.length != o.length;
            var hl_1 = fl_1 + exfl(file.extra) + 30;
            if (fl_1 > 65535)
              this.ondata(err(11, 0, 1), null, false);
            var header = new u8(hl_1);
            wzh(header, 0, file, f, u, -1);
            var chks_1 = [header];
            var pAll_1 = function() {
              for (var _i = 0, chks_2 = chks_1; _i < chks_2.length; _i++) {
                var chk = chks_2[_i];
                _this.ondata(null, chk, false);
              }
              chks_1 = [];
            };
            var tr_1 = this.d;
            this.d = 0;
            var ind_1 = this.u.length;
            var uf_1 = mrg(file, {
              f,
              u,
              o,
              t: function() {
                if (file.terminate)
                  file.terminate();
              },
              r: function() {
                pAll_1();
                if (tr_1) {
                  var nxt = _this.u[ind_1 + 1];
                  if (nxt)
                    nxt.r();
                  else
                    _this.d = 1;
                }
                tr_1 = 1;
              }
            });
            var cl_1 = 0;
            file.ondata = function(err2, dat, final) {
              if (err2) {
                _this.ondata(err2, dat, final);
                _this.terminate();
              } else {
                cl_1 += dat.length;
                chks_1.push(dat);
                if (final) {
                  var dd = new u8(16);
                  wbytes(dd, 0, 134695760);
                  wbytes(dd, 4, file.crc);
                  wbytes(dd, 8, cl_1);
                  wbytes(dd, 12, file.size);
                  chks_1.push(dd);
                  uf_1.c = cl_1, uf_1.b = hl_1 + cl_1 + 16, uf_1.crc = file.crc, uf_1.size = file.size;
                  if (tr_1)
                    uf_1.r();
                  tr_1 = 1;
                } else if (tr_1)
                  pAll_1();
              }
            };
            this.u.push(uf_1);
          }
        };
        Zip2.prototype.end = function() {
          var _this = this;
          if (this.d & 2) {
            this.ondata(err(4 + (this.d & 1) * 8, 0, 1), null, true);
            return;
          }
          if (this.d)
            this.e();
          else
            this.u.push({
              r: function() {
                if (!(_this.d & 1))
                  return;
                _this.u.splice(-1, 1);
                _this.e();
              },
              t: function() {
              }
            });
          this.d = 3;
        };
        Zip2.prototype.e = function() {
          var bt = 0, l = 0, tl = 0;
          for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
            var f = _a2[_i];
            tl += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0);
          }
          var out = new u8(tl + 22);
          for (var _b2 = 0, _c = this.u; _b2 < _c.length; _b2++) {
            var f = _c[_b2];
            wzh(out, bt, f, f.f, f.u, -f.c - 2, l, f.o);
            bt += 46 + f.f.length + exfl(f.extra) + (f.o ? f.o.length : 0), l += f.b;
          }
          wzf(out, bt, this.u.length, tl, l);
          this.ondata(null, out, true);
          this.d = 2;
        };
        Zip2.prototype.terminate = function() {
          for (var _i = 0, _a2 = this.u; _i < _a2.length; _i++) {
            var f = _a2[_i];
            f.t();
          }
          this.d = 2;
        };
        return Zip2;
      })();
      UnzipPassThrough = /* @__PURE__ */ (function() {
        function UnzipPassThrough2() {
        }
        UnzipPassThrough2.prototype.push = function(chunk, final) {
          this.ondata(null, chunk, final);
        };
        UnzipPassThrough2.compression = 0;
        return UnzipPassThrough2;
      })();
      UnzipInflate = /* @__PURE__ */ (function() {
        function UnzipInflate2() {
          var _this = this;
          this.i = new Inflate(function(dat, final) {
            _this.ondata(null, dat, final);
          });
        }
        UnzipInflate2.prototype.push = function(chunk, final) {
          try {
            this.i.push(chunk, final);
          } catch (e) {
            this.ondata(e, null, final);
          }
        };
        UnzipInflate2.compression = 8;
        return UnzipInflate2;
      })();
      AsyncUnzipInflate = /* @__PURE__ */ (function() {
        function AsyncUnzipInflate2(_, sz) {
          var _this = this;
          if (sz < 32e4) {
            this.i = new Inflate(function(dat, final) {
              _this.ondata(null, dat, final);
            });
          } else {
            this.i = new AsyncInflate(function(err2, dat, final) {
              _this.ondata(err2, dat, final);
            });
            this.terminate = this.i.terminate;
          }
        }
        AsyncUnzipInflate2.prototype.push = function(chunk, final) {
          if (this.i.terminate)
            chunk = slc(chunk, 0);
          this.i.push(chunk, final);
        };
        AsyncUnzipInflate2.compression = 8;
        return AsyncUnzipInflate2;
      })();
      Unzip = /* @__PURE__ */ (function() {
        function Unzip2(cb) {
          this.onfile = cb;
          this.k = [];
          this.o = {
            0: UnzipPassThrough
          };
          this.p = et;
        }
        Unzip2.prototype.push = function(chunk, final) {
          var _this = this;
          if (!this.onfile)
            err(5);
          if (!this.p)
            err(4);
          if (this.c > 0) {
            var len = Math.min(this.c, chunk.length);
            var toAdd = chunk.subarray(0, len);
            this.c -= len;
            if (this.d)
              this.d.push(toAdd, !this.c);
            else
              this.k[0].push(toAdd);
            chunk = chunk.subarray(len);
            if (chunk.length)
              return this.push(chunk, final);
          } else {
            var f = 0, i2 = 0, is = void 0, buf = void 0;
            if (!this.p.length)
              buf = chunk;
            else if (!chunk.length)
              buf = this.p;
            else {
              buf = new u8(this.p.length + chunk.length);
              buf.set(this.p), buf.set(chunk, this.p.length);
            }
            var l = buf.length, oc = this.c, add = oc && this.d;
            var _loop_2 = function() {
              var sig = b4(buf, i2);
              if (sig == 67324752) {
                f = 1, is = i2;
                this_1.d = null;
                this_1.c = 0;
                var bf = b2(buf, i2 + 6), cmp_1 = b2(buf, i2 + 8), u = bf & 2048, dd = bf & 8, fnl = b2(buf, i2 + 26), es = b2(buf, i2 + 28);
                if (l > i2 + 30 + fnl + es) {
                  var chks_3 = [];
                  this_1.k.unshift(chks_3);
                  f = 2;
                  var lsc = b4(buf, i2 + 18), lsu = b4(buf, i2 + 22);
                  var fn_1 = strFromU8(buf.subarray(i2 + 30, i2 += 30 + fnl), !u);
                  var _a2 = z64hs(buf, i2, es, 2, lsc, lsu, 0), sc_1 = _a2[0], su_1 = _a2[1], z64 = _a2[3];
                  if (dd)
                    sc_1 = -1 - z64;
                  i2 += es;
                  this_1.c = sc_1;
                  var d_1;
                  var file_1 = {
                    name: fn_1,
                    compression: cmp_1,
                    start: function() {
                      if (!file_1.ondata)
                        err(5);
                      if (!sc_1)
                        file_1.ondata(null, et, true);
                      else {
                        var ctr = _this.o[cmp_1];
                        if (!ctr)
                          file_1.ondata(err(14, "unknown compression type " + cmp_1, 1), null, false);
                        d_1 = sc_1 < 0 ? new ctr(fn_1) : new ctr(fn_1, sc_1, su_1);
                        d_1.ondata = function(err2, dat3, final2) {
                          file_1.ondata(err2, dat3, final2);
                        };
                        for (var _i = 0, chks_4 = chks_3; _i < chks_4.length; _i++) {
                          var dat2 = chks_4[_i];
                          d_1.push(dat2, false);
                        }
                        if (_this.k[0] == chks_3 && _this.c)
                          _this.d = d_1;
                        else
                          d_1.push(et, true);
                      }
                    },
                    terminate: function() {
                      if (d_1 && d_1.terminate)
                        d_1.terminate();
                    }
                  };
                  if (sc_1 >= 0)
                    file_1.size = sc_1, file_1.originalSize = su_1;
                  this_1.onfile(file_1);
                }
                return "break";
              } else if (oc) {
                if (sig == 134695760) {
                  is = i2 += 12 + (oc == -2 && 8), f = 3, this_1.c = 0;
                  return "break";
                } else if (sig == 33639248) {
                  is = i2 -= 4, f = 3, this_1.c = 0;
                  return "break";
                }
              }
            };
            var this_1 = this;
            for (; i2 < l - 4; ++i2) {
              var state_1 = _loop_2();
              if (state_1 === "break")
                break;
            }
            this.p = et;
            if (oc < 0) {
              var dat = f ? buf.subarray(0, is - 12 - (oc == -2 && 8) - (b4(buf, is - 16) == 134695760 && 4)) : buf.subarray(0, i2);
              if (add)
                add.push(dat, !!f);
              else
                this.k[+(f == 2)].push(dat);
            }
            if (f & 2)
              return this.push(buf.subarray(i2), final);
            this.p = buf.subarray(i2);
          }
          if (final) {
            if (this.c)
              err(13);
            this.p = null;
          }
        };
        Unzip2.prototype.register = function(decoder3) {
          this.o[decoder3.compression] = decoder3;
        };
        return Unzip2;
      })();
      mt = typeof queueMicrotask == "function" ? queueMicrotask : typeof setTimeout == "function" ? setTimeout : function(fn) {
        fn();
      };
    }
  });

  // node_modules/@live-codes/clang-wasm/src/index.js
  var index_exports = {};
  __export(index_exports, {
    LANGUAGE_IDS: () => LANGUAGE_IDS2,
    createCompiler: () => createCompiler,
    standardsFor: () => standardsFor2
  });

  // node_modules/@wasm-idle/core/dist/runtime-asset-operation.js
  function runtimeAbortReason(signal) {
    return signal.reason === void 0 ? new DOMException("Runtime asset load aborted", "AbortError") : signal.reason;
  }
  function waitForRuntimeAssetOperation(operation, signal, onLateValue) {
    if (!signal)
      return operation;
    return new Promise((resolve, reject) => {
      let settled = false;
      const cancelOnAbort = () => {
        if (settled)
          return;
        settled = true;
        signal.removeEventListener("abort", cancelOnAbort);
        reject(runtimeAbortReason(signal));
      };
      signal.addEventListener("abort", cancelOnAbort, { once: true });
      operation.then((value) => {
        if (settled) {
          if (onLateValue) {
            void Promise.resolve().then(() => onLateValue(value, signal.reason)).catch(() => {
            });
          }
          return;
        }
        settled = true;
        signal.removeEventListener("abort", cancelOnAbort);
        resolve(value);
      }, (error) => {
        if (settled)
          return;
        settled = true;
        signal.removeEventListener("abort", cancelOnAbort);
        reject(error);
      });
      if (signal.aborted)
        cancelOnAbort();
    });
  }

  // node_modules/@wasm-idle/core/dist/errors.js
  var WasmIdleError = class extends Error {
    code;
    phase;
    runtimeId;
    profileId;
    recoverable;
    constructor(message, options) {
      super(message, { cause: options.cause });
      this.name = "WasmIdleError";
      this.code = options.code;
      this.phase = options.phase;
      this.runtimeId = options.runtimeId;
      this.profileId = options.profileId;
      this.recoverable = options.recoverable ?? false;
    }
  };
  var RuntimeConfigurationError = class extends WasmIdleError {
    constructor(message, options = {}) {
      super(message, {
        ...options,
        code: "runtime-configuration",
        phase: options.phase ?? "configuration",
        recoverable: options.recoverable ?? false
      });
      this.name = "RuntimeConfigurationError";
    }
  };
  var AssetIntegrityError = class extends WasmIdleError {
    constructor(message, options = {}) {
      super(message, {
        ...options,
        code: "asset-integrity",
        phase: options.phase ?? "asset",
        recoverable: options.recoverable ?? false
      });
      this.name = "AssetIntegrityError";
    }
  };

  // node_modules/@wasm-idle/core/dist/asset-integrity.js
  var JAVASCRIPT_MEDIA_TYPES = /* @__PURE__ */ new Set(["application/javascript", "text/javascript"]);
  async function verifyRuntimeAssetIntegrity(request) {
    const stage = request.stage ?? "compressed";
    const context = {
      runtimeId: request.runtimeId,
      profileId: request.profileId
    };
    if (!request.asset || request.asset.includes("\0")) {
      throw new AssetIntegrityError("Runtime asset identity must be a non-empty safe string", context);
    }
    if (!ArrayBuffer.isView(request.bytes) || Object.prototype.toString.call(request.bytes) !== "[object Uint8Array]") {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} did not provide byte data`, context);
    }
    let expectedSha256;
    let expectedBytes;
    let expectedMediaType;
    if (typeof request.expected === "string") {
      if (stage === "uncompressed") {
        throw new AssetIntegrityError(`Runtime asset ${request.asset} is missing uncompressed integrity metadata`, context);
      }
      expectedSha256 = request.expected;
    } else if (request.expected && typeof request.expected === "object") {
      if (stage === "compressed") {
        expectedSha256 = request.expected.sha256;
        expectedBytes = request.expected.bytes;
        if (request.expected.uncompressedSha256 === void 0 && request.expected.uncompressedBytes === void 0) {
          expectedMediaType = request.expected.mediaType;
        }
      } else {
        if (request.expected.uncompressedSha256 === void 0 || request.expected.uncompressedBytes === void 0) {
          throw new AssetIntegrityError(`Runtime asset ${request.asset} is missing uncompressed integrity metadata`, context);
        }
        expectedSha256 = request.expected.uncompressedSha256;
        expectedBytes = request.expected.uncompressedBytes;
        expectedMediaType = request.expected.mediaType;
      }
    } else {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} has invalid integrity metadata`, context);
    }
    if (!/^[a-f0-9]{64}$/u.test(expectedSha256)) {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} has an invalid expected ${stage} SHA-256 digest`, context);
    }
    if (expectedBytes !== void 0 && (!Number.isSafeInteger(expectedBytes) || expectedBytes < 0)) {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} has an invalid expected ${stage} byte size`, context);
    }
    if (expectedBytes !== void 0 && request.bytes.byteLength !== expectedBytes) {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} ${stage} size mismatch: expected ${expectedBytes} bytes, received ${request.bytes.byteLength}`, context);
    }
    if (expectedMediaType !== void 0) {
      if (!expectedMediaType.includes("/")) {
        throw new AssetIntegrityError(`Runtime asset ${request.asset} has an invalid expected MIME type`, context);
      }
      const actualMediaType = request.mimeType?.split(";", 1)[0]?.trim().toLowerCase() || "missing";
      const normalizedExpectedMediaType = expectedMediaType.trim().toLowerCase();
      if (actualMediaType !== normalizedExpectedMediaType && !(JAVASCRIPT_MEDIA_TYPES.has(actualMediaType) && JAVASCRIPT_MEDIA_TYPES.has(normalizedExpectedMediaType))) {
        throw new AssetIntegrityError(`Runtime asset ${request.asset} MIME type mismatch: expected ${normalizedExpectedMediaType}, received ${actualMediaType}`, context);
      }
    }
    if (!globalThis.crypto?.subtle) {
      throw new AssetIntegrityError("Web Crypto SHA-256 is unavailable", context);
    }
    const digestInput = request.bytes.byteOffset === 0 && request.bytes.byteLength === request.bytes.buffer.byteLength && request.bytes.buffer instanceof ArrayBuffer ? request.bytes.buffer : Uint8Array.from(request.bytes).buffer;
    const digest2 = new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256", digestInput));
    const actualSha256 = Array.from(digest2, (value) => value.toString(16).padStart(2, "0")).join("");
    if (actualSha256 !== expectedSha256) {
      throw new AssetIntegrityError(`Runtime asset ${request.asset} ${stage} SHA-256 mismatch: expected ${expectedSha256}, received ${actualSha256}`, context);
    }
    return Object.freeze({
      asset: request.asset,
      stage,
      sha256: actualSha256,
      bytes: request.bytes.byteLength,
      mediaType: expectedMediaType ? request.mimeType?.split(";", 1)[0]?.trim().toLowerCase() : void 0
    });
  }

  // node_modules/@wasm-idle/core/dist/runtime-asset-version.generated.js
  var WASM_IDLE_ASSET_VERSION = "1.6.0";
  var RUNTIME_ASSET_LOCK_VERSION = WASM_IDLE_ASSET_VERSION;

  // node_modules/@wasm-idle/core/dist/persistent-asset-cache.js
  var MAX_GENERATED_ENTRY_BYTES = 64 * 1024 * 1024;
  function createRuntimeGeneratedAssetCacheBackend(cache) {
    const policy = Object.freeze(resolveRuntimeAssetCacheOptions(cache));
    const identityFor = async (key) => {
      if (!policy.enabled || typeof key !== "string" || !key || key.length > 64 * 1024)
        return void 0;
      try {
        const digest2 = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key));
        const hash = Array.from(new Uint8Array(digest2), (byte) => byte.toString(16).padStart(2, "0")).join("");
        return {
          url: `https://wasm-idle.invalid/.generated-assets/${policy.namespace}/${hash}`,
          validationKey: `generated-v1:${hash}`
        };
      } catch {
        return void 0;
      }
    };
    const matches = (record, identity) => record.references.some((reference) => reference.url === identity.url && reference.validationKey === identity.validationKey);
    return Object.freeze({
      async read(key, signal) {
        checkAbort(signal);
        const identity = await identityFor(key);
        if (!identity)
          return void 0;
        return withStorage(policy, signal, async (cache2, db, signal2) => {
          const record = (await records(db)).find((record2) => matches(record2, identity));
          if (!record || record.bytes > Math.min(policy.maxEntryBytes, policy.maxBytes, MAX_GENERATED_ENTRY_BYTES))
            return void 0;
          const response = await cache2.match(bodyKey(policy, record.sha256));
          try {
            if (!response)
              throw new Error("Generated artifact body is missing");
            const bytes = await readBoundedBody(response, record.bytes, signal2);
            await waitForStorage(verifyRuntimeAssetIntegrity({
              asset: identity.url,
              bytes,
              expected: record
            }), signal2);
            checkAbort(signal2);
            try {
              addReference(record, { ...identity, sha256: record.sha256, bytes: record.bytes }, policy);
              await transact(db, "readwrite", (store) => store.put(record));
            } catch {
            }
            return bytes;
          } catch {
            checkAbort(signal2);
            await removeRecord(cache2, db, policy, record);
            return void 0;
          }
        });
      },
      async write(key, contents, signal) {
        checkAbort(signal);
        if (!canStore(policy) || !contents.byteLength || contents.byteLength > Math.min(policy.maxBytes, policy.maxEntryBytes, MAX_GENERATED_ENTRY_BYTES))
          return false;
        const identity = await identityFor(key);
        if (!identity)
          return false;
        const bytes = Uint8Array.from(contents);
        let sha256;
        try {
          sha256 = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), (byte) => byte.toString(16).padStart(2, "0")).join("");
        } catch {
          return false;
        }
        return await withStorage(policy, signal, async (cache2, db) => {
          let all = await records(db);
          const known = new Set(all.map((record2) => bodyKey(policy, record2.sha256)));
          for (const key2 of await cache2.keys())
            if (!known.has(key2.url))
              await cache2.delete(key2);
          for (const old of all) {
            if (old.sha256 === sha256 || !matches(old, identity))
              continue;
            old.references = old.references.filter((reference) => reference.url !== identity.url || reference.validationKey !== identity.validationKey);
            if (old.references.length)
              await transact(db, "readwrite", (store) => store.put(old));
            else
              await removeRecord(cache2, db, policy, old);
          }
          all = await records(db);
          const existing = all.find((record2) => record2.sha256 === sha256);
          const record = existing ?? {
            sha256,
            bytes: bytes.byteLength,
            lastUsed: 0,
            references: []
          };
          if (record.bytes !== bytes.byteLength)
            return false;
          addReference(record, { ...identity, sha256, bytes: bytes.byteLength }, policy);
          if (!await makeRoom(cache2, db, policy, all, existing ? 0 : bytes.byteLength, existing ? 0 : 1, sha256))
            return false;
          checkAbort(signal);
          await cache2.put(bodyKey(policy, sha256), new Response(bytes, {
            headers: {
              "Content-Type": "application/octet-stream",
              "Content-Length": String(bytes.byteLength)
            }
          }));
          try {
            await transact(db, "readwrite", (store) => store.put(record));
          } catch (error) {
            if (!existing)
              await cache2.delete(bodyKey(policy, sha256));
            throw error;
          }
          return true;
        }) ?? false;
      },
      async remove(key, signal) {
        const identity = await identityFor(key);
        if (!identity)
          return;
        await withStorage(policy, signal, async (cache2, db) => {
          for (const record of await records(db)) {
            if (!matches(record, identity))
              continue;
            record.references = record.references.filter((reference) => reference.url !== identity.url || reference.validationKey !== identity.validationKey);
            if (record.references.length)
              await transact(db, "readwrite", (store) => store.put(record));
            else
              await removeRecord(cache2, db, policy, record);
          }
        });
      }
    });
  }
  var DEFAULTS = Object.freeze({
    enabled: true,
    maxBytes: 512 * 1024 * 1024,
    maxEntryBytes: 512 * 1024 * 1024,
    maxEntries: 4096,
    storageReserveBytes: 64 * 1024 * 1024,
    eviction: "lru",
    namespace: "wasm-idle",
    version: RUNTIME_ASSET_LOCK_VERSION
  });
  var STORAGE_TIMEOUT_MS = 3e3;
  var LOCK_TIMEOUT_MS = 3e4;
  var stalledLocks = /* @__PURE__ */ new Set();
  var globalOptions = {};
  function resolveRuntimeAssetCacheOptions(...layers) {
    return resolveOptions([globalOptions, ...layers]);
  }
  function resolveOptions(layers) {
    const result = { ...DEFAULTS };
    for (const layer of layers) {
      if (layer === false)
        result.enabled = false;
      else if (layer) {
        for (const [key, value] of Object.entries(layer)) {
          if (value !== void 0 && Object.hasOwn(DEFAULTS, key)) {
            result[key] = value;
          }
        }
      }
    }
    for (const key of ["maxBytes", "maxEntryBytes", "maxEntries", "storageReserveBytes"]) {
      if (!Number.isSafeInteger(result[key]) || result[key] < 0)
        throw new TypeError(`Invalid asset cache ${key}`);
    }
    if (typeof result.enabled !== "boolean" || !["lru", "none"].includes(result.eviction)) {
      throw new TypeError("Invalid asset cache policy");
    }
    if (typeof result.namespace !== "string" || !/^[a-zA-Z0-9._-]{1,100}$/u.test(result.namespace))
      throw new TypeError("Invalid asset cache namespace");
    if (typeof result.version !== "string" || !result.version || result.version.length > 256) {
      throw new TypeError("Invalid asset cache version");
    }
    return result;
  }
  function checkAbort(signal) {
    if (signal?.aborted) {
      throw signal.reason !== void 0 ? signal.reason : new DOMException("Aborted", "AbortError");
    }
  }
  function storageName(options) {
    return `wasm-idle-assets-v1:${options.namespace}`;
  }
  function bodyKey(options, sha256) {
    return `https://wasm-idle.invalid/.runtime-assets/${options.namespace}/${sha256}`;
  }
  function canStore(options) {
    try {
      return options.enabled && options.maxBytes > 0 && options.maxEntryBytes > 0 && options.maxEntries > 0 && typeof globalThis.caches !== "undefined" && typeof globalThis.indexedDB !== "undefined" && typeof globalThis.navigator?.locks?.request === "function";
    } catch {
      return false;
    }
  }
  function waitForStorage(pending, signal) {
    return new Promise((resolve, reject) => {
      const abort = () => {
        signal.removeEventListener("abort", abort);
        reject(signal.reason);
      };
      pending.then((value) => {
        signal.removeEventListener("abort", abort);
        if (signal.aborted)
          reject(signal.reason);
        else
          resolve(value);
      }, (error) => {
        signal.removeEventListener("abort", abort);
        reject(error);
      });
      if (signal.aborted)
        abort();
      else
        signal.addEventListener("abort", abort, { once: true });
    });
  }
  function openDatabase(name, signal) {
    checkAbort(signal);
    return new Promise((resolve, reject) => {
      let finished = false;
      const request = indexedDB.open(name, 1);
      const abort = () => {
        finished = true;
        signal.removeEventListener("abort", abort);
        reject(signal.reason);
      };
      signal.addEventListener("abort", abort, { once: true });
      request.onupgradeneeded = () => {
        if (finished)
          request.transaction?.abort();
        else
          request.result.createObjectStore("assets", { keyPath: "sha256" });
      };
      request.onsuccess = () => {
        signal.removeEventListener("abort", abort);
        if (finished)
          request.result.close();
        else {
          finished = true;
          resolve(request.result);
        }
      };
      request.onerror = () => {
        signal.removeEventListener("abort", abort);
        finished = true;
        reject(request.error);
      };
    });
  }
  function transact(db, mode, operation) {
    checkAbort(db.signal);
    return new Promise((resolve, reject) => {
      const transaction = db.connection.transaction("assets", mode);
      const abort = () => {
        try {
          transaction.abort();
        } catch {
        }
      };
      const timer = setTimeout(abort, STORAGE_TIMEOUT_MS);
      db.signal.addEventListener("abort", abort, { once: true });
      const cleanup = () => {
        clearTimeout(timer);
        db.signal.removeEventListener("abort", abort);
      };
      let request;
      try {
        request = operation(transaction.objectStore("assets"));
      } catch (error) {
        cleanup();
        try {
          transaction.abort();
        } catch {
        }
        reject(error);
        return;
      }
      transaction.oncomplete = () => {
        cleanup();
        if (db.signal.aborted)
          reject(db.signal.reason);
        else
          resolve(request.result);
      };
      transaction.onabort = () => {
        cleanup();
        reject(db.signal.aborted ? db.signal.reason : transaction.error ?? new Error("Asset cache database transaction failed"));
      };
    });
  }
  async function withStorage(options, signal, operation, mode = "exclusive") {
    checkAbort(signal);
    if (!canStore(options))
      return void 0;
    const lockAbort = new AbortController();
    const abortLock = () => lockAbort.abort(signal?.reason);
    signal?.addEventListener("abort", abortLock, { once: true });
    const lockName = storageName(options);
    let timer = setTimeout(() => {
      stalledLocks.add(lockName);
      lockAbort.abort(new Error("Asset cache lock timed out"));
    }, stalledLocks.has(lockName) ? STORAGE_TIMEOUT_MS : LOCK_TIMEOUT_MS);
    try {
      const pending = navigator.locks.request(lockName, { signal: lockAbort.signal, mode }, async () => {
        const signal2 = lockAbort.signal;
        stalledLocks.delete(lockName);
        checkAbort(signal2);
        clearTimeout(timer);
        timer = setTimeout(() => lockAbort.abort(new Error("Asset cache operation timed out")), STORAGE_TIMEOUT_MS);
        const db = await openDatabase(storageName(options), signal2);
        try {
          checkAbort(signal2);
          const cache = await waitForStorage(caches.open(storageName(options)), signal2);
          checkAbort(signal2);
          const guarded = {
            match: (...args) => {
              checkAbort(signal2);
              return waitForStorage(cache.match(...args), signal2);
            },
            keys: (...args) => {
              checkAbort(signal2);
              return waitForStorage(cache.keys(...args), signal2);
            },
            put: async (...args) => {
              checkAbort(signal2);
              await cache.put(...args);
              checkAbort(signal2);
            },
            delete: async (...args) => {
              checkAbort(signal2);
              const result2 = await cache.delete(...args);
              checkAbort(signal2);
              return result2;
            }
          };
          const result = await operation(guarded, { connection: db, signal: signal2 }, signal2);
          checkAbort(signal2);
          return result;
        } finally {
          db.close();
        }
      });
      return await waitForStorage(pending, lockAbort.signal);
    } catch {
      checkAbort(signal);
      return void 0;
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener("abort", abortLock);
    }
  }
  function addReference(record, identity, options) {
    const version = identity.version ?? options.version;
    if (!record.references.some((reference) => reference.version === version && reference.url === identity.url && reference.validationKey === identity.validationKey)) {
      if (record.references.length >= 4096)
        throw new Error("Asset cache reference limit reached");
      record.references.push({
        version,
        url: identity.url,
        validationKey: identity.validationKey
      });
    }
    record.lastUsed = Date.now();
  }
  function validRecord(value) {
    return !!value && /^[a-f0-9]{64}$/u.test(value.sha256) && Number.isSafeInteger(value.bytes) && value.bytes >= 0 && Number.isFinite(value.lastUsed) && Array.isArray(value.references) && value.references.length <= 4096 && value.references.every((reference) => typeof reference?.version === "string" && typeof reference.url === "string" && (reference.validationKey === void 0 || typeof reference.validationKey === "string"));
  }
  async function records(db) {
    const result = await transact(db, "readonly", (store) => store.getAll());
    for (const record of result)
      if (!validRecord(record))
        await transact(db, "readwrite", (store) => store.delete(record.sha256));
    return result.filter(validRecord);
  }
  async function removeRecord(cache, db, options, record) {
    await cache.delete(bodyKey(options, record.sha256));
    await transact(db, "readwrite", (store) => store.delete(record.sha256));
  }
  async function estimateStorage(signal) {
    try {
      checkAbort(signal);
      return await waitForStorage(Promise.resolve(navigator.storage?.estimate?.()), signal);
    } catch {
      checkAbort(signal);
      return void 0;
    }
  }
  async function readBoundedBody(response, maxBytes, signal) {
    checkAbort(signal);
    const reader = response.body?.getReader();
    if (!reader)
      return new Uint8Array();
    const chunks = [];
    let size = 0;
    try {
      while (true) {
        checkAbort(signal);
        const { done, value } = await waitForStorage(reader.read(), signal);
        if (done)
          break;
        size += value.byteLength;
        if (size > maxBytes)
          throw new Error("Cached asset exceeds expected size");
        chunks.push(value);
      }
    } catch (error) {
      void reader.cancel().catch(() => {
      });
      throw error;
    } finally {
      reader.releaseLock();
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return bytes;
  }
  async function effectiveBudget(options, existingBytes, signal) {
    const estimate = await estimateStorage(signal);
    if (typeof estimate?.quota !== "number" || typeof estimate.usage !== "number" || !Number.isFinite(estimate.quota) || !Number.isFinite(estimate.usage))
      return options.maxBytes;
    return Math.max(0, Math.min(options.maxBytes, estimate.quota - estimate.usage + existingBytes - options.storageReserveBytes));
  }
  async function makeRoom(cache, db, options, all, incomingBytes, incomingEntries, keepHash) {
    let bytes = all.reduce((sum, record) => sum + record.bytes, 0);
    let count = all.length;
    const budget = await effectiveBudget(options, bytes, db.signal);
    if (incomingBytes > budget || incomingEntries > options.maxEntries)
      return false;
    const fits = () => bytes + incomingBytes <= budget && count + incomingEntries <= options.maxEntries;
    if (fits())
      return true;
    if (options.eviction === "none")
      return false;
    for (const record of [...all].sort((a, b) => a.lastUsed - b.lastUsed || a.sha256.localeCompare(b.sha256))) {
      if (record.sha256 === keepHash)
        continue;
      await removeRecord(cache, db, options, record);
      bytes -= record.bytes;
      count--;
      if (fits())
        return true;
    }
    return fits();
  }

  // node_modules/@wasm-idle/core/dist/workspace.js
  var WorkspaceValidationError = class extends Error {
    code;
    path;
    limit;
    actual;
    constructor(code, message, details = {}) {
      super(message);
      this.name = "WorkspaceValidationError";
      this.code = code;
      this.path = details.path;
      this.limit = details.limit;
      this.actual = details.actual;
    }
  };
  var DEFAULT_WORKSPACE_LIMITS = Object.freeze({
    maxFiles: 256,
    maxFileBytes: 2 * 1024 * 1024,
    maxTotalBytes: 8 * 1024 * 1024,
    maxPathBytes: 1024,
    caseSensitive: false
  });
  var textEncoder = new TextEncoder();
  var typedArrayPrototype = Object.getPrototypeOf(Uint8Array.prototype);
  var typedArrayName = Object.getOwnPropertyDescriptor(typedArrayPrototype, Symbol.toStringTag).get;
  var typedArrayByteLength = Object.getOwnPropertyDescriptor(typedArrayPrototype, "byteLength").get;
  var typedArrayByteOffset = Object.getOwnPropertyDescriptor(typedArrayPrototype, "byteOffset").get;
  var typedArrayBuffer = Object.getOwnPropertyDescriptor(typedArrayPrototype, "buffer").get;

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/types.js
  function resolveDebugMode(options) {
    if (options.debugMode !== void 0) {
      if (options.debugMode === "none" || options.debugMode === "trace" || options.debugMode === "lldb") {
        return options.debugMode;
      }
      throw new Error(`unsupported wasm-clang debug mode: ${String(options.debugMode)}`);
    }
    return options.debug ? "trace" : "none";
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/apply.js
  function bindNew(obj, ...names) {
    const result = {};
    for (const name of names)
      result[name] = (obj[name] || (() => 0)).bind(obj);
    return result;
  }

  // node_modules/@wasm-idle/core/dist/runtime-encode.js
  function readStr(u82, o, len = -1) {
    const end = len === -1 ? u82.length : o + len;
    let str = "";
    for (let i2 = o; i2 < end && u82[i2]; ++i2)
      str += String.fromCharCode(u82[i2]);
    return str;
  }
  function readStrR(u82, o, len = -1) {
    const end = len === -1 ? u82.length : o + len;
    const str = [];
    for (let i2 = o; i2 < end && u82[i2]; ++i2)
      str.push(u82[i2]);
    return new TextDecoder().decode(Uint8Array.from(str));
  }
  function readOct(u82, o, len) {
    if (o < 0 || !Number.isInteger(o)) {
      u82 = u82.subarray(o, o + len);
      o = 0;
    }
    const end = o + len;
    if (!Number.isInteger(len) || len <= 0 || end > u82.length) {
      throw new Error("TAR has an invalid octal number");
    }
    if (u82[o] === 128 || u82[o] === 255) {
      let number = BigInt(u82[o] & 127);
      for (let index = o + 1; index < end; ++index) {
        number = number << 8n | BigInt(u82[index]);
      }
      const value2 = Number(BigInt.asIntN(len * 8 - 1, number));
      if (!Number.isSafeInteger(value2))
        throw new Error("TAR number exceeds the safe integer range");
      return value2;
    }
    while (o < end && u82[o] === 32)
      ++o;
    const firstDigit = o;
    let value = 0;
    for (; o < end; ++o) {
      const digit = u82[o] - 48;
      if (digit < 0 || digit > 7)
        break;
      value = value * 8 + digit;
    }
    if (o === firstDigit)
      throw new Error("TAR has an invalid octal number");
    while (o < end && (u82[o] === 0 || u82[o] === 32))
      ++o;
    if (o !== end) {
      throw new Error("TAR has an invalid octal number");
    }
    if (!Number.isSafeInteger(value))
      throw new Error("TAR number exceeds the safe integer range");
    return value;
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/memory.js
  var Memory = class {
    memory;
    view;
    buffer;
    u8;
    u32;
    constructor(memory) {
      this.memory = memory;
      this.buffer = memory.buffer;
      this.view = new DataView(this.buffer);
      this.u8 = new Uint8Array(this.buffer);
      this.u32 = new Uint32Array(this.buffer);
    }
    check() {
      if (this.buffer.byteLength === 0) {
        this.buffer = this.memory.buffer;
        this.view = new DataView(this.buffer);
        this.u8 = new Uint8Array(this.buffer);
        this.u32 = new Uint32Array(this.buffer);
      }
    }
    read8(o) {
      return this.u8[o];
    }
    read32(o) {
      return this.u32[o >> 2];
    }
    readInt32(o) {
      return this.view.getInt32(o, true);
    }
    readFloat32(o) {
      return this.view.getFloat32(o, true);
    }
    readFloat64(o) {
      return this.view.getFloat64(o, true);
    }
    readStr(o, len) {
      return readStr(this.u8, o, len);
    }
    readStrR(o, len) {
      return readStrR(this.u8, o, len);
    }
    write8(o, v) {
      this.u8[o] = v;
    }
    write32(o, v) {
      this.u32[o >> 2] = v;
    }
    write64(o, vlo, vhi = 0) {
      this.write32(o, vlo);
      this.write32(o + 4, vhi);
    }
    writeStr(o, str) {
      o += this.write(o, str);
      this.write8(o, 0);
      return str.length + 1;
    }
    writeUint8(o, arr) {
      new Uint8Array(this.buffer, o, arr.length).set(arr);
      return arr.length;
    }
    write(o, buf) {
      if (buf instanceof ArrayBuffer)
        return this.writeUint8(o, new Uint8Array(buf));
      if (buf instanceof SharedArrayBuffer)
        return this.writeUint8(o, new Uint8Array(buf));
      if (typeof buf === "string") {
        const dest = new Uint8Array(this.buffer, o, buf.length);
        for (let i2 = 0; i2 < buf.length; i2++)
          dest[i2] = buf.charCodeAt(i2);
        return dest.length;
      }
      return this.writeUint8(o, buf);
    }
  };

  // node_modules/@wasm-idle/core/dist/runtime-asset-loader.js
  var providerCaches = /* @__PURE__ */ new WeakMap();
  function resolveAssetProvider(fetchImpl) {
    const provider = fetchImpl ?? globalThis.fetch;
    if (!provider)
      throw new Error("Fetch is unavailable while loading runtime assets");
    let cache = providerCaches.get(provider);
    if (!cache) {
      cache = { modules: /* @__PURE__ */ new Map(), buffers: /* @__PURE__ */ new Map() };
      providerCaches.set(provider, cache);
    }
    return { provider, cache };
  }
  var moduleFingerprints = /* @__PURE__ */ new WeakMap();
  function getCompiledModuleFingerprint(module) {
    return moduleFingerprints.get(module) ?? Promise.resolve(void 0);
  }
  async function fingerprintCompiledBytes(bytes) {
    try {
      return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", bytes)), (byte) => byte.toString(16).padStart(2, "0")).join("");
    } catch {
      return void 0;
    }
  }
  var isGzip = (bytes) => bytes.byteLength >= 2 && bytes[0] === 31 && bytes[1] === 139;
  var DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES = 128 * 1024 * 1024;
  var DEFAULT_MAX_RUNTIME_JSON_BYTES = 4 * 1024 * 1024;
  var DEFAULT_DECOMPRESSION_BUFFER_BYTES = 64 * 1024;
  var MAX_ASSET_RESERVATION_BYTES = 64 * 1024 * 1024;
  function appendChunk(bytes, offset, chunk, limit, initialCapacity) {
    const end = offset + chunk.byteLength;
    if (end > bytes.byteLength) {
      const grown = new Uint8Array(Math.min(limit, Math.max(end, bytes.byteLength * 2, initialCapacity)));
      if (offset > 0)
        grown.set(bytes.subarray(0, offset));
      bytes = grown;
    }
    bytes.set(chunk, offset);
    return bytes;
  }
  async function readBoundedDecompressionStream(stream, assetUrl, maxOutputBytes, signal, reserveBytes = 0) {
    const reader = stream.getReader();
    const abortSignal = signal;
    let readerCancelled = false;
    if (abortSignal?.aborted) {
      readerCancelled = true;
      const reason = runtimeAbortReason(abortSignal);
      try {
        void Promise.resolve(reader.cancel(reason)).catch(() => {
        });
      } catch {
      }
      try {
        reader.releaseLock();
      } catch {
      }
      throw reason;
    }
    let cancelOnAbort;
    const aborted = abortSignal ? new Promise((_resolve, reject) => {
      cancelOnAbort = () => {
        if (readerCancelled)
          return;
        readerCancelled = true;
        const reason = runtimeAbortReason(abortSignal);
        try {
          void Promise.resolve(reader.cancel(reason)).catch(() => {
          });
        } catch {
        }
        reject(reason);
      };
      abortSignal.addEventListener("abort", cancelOnAbort, { once: true });
    }) : void 0;
    let bytes = new Uint8Array(reserveBytes ? 0 : Math.min(DEFAULT_DECOMPRESSION_BUFFER_BYTES, maxOutputBytes));
    let receivedLength = 0;
    let completed = false;
    let result;
    let releaseFailure;
    try {
      throwIfRuntimeAssetAborted(abortSignal);
      while (true) {
        const pendingRead = reader.read();
        const { done, value } = aborted ? await Promise.race([pendingRead, aborted]) : await pendingRead;
        throwIfRuntimeAssetAborted(abortSignal);
        if (done)
          break;
        if (!value)
          continue;
        const nextLength = receivedLength + value.byteLength;
        if (nextLength > maxOutputBytes) {
          throw new Error(`Runtime asset ${assetUrl} decompressed size exceeds the ${maxOutputBytes} byte limit`);
        }
        bytes = appendChunk(bytes, receivedLength, value, maxOutputBytes, reserveBytes);
        receivedLength = nextLength;
      }
      throwIfRuntimeAssetAborted(abortSignal);
      result = bytes.subarray(0, receivedLength);
      completed = true;
    } catch (error) {
      if (abortSignal?.aborted)
        throw runtimeAbortReason(abortSignal);
      if (!readerCancelled) {
        readerCancelled = true;
        try {
          void Promise.resolve(reader.cancel(error)).catch(() => {
          });
        } catch {
        }
      }
      throw error;
    } finally {
      if (cancelOnAbort)
        abortSignal?.removeEventListener("abort", cancelOnAbort);
      try {
        reader.releaseLock();
      } catch (error) {
        if (completed)
          releaseFailure = { error };
      }
    }
    if (releaseFailure)
      throw releaseFailure.error;
    return result;
  }
  function resolveRuntimeAssetUrl(name) {
    let resolvedUrl;
    try {
      resolvedUrl = new URL(name, typeof location !== "undefined" ? location.href : void 0);
    } catch {
      throw new Error("Runtime asset URL must be absolute outside a browser document");
    }
    if (resolvedUrl.protocol !== "http:" && resolvedUrl.protocol !== "https:") {
      throw new Error("Runtime assets must use HTTP(S)");
    }
    if (resolvedUrl.username || resolvedUrl.password) {
      throw new Error("Runtime asset URLs must not include credentials");
    }
    if (resolvedUrl.hash)
      throw new Error("Runtime asset URLs must not include fragments");
    return resolvedUrl;
  }
  function readContentLength(response) {
    const value = response.headers.get("Content-Length");
    if (value === null)
      return 0;
    const contentLength = Number(value);
    if (!/^\d+$/u.test(value) || !Number.isSafeInteger(contentLength)) {
      throw new Error("Runtime asset has an invalid Content-Length");
    }
    return contentLength;
  }
  function throwIfRuntimeAssetAborted(signal) {
    if (signal?.aborted)
      throw runtimeAbortReason(signal);
  }
  function cancelResponseBody(response, reason) {
    try {
      void response.body?.cancel(reason).catch(() => {
      });
    } catch {
    }
  }
  async function readResponseBytes(response, assetUrl, maxOutputBytes, progress, signal, reserveBytes = 0) {
    if (signal?.aborted) {
      const reason = runtimeAbortReason(signal);
      cancelResponseBody(response, reason);
      throw reason;
    }
    let contentLength;
    try {
      contentLength = readContentLength(response);
    } catch (error) {
      cancelResponseBody(response, error);
      throw error;
    }
    if (contentLength > maxOutputBytes) {
      cancelResponseBody(response);
      throw new Error(`Runtime asset ${assetUrl} size exceeds the ${maxOutputBytes} byte limit`);
    }
    if (!response.body) {
      const bytes2 = new Uint8Array(await waitForRuntimeAssetOperation(response.arrayBuffer(), signal));
      if (signal?.aborted)
        throw runtimeAbortReason(signal);
      if (bytes2.byteLength > maxOutputBytes) {
        throw new Error(`Runtime asset ${assetUrl} size exceeds the ${maxOutputBytes} byte limit`);
      }
      const ownedBytes = bytes2.slice();
      progress?.set?.(1);
      return { bytes: ownedBytes, ownsExactBuffer: true };
    }
    const abortSignal = signal;
    const reader = response.body.getReader();
    let readerCancelled = false;
    const cancelReader = (reason) => {
      if (readerCancelled)
        return;
      readerCancelled = true;
      try {
        void Promise.resolve(reader.cancel(reason)).catch(() => {
        });
      } catch {
      }
    };
    if (abortSignal?.aborted) {
      const reason = runtimeAbortReason(abortSignal);
      cancelReader(reason);
      try {
        reader.releaseLock();
      } catch {
      }
      throw reason;
    }
    let cancelOnAbort;
    const aborted = abortSignal ? new Promise((_resolve, reject) => {
      cancelOnAbort = () => {
        const reason = runtimeAbortReason(abortSignal);
        cancelReader(reason);
        reject(reason);
      };
      abortSignal.addEventListener("abort", cancelOnAbort, { once: true });
    }) : void 0;
    let bytes;
    let receivedLength = 0;
    let receivedBytes;
    let releaseFailure;
    try {
      bytes = new Uint8Array(reserveBytes ? 0 : Math.min(maxOutputBytes, contentLength || DEFAULT_DECOMPRESSION_BUFFER_BYTES));
      while (true) {
        throwIfRuntimeAssetAborted(abortSignal);
        const pendingRead = reader.read();
        const { done, value } = aborted ? await Promise.race([pendingRead, aborted]) : await pendingRead;
        throwIfRuntimeAssetAborted(abortSignal);
        if (done)
          break;
        if (!value)
          continue;
        const nextLength = receivedLength + value.byteLength;
        if (nextLength > maxOutputBytes) {
          const error = new Error(`Runtime asset ${assetUrl} size exceeds the ${maxOutputBytes} byte limit`);
          cancelReader(error);
          throw error;
        }
        bytes = appendChunk(bytes, receivedLength, value, maxOutputBytes, reserveBytes);
        receivedLength = nextLength;
        if (contentLength > 0)
          progress?.set?.(receivedLength / contentLength);
      }
      throwIfRuntimeAssetAborted(abortSignal);
      receivedBytes = bytes.subarray(0, receivedLength);
    } catch (error) {
      if (abortSignal?.aborted) {
        const reason = runtimeAbortReason(abortSignal);
        cancelReader(reason);
        throw reason;
      }
      cancelReader(error);
      throw error;
    } finally {
      if (cancelOnAbort)
        abortSignal?.removeEventListener("abort", cancelOnAbort);
      try {
        reader.releaseLock();
      } catch (error) {
        if (!abortSignal?.aborted)
          releaseFailure = { error };
      }
    }
    if (abortSignal?.aborted) {
      const reason = runtimeAbortReason(abortSignal);
      cancelReader(reason);
      throw reason;
    }
    if (releaseFailure)
      throw releaseFailure.error;
    return { bytes: receivedBytes, ownsExactBuffer: receivedBytes.byteLength === bytes.byteLength };
  }
  async function fetchRuntimeJson(url, options = {}) {
    const maxBytes = options.maxBytes ?? DEFAULT_MAX_RUNTIME_JSON_BYTES;
    if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0) {
      throw new Error("Runtime JSON byte limit must be a positive safe integer");
    }
    const resolvedUrl = resolveRuntimeAssetUrl(url.toString());
    const label = options.label?.trim() || "runtime JSON";
    const fetchImpl = options.fetchImpl ?? globalThis.fetch?.bind(globalThis);
    if (!fetchImpl)
      throw new Error(`Fetch is unavailable while loading ${label}`);
    if (options.signal?.aborted)
      throw runtimeAbortReason(options.signal);
    const requestInit = {
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      referrerPolicy: "no-referrer"
    };
    if (options.signal)
      requestInit.signal = options.signal;
    const pendingResponse = Promise.resolve(fetchImpl(resolvedUrl.toString(), requestInit));
    const response = await waitForRuntimeAssetOperation(pendingResponse, options.signal, (lateResponse, reason) => {
      cancelResponseBody(lateResponse, reason);
    });
    if (options.signal?.aborted) {
      const reason = runtimeAbortReason(options.signal);
      cancelResponseBody(response, reason);
      throw reason;
    }
    if (response.url) {
      let finalUrl;
      try {
        finalUrl = new URL(response.url);
      } catch {
        cancelResponseBody(response);
        throw new Error(`${label} returned an invalid final URL`);
      }
      if (finalUrl.href !== resolvedUrl.href) {
        cancelResponseBody(response);
        throw new Error(`${label} returned an unexpected final URL`);
      }
    }
    if (!response.ok) {
      cancelResponseBody(response);
      throw new Error(`Failed to load ${label} from ${resolvedUrl}: ${response.status}`);
    }
    const { bytes } = await readResponseBytes(response, resolvedUrl, maxBytes, void 0, options.signal);
    let source;
    try {
      source = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    } catch (error) {
      throw new Error(`${label} is not valid UTF-8`, { cause: error });
    }
    try {
      return JSON.parse(source);
    } catch (error) {
      throw new Error(`${label} is not valid JSON`, { cause: error });
    }
  }
  async function decompressGzip(bytes, assetUrl = "runtime asset", maxOutputBytes = DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES, signal) {
    if (!Number.isSafeInteger(maxOutputBytes) || maxOutputBytes < 0) {
      throw new Error("Runtime asset decompression limit must be a non-negative safe integer");
    }
    throwIfRuntimeAssetAborted(signal);
    if (!isGzip(bytes)) {
      if (bytes.byteLength > maxOutputBytes) {
        throw new Error(`Runtime asset ${assetUrl} decompressed size exceeds the ${maxOutputBytes} byte limit`);
      }
      return bytes;
    }
    if (typeof DecompressionStream !== "function") {
      throw new Error(`Failed to decompress runtime asset ${assetUrl}: DecompressionStream('gzip') is unavailable`);
    }
    try {
      const compressed = Uint8Array.from(bytes);
      const source = new ReadableStream({
        start(controller) {
          controller.enqueue(compressed);
          controller.close();
        }
      });
      const decompressor = new DecompressionStream("gzip");
      const stream = source.pipeThrough({
        readable: decompressor.readable,
        writable: decompressor.writable
      });
      return await readBoundedDecompressionStream(stream, assetUrl, maxOutputBytes, signal);
    } catch (error) {
      if (signal?.aborted)
        throw runtimeAbortReason(signal);
      throw new Error(`Failed to decompress runtime asset ${assetUrl}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  async function readGzipResponse(response, assetUrl, maxOutputBytes, progress, signal, reserveBytes = 0) {
    if (signal?.aborted) {
      const reason = runtimeAbortReason(signal);
      cancelResponseBody(response, reason);
      throw reason;
    }
    let contentLength;
    try {
      contentLength = readContentLength(response);
    } catch (error) {
      cancelResponseBody(response, error);
      throw error;
    }
    if (contentLength > maxOutputBytes) {
      cancelResponseBody(response);
      throw new Error(`Runtime asset ${assetUrl} download size exceeds the ${maxOutputBytes} byte limit`);
    }
    if (!response.body) {
      const source2 = new Uint8Array(await waitForRuntimeAssetOperation(response.arrayBuffer(), signal));
      throwIfRuntimeAssetAborted(signal);
      if (source2.byteLength > maxOutputBytes) {
        throw new Error(`Runtime asset ${assetUrl} download size exceeds the ${maxOutputBytes} byte limit`);
      }
      const result = await decompressGzip(source2, assetUrl, maxOutputBytes, signal);
      throwIfRuntimeAssetAborted(signal);
      const bytes = result === source2 ? source2.slice() : result;
      progress?.set?.(1);
      return bytes;
    }
    const reader = response.body.getReader();
    const leadingChunks = [];
    let leadingLength = 0;
    let receivedLength = 0;
    let readerDone = false;
    let readerReleased = false;
    let readerCancelled = false;
    const releaseReader = () => {
      if (readerReleased)
        return;
      readerReleased = true;
      reader.releaseLock();
    };
    const cancelReader = (reason) => {
      if (readerReleased || readerCancelled)
        return;
      readerCancelled = true;
      try {
        void Promise.resolve(reader.cancel(reason)).catch(() => {
        });
      } catch {
      }
      try {
        releaseReader();
      } catch {
      }
    };
    if (signal?.aborted) {
      const reason = runtimeAbortReason(signal);
      cancelReader(reason);
      throw reason;
    }
    let cancelOnAbort;
    const aborted = signal ? new Promise((_resolve, reject) => {
      cancelOnAbort = () => {
        const reason = runtimeAbortReason(signal);
        cancelReader(reason);
        reject(reason);
      };
      signal.addEventListener("abort", cancelOnAbort, { once: true });
    }) : void 0;
    try {
      throwIfRuntimeAssetAborted(signal);
      while (leadingLength < 2) {
        const pendingRead = reader.read();
        const { done, value } = aborted ? await Promise.race([pendingRead, aborted]) : await pendingRead;
        throwIfRuntimeAssetAborted(signal);
        if (done) {
          readerDone = true;
          releaseReader();
          break;
        }
        if (!value)
          continue;
        const nextLength = receivedLength + value.byteLength;
        if (nextLength > maxOutputBytes) {
          const error = new Error(`Runtime asset ${assetUrl} download size exceeds the ${maxOutputBytes} byte limit`);
          cancelReader(error);
          throw error;
        }
        leadingChunks.push(value);
        leadingLength += value.byteLength;
        receivedLength = nextLength;
        if (contentLength > 0) {
          progress?.set?.(Math.min(receivedLength / contentLength, 1));
        }
      }
      throwIfRuntimeAssetAborted(signal);
    } catch (error) {
      cancelReader(error);
      if (signal?.aborted)
        throw runtimeAbortReason(signal);
      throw error;
    } finally {
      if (cancelOnAbort)
        signal?.removeEventListener("abort", cancelOnAbort);
    }
    let firstByte;
    let secondByte;
    for (const chunk of leadingChunks) {
      for (const byte of chunk) {
        if (firstByte === void 0)
          firstByte = byte;
        else if (secondByte === void 0)
          secondByte = byte;
        if (secondByte !== void 0)
          break;
      }
      if (secondByte !== void 0)
        break;
    }
    let leadingIndex = 0;
    const source = new ReadableStream({
      async pull(controller) {
        if (leadingIndex < leadingChunks.length) {
          controller.enqueue(leadingChunks[leadingIndex++]);
          return;
        }
        if (readerDone) {
          controller.close();
          return;
        }
        try {
          const { done, value } = await reader.read();
          throwIfRuntimeAssetAborted(signal);
          if (done) {
            readerDone = true;
            releaseReader();
            controller.close();
            return;
          }
          if (!value)
            return;
          const nextLength = receivedLength + value.byteLength;
          if (nextLength > maxOutputBytes) {
            const error = new Error(`Runtime asset ${assetUrl} download size exceeds the ${maxOutputBytes} byte limit`);
            cancelReader(error);
            controller.error(error);
            return;
          }
          receivedLength = nextLength;
          if (contentLength > 0) {
            progress?.set?.(Math.min(receivedLength / contentLength, 1));
          }
          controller.enqueue(value);
        } catch (error) {
          cancelReader(error);
          controller.error(error);
        }
      },
      cancel(reason) {
        cancelReader(reason);
      }
    });
    let output = source;
    if (firstByte === 31 && secondByte === 139) {
      if (typeof DecompressionStream !== "function") {
        const error = new Error(`Failed to decompress runtime asset ${assetUrl}: DecompressionStream('gzip') is unavailable`);
        cancelReader(error);
        throw error;
      }
      const decompressor = new DecompressionStream("gzip");
      output = source.pipeThrough({
        readable: decompressor.readable,
        writable: decompressor.writable
      });
    }
    try {
      const result = await readBoundedDecompressionStream(output, assetUrl, maxOutputBytes, signal, reserveBytes);
      progress?.set?.(1);
      return result;
    } catch (error) {
      cancelReader(error);
      if (signal?.aborted)
        throw runtimeAbortReason(signal);
      throw new Error(`Failed to decompress runtime asset ${assetUrl}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  async function unzipFirstFile(bytes, assetUrl, maxOutputBytes, signal) {
    throwIfRuntimeAssetAborted(signal);
    const { unzipSync: unzipSync2 } = await Promise.resolve().then(() => (init_browser(), browser_exports));
    throwIfRuntimeAssetAborted(signal);
    let selectedFile;
    const entries = unzipSync2(bytes, {
      filter(file) {
        if (file.name.endsWith("/") || selectedFile !== void 0)
          return false;
        if (file.originalSize > maxOutputBytes) {
          throw new Error(`Runtime asset ${assetUrl} extracted size exceeds the ${maxOutputBytes} byte limit`);
        }
        selectedFile = file.name;
        return true;
      }
    });
    throwIfRuntimeAssetAborted(signal);
    for (const [entryName, entryBytes] of Object.entries(entries)) {
      if (!entryName.endsWith("/"))
        return entryBytes;
    }
    throw new Error("No entry found");
  }
  var readBufferInternal = async (name, progress, maxOutputBytes = DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES, signal, fetchImpl, receipt) => {
    if (!Number.isSafeInteger(maxOutputBytes) || maxOutputBytes < 0) {
      throw new Error("Runtime asset byte limit must be a non-negative safe integer");
    }
    throwIfRuntimeAssetAborted(signal);
    const { provider, cache } = resolveAssetProvider(fetchImpl);
    const bufferStore = cache.buffers;
    const resolvedUrl = resolveRuntimeAssetUrl(name);
    const cacheKey = `${resolvedUrl.href}\0${maxOutputBytes}`;
    let ownedBytes;
    let pending = signal ? void 0 : bufferStore.get(cacheKey);
    if (!pending) {
      pending = (async () => {
        const requestInit = {
          credentials: "omit",
          redirect: "error",
          referrerPolicy: "no-referrer"
        };
        if (signal)
          requestInit.signal = signal;
        let response;
        try {
          const pendingResponse = Promise.resolve(provider(resolvedUrl, requestInit));
          response = await waitForRuntimeAssetOperation(pendingResponse, signal, (lateResponse, reason) => {
            cancelResponseBody(lateResponse, reason);
          });
        } catch (error) {
          if (signal?.aborted)
            throw runtimeAbortReason(signal);
          throw error;
        }
        if (signal?.aborted) {
          const reason = runtimeAbortReason(signal);
          cancelResponseBody(response, reason);
          throw reason;
        }
        if (response.url) {
          let finalUrl;
          try {
            finalUrl = new URL(response.url);
          } catch {
            cancelResponseBody(response);
            throw new Error("Runtime asset returned an invalid final URL");
          }
          if (finalUrl.href !== resolvedUrl.href) {
            cancelResponseBody(response);
            throw new Error("Runtime asset returned an unexpected final URL");
          }
        }
        if (!response.ok) {
          cancelResponseBody(response);
          throw new Error(`Failed to load runtime asset ${resolvedUrl}: ${response.status}`);
        }
        const reserveBytes = signal && receipt?.bytes === maxOutputBytes && maxOutputBytes <= MAX_ASSET_RESERVATION_BYTES ? maxOutputBytes : 0;
        if (resolvedUrl.pathname.endsWith(".gz")) {
          const bytes2 = await readGzipResponse(response, resolvedUrl, maxOutputBytes, progress, signal, reserveBytes);
          const { buffer } = bytes2;
          if (signal && buffer instanceof ArrayBuffer && bytes2.byteLength === buffer.byteLength) {
            ownedBytes = new Uint8Array(buffer);
          }
          return bytes2;
        }
        const zipped = resolvedUrl.pathname.endsWith(".zip");
        const { bytes, ownsExactBuffer } = await readResponseBytes(response, resolvedUrl, maxOutputBytes, progress, signal, zipped ? 0 : reserveBytes);
        if (zipped) {
          return await unzipFirstFile(bytes, resolvedUrl, maxOutputBytes, signal);
        }
        if (signal && ownsExactBuffer)
          ownedBytes = bytes;
        return bytes;
      })();
      if (!signal) {
        pending = pending.catch((error) => {
          if (bufferStore.get(cacheKey) === pending)
            bufferStore.delete(cacheKey);
          throw error;
        });
        bufferStore.set(cacheKey, pending);
      }
    }
    const data = await pending;
    throwIfRuntimeAssetAborted(signal);
    progress?.set?.(1);
    return { data, ownedBytes };
  };
  var readBuffer = async (name, progress, maxOutputBytes = DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES, signal, fetchImpl, receipt) => {
    const { data, ownedBytes } = await readBufferInternal(name, progress, maxOutputBytes, signal, fetchImpl, receipt);
    throwIfRuntimeAssetAborted(signal);
    return ownedBytes ?? Uint8Array.from(data);
  };
  async function compile(filename, progress, signal, maxOutputBytes = DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES, fetchImpl) {
    throwIfRuntimeAssetAborted(signal);
    const { provider, cache } = resolveAssetProvider(fetchImpl);
    const store = cache.modules;
    const resolvedUrl = resolveRuntimeAssetUrl(filename);
    const cacheKey = `${resolvedUrl.href}\0${maxOutputBytes}`;
    const cached = signal ? void 0 : store.get(cacheKey);
    if (cached) {
      const module = await cached;
      progress?.set?.(1);
      return module;
    }
    let pending = (async () => {
      const { data: bytes } = await readBufferInternal(resolvedUrl.href, progress, maxOutputBytes, signal, provider);
      throwIfRuntimeAssetAborted(signal);
      const buffer = bytes.buffer;
      if (!(buffer instanceof ArrayBuffer)) {
        throw new TypeError("Runtime asset compilation requires an ArrayBuffer");
      }
      const compileBytes = new Uint8Array(buffer, bytes.byteOffset, bytes.byteLength);
      const module = await waitForRuntimeAssetOperation(WebAssembly.compile(compileBytes), signal);
      throwIfRuntimeAssetAborted(signal);
      moduleFingerprints.set(module, fingerprintCompiledBytes(compileBytes));
      return module;
    })();
    if (!signal) {
      pending = pending.catch((error) => {
        if (store.get(cacheKey) === pending)
          store.delete(cacheKey);
        throw error;
      });
      store.set(cacheKey, pending);
    }
    return pending;
  }
  function getInstance(module, imports) {
    return WebAssembly.instantiate(module, imports);
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/error.js
  var ProcExit = class extends Error {
    code;
    constructor(code) {
      super(`process exited with code ${code}.`);
      this.code = code;
    }
  };
  var NotImplemented = class extends Error {
    constructor(modname, fieldname) {
      super(`${modname}.${fieldname} not implemented.`);
    }
  };
  var AbortError = class extends Error {
    constructor(msg = "abort") {
      super(msg);
    }
  };
  var AssertError = class extends Error {
    constructor(msg) {
      super(msg);
    }
  };
  function assert(cond) {
    if (!cond) {
      throw new AssertError("assertion failed.");
    }
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/debug/expression.js
  var operators = ["&&", "||", "==", "!=", "<=", ">=", "+", "-", "*", "/", "%", "<", ">", "!"];
  var isDebugExpressionIndexedValue = (value) => !!value && typeof value === "object" && !Array.isArray(value) && value.__debugExpressionKind === "array";
  var isDebugExpressionObjectValue = (value) => !!value && typeof value === "object" && !Array.isArray(value) && value.__debugExpressionKind === "object";
  var parseQuotedValue = (text, start) => {
    const quote = text[start];
    if (quote !== "'" && quote !== '"')
      throw new Error("expected quoted string");
    let index = start + 1;
    let value = "";
    while (index < text.length) {
      const character = text[index];
      if (!character)
        break;
      if (character === "\\") {
        const escaped = text[index + 1];
        if (!escaped)
          throw new Error("unterminated string literal");
        if (escaped === "n")
          value += "\n";
        else if (escaped === "r")
          value += "\r";
        else if (escaped === "t")
          value += "	";
        else
          value += escaped;
        index += 2;
        continue;
      }
      if (character === quote)
        return { value, next: index + 1 };
      value += character;
      index += 1;
    }
    throw new Error("unterminated string literal");
  };
  var tokenizeDebugExpression = (source) => {
    const tokens = [];
    for (let index = 0; index < source.length; ) {
      const character = source[index];
      if (!character)
        break;
      if (/\s/.test(character)) {
        index += 1;
        continue;
      }
      if (character === "(" || character === ")") {
        tokens.push({ type: "paren", value: character });
        index += 1;
        continue;
      }
      if (character === "[" || character === "]") {
        tokens.push({ type: "bracket", value: character });
        index += 1;
        continue;
      }
      if (character === ".") {
        tokens.push({ type: "dot" });
        index += 1;
        continue;
      }
      const operator = operators.find((candidate) => source.startsWith(candidate, index));
      if (operator) {
        tokens.push({ type: "operator", value: operator });
        index += operator.length;
        continue;
      }
      if (character === "'" || character === '"') {
        const parsed = parseQuotedValue(source, index);
        tokens.push({ type: "string", value: parsed.value });
        index = parsed.next;
        continue;
      }
      const number = source.slice(index).match(/^\d+(?:\.\d+)?/);
      if (number?.[0]) {
        tokens.push({ type: "number", value: number[0] });
        index += number[0].length;
        continue;
      }
      const identifier = source.slice(index).match(/^[A-Za-z_]\w*/);
      if (identifier?.[0]) {
        if (identifier[0] === "true" || identifier[0] === "false" || identifier[0] === "True" || identifier[0] === "False") {
          tokens.push({
            type: "boolean",
            value: identifier[0] === "true" || identifier[0] === "True"
          });
        } else if (identifier[0] === "null" || identifier[0] === "None") {
          tokens.push({ type: "null" });
        } else if (identifier[0] === "and") {
          tokens.push({ type: "operator", value: "&&" });
        } else if (identifier[0] === "or") {
          tokens.push({ type: "operator", value: "||" });
        } else if (identifier[0] === "not") {
          tokens.push({ type: "operator", value: "!" });
        } else {
          tokens.push({ type: "identifier", value: identifier[0] });
        }
        index += identifier[0].length;
        continue;
      }
      throw new Error(`unsupported token near "${source.slice(index)}"`);
    }
    return tokens;
  };
  var parseDebugPreviewValueAt = (text, start = 0) => {
    let index = start;
    while (/\s/.test(text[index] || ""))
      index += 1;
    const character = text[index];
    if (character === "[") {
      index += 1;
      const items = [];
      while (true) {
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === "]")
          return { value: items, next: index + 1 };
        if (text.startsWith("...", index)) {
          items.truncated = true;
          index += 3;
          while (/\s/.test(text[index] || ""))
            index += 1;
          if (text[index] === "]")
            return { value: items, next: index + 1 };
          throw new Error("unsupported array preview");
        }
        const item = parseDebugPreviewValueAt(text, index);
        items.push(item.value);
        index = item.next;
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === ",") {
          index += 1;
          continue;
        }
        if (text[index] === "]")
          return { value: items, next: index + 1 };
        throw new Error("unsupported array preview");
      }
    }
    if (character === "(") {
      index += 1;
      const items = [];
      while (true) {
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === ")")
          return { value: items, next: index + 1 };
        if (text.startsWith("...", index)) {
          items.truncated = true;
          index += 3;
          while (/\s/.test(text[index] || ""))
            index += 1;
          if (text[index] === ")")
            return { value: items, next: index + 1 };
          throw new Error("unsupported tuple preview");
        }
        const item = parseDebugPreviewValueAt(text, index);
        items.push(item.value);
        index = item.next;
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === ",") {
          index += 1;
          continue;
        }
        if (text[index] === ")")
          return { value: items, next: index + 1 };
        throw new Error("unsupported tuple preview");
      }
    }
    if (character === "{") {
      index += 1;
      const entries = {};
      while (true) {
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === "}")
          return { value: entries, next: index + 1 };
        if (text.startsWith("...", index))
          throw new Error("unavailable");
        let key = "";
        if (text[index] === "'" || text[index] === '"') {
          const parsedKey = parseQuotedValue(text, index);
          key = parsedKey.value;
          index = parsedKey.next;
        } else {
          const identifier = text.slice(index).match(/^[A-Za-z_]\w*/)?.[0];
          if (!identifier)
            throw new Error("unsupported object preview");
          key = identifier;
          index += identifier.length;
        }
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] !== ":")
          throw new Error("unsupported object preview");
        index += 1;
        const entry = parseDebugPreviewValueAt(text, index);
        entries[key] = entry.value;
        index = entry.next;
        while (/\s/.test(text[index] || ""))
          index += 1;
        if (text[index] === ",") {
          index += 1;
          continue;
        }
        if (text[index] === "}")
          return { value: entries, next: index + 1 };
        throw new Error("unsupported object preview");
      }
    }
    if (character === "'" || character === '"')
      return parseQuotedValue(text, index);
    if (text.startsWith("true", index))
      return { value: true, next: index + 4 };
    if (text.startsWith("false", index))
      return { value: false, next: index + 5 };
    if (text.startsWith("True", index))
      return { value: true, next: index + 4 };
    if (text.startsWith("False", index))
      return { value: false, next: index + 5 };
    if (text.startsWith("null", index))
      return { value: null, next: index + 4 };
    if (text.startsWith("None", index))
      return { value: null, next: index + 4 };
    const number = text.slice(index).match(/^-?\d+(?:\.\d+)?/);
    if (number?.[0])
      return { value: Number(number[0]), next: index + number[0].length };
    throw new Error("unsupported preview");
  };
  var parseStoredDebugValue = (value) => {
    const source = value.trim();
    if (!source || source === "?")
      throw new Error("unavailable");
    if (source === "true" || source === "false" || source === "True" || source === "False") {
      return source === "true" || source === "True";
    }
    if (source === "null" || source === "None")
      return null;
    const numeric = Number(source);
    if (!Number.isNaN(numeric))
      return numeric;
    if (source.startsWith("[") || source.startsWith("(") || source.startsWith("{") || source.startsWith("'") || source.startsWith('"')) {
      const parsed = parseDebugPreviewValueAt(source);
      const trailing = source.slice(parsed.next).trim();
      if (trailing)
        throw new Error("unsupported preview");
      return parsed.value;
    }
    throw new Error("unsupported preview");
  };
  var quoteDebugString = (value) => `'${value.replaceAll("\\", "\\\\").replaceAll("'", "\\'").replaceAll("\n", "\\n").replaceAll("\r", "\\r").replaceAll("	", "\\t")}'`;
  var formatDebugExpressionValueInternal = (value, nested, depth) => {
    if (value === null)
      return "null";
    if (typeof value === "number" || typeof value === "boolean")
      return `${value}`;
    if (typeof value === "string")
      return nested ? quoteDebugString(value) : value;
    if (depth >= 4)
      return "...";
    if (Array.isArray(value)) {
      const previewLength2 = Math.min(value.length, 8);
      const items = value.slice(0, previewLength2).map((entry) => formatDebugExpressionValueInternal(entry, true, depth + 1));
      return `[${items.join(", ")}${value.truncated || value.length > previewLength2 ? ", ..." : ""}]`;
    }
    if (isDebugExpressionIndexedValue(value)) {
      const indexes = value.keys?.() || [];
      const previewLength2 = Math.min(indexes.length || value.length || 0, 8);
      const items = [];
      for (let index = 0; index < previewLength2; index += 1) {
        const resolvedIndex = indexes[index] ?? index;
        items.push(formatDebugExpressionValueInternal(value.get(resolvedIndex), true, depth + 1));
      }
      const isTruncated = value.truncated || value.length != null && value.length > previewLength2;
      return `[${items.join(", ")}${isTruncated ? ", ..." : ""}]`;
    }
    if (isDebugExpressionObjectValue(value)) {
      const keys2 = value.keys?.() || [];
      const previewLength2 = Math.min(keys2.length, 8);
      const entries2 = keys2.slice(0, previewLength2).map((key) => {
        return `${key}: ${formatDebugExpressionValueInternal(value.get(key), true, depth + 1)}`;
      });
      return `{${entries2.join(", ")}${keys2.length > previewLength2 ? ", ..." : ""}}`;
    }
    const keys = Object.keys(value);
    const previewLength = Math.min(keys.length, 8);
    const entries = keys.slice(0, previewLength).map((key) => {
      return `${key}: ${formatDebugExpressionValueInternal(value[key], true, depth + 1)}`;
    });
    return `{${entries.join(", ")}${keys.length > previewLength ? ", ..." : ""}}`;
  };
  var formatDebugExpressionValue = (value) => formatDebugExpressionValueInternal(value, false, 0);
  var evaluateDebugExpressionWithResolver = (expression, resolveIdentifier) => {
    const source = expression.trim();
    if (!source)
      throw new Error("empty expression");
    const tokens = tokenizeDebugExpression(source);
    const parsedValues = /* @__PURE__ */ new Map();
    const resolveIdentifierValue = (name) => {
      if (parsedValues.has(name))
        return parsedValues.get(name);
      const value = resolveIdentifier(name);
      parsedValues.set(name, value);
      return value;
    };
    const readIndexedValue = (value, index) => {
      if (!Number.isInteger(index))
        throw new Error("unsupported index access");
      if (Array.isArray(value)) {
        if (index < 0 || index >= value.length)
          throw new Error("unavailable");
        return value[index];
      }
      if (isDebugExpressionIndexedValue(value)) {
        if (value.length != null && (index < 0 || index >= value.length)) {
          throw new Error("unavailable");
        }
        return value.get(index);
      }
      throw new Error("unsupported index access");
    };
    const readMemberValue = (value, name) => {
      if (Array.isArray(value) || isDebugExpressionIndexedValue(value) || !value) {
        throw new Error("unsupported member access");
      }
      if (isDebugExpressionObjectValue(value)) {
        if (!value.has(name))
          throw new Error("unavailable");
        return value.get(name);
      }
      if (typeof value !== "object" || !Object.hasOwn(value, name))
        throw new Error("unavailable");
      return value[name];
    };
    let cursor = 0;
    let evaluationEnabled = true;
    const parseWithoutEvaluation = (parse) => {
      const previous = evaluationEnabled;
      evaluationEnabled = false;
      try {
        return parse();
      } finally {
        evaluationEnabled = previous;
      }
    };
    const parsePrimary = () => {
      const token = tokens[cursor];
      if (!token)
        throw new Error("unexpected end of expression");
      if (token.type === "number") {
        cursor += 1;
        return Number(token.value);
      }
      if (token.type === "boolean") {
        cursor += 1;
        return token.value;
      }
      if (token.type === "null") {
        cursor += 1;
        return null;
      }
      if (token.type === "string") {
        cursor += 1;
        return token.value;
      }
      if (token.type === "identifier") {
        cursor += 1;
        let resolved = evaluationEnabled ? resolveIdentifierValue(token.value) : null;
        while (true) {
          const bracket = tokens[cursor];
          if (bracket?.type === "bracket" && bracket.value === "[") {
            cursor += 1;
            const index = Number(parseOr());
            const closing = tokens[cursor];
            if (!closing || closing.type !== "bracket" || closing.value !== "]")
              throw new Error("missing closing bracket");
            cursor += 1;
            resolved = evaluationEnabled ? readIndexedValue(resolved, index) : null;
            continue;
          }
          if (bracket?.type === "dot") {
            cursor += 1;
            const property = tokens[cursor];
            if (!property || property.type !== "identifier")
              throw new Error("missing property name");
            cursor += 1;
            resolved = evaluationEnabled ? readMemberValue(resolved, property.value) : null;
            continue;
          }
          break;
        }
        return resolved;
      }
      if (token.type === "paren" && token.value === "(") {
        cursor += 1;
        const result2 = parseOr();
        const closing = tokens[cursor];
        if (!closing || closing.type !== "paren" || closing.value !== ")")
          throw new Error("missing closing parenthesis");
        cursor += 1;
        return result2;
      }
      throw new Error("expected value");
    };
    const parseUnary = () => {
      const token = tokens[cursor];
      if (token?.type === "operator" && token.value === "!") {
        cursor += 1;
        return !Boolean(parseUnary());
      }
      if (token?.type === "operator" && token.value === "-") {
        cursor += 1;
        return -Number(parseUnary());
      }
      if (token?.type === "operator" && token.value === "+") {
        cursor += 1;
        return Number(parseUnary());
      }
      return parsePrimary();
    };
    const parseMul = () => {
      let left = parseUnary();
      while (true) {
        const operator = tokens[cursor];
        if (operator?.type !== "operator" || !["*", "/", "%"].includes(operator.value)) {
          return left;
        }
        cursor += 1;
        const right = parseUnary();
        if (operator.value === "*")
          left = Number(left) * Number(right);
        if (operator.value === "/")
          left = Number(left) / Number(right);
        if (operator.value === "%")
          left = Number(left) % Number(right);
      }
    };
    const parseAdd = () => {
      let left = parseMul();
      while (true) {
        const operator = tokens[cursor];
        if (operator?.type !== "operator" || !["+", "-"].includes(operator.value))
          return left;
        cursor += 1;
        const right = parseMul();
        if (operator.value === "+") {
          if (typeof left === "string" || typeof right === "string") {
            left = `${left ?? "null"}${right ?? "null"}`;
          } else {
            left = Number(left) + Number(right);
          }
        }
        if (operator.value === "-")
          left = Number(left) - Number(right);
      }
    };
    const parseCompare = () => {
      let left = parseAdd();
      while (true) {
        const operator = tokens[cursor];
        if (operator?.type !== "operator" || !["<", "<=", ">", ">="].includes(operator.value)) {
          return left;
        }
        cursor += 1;
        const right = parseAdd();
        const leftValue = typeof left === "string" && typeof right === "string" ? left : Number(left);
        const rightValue = typeof left === "string" && typeof right === "string" ? right : Number(right);
        if (operator.value === "<")
          left = leftValue < rightValue;
        if (operator.value === "<=")
          left = leftValue <= rightValue;
        if (operator.value === ">")
          left = leftValue > rightValue;
        if (operator.value === ">=")
          left = leftValue >= rightValue;
      }
    };
    const parseEquality = () => {
      let left = parseCompare();
      while (true) {
        const operator = tokens[cursor];
        if (operator?.type !== "operator" || !["==", "!="].includes(operator.value))
          return left;
        cursor += 1;
        const right = parseCompare();
        if (operator.value === "==")
          left = left === right;
        if (operator.value === "!=")
          left = left !== right;
      }
    };
    const parseAnd = () => {
      let left = parseEquality();
      while (true) {
        const operator = tokens[cursor];
        if (!operator || operator.type !== "operator" || operator.value !== "&&")
          break;
        cursor += 1;
        const right = evaluationEnabled && Boolean(left) ? parseEquality() : parseWithoutEvaluation(parseEquality);
        if (evaluationEnabled)
          left = Boolean(left) && Boolean(right);
      }
      return left;
    };
    const parseOr = () => {
      let left = parseAnd();
      while (true) {
        const operator = tokens[cursor];
        if (!operator || operator.type !== "operator" || operator.value !== "||")
          break;
        cursor += 1;
        const right = evaluationEnabled && !Boolean(left) ? parseAnd() : parseWithoutEvaluation(parseAnd);
        if (evaluationEnabled)
          left = Boolean(left) || Boolean(right);
      }
      return left;
    };
    const result = parseOr();
    if (cursor !== tokens.length)
      throw new Error("unexpected trailing tokens");
    return formatDebugExpressionValue(result);
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/stdin-buffer.js
  var SEQUENCE_INDEX = 0;
  var LENGTH_INDEX = 1;
  var HEADER_BYTES = Int32Array.BYTES_PER_ELEMENT * 2;
  var EOF_LENGTH = -1;
  var encoder = new TextEncoder();
  var decoder = new TextDecoder();
  var controlViewOf = (buffer) => buffer instanceof Int32Array ? buffer : new Int32Array(buffer);
  var payloadViewOf = (control) => new Uint8Array(control.buffer, control.byteOffset + HEADER_BYTES, control.byteLength - HEADER_BYTES);
  var splitChunk = (input, maxBytes) => {
    const encoded = encoder.encode(input);
    if (encoded.length <= maxBytes) {
      return { bytes: encoded, rest: "" };
    }
    let left = 0;
    let right = input.length;
    while (left < right) {
      const middle = Math.ceil((left + right) / 2);
      if (encoder.encode(input.slice(0, middle)).length <= maxBytes) {
        left = middle;
      } else {
        right = middle - 1;
      }
    }
    const chunk = input.slice(0, left);
    return {
      bytes: encoder.encode(chunk),
      rest: input.slice(left)
    };
  };
  var flushQueuedStdin = (queue, buffer) => {
    if (!queue.length)
      return false;
    const control = controlViewOf(buffer);
    const payload = payloadViewOf(control);
    const next = queue[0] || "";
    const { bytes, rest } = splitChunk(next, payload.length);
    payload.fill(0);
    payload.set(bytes);
    Atomics.store(control, LENGTH_INDEX, bytes.length);
    Atomics.add(control, SEQUENCE_INDEX, 1);
    Atomics.notify(control, SEQUENCE_INDEX);
    if (rest) {
      queue[0] = rest;
    } else {
      queue.shift();
    }
    return true;
  };
  var readBufferedStdin = (buffer) => {
    const control = controlViewOf(buffer);
    const length = Atomics.load(control, LENGTH_INDEX);
    if (length === EOF_LENGTH)
      return null;
    const payload = payloadViewOf(control);
    return decoder.decode(payload.slice(0, length));
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/app.js
  var ESUCCESS = 0;
  var ENOENT = 44;
  var EEXIST = 20;
  var ENOTSUP = 58;
  var WASI_RIGHT_FD_READ = 1 << 1;
  var WASI_RIGHT_FD_SEEK = 1 << 2;
  var WASI_RIGHT_FD_SYNC = 1 << 4;
  var WASI_RIGHT_FD_TELL = 1 << 5;
  var WASI_RIGHT_FD_WRITE = 1 << 6;
  var WASI_RIGHT_FD_FILESTAT_GET = 1 << 21;
  var WASI_RIGHT_FD_FILESTAT_SET_SIZE = 1 << 22;
  var WASI_O_CREAT = 1 << 0;
  var WASI_O_EXCL = 1 << 2;
  var WASI_O_TRUNC = 1 << 3;
  var WASI_FILETYPE_REGULAR_FILE = 4;
  var WASI_SEEK_SET = 0;
  var WASI_SEEK_CUR = 1;
  var WASI_SEEK_END = 2;
  var RAF_PROC_EXIT_CODE = 789514;
  var App = class {
    ready;
    mem = null;
    memfs;
    instance = null;
    exports;
    trace = () => {
    };
    isTraceEnabled;
    debugSession;
    useJsReadOverlay = false;
    useJsSourceReadOverlay = false;
    argv;
    environ;
    handles = /* @__PURE__ */ new Map();
    nextHandle = 1024;
    syntheticFileHandles = /* @__PURE__ */ new Set();
    nextSyntheticInode = 1;
    syntheticInodes = /* @__PURE__ */ new Map();
    readFileHandles = /* @__PURE__ */ new Map();
    writeFileHandles = /* @__PURE__ */ new Map();
    temporaryOutputs = /* @__PURE__ */ new Set();
    constructor(module, memfs, name, ...argsAndOptions) {
      const lastArgument = argsAndOptions.at(-1);
      const options = lastArgument && typeof lastArgument === "object" ? argsAndOptions.pop() : {};
      const args = argsAndOptions;
      this.argv = [name, ...args];
      this.environ = { USER: "wasm-clang" };
      this.memfs = memfs;
      this.useJsReadOverlay = name === "wasm-ld" || name === "ld.lld" || name === "lld";
      this.useJsSourceReadOverlay = name === "clang" || name === "clang++" || name === "cobc";
      const env = bindNew(this, "__wasm_idle_debug_enter", "__wasm_idle_debug_leave", "__wasm_idle_debug_line", "__wasm_idle_debug_value_num", "__wasm_idle_debug_value_bool", "__wasm_idle_debug_value_addr", "__wasm_idle_debug_value_text");
      const wasi = {
        ...bindNew(this, "proc_exit", "environ_sizes_get", "environ_get", "args_sizes_get", "args_get", "random_get", "clock_time_get", "poll_oneoff", "fd_filestat_set_times", "path_filestat_set_times", "sock_accept", "sock_recv", "sock_send", "sock_shutdown", "path_link", "path_rename"),
        ...this.memfs.exports,
        ...bindNew(this, "path_open", "path_filestat_get", "path_readlink", "path_unlink_file", "fd_fdstat_get", "fd_fdstat_set_flags", "fd_filestat_get", "fd_filestat_set_size", "fd_datasync", "fd_read", "fd_pread", "fd_seek", "fd_tell", "fd_write", "fd_close")
      };
      const extraEnv = options.extraImports?.env || {};
      this.ready = getInstance(module, {
        ...options.extraImports,
        wasi_unstable: wasi,
        wasi_snapshot_preview1: wasi,
        env: { ...extraEnv, ...env }
      }).then((instance) => {
        this.instance = instance;
        if (options.instanceRef)
          options.instanceRef.current = instance;
        this.exports = this.instance.exports;
        this.mem = new Memory(this.exports.memory);
        this.memfs.hostMem = this.mem;
      });
    }
    async run() {
      await this.ready;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`start(argv=${JSON.stringify(this.argv)}, exports=${JSON.stringify(Object.keys(this.exports || {}))})`);
      try {
        this.exports._start();
      } catch (exn) {
        let writeStack = true;
        if (exn instanceof ProcExit) {
          if (this.isTraceEnabled?.() !== false)
            this.trace(`proc_exit(code=${exn.code})`);
          if (exn.code === RAF_PROC_EXIT_CODE) {
            if (this.isTraceEnabled?.() !== false)
              this.trace("allow_rAF_after_exit");
            return true;
          }
          this.memfs.flushOutput?.();
          if (this.isTraceEnabled?.() !== false)
            this.trace(`disallow_rAF_after_exit(code=${exn.code})`);
          if (exn.code == 0)
            return false;
          writeStack = false;
        }
        this.memfs.flushOutput?.();
        if (exn instanceof NotImplemented) {
          if (this.isTraceEnabled?.() !== false)
            this.trace(`not_implemented(${exn.message})`);
        }
        let msg = `\x1B[91mError: ${exn.message}`;
        if (writeStack)
          msg = msg + `
${exn.stack}`;
        msg += "\x1B[0m\n";
        this.memfs.stdout(msg);
        throw exn;
      } finally {
        for (const path of this.temporaryOutputs ?? [])
          this.memfs.removeFile(path);
        this.temporaryOutputs?.clear();
      }
      this.memfs.flushOutput?.();
      if (this.isTraceEnabled?.() !== false)
        this.trace("start() returned without proc_exit");
    }
    proc_exit(code) {
      if (this.isTraceEnabled?.() !== false)
        this.trace(`proc_exit_throw(code=${code})`);
      throw new ProcExit(code);
    }
    toNumber(value) {
      return typeof value === "bigint" ? Number(value) : value;
    }
    writeU32(ptr, value) {
      this.mem.view.setUint32(ptr, value >>> 0, true);
    }
    writeU64(ptr, value) {
      const wide = BigInt(value);
      this.mem.view.setUint32(ptr, Number(wide & 0xffffffffn), true);
      this.mem.view.setUint32(ptr + 4, Number(wide >> 32n & 0xffffffffn), true);
    }
    readMemfsFile(path) {
      const candidates = [
        path,
        path.replace(/^\/+/, ""),
        path.replace(/^\.\//, ""),
        path.replace(/^\/+/, "").replace(/^\.\//, "")
      ];
      for (const candidate of candidates) {
        if (!this.memfs.hasFile(candidate))
          continue;
        try {
          return Uint8Array.from(this.memfs.getFileContents(candidate));
        } catch {
        }
      }
      return null;
    }
    shouldUseJsReadForPath(path) {
      if (this.useJsReadOverlay)
        return true;
      return this.useJsSourceReadOverlay;
    }
    syntheticInodeForPath(path) {
      const normalized = path.replace(/^\/+/, "").replace(/^\.\//, "");
      const key = normalized || path;
      let inode = this.syntheticInodes.get(key);
      if (!inode) {
        inode = this.nextSyntheticInode++;
        this.syntheticInodes.set(key, inode);
      }
      return inode;
    }
    copyFileToIovs(contents, position, iovs, iovsLen, nread) {
      this.mem.check();
      let copied = 0;
      for (let index = 0; index < iovsLen; index += 1) {
        const buffer = this.mem.read32(iovs);
        iovs += 4;
        const length = this.mem.read32(iovs);
        iovs += 4;
        if (length <= 0)
          continue;
        const available = Math.max(0, contents.length - position);
        const chunkLength = Math.min(length, available);
        if (chunkLength > 0) {
          this.mem.write(buffer, contents.subarray(position, position + chunkLength));
          position += chunkLength;
          copied += chunkLength;
        }
        if (chunkLength < length)
          break;
      }
      this.writeU32(nread, copied);
      return { copied, position };
    }
    writeRegularFileStat(statPtr, size, path) {
      this.mem.check();
      this.writeU64(statPtr, 1);
      this.writeU64(statPtr + 8, this.syntheticInodeForPath(path));
      this.mem.write8(statPtr + 16, WASI_FILETYPE_REGULAR_FILE);
      this.writeU64(statPtr + 24, 1);
      this.writeU64(statPtr + 32, size);
      this.writeU64(statPtr + 40, 0);
      this.writeU64(statPtr + 48, 0);
      this.writeU64(statPtr + 56, 0);
    }
    seekPosition(current, size, offset, whence) {
      const numericOffset = this.toNumber(offset);
      if (whence === WASI_SEEK_SET)
        return Math.max(0, numericOffset);
      if (whence === WASI_SEEK_CUR)
        return Math.max(0, current + numericOffset);
      if (whence === WASI_SEEK_END)
        return Math.max(0, size + numericOffset);
      return null;
    }
    ensureWriteCapacity(handle, capacity) {
      if (handle.contents.length >= capacity)
        return;
      let nextCapacity = Math.max(1024, handle.contents.length);
      while (nextCapacity < capacity)
        nextCapacity *= 2;
      const next = new Uint8Array(nextCapacity);
      next.set(handle.contents.subarray(0, handle.size));
      handle.contents = next;
    }
    atomicOutputTarget(path) {
      const match = path.match(/^(.+)-[0-9a-f]+(\.[^.]+)\.tmp$/);
      if (!match)
        return null;
      return `${match[1]}${match[2]}`;
    }
    storeFileContents(path, contents) {
      if (this.useJsReadOverlay || this.useJsSourceReadOverlay) {
        this.memfs.setFile(path, contents);
        return;
      }
      this.memfs.addFile(path, contents);
    }
    path_open(dirfd, dirflags, pathPtr, pathLen, oflags, fsRightsBase, fsRightsInheriting, fdflags, openedFd) {
      this.mem.check();
      const path = this.mem.readStr(pathPtr, pathLen);
      const rights = this.toNumber(fsRightsBase);
      const writesFile = (rights & WASI_RIGHT_FD_WRITE) !== 0 || (oflags & (WASI_O_CREAT | WASI_O_TRUNC)) !== 0;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_open_request(path=${JSON.stringify(path)}, rights=${rights}, oflags=${oflags}, write=${writesFile})`);
      const overlayReadContents = !writesFile && this.shouldUseJsReadForPath(path) && (rights & WASI_RIGHT_FD_READ) !== 0 ? this.readMemfsFile(path) : null;
      if (!writesFile && this.shouldUseJsReadForPath(path) && (rights & WASI_RIGHT_FD_READ) !== 0 && !overlayReadContents) {
        if (this.isTraceEnabled?.() !== false)
          this.trace(`path_open_read_missing(path=${JSON.stringify(path)})`);
        return ENOENT;
      }
      let result = ESUCCESS;
      let fd2;
      if ((this.useJsReadOverlay || this.useJsSourceReadOverlay) && (writesFile || overlayReadContents)) {
        if (writesFile) {
          const exists = this.memfs.hasFile(path);
          if (!exists && (oflags & WASI_O_CREAT) === 0)
            return ENOENT;
          if (exists && (oflags & WASI_O_CREAT) !== 0 && (oflags & WASI_O_EXCL) !== 0)
            return EEXIST;
        }
        fd2 = this.nextHandle++;
        this.syntheticFileHandles.add(fd2);
        this.writeU32(openedFd, fd2);
        if (this.isTraceEnabled?.() !== false)
          this.trace(`path_open_overlay(fd=${fd2}, path=${JSON.stringify(path)})`);
      } else {
        result = this.memfs.exports.path_open(dirfd, dirflags, pathPtr, pathLen, oflags, fsRightsBase, fsRightsInheriting, fdflags, openedFd);
        if (result !== ESUCCESS)
          return result;
        fd2 = this.mem.read32(openedFd);
      }
      if (writesFile) {
        const existing = (oflags & WASI_O_TRUNC) === 0 ? this.readMemfsFile(path) : null;
        const contents2 = existing || new Uint8Array(0);
        this.writeFileHandles.set(fd2, {
          path,
          contents: contents2,
          position: 0,
          size: contents2.length
        });
        this.readFileHandles.delete(fd2);
        if (this.isTraceEnabled?.() !== false)
          this.trace(`path_open_write(fd=${fd2}, path=${JSON.stringify(path)}, size=${contents2.length})`);
        return result;
      }
      if (!this.shouldUseJsReadForPath(path) || (rights & WASI_RIGHT_FD_READ) === 0) {
        return result;
      }
      const contents = overlayReadContents || this.readMemfsFile(path);
      if (!contents)
        return result;
      this.readFileHandles.set(fd2, { path, contents, position: 0 });
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_open_read(fd=${fd2}, path=${JSON.stringify(path)}, size=${contents.length})`);
      return result;
    }
    path_filestat_get(dirfd, flags, pathPtr, pathLen, statPtr) {
      this.mem.check();
      const path = this.mem.readStr(pathPtr, pathLen);
      if (!this.shouldUseJsReadForPath(path)) {
        return this.memfs.exports.path_filestat_get(dirfd, flags, pathPtr, pathLen, statPtr);
      }
      const size = this.memfs.getFileSize(path);
      if (size === void 0) {
        if (this.memfs.isFileDeleted(path))
          return ENOENT;
        return this.memfs.exports.path_filestat_get(dirfd, flags, pathPtr, pathLen, statPtr);
      }
      this.writeRegularFileStat(statPtr, size, path);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_filestat_get(path=${JSON.stringify(path)}, size=${size})`);
      return ESUCCESS;
    }
    fd_fdstat_get(fd2, fdstatPtr) {
      const handle = this.readFileHandles.get(fd2) || this.writeFileHandles.get(fd2);
      if (!handle)
        return this.memfs.exports.fd_fdstat_get(fd2, fdstatPtr);
      const rights = this.writeFileHandles.has(fd2) ? WASI_RIGHT_FD_WRITE | WASI_RIGHT_FD_SEEK | WASI_RIGHT_FD_TELL | WASI_RIGHT_FD_SYNC | WASI_RIGHT_FD_FILESTAT_GET | WASI_RIGHT_FD_FILESTAT_SET_SIZE : WASI_RIGHT_FD_READ | WASI_RIGHT_FD_SEEK | WASI_RIGHT_FD_TELL | WASI_RIGHT_FD_FILESTAT_GET;
      this.mem.check();
      this.mem.write8(fdstatPtr, WASI_FILETYPE_REGULAR_FILE);
      this.mem.write8(fdstatPtr + 1, 0);
      this.mem.write8(fdstatPtr + 2, 0);
      this.mem.write8(fdstatPtr + 3, 0);
      this.writeU64(fdstatPtr + 8, rights);
      this.writeU64(fdstatPtr + 16, 0);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_fdstat_get(fd=${fd2}, path=${JSON.stringify(handle.path)})`);
      return ESUCCESS;
    }
    fd_filestat_get(fd2, statPtr) {
      const writeHandle = this.writeFileHandles.get(fd2);
      const readHandle = this.readFileHandles.get(fd2);
      const handle = writeHandle || readHandle;
      if (!handle)
        return this.memfs.exports.fd_filestat_get(fd2, statPtr);
      const size = writeHandle ? writeHandle.size : readHandle?.contents.length || 0;
      this.writeRegularFileStat(statPtr, size, handle.path);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_filestat_get(fd=${fd2}, path=${JSON.stringify(handle.path)}, size=${size})`);
      return ESUCCESS;
    }
    fd_filestat_set_size(fd2, size) {
      const handle = this.writeFileHandles.get(fd2);
      if (!handle)
        return this.memfs.exports.fd_filestat_set_size(fd2, size);
      const nextSize = this.toNumber(size);
      this.ensureWriteCapacity(handle, nextSize);
      if (nextSize > handle.size)
        handle.contents.fill(0, handle.size, nextSize);
      handle.size = nextSize;
      if (handle.position > nextSize)
        handle.position = nextSize;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_filestat_set_size(fd=${fd2}, size=${nextSize})`);
      return ESUCCESS;
    }
    fd_read(fd2, iovs, iovsLen, nread) {
      const handle = this.readFileHandles.get(fd2);
      if (!handle)
        return this.memfs.exports.fd_read(fd2, iovs, iovsLen, nread);
      const result = this.copyFileToIovs(handle.contents, handle.position, iovs, iovsLen, nread);
      handle.position = result.position;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_read(fd=${fd2}, bytes=${result.copied})`);
      return ESUCCESS;
    }
    fd_pread(fd2, iovs, iovsLen, offset, nread) {
      const handle = this.readFileHandles.get(fd2);
      if (!handle)
        return this.memfs.exports.fd_pread(fd2, iovs, iovsLen, offset, nread);
      const result = this.copyFileToIovs(handle.contents, this.toNumber(offset), iovs, iovsLen, nread);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_pread(fd=${fd2}, offset=${this.toNumber(offset)}, bytes=${result.copied})`);
      return ESUCCESS;
    }
    fd_seek(fd2, offset, whence, newOffset) {
      const writeHandle = this.writeFileHandles.get(fd2);
      if (writeHandle) {
        const position2 = this.seekPosition(writeHandle.position, writeHandle.size, offset, whence);
        if (position2 == null) {
          return this.memfs.exports.fd_seek(fd2, offset, whence, newOffset);
        }
        writeHandle.position = position2;
        this.mem.check();
        this.writeU64(newOffset, writeHandle.position);
        if (this.isTraceEnabled?.() !== false)
          this.trace(`fd_seek_write(fd=${fd2}, offset=${this.toNumber(offset)}, whence=${whence})`);
        return ESUCCESS;
      }
      const handle = this.readFileHandles.get(fd2);
      if (!handle) {
        return this.memfs.exports.fd_seek(fd2, offset, whence, newOffset);
      }
      const position = this.seekPosition(handle.position, handle.contents.length, offset, whence);
      if (position == null) {
        return this.memfs.exports.fd_seek(fd2, offset, whence, newOffset);
      }
      handle.position = position;
      this.mem.check();
      this.writeU64(newOffset, handle.position);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_seek(fd=${fd2}, offset=${this.toNumber(offset)}, whence=${whence})`);
      return ESUCCESS;
    }
    fd_tell(fd2, newOffset) {
      const position = this.writeFileHandles.get(fd2)?.position ?? this.readFileHandles.get(fd2)?.position;
      if (position == null) {
        const fallback = this.memfs.exports.fd_tell;
        return typeof fallback === "function" ? fallback(fd2, newOffset) : ENOENT;
      }
      this.mem.check();
      this.writeU64(newOffset, position);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_tell(fd=${fd2}, offset=${position})`);
      return ESUCCESS;
    }
    fd_datasync(fd2) {
      if (this.writeFileHandles.has(fd2) || this.readFileHandles.has(fd2))
        return ESUCCESS;
      const fallback = this.memfs.exports.fd_datasync;
      return typeof fallback === "function" ? fallback(fd2) : ESUCCESS;
    }
    fd_fdstat_set_flags(fd2, flags) {
      if (this.writeFileHandles.has(fd2) || this.readFileHandles.has(fd2))
        return ESUCCESS;
      const fallback = this.memfs.exports.fd_fdstat_set_flags;
      return typeof fallback === "function" ? fallback(fd2, flags) : ESUCCESS;
    }
    path_readlink(_fd, pathPointer, pathLength, _buffer, _bufferLength, bytesUsed) {
      this.mem.check();
      this.writeU32(bytesUsed, 0);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_readlink(path=${JSON.stringify(this.mem.readStr(pathPointer, pathLength))})`);
      return ENOENT;
    }
    path_unlink_file(_fd, pathPointer, pathLength) {
      this.mem.check();
      const path = this.mem.readStr(pathPointer, pathLength);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_unlink_file(path=${JSON.stringify(path)})`);
      return this.memfs.removeFile(path) ? ESUCCESS : ENOENT;
    }
    fd_write(fd2, iovs, iovsLen, nwritten) {
      const handle = this.writeFileHandles.get(fd2);
      if (!handle) {
        return this.memfs.exports.fd_write(fd2, iovs, iovsLen, nwritten);
      }
      this.mem.check();
      let copied = 0;
      for (let index = 0; index < iovsLen; index += 1) {
        const buffer = this.mem.read32(iovs);
        iovs += 4;
        const length = this.mem.read32(iovs);
        iovs += 4;
        if (length <= 0)
          continue;
        this.ensureWriteCapacity(handle, handle.position + length);
        handle.contents.set(new Uint8Array(this.mem.buffer, buffer, length), handle.position);
        handle.position += length;
        handle.size = Math.max(handle.size, handle.position);
        copied += length;
      }
      this.writeU32(nwritten, copied);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`fd_write(fd=${fd2}, bytes=${copied})`);
      return ESUCCESS;
    }
    fd_close(fd2) {
      const synthetic = this.syntheticFileHandles.delete(fd2);
      if (this.readFileHandles.has(fd2)) {
        this.readFileHandles.delete(fd2);
        const closeResult = synthetic ? ESUCCESS : this.memfs.exports.fd_close(fd2);
        if (this.isTraceEnabled?.() !== false)
          this.trace(`fd_close_read(fd=${fd2}, close=${closeResult})`);
        return closeResult;
      }
      const writeHandle = this.writeFileHandles.get(fd2);
      if (writeHandle) {
        this.writeFileHandles.delete(fd2);
        const closeResult = synthetic ? ESUCCESS : this.memfs.exports.fd_close(fd2);
        const contents = writeHandle.contents.subarray(0, writeHandle.size);
        this.storeFileContents(writeHandle.path, contents);
        const target = this.atomicOutputTarget(writeHandle.path);
        if (target) {
          this.storeFileContents(target, contents);
          if (this.useJsReadOverlay || this.useJsSourceReadOverlay) {
            this.temporaryOutputs.add(writeHandle.path);
          }
        }
        if (this.isTraceEnabled?.() !== false)
          this.trace(`fd_close_write(fd=${fd2}, path=${JSON.stringify(writeHandle.path)}, size=${writeHandle.size}, close=${closeResult}, target=${JSON.stringify(target)})`);
        return ESUCCESS;
      }
      if (synthetic)
        return ESUCCESS;
      const result = this.memfs.exports.fd_close(fd2);
      if (result === ESUCCESS && (fd2 === 1 || fd2 === 2))
        this.memfs.flushOutput?.(fd2);
      return result;
    }
    debugEvaluate(expression) {
      const session = this.debugSession;
      if (!session)
        throw new Error("unavailable");
      const frame = [...session.frames].reverse().find((candidate) => candidate.functionId === session.currentFunctionId);
      const activeLine = session.currentLine;
      const activeLocals = [...session.variableMetadata[session.currentFunctionId] || []].reverse().filter((variable) => activeLine >= variable.fromLine && activeLine <= variable.toLine);
      const activeGlobals = [...session.globalVariableMetadata || []].reverse().filter((variable) => activeLine >= variable.fromLine && activeLine <= variable.toLine);
      return evaluateDebugExpressionWithResolver(expression, (name) => {
        const resolveArrayValue = (variable, addressValue) => {
          const dimensions = variable.dimensions?.length ? variable.dimensions : variable.length ? [variable.length] : [];
          const address = Number(addressValue);
          if (!Number.isFinite(address) || address <= 0 || !dimensions.length || !variable.elementKind && !variable.structFields?.length) {
            throw new Error("unavailable");
          }
          this.mem?.check?.();
          const scalarSize = variable.structFields?.length && variable.structSize ? variable.structSize : variable.elementKind === "double" ? 8 : variable.elementKind === "bool" || variable.elementKind === "char" ? 1 : 4;
          const readScalar = (kind, offset) => {
            if (kind === "bool")
              return !!this.mem.read8(offset);
            if (kind === "char") {
              const charCode = this.mem.read8(offset);
              return charCode >= 32 && charCode <= 126 ? String.fromCharCode(charCode) : charCode;
            }
            if (kind === "float")
              return this.mem.readFloat32(offset);
            if (kind === "double")
              return this.mem.readFloat64(offset);
            return this.mem.readInt32(offset);
          };
          const buildStructValue = (baseAddress) => ({
            __debugExpressionKind: "object",
            has: (fieldName) => !!variable.structFields?.some((field) => field.name === fieldName),
            get: (fieldName) => {
              const field = variable.structFields?.find((candidate) => candidate.name === fieldName);
              if (!field)
                throw new Error("unavailable");
              return readScalar(field.kind, baseAddress + field.offset);
            },
            keys: () => variable.structFields?.map((field) => field.name) || []
          });
          const buildArrayValue = (baseAddress, remainingDimensions) => ({
            __debugExpressionKind: "array",
            length: remainingDimensions[0],
            truncated: remainingDimensions[0] > 8,
            get: (index) => {
              if (!Number.isInteger(index) || index < 0 || index >= remainingDimensions[0]) {
                throw new Error("unavailable");
              }
              if (remainingDimensions.length > 1) {
                const nestedStride = remainingDimensions.slice(1).reduce((total, size) => total * size, 1) * scalarSize;
                return buildArrayValue(baseAddress + index * nestedStride, remainingDimensions.slice(1));
              }
              if (variable.structFields?.length && variable.structSize) {
                return buildStructValue(baseAddress + index * variable.structSize);
              }
              if (!variable.elementKind)
                throw new Error("unavailable");
              return readScalar(variable.elementKind, baseAddress + index * scalarSize);
            },
            keys: () => Array.from({ length: Math.min(remainingDimensions[0], 8) }, (_, index) => index)
          });
          return buildArrayValue(address, dimensions);
        };
        const resolveVariableValue = (variable, storedValue) => {
          if (storedValue == null || storedValue === "?")
            throw new Error("unavailable");
          if (variable.kind === "array")
            return resolveArrayValue(variable, storedValue);
          return parseStoredDebugValue(storedValue);
        };
        const localVariable = activeLocals.find((variable) => variable.name === name);
        if (localVariable) {
          return resolveVariableValue(localVariable, frame?.values.get(localVariable.slot));
        }
        const globalVariable = activeGlobals.find((variable) => variable.name === name);
        if (globalVariable) {
          return resolveVariableValue(globalVariable, session.globalValues.get(globalVariable.slot));
        }
        throw new Error("unavailable");
      });
    }
    pauseDebugSession(session, functionId, line, reason) {
      const buffer = session.buffer;
      if (!buffer)
        return ESUCCESS;
      session.currentFunctionId = functionId;
      session.currentLine = line;
      const frame = [...session.frames].reverse().find((candidate) => candidate.functionId === functionId);
      if (frame)
        frame.line = line;
      session.pauseOnEntry = false;
      session.stepArmed = false;
      session.nextLineArmed = false;
      session.nextLineDepth = 0;
      session.stepOutArmed = false;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`pause(function=${functionId}, line=${line}, reason=${reason})`);
      const locals = session.variableMetadata[functionId]?.flatMap((variable) => {
        if (line < variable.fromLine || line > variable.toLine)
          return [];
        if (variable.kind === "array") {
          this.mem?.check?.();
          const address = Number(frame?.values.get(variable.slot) ?? Number.NaN);
          const dimensions = variable.dimensions?.length ? variable.dimensions : variable.length ? [variable.length] : [];
          if (!Number.isFinite(address) || address <= 0 || !dimensions.length || !variable.elementKind && !variable.structFields?.length) {
            return [{ name: variable.name, value: "?" }];
          }
          if (variable.structFields?.length && variable.structSize) {
            const previewLength2 = Math.min(dimensions[0], 8);
            const values2 = [];
            for (let index = 0; index < previewLength2; index += 1) {
              const fieldValues = [];
              for (const field of variable.structFields) {
                const offset = address + index * variable.structSize + field.offset;
                if (field.kind === "bool") {
                  fieldValues.push(`${field.name}: ${this.mem.read8(offset) ? "true" : "false"}`);
                  continue;
                }
                if (field.kind === "char") {
                  const charCode = this.mem.read8(offset);
                  fieldValues.push(`${field.name}: ${charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`}`);
                  continue;
                }
                if (field.kind === "float") {
                  fieldValues.push(`${field.name}: ${this.mem.readFloat32(offset)}`);
                  continue;
                }
                if (field.kind === "double") {
                  fieldValues.push(`${field.name}: ${this.mem.readFloat64(offset)}`);
                  continue;
                }
                fieldValues.push(`${field.name}: ${this.mem.readInt32(offset)}`);
              }
              values2.push(`{${fieldValues.join(", ")}}`);
            }
            return [
              {
                name: variable.name,
                value: `[${values2.join(", ")}${dimensions[0] > previewLength2 ? ", ..." : ""}]`
              }
            ];
          }
          if (!variable.elementKind)
            return [{ name: variable.name, value: "?" }];
          const elementStride = variable.elementKind === "double" ? 8 : variable.elementKind === "bool" || variable.elementKind === "char" ? 1 : 4;
          if (dimensions.length === 2) {
            const previewRows = Math.min(dimensions[0], 4);
            const previewCols = Math.min(dimensions[1], 8);
            const rows = [];
            for (let row = 0; row < previewRows; row += 1) {
              const values2 = [];
              for (let col = 0; col < previewCols; col += 1) {
                const offset = address + (row * dimensions[1] + col) * elementStride;
                if (variable.elementKind === "bool") {
                  values2.push(this.mem.read8(offset) ? "true" : "false");
                  continue;
                }
                if (variable.elementKind === "char") {
                  const charCode = this.mem.read8(offset);
                  values2.push(charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`);
                  continue;
                }
                if (variable.elementKind === "float") {
                  values2.push(`${this.mem.readFloat32(offset)}`);
                  continue;
                }
                if (variable.elementKind === "double") {
                  values2.push(`${this.mem.readFloat64(offset)}`);
                  continue;
                }
                values2.push(`${this.mem.readInt32(offset)}`);
              }
              rows.push(`[${values2.join(", ")}${dimensions[1] > previewCols ? ", ..." : ""}]`);
            }
            return [
              {
                name: variable.name,
                value: `[${rows.join(", ")}${dimensions[0] > previewRows ? ", ..." : ""}]`
              }
            ];
          }
          const previewLength = Math.min(dimensions[0], 8);
          const values = [];
          for (let index = 0; index < previewLength; index += 1) {
            const offset = address + index * elementStride;
            if (variable.elementKind === "bool") {
              values.push(this.mem.read8(offset) ? "true" : "false");
              continue;
            }
            if (variable.elementKind === "char") {
              const charCode = this.mem.read8(offset);
              values.push(charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`);
              continue;
            }
            if (variable.elementKind === "float") {
              values.push(`${this.mem.readFloat32(offset)}`);
              continue;
            }
            if (variable.elementKind === "double") {
              values.push(`${this.mem.readFloat64(offset)}`);
              continue;
            }
            values.push(`${this.mem.readInt32(offset)}`);
          }
          return [
            {
              name: variable.name,
              value: `[${values.join(", ")}${dimensions[0] > previewLength ? ", ..." : ""}]`
            }
          ];
        }
        const value = frame?.values.get(variable.slot) ?? "?";
        return [{ name: variable.name, value }];
      }) || [];
      const localNames = new Set(locals.map((variable) => variable.name));
      const globals = (session.globalVariableMetadata || []).flatMap((variable) => {
        if (localNames.has(variable.name))
          return [];
        if (line < variable.fromLine || line > variable.toLine)
          return [];
        if (variable.kind === "array") {
          this.mem?.check?.();
          const address = Number(session.globalValues?.get(variable.slot) ?? Number.NaN);
          const dimensions = variable.dimensions?.length ? variable.dimensions : variable.length ? [variable.length] : [];
          if (!Number.isFinite(address) || address <= 0 || !dimensions.length || !variable.elementKind && !variable.structFields?.length) {
            return [{ name: variable.name, value: "?" }];
          }
          if (variable.structFields?.length && variable.structSize) {
            const previewLength2 = Math.min(dimensions[0], 8);
            const values2 = [];
            for (let index = 0; index < previewLength2; index += 1) {
              const fieldValues = [];
              for (const field of variable.structFields) {
                const offset = address + index * variable.structSize + field.offset;
                if (field.kind === "bool") {
                  fieldValues.push(`${field.name}: ${this.mem.read8(offset) ? "true" : "false"}`);
                  continue;
                }
                if (field.kind === "char") {
                  const charCode = this.mem.read8(offset);
                  fieldValues.push(`${field.name}: ${charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`}`);
                  continue;
                }
                if (field.kind === "float") {
                  fieldValues.push(`${field.name}: ${this.mem.readFloat32(offset)}`);
                  continue;
                }
                if (field.kind === "double") {
                  fieldValues.push(`${field.name}: ${this.mem.readFloat64(offset)}`);
                  continue;
                }
                fieldValues.push(`${field.name}: ${this.mem.readInt32(offset)}`);
              }
              values2.push(`{${fieldValues.join(", ")}}`);
            }
            return [
              {
                name: variable.name,
                value: `[${values2.join(", ")}${dimensions[0] > previewLength2 ? ", ..." : ""}]`
              }
            ];
          }
          if (!variable.elementKind)
            return [{ name: variable.name, value: "?" }];
          const elementStride = variable.elementKind === "double" ? 8 : variable.elementKind === "bool" || variable.elementKind === "char" ? 1 : 4;
          if (dimensions.length === 2) {
            const previewRows = Math.min(dimensions[0], 4);
            const previewCols = Math.min(dimensions[1], 8);
            const rows = [];
            for (let row = 0; row < previewRows; row += 1) {
              const values2 = [];
              for (let col = 0; col < previewCols; col += 1) {
                const offset = address + (row * dimensions[1] + col) * elementStride;
                if (variable.elementKind === "bool") {
                  values2.push(this.mem.read8(offset) ? "true" : "false");
                  continue;
                }
                if (variable.elementKind === "char") {
                  const charCode = this.mem.read8(offset);
                  values2.push(charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`);
                  continue;
                }
                if (variable.elementKind === "float") {
                  values2.push(`${this.mem.readFloat32(offset)}`);
                  continue;
                }
                if (variable.elementKind === "double") {
                  values2.push(`${this.mem.readFloat64(offset)}`);
                  continue;
                }
                values2.push(`${this.mem.readInt32(offset)}`);
              }
              rows.push(`[${values2.join(", ")}${dimensions[1] > previewCols ? ", ..." : ""}]`);
            }
            return [
              {
                name: variable.name,
                value: `[${rows.join(", ")}${dimensions[0] > previewRows ? ", ..." : ""}]`
              }
            ];
          }
          const previewLength = Math.min(dimensions[0], 8);
          const values = [];
          for (let index = 0; index < previewLength; index += 1) {
            const offset = address + index * elementStride;
            if (variable.elementKind === "bool") {
              values.push(this.mem.read8(offset) ? "true" : "false");
              continue;
            }
            if (variable.elementKind === "char") {
              const charCode = this.mem.read8(offset);
              values.push(charCode >= 32 && charCode <= 126 ? `'${String.fromCharCode(charCode)}'` : `${charCode}`);
              continue;
            }
            if (variable.elementKind === "float") {
              values.push(`${this.mem.readFloat32(offset)}`);
              continue;
            }
            if (variable.elementKind === "double") {
              values.push(`${this.mem.readFloat64(offset)}`);
              continue;
            }
            values.push(`${this.mem.readInt32(offset)}`);
          }
          return [
            {
              name: variable.name,
              value: `[${values.join(", ")}${dimensions[0] > previewLength ? ", ..." : ""}]`
            }
          ];
        }
        const value = session.globalValues?.get(variable.slot) ?? "?";
        return [{ name: variable.name, value }];
      }) || [];
      const effectiveLocals = new Map(locals.map((variable) => [variable.name, variable]));
      const effectiveGlobals = new Map(globals.map((variable) => [variable.name, variable]));
      for (const name of effectiveLocals.keys())
        effectiveGlobals.delete(name);
      session.onPause?.({
        type: "pause",
        line,
        reason,
        locals: [...effectiveLocals.values(), ...effectiveGlobals.values()],
        callStack: [...session.frames].reverse().map((stackFrame) => ({
          functionName: stackFrame.functionName,
          line: stackFrame.line
        }))
      });
      const sequence = Atomics.load(buffer, 0);
      while (true) {
        if (session.interruptBuffer?.[0] === 2)
          throw new AbortError();
        Atomics.wait(buffer, 0, sequence, 100);
        if (session.interruptBuffer?.[0] === 2)
          throw new AbortError();
        const command = Atomics.exchange(buffer, 1, 0);
        if (command === 1) {
          session.resumeSkipActive = true;
          session.resumeSkipFunctionId = session.currentFunctionId;
          session.resumeSkipLine = session.currentLine;
          return ESUCCESS;
        }
        if (command === 2) {
          session.stepArmed = true;
          session.resumeSkipActive = true;
          session.resumeSkipFunctionId = session.currentFunctionId;
          session.resumeSkipLine = session.currentLine;
          return ESUCCESS;
        }
        if (command === 3) {
          session.nextLineArmed = true;
          session.nextLineFunctionId = session.currentFunctionId;
          session.nextLineLine = session.currentLine;
          session.nextLineDepth = session.callDepth;
          session.resumeSkipActive = true;
          session.resumeSkipFunctionId = session.currentFunctionId;
          session.resumeSkipLine = session.currentLine;
          return ESUCCESS;
        }
        if (command === 4) {
          session.stepOutArmed = true;
          session.stepOutDepth = Math.max(0, session.callDepth - 1);
          session.resumeSkipActive = true;
          session.resumeSkipFunctionId = session.currentFunctionId;
          session.resumeSkipLine = session.currentLine;
          return ESUCCESS;
        }
        if (command === 5) {
          const expression = session.watchBuffer ? readBufferedStdin(session.watchBuffer) : "";
          let result = "?";
          try {
            result = expression ? this.debugEvaluate(expression) : "?";
          } catch (error) {
            result = error instanceof Error && error.message === "unavailable" ? "?" : "error";
          }
          if (session.watchResultBuffer)
            flushQueuedStdin([result], session.watchResultBuffer);
        }
      }
    }
    __wasm_idle_debug_enter(functionId, line) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      session.callDepth += 1;
      session.currentFunctionId = functionId;
      session.currentLine = line;
      session.frames.push({
        functionId,
        functionName: session.functionMetadata[functionId] || `fn_${functionId}`,
        line,
        values: /* @__PURE__ */ new Map()
      });
      if (this.isTraceEnabled?.() !== false)
        this.trace(`enter(function=${functionId}, line=${line}, depth=${session.callDepth})`);
      if (session.pauseOnEntry) {
        return this.pauseDebugSession(session, functionId, line, "entry");
      }
      if (session.stepArmed) {
        return this.pauseDebugSession(session, functionId, line, "step");
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_leave(functionId) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      if (this.isTraceEnabled?.() !== false)
        this.trace(`leave(function=${functionId}, depth=${session.callDepth})`);
      if (session.nextLineArmed && functionId === session.nextLineFunctionId && session.callDepth <= (session.nextLineDepth ?? session.callDepth)) {
        session.nextLineArmed = false;
        session.nextLineDepth = 0;
        session.stepArmed = true;
      }
      session.callDepth = Math.max(0, session.callDepth - 1);
      if (session.currentFunctionId === functionId)
        session.currentFunctionId = 0;
      for (let index = session.frames.length - 1; index >= 0; index -= 1) {
        if (session.frames[index]?.functionId === functionId) {
          session.frames.splice(index, 1);
          break;
        }
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_value_num(functionId, slot, value) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      if (functionId === 0) {
        session.globalValues.set(slot, Number.isInteger(value) ? String(value) : `${value}`);
        return ESUCCESS;
      }
      for (let index = session.frames.length - 1; index >= 0; index -= 1) {
        const frame = session.frames[index];
        if (frame?.functionId !== functionId)
          continue;
        frame.values.set(slot, Number.isInteger(value) ? String(value) : `${value}`);
        break;
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_value_bool(functionId, slot, value) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      if (functionId === 0) {
        session.globalValues.set(slot, value ? "true" : "false");
        return ESUCCESS;
      }
      for (let index = session.frames.length - 1; index >= 0; index -= 1) {
        const frame = session.frames[index];
        if (frame?.functionId !== functionId)
          continue;
        frame.values.set(slot, value ? "true" : "false");
        break;
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_value_addr(functionId, slot, value) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      if (functionId === 0) {
        session.globalValues.set(slot, String(value >>> 0));
        return ESUCCESS;
      }
      for (let index = session.frames.length - 1; index >= 0; index -= 1) {
        const frame = session.frames[index];
        if (frame?.functionId !== functionId)
          continue;
        frame.values.set(slot, String(value >>> 0));
        break;
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_value_text(functionId, slot, ptr, len) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      this.mem?.check?.();
      const text = this.mem?.readStr ? this.mem.readStr(ptr, len) : "?";
      if (functionId === 0) {
        session.globalValues.set(slot, text);
        return ESUCCESS;
      }
      for (let index = session.frames.length - 1; index >= 0; index -= 1) {
        const frame = session.frames[index];
        if (frame?.functionId !== functionId)
          continue;
        frame.values.set(slot, text);
        break;
      }
      return ESUCCESS;
    }
    __wasm_idle_debug_line(functionId, line) {
      const session = this.debugSession;
      if (!session?.buffer)
        return ESUCCESS;
      const sharedBreakpointVersion = Atomics.load(session.buffer, 2);
      if (sharedBreakpointVersion !== session.breakpointVersion) {
        const count = Math.max(0, Atomics.load(session.buffer, 3));
        const nextBreakpoints = /* @__PURE__ */ new Set();
        for (let index = 0; index < count && index + 4 < session.buffer.length; index += 1) {
          const breakpoint = Atomics.load(session.buffer, index + 4);
          if (breakpoint > 0)
            nextBreakpoints.add(breakpoint);
        }
        session.breakpoints = nextBreakpoints;
        session.breakpointVersion = sharedBreakpointVersion;
      }
      if (session.resumeSkipActive) {
        if (functionId === session.resumeSkipFunctionId && line === session.resumeSkipLine) {
          return ESUCCESS;
        }
        session.resumeSkipActive = false;
        session.resumeSkipFunctionId = 0;
        session.resumeSkipLine = 0;
      }
      let reason = "";
      if (session.pauseOnEntry)
        reason = "entry";
      else if (session.breakpoints.has(line))
        reason = "breakpoint";
      else if (session.stepArmed)
        reason = "step";
      else if (session.nextLineArmed && session.callDepth <= (session.nextLineDepth ?? session.callDepth) && functionId === session.nextLineFunctionId && line !== session.nextLineLine) {
        reason = "nextLine";
      } else if (session.stepOutArmed && session.callDepth <= session.stepOutDepth) {
        reason = "stepOut";
      }
      if (!reason)
        return ESUCCESS;
      return this.pauseDebugSession(session, functionId, line, reason);
    }
    environ_sizes_get(environ_count_out, environ_buf_size_out) {
      this.mem.check();
      let size = 0;
      const names = Object.getOwnPropertyNames(this.environ);
      for (const name of names) {
        const value = this.environ[name];
        size += name.length + value.length + 2;
      }
      this.mem.write32(environ_count_out, names.length);
      this.mem.write32(environ_buf_size_out, size);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`environ_sizes_get(count=${names.length}, bytes=${size})`);
      return ESUCCESS;
    }
    environ_get(environ_ptrs, environ_buf) {
      this.mem.check();
      const names = Object.getOwnPropertyNames(this.environ);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`environ_get(entries=${JSON.stringify(names)})`);
      for (const name of names) {
        this.mem.write32(environ_ptrs, environ_buf);
        environ_ptrs += 4;
        environ_buf += this.mem.writeStr(environ_buf, `${name}=${this.environ[name]}`);
      }
      return ESUCCESS;
    }
    args_sizes_get(argc_out, argv_buf_size_out) {
      this.mem.check();
      let size = 0;
      for (let arg of this.argv) {
        size += arg.length + 1;
      }
      this.mem.write32(argc_out, this.argv.length);
      this.mem.write32(argv_buf_size_out, size);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`args_sizes_get(count=${this.argv.length}, bytes=${size})`);
      return ESUCCESS;
    }
    args_get(argv_ptrs, argv_buf) {
      this.mem.check();
      if (this.isTraceEnabled?.() !== false)
        this.trace(`args_get(argv=${JSON.stringify(this.argv)})`);
      for (let arg of this.argv) {
        this.mem.write32(argv_ptrs, argv_buf);
        argv_ptrs += 4;
        argv_buf += this.mem.writeStr(argv_buf, arg);
      }
      return ESUCCESS;
    }
    random_get(buf, buf_len) {
      const data = new Uint8Array(this.mem.buffer, buf, buf_len);
      for (let i2 = 0; i2 < buf_len; ++i2)
        data[i2] = Math.random() * 256 | 0;
    }
    clock_time_get(clockId, _precision, timeOut) {
      this.mem.check();
      const milliseconds = clockId === 1 && typeof performance !== "undefined" ? performance.now() : Date.now();
      const nanoseconds = BigInt(Math.floor(milliseconds * 1e6));
      this.mem.view.setBigUint64(timeOut, nanoseconds, true);
      if (this.isTraceEnabled?.() !== false)
        this.trace(`clock_time_get(clock=${clockId}, ns=${nanoseconds})`);
      return ESUCCESS;
    }
    poll_oneoff() {
      throw new NotImplemented("wasi_unstable", "poll_oneoff");
    }
    fd_filestat_set_times() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("fd_filestat_set_times()");
      return ESUCCESS;
    }
    path_filestat_set_times() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("path_filestat_set_times()");
      return ESUCCESS;
    }
    sock_accept() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("sock_accept() unsupported");
      return ENOTSUP;
    }
    sock_recv() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("sock_recv() unsupported");
      return ENOTSUP;
    }
    sock_send() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("sock_send() unsupported");
      return ENOTSUP;
    }
    sock_shutdown() {
      if (this.isTraceEnabled?.() !== false)
        this.trace("sock_shutdown() unsupported");
      return ENOTSUP;
    }
    path_link(_oldFd, _oldFlags, oldPath, oldPathLen, _newFd, newPath, newPathLen) {
      this.mem.check();
      const source = this.mem.readStr(oldPath, oldPathLen).replace(/^\/+/, "").replace(/^\.\//, "");
      const target = this.mem.readStr(newPath, newPathLen).replace(/^\/+/, "").replace(/^\.\//, "");
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_link(source=${JSON.stringify(source)}, target=${JSON.stringify(target)})`);
      this.storeFileContents(target, new Uint8Array(this.memfs.getFileContents(source)));
      return ESUCCESS;
    }
    path_rename(_oldFd, oldPath, oldPathLen, _newFd, newPath, newPathLen) {
      this.mem.check();
      const source = this.mem.readStr(oldPath, oldPathLen).replace(/^\/+/, "").replace(/^\.\//, "");
      const target = this.mem.readStr(newPath, newPathLen).replace(/^\/+/, "").replace(/^\.\//, "");
      if (this.isTraceEnabled?.() !== false)
        this.trace(`path_rename(source=${JSON.stringify(source)}, target=${JSON.stringify(target)})`);
      return this.memfs.renameFile(source, target) ? ESUCCESS : ENOENT;
    }
  };

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-profile.js
  var CLANG_WASI_TARGET = "wasm32-wasi";
  var OBJECTIVE_C_RUNTIME_FLAGS = ["-fobjc-runtime=gnustep-2.0", "-fblocks"];
  var defaultCppStandardArg = "-std=gnu++20";
  var defaultCStandardArg = "-std=gnu11";
  function isClangWorkspaceTranslationUnit(path) {
    return /\.(?:c|C|cc|cpp|cxx)$/.test(path);
  }
  function clangWorkspaceUnitLanguage(path, activePath, language) {
    if (path === activePath && (language === "OBJC" || !isClangWorkspaceTranslationUnit(path)))
      return language;
    return path.endsWith(".c") ? "C" : "CPP";
  }
  var optionsWithValues = /* @__PURE__ */ new Set([
    "-I",
    "-isystem",
    "-iquote",
    "-idirafter",
    "-include",
    "-include-pch",
    "-imacros",
    "-isysroot",
    "--sysroot",
    "-resource-dir",
    "-D",
    "-U",
    "-o",
    "-L",
    "-l",
    "-B",
    "-target",
    "--target",
    "-Xclang",
    "-Xpreprocessor",
    "-Xassembler",
    "-Xlinker",
    "-mllvm",
    "-MF",
    "-MT",
    "-MQ",
    "-u",
    "-T",
    "-z",
    "-framework",
    "-F",
    "-iframework",
    "-isystem-after",
    "-include-pth",
    "-gcc-toolchain",
    "--gcc-toolchain",
    "-arch"
  ]);
  function clangOptionTakesValue(argument) {
    return optionsWithValues.has(argument);
  }
  function clangInputModeLanguage(mode) {
    if (mode === "c" || mode === "c-header" || mode === "cpp-output")
      return "C";
    if (mode === "c++" || mode === "c++-header" || mode === "c++-cpp-output")
      return "CPP";
  }
  function clangWorkspaceBuildSources(files, input, language, compileArgs) {
    const sources = files.filter((file) => file.path === input || isClangWorkspaceTranslationUnit(file.path));
    let override;
    let explicit = false;
    let standardLanguage;
    for (let index = 0; index < compileArgs.length; index++) {
      const arg = compileArgs[index];
      if (typeof arg !== "string" || arg.startsWith("@")) {
        explicit = true;
        override = void 0;
      } else if (clangOptionTakesValue(arg)) {
        index++;
      } else if (/^--?std=/.test(arg)) {
        standardLanguage = arg.includes("++") ? "CPP" : "C";
      } else if (arg.startsWith("-x")) {
        const mode = arg.slice(2) || compileArgs[++index];
        explicit = true;
        override = mode === "objective-c" ? "OBJC" : clangInputModeLanguage(mode);
      }
    }
    if (!explicit && standardLanguage === language)
      override = language;
    const units = sources.map((file) => ({
      ...file,
      language: override ?? (sources.length === 1 || explicit && file.path === input ? language : clangWorkspaceUnitLanguage(file.path, input, language))
    }));
    return {
      units,
      cOnly: !explicit && language === "C" && units.every((unit) => unit.language === "C")
    };
  }
  function normalizeStandardCode(value) {
    return (value || "").trim().toUpperCase().replaceAll(/\s+/g, "");
  }
  function resolveCppStandardArg(version) {
    const standard = /^(?:CPP|C\+\+|GNU\+\+|GNUC\+\+)?(98|03|11|14|17|20|23|26)$/.exec(normalizeStandardCode(version));
    return standard ? `-std=gnu++${standard[1]}` : defaultCppStandardArg;
  }
  function resolveCStandardArg(version) {
    switch (normalizeStandardCode(version)) {
      case "89":
      case "90":
      case "C89":
      case "C90":
      case "GNU89":
      case "GNU90":
      case "GNUC89":
      case "GNUC90":
        return "-std=gnu89";
      case "99":
      case "C99":
      case "GNU99":
      case "GNUC99":
        return "-std=gnu99";
      case "11":
      case "C11":
      case "GNU11":
      case "GNUC11":
        return "-std=gnu11";
      case "17":
      case "18":
      case "C17":
      case "C18":
      case "GNU17":
      case "GNU18":
      case "GNUC17":
      case "GNUC18":
        return "-std=gnu17";
      case "23":
      case "2X":
      case "C23":
      case "C2X":
      case "GNU23":
      case "GNU2X":
      case "GNUC23":
      case "GNUC2X":
        return "-std=gnu23";
      case "2Y":
      case "C2Y":
      case "GNU2Y":
      case "GNUC2Y":
        return "-std=gnu2y";
      default:
        return defaultCStandardArg;
    }
  }
  function resolveClangLanguageArgs(language, options) {
    if (language === "C") {
      return {
        languageArg: "c",
        standardArg: resolveCStandardArg(options.cVersion)
      };
    }
    if (language === "OBJC") {
      return {
        languageArg: "objective-c",
        standardArg: resolveCStandardArg(options.cVersion)
      };
    }
    return {
      languageArg: "c++",
      standardArg: resolveCppStandardArg(options.cppVersion)
    };
  }
  function clangSystemIncludePaths(language, root = "", resourceDir) {
    return [
      ...["CPP", "OBJCXX"].includes(language) ? [`${root}/include/c++/v1`, `${root}/include/wasm32-wasi/c++/v1`] : [],
      ...resourceDir ? [`${resourceDir.replace(/\/+$/, "")}/include`] : [],
      `${root}/include/wasm32-wasi`,
      `${root}/include`
    ];
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/gcc-compat.js
  var treePolicyHeader = String.raw`#ifndef WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_TREE_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

struct null_type {};
struct rb_tree_tag {};
struct splay_tree_tag {};
struct ov_tree_tag {};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class null_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn, typename Allocator>
class tree_order_statistics_node_update {
public:
	typedef Node_CItr node_const_iterator;
	typedef Node_Itr node_iterator;
	typedef Cmp_Fn cmp_fn;
	typedef Allocator allocator_type;
};

} // namespace __gnu_pbds

#endif
`;
  var assocContainerHeader = String.raw`#ifndef WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP
#define WASM_CLANG_EXT_PB_DS_ASSOC_CONTAINER_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <iterator>
#include <map>
#include <memory>
#include <set>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <ext/pb_ds/tree_policy.hpp>

namespace __gnu_pbds {

namespace detail {

template <typename Allocator, typename Value>
struct rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

template <typename Iterator>
Iterator advance_to_order(Iterator first, Iterator last, std::size_t order) {
	if (order >= static_cast<std::size_t>(std::distance(first, last))) return last;
	std::advance(
		first,
		static_cast<typename std::iterator_traits<Iterator>::difference_type>(order)
	);
	return first;
}

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn,
	typename Eq_Fn,
	typename Allocator
>
struct hash_table_selector {
	typedef std::pair<const Key, Mapped> value_type;
	typedef typename rebind_allocator<Allocator, value_type>::type allocator_type;
	typedef std::unordered_map<Key, Mapped, Hash_Fn, Eq_Fn, allocator_type> type;
};

template <typename Key, typename Hash_Fn, typename Eq_Fn, typename Allocator>
struct hash_table_selector<Key, null_type, Hash_Fn, Eq_Fn, Allocator> {
	typedef typename rebind_allocator<Allocator, Key>::type allocator_type;
	typedef std::unordered_set<Key, Hash_Fn, Eq_Fn, allocator_type> type;
};

} // namespace detail

template <
	typename Key,
	typename Mapped,
	typename Cmp_Fn = std::less<Key>,
	typename Tag = rb_tree_tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update = null_node_update,
	typename Allocator = std::allocator<char>
>
class tree {
public:
	typedef Key key_type;
	typedef Mapped mapped_type;
	typedef std::pair<const Key, Mapped> value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::map<Key, Mapped, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	mapped_type& operator[](const key_type& key) { return values_[key]; }
	mapped_type& at(const key_type& key) { return values_.at(key); }
	const mapped_type& at(const key_type& key) const { return values_.at(key); }

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Cmp_Fn,
	typename Tag,
	template <typename Node_CItr, typename Node_Itr, typename Cmp_Fn_, typename Allocator_>
	class Node_Update,
	typename Allocator
>
class tree<Key, null_type, Cmp_Fn, Tag, Node_Update, Allocator> {
public:
	typedef Key key_type;
	typedef null_type mapped_type;
	typedef Key value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;

private:
	typedef typename detail::rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::set<Key, Cmp_Fn, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator iterator;
	typedef typename container_type::const_iterator const_iterator;
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;
	typedef typename container_type::reverse_iterator reverse_iterator;
	typedef typename container_type::const_reverse_iterator const_reverse_iterator;

	tree() = default;
	explicit tree(const Cmp_Fn& compare) : values_(compare) {}

	template <typename InputIt>
	tree(InputIt first, InputIt last) : values_(first, last) {}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	size_type max_size() const { return values_.max_size(); }

	iterator begin() { return values_.begin(); }
	const_iterator begin() const { return values_.begin(); }
	const_iterator cbegin() const { return values_.cbegin(); }
	iterator end() { return values_.end(); }
	const_iterator end() const { return values_.end(); }
	const_iterator cend() const { return values_.cend(); }
	reverse_iterator rbegin() { return values_.rbegin(); }
	const_reverse_iterator rbegin() const { return values_.rbegin(); }
	reverse_iterator rend() { return values_.rend(); }
	const_reverse_iterator rend() const { return values_.rend(); }

	std::pair<iterator, bool> insert(const value_type& value) { return values_.insert(value); }
	std::pair<iterator, bool> insert(value_type&& value) { return values_.insert(std::move(value)); }

	template <typename InputIt>
	void insert(InputIt first, InputIt last) {
		values_.insert(first, last);
	}

	iterator find(const key_type& key) { return values_.find(key); }
	const_iterator find(const key_type& key) const { return values_.find(key); }
	bool contains(const key_type& key) const { return values_.find(key) != values_.end(); }
	size_type count(const key_type& key) const { return values_.count(key); }

	iterator lower_bound(const key_type& key) { return values_.lower_bound(key); }
	const_iterator lower_bound(const key_type& key) const { return values_.lower_bound(key); }
	iterator upper_bound(const key_type& key) { return values_.upper_bound(key); }
	const_iterator upper_bound(const key_type& key) const { return values_.upper_bound(key); }

	size_type erase(const key_type& key) { return values_.erase(key); }
	iterator erase(const_iterator position) { return values_.erase(position); }
	iterator erase(const_iterator first, const_iterator last) { return values_.erase(first, last); }
	void clear() { values_.clear(); }
	void swap(tree& other) { values_.swap(other.values_); }

	iterator find_by_order(size_type order) {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	const_iterator find_by_order(size_type order) const {
		return detail::advance_to_order(values_.begin(), values_.end(), order);
	}

	size_type order_of_key(const key_type& key) const {
		return static_cast<size_type>(std::distance(values_.begin(), values_.lower_bound(key)));
	}

	void join(tree& other) {
		values_.insert(other.values_.begin(), other.values_.end());
		other.values_.clear();
	}

	void split(const key_type& key, tree& other) {
		iterator first = values_.upper_bound(key);
		other.values_.insert(first, values_.end());
		values_.erase(first, values_.end());
	}

private:
	container_type values_;
};

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using gp_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

template <
	typename Key,
	typename Mapped,
	typename Hash_Fn = std::hash<Key>,
	typename Eq_Fn = std::equal_to<Key>,
	typename Comb_Hash_Fn = void,
	typename Resize_Policy = void,
	bool Store_Hash = false,
	typename Allocator = std::allocator<char>
>
using cc_hash_table = typename detail::hash_table_selector<
	Key,
	Mapped,
	Hash_Fn,
	Eq_Fn,
	Allocator
>::type;

} // namespace __gnu_pbds

#endif
`;
  var hashPolicyHeader = String.raw`#ifndef WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP
#define WASM_CLANG_EXT_PB_DS_HASH_POLICY_HPP

#include <cstddef>

namespace __gnu_pbds {

template <typename Size_Type = std::size_t>
class direct_mask_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class direct_mod_range_hashing {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class linear_probe_fn {
public:
	typedef Size_Type size_type;
};

template <typename Size_Type = std::size_t>
class quadratic_probe_fn {
public:
	typedef Size_Type size_type;
};

class hash_exponential_size_policy {};
class hash_prime_size_policy {};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class hash_load_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit hash_load_check_resize_trigger(float = 0.125, float = 0.5) {}
};

template <bool External_Load_Access = false, typename Size_Type = std::size_t>
class cc_hash_max_collision_check_resize_trigger {
public:
	typedef Size_Type size_type;
	explicit cc_hash_max_collision_check_resize_trigger(float = 0.5) {}
};

template <
	typename Size_Policy = hash_exponential_size_policy,
	typename Trigger_Policy = hash_load_check_resize_trigger<>,
	bool External_Size_Access = false,
	typename Size_Type = std::size_t
>
class hash_standard_resize_policy {
public:
	typedef Size_Type size_type;
	hash_standard_resize_policy() = default;
	explicit hash_standard_resize_policy(const Size_Policy&) {}
	hash_standard_resize_policy(const Size_Policy&, const Trigger_Policy&) {}
};

} // namespace __gnu_pbds

#endif
`;
  var priorityQueueHeader = String.raw`#ifndef WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP
#define WASM_CLANG_EXT_PB_DS_PRIORITY_QUEUE_HPP

#include <algorithm>
#include <cstddef>
#include <functional>
#include <memory>
#include <queue>
#include <utility>
#include <vector>

namespace __gnu_pbds {

struct pairing_heap_tag {};
struct binary_heap_tag {};
struct binomial_heap_tag {};
struct rc_binomial_heap_tag {};
struct thin_heap_tag {};

namespace detail {

template <typename Allocator, typename Value>
struct priority_queue_rebind_allocator {
	typedef typename std::allocator_traits<Allocator>::template rebind_alloc<Value> type;
};

} // namespace detail

template <
	typename Value_Type,
	typename Cmp_Fn = std::less<Value_Type>,
	typename Tag = pairing_heap_tag,
	typename Allocator = std::allocator<char>
>
class priority_queue {
public:
	typedef Value_Type value_type;
	typedef Cmp_Fn cmp_fn;
	typedef Tag container_category;
	typedef Allocator allocator_type;
	typedef std::size_t size_type;
	typedef value_type& reference;
	typedef const value_type& const_reference;

private:
	typedef typename detail::priority_queue_rebind_allocator<Allocator, value_type>::type value_allocator_type;
	typedef std::vector<value_type, value_allocator_type> container_type;

public:
	typedef typename container_type::iterator point_iterator;
	typedef typename container_type::const_iterator const_point_iterator;

	priority_queue() : values_(), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	explicit priority_queue(const Cmp_Fn& compare) : values_(), compare_(compare) {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	template <typename InputIt>
	priority_queue(InputIt first, InputIt last) : values_(first, last), compare_() {
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	bool empty() const { return values_.empty(); }
	size_type size() const { return values_.size(); }
	const_reference top() const { return values_.front(); }
	void clear() { values_.clear(); }
	void swap(priority_queue& other) {
		values_.swap(other.values_);
		std::swap(compare_, other.compare_);
	}

	point_iterator push(const_reference value) {
		values_.push_back(value);
		std::push_heap(values_.begin(), values_.end(), compare_);
		return values_.empty() ? values_.end() : values_.begin();
	}

	void pop() {
		std::pop_heap(values_.begin(), values_.end(), compare_);
		values_.pop_back();
	}

	void modify(point_iterator position, const_reference value) {
		if (position == values_.end()) return;
		*position = value;
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void erase(point_iterator position) {
		if (position == values_.end()) return;
		values_.erase(position);
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

	void join(priority_queue& other) {
		values_.insert(values_.end(), other.values_.begin(), other.values_.end());
		other.values_.clear();
		std::make_heap(values_.begin(), values_.end(), compare_);
	}

private:
	container_type values_;
	Cmp_Fn compare_;
};

} // namespace __gnu_pbds

#endif
`;
  var ropeHeader = String.raw`#ifndef WASM_CLANG_EXT_ROPE
#define WASM_CLANG_EXT_ROPE

#include <algorithm>
#include <cstddef>
#include <iosfwd>
#include <iterator>
#include <memory>
#include <ostream>
#include <string>
#include <utility>

namespace __gnu_cxx {

template <typename CharT, typename Alloc = std::allocator<CharT>>
class rope {
public:
	typedef CharT value_type;
	typedef Alloc allocator_type;
	typedef std::basic_string<CharT, std::char_traits<CharT>, Alloc> string_type;
	typedef typename string_type::traits_type traits_type;
	typedef typename string_type::size_type size_type;
	typedef typename string_type::difference_type difference_type;
	typedef typename string_type::reference reference;
	typedef typename string_type::const_reference const_reference;
	typedef typename string_type::iterator iterator;
	typedef typename string_type::const_iterator const_iterator;

	static const size_type npos = string_type::npos;

	rope() = default;
	rope(const rope&) = default;
	rope(rope&&) = default;
	rope& operator=(const rope&) = default;
	rope& operator=(rope&&) = default;

	rope(const CharT* value) : data_(value ? value : empty_c_str()) {}
	rope(const CharT* value, size_type count) : data_(value, count) {}
	rope(size_type count, CharT value) : data_(count, value) {}
	rope(const string_type& value) : data_(value) {}
	rope(string_type&& value) : data_(std::move(value)) {}

	template <typename InputIt>
	rope(InputIt first, InputIt last) : data_(first, last) {}

	bool empty() const { return data_.empty(); }
	size_type size() const { return data_.size(); }
	size_type length() const { return data_.length(); }
	size_type max_size() const { return data_.max_size(); }
	void clear() { data_.clear(); }

	const CharT* c_str() const { return data_.c_str(); }
	const string_type& str() const { return data_; }

	iterator begin() { return data_.begin(); }
	const_iterator begin() const { return data_.begin(); }
	const_iterator cbegin() const { return data_.cbegin(); }
	iterator end() { return data_.end(); }
	const_iterator end() const { return data_.end(); }
	const_iterator cend() const { return data_.cend(); }

	reference operator[](size_type index) { return data_[index]; }
	const_reference operator[](size_type index) const { return data_[index]; }
	reference at(size_type index) { return data_.at(index); }
	const_reference at(size_type index) const { return data_.at(index); }
	reference mutable_reference_at(size_type index) { return data_.at(index); }

	void push_back(CharT value) { data_.push_back(value); }
	void pop_back() { data_.pop_back(); }

	rope& append(const rope& value) {
		data_.append(value.data_);
		return *this;
	}

	rope& append(const CharT* value) {
		data_.append(value ? value : empty_c_str());
		return *this;
	}

	rope& append(const CharT* value, size_type count) {
		data_.append(value, count);
		return *this;
	}

	rope& append(size_type count, CharT value) {
		data_.append(count, value);
		return *this;
	}

	rope& insert(size_type position, const rope& value) {
		data_.insert(position, value.data_);
		return *this;
	}

	rope& insert(size_type position, const CharT* value) {
		data_.insert(position, value ? value : empty_c_str());
		return *this;
	}

	rope& insert(size_type position, const CharT* value, size_type count) {
		data_.insert(position, value, count);
		return *this;
	}

	rope& insert(size_type position, size_type count, CharT value) {
		data_.insert(position, count, value);
		return *this;
	}

	rope& erase(size_type position = 0, size_type count = npos) {
		data_.erase(position, count);
		return *this;
	}

	rope& replace(size_type position, size_type count, const rope& value) {
		data_.replace(position, count, value.data_);
		return *this;
	}

	rope& replace(size_type position, size_type count, const CharT* value) {
		data_.replace(position, count, value ? value : empty_c_str());
		return *this;
	}

	rope substr(size_type position = 0, size_type count = npos) const {
		return rope(data_.substr(position, count));
	}

	size_type copy(size_type position, size_type count, CharT* target) const {
		if (position > data_.size()) return 0;
		const size_type copied = std::min(count, data_.size() - position);
		traits_type::copy(target, data_.data() + position, copied);
		return copied;
	}

	int compare(const rope& value) const { return data_.compare(value.data_); }

	rope& operator+=(const rope& value) { return append(value); }
	rope& operator+=(const CharT* value) { return append(value); }
	rope& operator+=(CharT value) {
		push_back(value);
		return *this;
	}

private:
	static const CharT* empty_c_str() {
		static const CharT empty[1] = {};
		return empty;
	}

	string_type data_;
};

template <typename CharT, typename Alloc>
rope<CharT, Alloc> operator+(rope<CharT, Alloc> left, const rope<CharT, Alloc>& right) {
	left += right;
	return left;
}

template <typename CharT, typename Alloc>
bool operator==(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) == 0;
}

template <typename CharT, typename Alloc>
bool operator!=(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return !(left == right);
}

template <typename CharT, typename Alloc>
bool operator<(const rope<CharT, Alloc>& left, const rope<CharT, Alloc>& right) {
	return left.compare(right) < 0;
}

template <typename CharT, typename Alloc>
std::basic_ostream<CharT>& operator<<(
	std::basic_ostream<CharT>& output,
	const rope<CharT, Alloc>& value
) {
	return output << value.str();
}

typedef rope<char> crope;
typedef rope<wchar_t> wrope;

} // namespace __gnu_cxx

#endif
`;
  var setjmpHeader = String.raw`#ifndef WASM_CLANG_SETJMP_H
#define WASM_CLANG_SETJMP_H

#ifdef __cplusplus
extern "C" {
#endif

typedef long jmp_buf[32];
int setjmp(jmp_buf);
__attribute__((noreturn)) void longjmp(jmp_buf, int);

#ifdef __cplusplus
}
#endif

#endif
`;
  var bitsStdCppHeader = String.raw`#ifndef WASM_CLANG_BITS_STDCPP_H
#define WASM_CLANG_BITS_STDCPP_H

#include <algorithm>
#include <array>
#include <bitset>
#include <cassert>
#include <cctype>
#include <cerrno>
#include <cfloat>
#include <climits>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <deque>
#include <functional>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <limits>
#include <list>
#include <map>
#include <memory>
#include <numeric>
#include <queue>
#include <set>
#include <sstream>
#include <stack>
#include <string>
#include <string_view>
#include <tuple>
#include <type_traits>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

#endif
`;
  var bitsExtcxxHeader = String.raw`#ifndef WASM_CLANG_BITS_EXTCXX_H
#define WASM_CLANG_BITS_EXTCXX_H

#include <bits/stdc++.h>
#include <ext/hash_map>
#include <ext/hash_set>
#include <ext/rope>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/hash_policy.hpp>
#include <ext/pb_ds/priority_queue.hpp>
#include <ext/pb_ds/tree_policy.hpp>

#endif
`;
  var GCC_COMPATIBILITY_HEADERS = [
    {
      path: "include/setjmp.h",
      contents: setjmpHeader
    },
    {
      path: "include/bits/stdc++.h",
      contents: bitsStdCppHeader
    },
    {
      path: "include/bits/extc++.h",
      contents: bitsExtcxxHeader
    },
    {
      path: "include/c++/v1/ext/rope",
      contents: ropeHeader
    },
    {
      path: "include/c++/v1/ext/pb_ds/tree_policy.hpp",
      contents: treePolicyHeader
    },
    {
      path: "include/c++/v1/ext/pb_ds/assoc_container.hpp",
      contents: assocContainerHeader
    },
    {
      path: "include/c++/v1/ext/pb_ds/hash_policy.hpp",
      contents: hashPolicyHeader
    },
    {
      path: "include/c++/v1/ext/pb_ds/priority_queue.hpp",
      contents: priorityQueueHeader
    }
  ];
  function installGccCompatibilityHeaders(memfs) {
    memfs.addDirectory("include/c++/v1/ext/pb_ds");
    memfs.addDirectory("include/bits");
    for (const header of GCC_COMPATIBILITY_HEADERS) {
      memfs.addFile(header.path, header.contents);
    }
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-resource-headers.generated.js
  var CLANG_RESOURCE_HEADERS = Object.freeze({
    "builtins.h": "/*===---- builtins.h - Standard header for extra builtins -----------------===*\\\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n\\*===----------------------------------------------------------------------===*/\n\n/// Some legacy compilers have builtin definitions in a file named builtins.h.\n/// This header file has been added to allow compatibility with code that was\n/// written for those compilers. Code may have an include line for this file\n/// and to avoid an error an empty file with this name is provided.\n#ifndef __BUILTINS_H\n#define __BUILTINS_H\n\n#if defined(__MVS__) && __has_include_next(<builtins.h>)\n#include_next <builtins.h>\n#endif /* __MVS__ */\n#endif /* __BUILTINS_H */\n",
    "float.h": "/*===---- float.h - Characteristics of floating point types ----------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#if defined(__MVS__) && __has_include_next(<float.h>)\n#include <__float_header_macro.h>\n#include_next <float.h>\n#else\n\n#if !defined(__need_infinity_nan)\n#define __need_float_float\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\\n    !defined(__STRICT_ANSI__)\n#define __need_infinity_nan\n#endif\n#include <__float_header_macro.h>\n#endif\n\n#ifdef __need_float_float\n/* If we're on MinGW, fall back to the system's float.h, which might have\n * additional definitions provided for Windows.\n * For more details see http://msdn.microsoft.com/en-us/library/y0ybw9fy.aspx\n *\n * Also fall back on AIX to allow additional definitions and\n * implementation-defined values.\n */\n#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\\n    __STDC_HOSTED__ && __has_include_next(<float.h>)\n\n#  include_next <float.h>\n\n#endif\n\n#include <__float_float.h>\n#undef __need_float_float\n#endif\n\n#ifdef __need_infinity_nan\n#include <__float_infinity_nan.h>\n#undef __need_infinity_nan\n#endif\n\n#endif /* __MVS__ */\n",
    "__float_float.h": `/*===---- __float_float.h --------------------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __CLANG_FLOAT_FLOAT_H
#define __CLANG_FLOAT_FLOAT_H

#if (defined(__MINGW32__) || defined(_MSC_VER) || defined(_AIX)) &&            \\
    __STDC_HOSTED__

/* Undefine anything that we'll be redefining below. */
#  undef FLT_EVAL_METHOD
#  undef FLT_ROUNDS
#  undef FLT_RADIX
#  undef FLT_MANT_DIG
#  undef DBL_MANT_DIG
#  undef LDBL_MANT_DIG
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef DECIMAL_DIG
#  endif
#  undef FLT_DIG
#  undef DBL_DIG
#  undef LDBL_DIG
#  undef FLT_MIN_EXP
#  undef DBL_MIN_EXP
#  undef LDBL_MIN_EXP
#  undef FLT_MIN_10_EXP
#  undef DBL_MIN_10_EXP
#  undef LDBL_MIN_10_EXP
#  undef FLT_MAX_EXP
#  undef DBL_MAX_EXP
#  undef LDBL_MAX_EXP
#  undef FLT_MAX_10_EXP
#  undef DBL_MAX_10_EXP
#  undef LDBL_MAX_10_EXP
#  undef FLT_MAX
#  undef DBL_MAX
#  undef LDBL_MAX
#  undef FLT_EPSILON
#  undef DBL_EPSILON
#  undef LDBL_EPSILON
#  undef FLT_MIN
#  undef DBL_MIN
#  undef LDBL_MIN
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#    undef FLT_TRUE_MIN
#    undef DBL_TRUE_MIN
#    undef LDBL_TRUE_MIN
#    undef FLT_DECIMAL_DIG
#    undef DBL_DECIMAL_DIG
#    undef LDBL_DECIMAL_DIG
#    undef FLT_HAS_SUBNORM
#    undef DBL_HAS_SUBNORM
#    undef LDBL_HAS_SUBNORM
#  endif
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#    undef FLT_NORM_MAX
#    undef DBL_NORM_MAX
#    undef LDBL_NORM_MAX
#endif
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
#  undef FLT_SNAN
#  undef DBL_SNAN
#  undef LDBL_SNAN
#endif

/* Characteristics of floating point types, C99 5.2.4.2.2 */

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)
#define FLT_EVAL_METHOD __FLT_EVAL_METHOD__
#endif
#define FLT_ROUNDS (__builtin_flt_rounds())
#define FLT_RADIX __FLT_RADIX__

#define FLT_MANT_DIG __FLT_MANT_DIG__
#define DBL_MANT_DIG __DBL_MANT_DIG__
#define LDBL_MANT_DIG __LDBL_MANT_DIG__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define DECIMAL_DIG __DECIMAL_DIG__
#endif

#define FLT_DIG __FLT_DIG__
#define DBL_DIG __DBL_DIG__
#define LDBL_DIG __LDBL_DIG__

#define FLT_MIN_EXP __FLT_MIN_EXP__
#define DBL_MIN_EXP __DBL_MIN_EXP__
#define LDBL_MIN_EXP __LDBL_MIN_EXP__

#define FLT_MIN_10_EXP __FLT_MIN_10_EXP__
#define DBL_MIN_10_EXP __DBL_MIN_10_EXP__
#define LDBL_MIN_10_EXP __LDBL_MIN_10_EXP__

#define FLT_MAX_EXP __FLT_MAX_EXP__
#define DBL_MAX_EXP __DBL_MAX_EXP__
#define LDBL_MAX_EXP __LDBL_MAX_EXP__

#define FLT_MAX_10_EXP __FLT_MAX_10_EXP__
#define DBL_MAX_10_EXP __DBL_MAX_10_EXP__
#define LDBL_MAX_10_EXP __LDBL_MAX_10_EXP__

#define FLT_MAX __FLT_MAX__
#define DBL_MAX __DBL_MAX__
#define LDBL_MAX __LDBL_MAX__

#define FLT_EPSILON __FLT_EPSILON__
#define DBL_EPSILON __DBL_EPSILON__
#define LDBL_EPSILON __LDBL_EPSILON__

#define FLT_MIN __FLT_MIN__
#define DBL_MIN __DBL_MIN__
#define LDBL_MIN __LDBL_MIN__

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\
    !defined(__STRICT_ANSI__) ||                                               \\
    (defined(__cplusplus) && __cplusplus >= 201703L) ||                        \\
    (__STDC_HOSTED__ && defined(_AIX) && defined(_ALL_SOURCE))
#  define FLT_TRUE_MIN __FLT_DENORM_MIN__
#  define DBL_TRUE_MIN __DBL_DENORM_MIN__
#  define LDBL_TRUE_MIN __LDBL_DENORM_MIN__
#  define FLT_DECIMAL_DIG __FLT_DECIMAL_DIG__
#  define DBL_DECIMAL_DIG __DBL_DECIMAL_DIG__
#  define LDBL_DECIMAL_DIG __LDBL_DECIMAL_DIG__
#  define FLT_HAS_SUBNORM __FLT_HAS_DENORM__
#  define DBL_HAS_SUBNORM __DBL_HAS_DENORM__
#  define LDBL_HAS_SUBNORM __LDBL_HAS_DENORM__
#endif

#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\
    !defined(__STRICT_ANSI__)
   /* C23 5.2.5.3.2p28 */
#  define FLT_SNAN (__builtin_nansf(""))
#  define DBL_SNAN (__builtin_nans(""))
#  define LDBL_SNAN (__builtin_nansl(""))

   /* C23 5.2.5.3.3p32 */
#  define FLT_NORM_MAX __FLT_NORM_MAX__
#  define DBL_NORM_MAX __DBL_NORM_MAX__
#  define LDBL_NORM_MAX __LDBL_NORM_MAX__
#endif

#ifdef __STDC_WANT_IEC_60559_TYPES_EXT__
#  define FLT16_MANT_DIG    __FLT16_MANT_DIG__
#  define FLT16_DECIMAL_DIG __FLT16_DECIMAL_DIG__
#  define FLT16_DIG         __FLT16_DIG__
#  define FLT16_MIN_EXP     __FLT16_MIN_EXP__
#  define FLT16_MIN_10_EXP  __FLT16_MIN_10_EXP__
#  define FLT16_MAX_EXP     __FLT16_MAX_EXP__
#  define FLT16_MAX_10_EXP  __FLT16_MAX_10_EXP__
#  define FLT16_MAX         __FLT16_MAX__
#  define FLT16_EPSILON     __FLT16_EPSILON__
#  define FLT16_MIN         __FLT16_MIN__
#  define FLT16_TRUE_MIN    __FLT16_TRUE_MIN__
#endif /* __STDC_WANT_IEC_60559_TYPES_EXT__ */

#endif /* __CLANG_FLOAT_FLOAT_H */
`,
    "__float_header_macro.h": "/*===---- __float_header_macro.h -------------------------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __CLANG_FLOAT_H\n#define __CLANG_FLOAT_H\n#endif /* __CLANG_FLOAT_H */\n",
    "__float_infinity_nan.h": '/*===---- __float_infinity_nan.h -------------------------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __CLANG_FLOAT_INFINITY_NAN_H\n#define __CLANG_FLOAT_INFINITY_NAN_H\n\n/* C23 5.2.5.3.3p29-30 */\n#undef INFINITY\n#undef NAN\n\n#define INFINITY (__builtin_inff())\n#define NAN (__builtin_nanf(""))\n\n#endif /* __CLANG_FLOAT_INFINITY_NAN_H */\n',
    "inttypes.h": '/*===---- inttypes.h - Standard header for integer printf macros ----------===*\\\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n\\*===----------------------------------------------------------------------===*/\n\n#ifndef __CLANG_INTTYPES_H\n// AIX system headers need inttypes.h to be re-enterable while _STD_TYPES_T\n// is defined until an inclusion of it without _STD_TYPES_T occurs, in which\n// case the header guard macro is defined.\n#if !defined(_AIX) || !defined(_STD_TYPES_T)\n#define __CLANG_INTTYPES_H\n#endif\n#if defined(__MVS__) && __has_include_next(<inttypes.h>)\n#include_next <inttypes.h>\n#else\n\n#if defined(_MSC_VER) && _MSC_VER < 1800\n#error MSVC does not have inttypes.h prior to Visual Studio 2013\n#endif\n\n#include_next <inttypes.h>\n\n#if defined(_MSC_VER) && _MSC_VER < 1900\n/* MSVC headers define int32_t as int, but PRIx32 as "lx" instead of "x".\n * This triggers format warnings, so fix it up here. */\n#undef PRId32\n#undef PRIdLEAST32\n#undef PRIdFAST32\n#undef PRIi32\n#undef PRIiLEAST32\n#undef PRIiFAST32\n#undef PRIo32\n#undef PRIoLEAST32\n#undef PRIoFAST32\n#undef PRIu32\n#undef PRIuLEAST32\n#undef PRIuFAST32\n#undef PRIx32\n#undef PRIxLEAST32\n#undef PRIxFAST32\n#undef PRIX32\n#undef PRIXLEAST32\n#undef PRIXFAST32\n\n#undef SCNd32\n#undef SCNdLEAST32\n#undef SCNdFAST32\n#undef SCNi32\n#undef SCNiLEAST32\n#undef SCNiFAST32\n#undef SCNo32\n#undef SCNoLEAST32\n#undef SCNoFAST32\n#undef SCNu32\n#undef SCNuLEAST32\n#undef SCNuFAST32\n#undef SCNx32\n#undef SCNxLEAST32\n#undef SCNxFAST32\n\n#define PRId32 "d"\n#define PRIdLEAST32 "d"\n#define PRIdFAST32 "d"\n#define PRIi32 "i"\n#define PRIiLEAST32 "i"\n#define PRIiFAST32 "i"\n#define PRIo32 "o"\n#define PRIoLEAST32 "o"\n#define PRIoFAST32 "o"\n#define PRIu32 "u"\n#define PRIuLEAST32 "u"\n#define PRIuFAST32 "u"\n#define PRIx32 "x"\n#define PRIxLEAST32 "x"\n#define PRIxFAST32 "x"\n#define PRIX32 "X"\n#define PRIXLEAST32 "X"\n#define PRIXFAST32 "X"\n\n#define SCNd32 "d"\n#define SCNdLEAST32 "d"\n#define SCNdFAST32 "d"\n#define SCNi32 "i"\n#define SCNiLEAST32 "i"\n#define SCNiFAST32 "i"\n#define SCNo32 "o"\n#define SCNoLEAST32 "o"\n#define SCNoFAST32 "o"\n#define SCNu32 "u"\n#define SCNuLEAST32 "u"\n#define SCNuFAST32 "u"\n#define SCNx32 "x"\n#define SCNxLEAST32 "x"\n#define SCNxFAST32 "x"\n#endif\n\n#endif /* __MVS__ */\n#endif /* __CLANG_INTTYPES_H */\n',
    "iso646.h": "/*===---- iso646.h - Standard header for alternate spellings of operators---===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __ISO646_H\n#define __ISO646_H\n#if defined(__MVS__) && __has_include_next(<iso646.h>)\n#include_next <iso646.h>\n#else\n\n#ifndef __cplusplus\n#define and    &&\n#define and_eq &=\n#define bitand &\n#define bitor  |\n#define compl  ~\n#define not    !\n#define not_eq !=\n#define or     ||\n#define or_eq  |=\n#define xor    ^\n#define xor_eq ^=\n#endif\n\n#endif /* __MVS__ */\n#endif /* __ISO646_H */\n",
    "limits.h": `/*===---- limits.h - Standard header for integer sizes --------------------===*\\
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
\\*===----------------------------------------------------------------------===*/

#ifndef __CLANG_LIMITS_H
#define __CLANG_LIMITS_H

#if defined(__MVS__) && __has_include_next(<limits.h>)
#include_next <limits.h>
#else

/* The system's limits.h may, in turn, try to #include_next GCC's limits.h.
   Avert this #include_next madness. */
#if defined __GNUC__ && !defined _GCC_LIMITS_H_
#define _GCC_LIMITS_H_
#endif

/* System headers include a number of constants from POSIX in <limits.h>.
   Include it if we're hosted. */
#if __STDC_HOSTED__ && __has_include_next(<limits.h>)
#include_next <limits.h>
#endif

/* Many system headers try to "help us out" by defining these.  No really, we
   know how big each datatype is. */
#undef  SCHAR_MIN
#undef  SCHAR_MAX
#undef  UCHAR_MAX
#undef  SHRT_MIN
#undef  SHRT_MAX
#undef  USHRT_MAX
#undef  INT_MIN
#undef  INT_MAX
#undef  UINT_MAX
#undef  LONG_MIN
#undef  LONG_MAX
#undef  ULONG_MAX

#undef  CHAR_BIT
#undef  CHAR_MIN
#undef  CHAR_MAX

/* C90/99 5.2.4.2.1 */
#define SCHAR_MAX __SCHAR_MAX__
#define SHRT_MAX  __SHRT_MAX__
#define INT_MAX   __INT_MAX__
#define LONG_MAX  __LONG_MAX__

#define SCHAR_MIN (-__SCHAR_MAX__-1)
#define SHRT_MIN  (-__SHRT_MAX__ -1)
#define INT_MIN   (-__INT_MAX__  -1)
#define LONG_MIN  (-__LONG_MAX__ -1L)

#define UCHAR_MAX (__SCHAR_MAX__*2  +1)
#if __SHRT_WIDTH__ < __INT_WIDTH__
#define USHRT_MAX (__SHRT_MAX__ * 2 + 1)
#else
#define USHRT_MAX (__SHRT_MAX__ * 2U + 1U)
#endif
#define UINT_MAX  (__INT_MAX__  *2U +1U)
#define ULONG_MAX (__LONG_MAX__ *2UL+1UL)

#ifndef MB_LEN_MAX
#define MB_LEN_MAX 1
#endif

#define CHAR_BIT  __CHAR_BIT__

/* C23 5.2.4.2.1 */
#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L
#define BOOL_WIDTH   __BOOL_WIDTH__
#define CHAR_WIDTH   CHAR_BIT
#define SCHAR_WIDTH  CHAR_BIT
#define UCHAR_WIDTH  CHAR_BIT
#define USHRT_WIDTH  __SHRT_WIDTH__
#define SHRT_WIDTH   __SHRT_WIDTH__
#define UINT_WIDTH   __INT_WIDTH__
#define INT_WIDTH    __INT_WIDTH__
#define ULONG_WIDTH  __LONG_WIDTH__
#define LONG_WIDTH   __LONG_WIDTH__
#define ULLONG_WIDTH __LLONG_WIDTH__
#define LLONG_WIDTH  __LLONG_WIDTH__

#define BITINT_MAXWIDTH __BITINT_MAXWIDTH__
#endif

#ifdef __CHAR_UNSIGNED__  /* -funsigned-char */
#define CHAR_MIN 0
#define CHAR_MAX UCHAR_MAX
#else
#define CHAR_MIN SCHAR_MIN
#define CHAR_MAX __SCHAR_MAX__
#endif

/* C99 5.2.4.2.1: Added long long.
   C++11 18.3.3.2: same contents as the Standard C Library header <limits.h>.
 */
#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\
    (defined(__cplusplus) && __cplusplus >= 201103L)

#undef  LLONG_MIN
#undef  LLONG_MAX
#undef  ULLONG_MAX

#define LLONG_MAX  __LONG_LONG_MAX__
#define LLONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULLONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

/* LONG_LONG_MIN/LONG_LONG_MAX/ULONG_LONG_MAX are a GNU extension. Android's
   bionic also defines them. It's too bad that we don't have something like
   #pragma poison that could be used to deprecate a macro - the code should just
   use LLONG_MAX and friends.
 */
#if (defined(__GNU_LIBRARY__) ? defined(__USE_GNU)                             \\
                              : !defined(__STRICT_ANSI__)) ||                  \\
    defined(__BIONIC__)

#undef   LONG_LONG_MIN
#undef   LONG_LONG_MAX
#undef   ULONG_LONG_MAX

#define LONG_LONG_MAX  __LONG_LONG_MAX__
#define LONG_LONG_MIN  (-__LONG_LONG_MAX__-1LL)
#define ULONG_LONG_MAX (__LONG_LONG_MAX__*2ULL+1ULL)
#endif

#endif /* __MVS__ */
#endif /* __CLANG_LIMITS_H */
`,
    "stdalign.h": "/*===---- stdalign.h - Standard header for alignment ------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDALIGN_H\n#define __STDALIGN_H\n\n#if defined(__cplusplus) ||                                                    \\\n    (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L)\n#ifndef __cplusplus\n#define alignas _Alignas\n#define alignof _Alignof\n#endif\n\n#define __alignas_is_defined 1\n#define __alignof_is_defined 1\n#endif /* __STDC_VERSION__ */\n\n#endif /* __STDALIGN_H */\n",
    "stdarg.h": "/*===---- stdarg.h - Variable argument handling ----------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * This header is designed to be included multiple times. If any of the __need_\n * macros are defined, then only that subset of interfaces are provided. This\n * can be useful for POSIX headers that need to not expose all of stdarg.h, but\n * need to use some of its interfaces. Otherwise this header provides all of\n * the expected interfaces.\n *\n * When clang modules are enabled, this header is a textual header to support\n * the multiple include behavior. As such, it doesn't directly declare anything\n * so that it doesn't add duplicate declarations to all of its includers'\n * modules.\n */\n#if defined(__MVS__) && __has_include_next(<stdarg.h>)\n#undef __need___va_list\n#undef __need_va_list\n#undef __need_va_arg\n#undef __need___va_copy\n#undef __need_va_copy\n#include <__stdarg_header_macro.h>\n#include_next <stdarg.h>\n\n#else\n#if !defined(__need___va_list) && !defined(__need_va_list) &&                  \\\n    !defined(__need_va_arg) && !defined(__need___va_copy) &&                   \\\n    !defined(__need_va_copy)\n#define __need___va_list\n#define __need_va_list\n#define __need_va_arg\n#define __need___va_copy\n/* GCC always defines __va_copy, but does not define va_copy unless in c99 mode\n * or -ansi is not specified, since it was not part of C90.\n */\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 199901L) ||              \\\n    (defined(__cplusplus) && __cplusplus >= 201103L) ||                        \\\n    !defined(__STRICT_ANSI__)\n#define __need_va_copy\n#endif\n#include <__stdarg_header_macro.h>\n#endif\n\n#ifdef __need___va_list\n#include <__stdarg___gnuc_va_list.h>\n#undef __need___va_list\n#endif /* defined(__need___va_list) */\n\n#ifdef __need_va_list\n#include <__stdarg_va_list.h>\n#undef __need_va_list\n#endif /* defined(__need_va_list) */\n\n#ifdef __need_va_arg\n#include <__stdarg_va_arg.h>\n#undef __need_va_arg\n#endif /* defined(__need_va_arg) */\n\n#ifdef __need___va_copy\n#include <__stdarg___va_copy.h>\n#undef __need___va_copy\n#endif /* defined(__need___va_copy) */\n\n#ifdef __need_va_copy\n#include <__stdarg_va_copy.h>\n#undef __need_va_copy\n#endif /* defined(__need_va_copy) */\n\n#endif /* __MVS__ */\n",
    "__stdarg___gnuc_va_list.h": "/*===---- __stdarg___gnuc_va_list.h - Definition of __gnuc_va_list ---------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __GNUC_VA_LIST\n#define __GNUC_VA_LIST\ntypedef __builtin_va_list __gnuc_va_list;\n#endif\n",
    "__stdarg___va_copy.h": "/*===---- __stdarg___va_copy.h - Definition of __va_copy -------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __va_copy\n#define __va_copy(d, s) __builtin_va_copy(d, s)\n#endif\n",
    "__stdarg_header_macro.h": "/*===---- __stdarg_header_macro.h ------------------------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDARG_H\n#define __STDARG_H\n#endif\n",
    "__stdarg_va_arg.h": "/*===---- __stdarg_va_arg.h - Definitions of va_start, va_arg, va_end-------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef va_arg\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n/* C23 uses a special builtin. */\n#define va_start(...) __builtin_c23_va_start(__VA_ARGS__)\n#else\n/* Versions before C23 do require the second parameter. */\n#define va_start(ap, param) __builtin_va_start(ap, param)\n#endif\n#define va_end(ap) __builtin_va_end(ap)\n#define va_arg(ap, type) __builtin_va_arg(ap, type)\n\n#endif\n",
    "__stdarg_va_copy.h": "/*===---- __stdarg_va_copy.h - Definition of va_copy------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef va_copy\n#define va_copy(dest, src) __builtin_va_copy(dest, src)\n#endif\n",
    "__stdarg_va_list.h": "/*===---- __stdarg_va_list.h - Definition of va_list -----------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef _VA_LIST\n#define _VA_LIST\ntypedef __builtin_va_list va_list;\n#endif\n",
    "stdatomic.h": "/*===---- stdatomic.h - Standard header for atomic types and operations -----===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __CLANG_STDATOMIC_H\n#define __CLANG_STDATOMIC_H\n\n/* If we're hosted, fall back to the system's stdatomic.h. FreeBSD, for\n * example, already has a Clang-compatible stdatomic.h header.\n *\n * Exclude the MSVC path as well as the MSVC header as of the 14.31.30818\n * explicitly disallows `stdatomic.h` in the C mode via an `#error`.  Fallback\n * to the clang resource header until that is fully supported.  The\n * `stdatomic.h` header requires C++23 or newer.\n */\n#if __STDC_HOSTED__ &&                                                         \\\n    __has_include_next(<stdatomic.h>) &&                                       \\\n    (!defined(_MSC_VER) || (defined(__cplusplus) && __cplusplus >= 202002L))\n# include_next <stdatomic.h>\n#else\n\n#include <stddef.h>\n#include <stdint.h>\n\n#ifdef __cplusplus\nextern \"C\" {\n#endif\n\n/* 7.17.1 Introduction */\n\n#define ATOMIC_BOOL_LOCK_FREE       __CLANG_ATOMIC_BOOL_LOCK_FREE\n#define ATOMIC_CHAR_LOCK_FREE       __CLANG_ATOMIC_CHAR_LOCK_FREE\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n#define ATOMIC_CHAR8_T_LOCK_FREE    __CLANG_ATOMIC_CHAR8_T_LOCK_FREE\n#endif\n#define ATOMIC_CHAR16_T_LOCK_FREE   __CLANG_ATOMIC_CHAR16_T_LOCK_FREE\n#define ATOMIC_CHAR32_T_LOCK_FREE   __CLANG_ATOMIC_CHAR32_T_LOCK_FREE\n#define ATOMIC_WCHAR_T_LOCK_FREE    __CLANG_ATOMIC_WCHAR_T_LOCK_FREE\n#define ATOMIC_SHORT_LOCK_FREE      __CLANG_ATOMIC_SHORT_LOCK_FREE\n#define ATOMIC_INT_LOCK_FREE        __CLANG_ATOMIC_INT_LOCK_FREE\n#define ATOMIC_LONG_LOCK_FREE       __CLANG_ATOMIC_LONG_LOCK_FREE\n#define ATOMIC_LLONG_LOCK_FREE      __CLANG_ATOMIC_LLONG_LOCK_FREE\n#define ATOMIC_POINTER_LOCK_FREE    __CLANG_ATOMIC_POINTER_LOCK_FREE\n\n/* 7.17.2 Initialization */\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ < 202311L) ||               \\\n    defined(__cplusplus)\n/* ATOMIC_VAR_INIT was removed in C23, but still remains in C++23. */\n#define ATOMIC_VAR_INIT(value) (value)\n#endif\n\n#if ((defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201710L &&              \\\n      __STDC_VERSION__ < 202311L) ||                                           \\\n     (defined(__cplusplus) && __cplusplus >= 202002L)) &&                      \\\n    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)\n/* ATOMIC_VAR_INIT was deprecated in C17 and C++20. */\n#pragma clang deprecated(ATOMIC_VAR_INIT)\n#endif\n#define atomic_init __c11_atomic_init\n\n/* 7.17.3 Order and consistency */\n\ntypedef enum memory_order {\n  memory_order_relaxed = __ATOMIC_RELAXED,\n  memory_order_consume = __ATOMIC_CONSUME,\n  memory_order_acquire = __ATOMIC_ACQUIRE,\n  memory_order_release = __ATOMIC_RELEASE,\n  memory_order_acq_rel = __ATOMIC_ACQ_REL,\n  memory_order_seq_cst = __ATOMIC_SEQ_CST\n} memory_order;\n\n#define kill_dependency(y) (y)\n\n/* 7.17.4 Fences */\n\n/* These should be provided by the libc implementation. */\nvoid atomic_thread_fence(memory_order);\nvoid atomic_signal_fence(memory_order);\n\n#define atomic_thread_fence(order) __c11_atomic_thread_fence(order)\n#define atomic_signal_fence(order) __c11_atomic_signal_fence(order)\n\n/* 7.17.5 Lock-free property */\n\n#define atomic_is_lock_free(obj) __c11_atomic_is_lock_free(sizeof(*(obj)))\n\n/* 7.17.6 Atomic integer types */\n\n#ifdef __cplusplus\ntypedef _Atomic(bool)               atomic_bool;\n#else\ntypedef _Atomic(_Bool)              atomic_bool;\n#endif\ntypedef _Atomic(char)               atomic_char;\ntypedef _Atomic(signed char)        atomic_schar;\ntypedef _Atomic(unsigned char)      atomic_uchar;\ntypedef _Atomic(short)              atomic_short;\ntypedef _Atomic(unsigned short)     atomic_ushort;\ntypedef _Atomic(int)                atomic_int;\ntypedef _Atomic(unsigned int)       atomic_uint;\ntypedef _Atomic(long)               atomic_long;\ntypedef _Atomic(unsigned long)      atomic_ulong;\ntypedef _Atomic(long long)          atomic_llong;\ntypedef _Atomic(unsigned long long) atomic_ullong;\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\ntypedef _Atomic(unsigned char)      atomic_char8_t;\n#endif\ntypedef _Atomic(uint_least16_t)     atomic_char16_t;\ntypedef _Atomic(uint_least32_t)     atomic_char32_t;\ntypedef _Atomic(wchar_t)            atomic_wchar_t;\ntypedef _Atomic(int_least8_t)       atomic_int_least8_t;\ntypedef _Atomic(uint_least8_t)      atomic_uint_least8_t;\ntypedef _Atomic(int_least16_t)      atomic_int_least16_t;\ntypedef _Atomic(uint_least16_t)     atomic_uint_least16_t;\ntypedef _Atomic(int_least32_t)      atomic_int_least32_t;\ntypedef _Atomic(uint_least32_t)     atomic_uint_least32_t;\ntypedef _Atomic(int_least64_t)      atomic_int_least64_t;\ntypedef _Atomic(uint_least64_t)     atomic_uint_least64_t;\ntypedef _Atomic(int_fast8_t)        atomic_int_fast8_t;\ntypedef _Atomic(uint_fast8_t)       atomic_uint_fast8_t;\ntypedef _Atomic(int_fast16_t)       atomic_int_fast16_t;\ntypedef _Atomic(uint_fast16_t)      atomic_uint_fast16_t;\ntypedef _Atomic(int_fast32_t)       atomic_int_fast32_t;\ntypedef _Atomic(uint_fast32_t)      atomic_uint_fast32_t;\ntypedef _Atomic(int_fast64_t)       atomic_int_fast64_t;\ntypedef _Atomic(uint_fast64_t)      atomic_uint_fast64_t;\ntypedef _Atomic(intptr_t)           atomic_intptr_t;\ntypedef _Atomic(uintptr_t)          atomic_uintptr_t;\ntypedef _Atomic(size_t)             atomic_size_t;\ntypedef _Atomic(ptrdiff_t)          atomic_ptrdiff_t;\ntypedef _Atomic(intmax_t)           atomic_intmax_t;\ntypedef _Atomic(uintmax_t)          atomic_uintmax_t;\n\n/* 7.17.7 Operations on atomic types */\n\n#define atomic_store(object, desired) __c11_atomic_store(object, desired, __ATOMIC_SEQ_CST)\n#define atomic_store_explicit __c11_atomic_store\n\n#define atomic_load(object) __c11_atomic_load(object, __ATOMIC_SEQ_CST)\n#define atomic_load_explicit __c11_atomic_load\n\n#define atomic_exchange(object, desired) __c11_atomic_exchange(object, desired, __ATOMIC_SEQ_CST)\n#define atomic_exchange_explicit __c11_atomic_exchange\n\n#define atomic_compare_exchange_strong(object, expected, desired) __c11_atomic_compare_exchange_strong(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)\n#define atomic_compare_exchange_strong_explicit __c11_atomic_compare_exchange_strong\n\n#define atomic_compare_exchange_weak(object, expected, desired) __c11_atomic_compare_exchange_weak(object, expected, desired, __ATOMIC_SEQ_CST, __ATOMIC_SEQ_CST)\n#define atomic_compare_exchange_weak_explicit __c11_atomic_compare_exchange_weak\n\n#define atomic_fetch_add(object, operand) __c11_atomic_fetch_add(object, operand, __ATOMIC_SEQ_CST)\n#define atomic_fetch_add_explicit __c11_atomic_fetch_add\n\n#define atomic_fetch_sub(object, operand) __c11_atomic_fetch_sub(object, operand, __ATOMIC_SEQ_CST)\n#define atomic_fetch_sub_explicit __c11_atomic_fetch_sub\n\n#define atomic_fetch_or(object, operand) __c11_atomic_fetch_or(object, operand, __ATOMIC_SEQ_CST)\n#define atomic_fetch_or_explicit __c11_atomic_fetch_or\n\n#define atomic_fetch_xor(object, operand) __c11_atomic_fetch_xor(object, operand, __ATOMIC_SEQ_CST)\n#define atomic_fetch_xor_explicit __c11_atomic_fetch_xor\n\n#define atomic_fetch_and(object, operand) __c11_atomic_fetch_and(object, operand, __ATOMIC_SEQ_CST)\n#define atomic_fetch_and_explicit __c11_atomic_fetch_and\n\n/* 7.17.8 Atomic flag type and operations */\n\ntypedef struct atomic_flag { atomic_bool _Value; } atomic_flag;\n\n#ifdef __cplusplus\n#define ATOMIC_FLAG_INIT {false}\n#else\n#define ATOMIC_FLAG_INIT { 0 }\n#endif\n\n/* These should be provided by the libc implementation. */\n#ifdef __cplusplus\nbool atomic_flag_test_and_set(volatile atomic_flag *);\nbool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);\n#else\n_Bool atomic_flag_test_and_set(volatile atomic_flag *);\n_Bool atomic_flag_test_and_set_explicit(volatile atomic_flag *, memory_order);\n#endif\nvoid atomic_flag_clear(volatile atomic_flag *);\nvoid atomic_flag_clear_explicit(volatile atomic_flag *, memory_order);\n\n#define atomic_flag_test_and_set(object) __c11_atomic_exchange(&(object)->_Value, 1, __ATOMIC_SEQ_CST)\n#define atomic_flag_test_and_set_explicit(object, order) __c11_atomic_exchange(&(object)->_Value, 1, order)\n\n#define atomic_flag_clear(object) __c11_atomic_store(&(object)->_Value, 0, __ATOMIC_SEQ_CST)\n#define atomic_flag_clear_explicit(object, order) __c11_atomic_store(&(object)->_Value, 0, order)\n\n#ifdef __cplusplus\n}\n#endif\n\n#endif /* __STDC_HOSTED__ */\n#endif /* __CLANG_STDATOMIC_H */\n\n",
    "stdbool.h": "/*===---- stdbool.h - Standard header for booleans -------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDBOOL_H\n#define __STDBOOL_H\n\n#define __bool_true_false_are_defined 1\n\n#if defined(__MVS__) && __has_include_next(<stdbool.h>)\n#include_next <stdbool.h>\n#else\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L\n/* FIXME: We should be issuing a deprecation warning here, but cannot yet due\n * to system headers which include this header file unconditionally.\n */\n#elif !defined(__cplusplus)\n#define bool _Bool\n#define true 1\n#define false 0\n#elif defined(__GNUC__) && !defined(__STRICT_ANSI__)\n/* Define _Bool as a GNU extension. */\n#define _Bool bool\n#if defined(__cplusplus) && __cplusplus < 201103L\n/* For C++98, define bool, false, true as a GNU extension. */\n#define bool bool\n#define false false\n#define true true\n#endif\n#endif\n\n#endif /* __MVS__ */\n#endif /* __STDBOOL_H */\n",
    "stdcountof.h": "/*===---- stdcountof.h - Standard header for countof -----------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDCOUNTOF_H\n#define __STDCOUNTOF_H\n\n#define countof _Countof\n\n#endif /* __STDCOUNTOF_H */\n",
    "stdckdint.h": `/*===---- stdckdint.h - Standard header for checking integer----------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __STDCKDINT_H
#define __STDCKDINT_H

/* If we're hosted, fall back to the system's stdckdint.h. FreeBSD, for
 * example, already has a Clang-compatible stdckdint.h header.
 *
 * The \`stdckdint.h\` header requires C 23 or newer.
 */
#if __STDC_HOSTED__ && __has_include_next(<stdckdint.h>)
#include_next <stdckdint.h>
#else

/* C23 7.20.1 Defines several macros for performing checked integer arithmetic*/

#define __STDC_VERSION_STDCKDINT_H__ 202311L

// Both A and B shall be any integer type other than "plain" char, bool, a bit-
// precise integer type, or an enumerated type, and they need not be the same.

// R shall be a modifiable lvalue of any integer type other than "plain" char,
// bool, a bit-precise integer type, or an enumerated type. It shouldn't be
// short type, either. Otherwise, it may be unable to hold two the result of
// operating two 'int's.

// A diagnostic message will be produced if A or B are not suitable integer
// types, or if R is not a modifiable lvalue of a suitable integer type or R
// is short type.
#define ckd_add(R, A, B) __builtin_add_overflow((A), (B), (R))
#define ckd_sub(R, A, B) __builtin_sub_overflow((A), (B), (R))
#define ckd_mul(R, A, B) __builtin_mul_overflow((A), (B), (R))

#endif /* __STDC_HOSTED__ */
#endif /* __STDCKDINT_H */
`,
    "stddef.h": "/*===---- stddef.h - Basic type definitions --------------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * This header is designed to be included multiple times. If any of the __need_\n * macros are defined, then only that subset of interfaces are provided. This\n * can be useful for POSIX headers that need to not expose all of stddef.h, but\n * need to use some of its interfaces. Otherwise this header provides all of\n * the expected interfaces.\n *\n * When clang modules are enabled, this header is a textual header to support\n * the multiple include behavior. As such, it doesn't directly declare anything\n * so that it doesn't add duplicate declarations to all of its includers'\n * modules.\n */\n#if defined(__MVS__) && __has_include_next(<stddef.h>)\n#undef __need_ptrdiff_t\n#undef __need_size_t\n#undef __need_rsize_t\n#undef __need_wchar_t\n#undef __need_NULL\n#undef __need_nullptr_t\n#undef __need_unreachable\n#undef __need_max_align_t\n#undef __need_offsetof\n#undef __need_wint_t\n#include <__stddef_header_macro.h>\n#include_next <stddef.h>\n\n#else\n\n#if !defined(__need_ptrdiff_t) && !defined(__need_size_t) &&                   \\\n    !defined(__need_rsize_t) && !defined(__need_wchar_t) &&                    \\\n    !defined(__need_NULL) && !defined(__need_nullptr_t) &&                     \\\n    !defined(__need_unreachable) && !defined(__need_max_align_t) &&            \\\n    !defined(__need_offsetof) && !defined(__need_wint_t)\n#define __need_ptrdiff_t\n#define __need_size_t\n/* ISO9899:2011 7.20 (C11 Annex K): Define rsize_t if __STDC_WANT_LIB_EXT1__ is\n * enabled. */\n#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1\n#define __need_rsize_t\n#endif\n#define __need_wchar_t\n#if !defined(__STDDEF_H) || __has_feature(modules)\n/*\n * __stddef_null.h is special when building without modules: if __need_NULL is\n * set, then it will unconditionally redefine NULL. To avoid stepping on client\n * definitions of NULL, __need_NULL should only be set the first time this\n * header is included, that is when __STDDEF_H is not defined. However, when\n * building with modules, this header is a textual header and needs to\n * unconditionally include __stdef_null.h to support multiple submodules\n * exporting _Builtin_stddef.null. Take module SM with submodules A and B, whose\n * headers both include stddef.h When SM.A builds, __STDDEF_H will be defined.\n * When SM.B builds, the definition from SM.A will leak when building without\n * local submodule visibility. stddef.h wouldn't include __stddef_null.h, and\n * SM.B wouldn't import _Builtin_stddef.null, and SM.B's `export *` wouldn't\n * export NULL as expected. When building with modules, always include\n * __stddef_null.h so that everything works as expected.\n */\n#define __need_NULL\n#endif\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L) ||              \\\n    defined(__cplusplus)\n#define __need_nullptr_t\n#endif\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n#define __need_unreachable\n#endif\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ >= 201112L) ||              \\\n    (defined(__cplusplus) && __cplusplus >= 201103L)\n#define __need_max_align_t\n#endif\n#define __need_offsetof\n/* wint_t is provided by <wchar.h> and not <stddef.h>. It's here\n * for compatibility, but must be explicitly requested. Therefore\n * __need_wint_t is intentionally not defined here. */\n#include <__stddef_header_macro.h>\n#endif\n\n#if defined(__need_ptrdiff_t)\n#include <__stddef_ptrdiff_t.h>\n#undef __need_ptrdiff_t\n#endif /* defined(__need_ptrdiff_t) */\n\n#if defined(__need_size_t)\n#include <__stddef_size_t.h>\n#undef __need_size_t\n#endif /*defined(__need_size_t) */\n\n#if defined(__need_rsize_t)\n#include <__stddef_rsize_t.h>\n#undef __need_rsize_t\n#endif /* defined(__need_rsize_t) */\n\n#if defined(__need_wchar_t)\n#include <__stddef_wchar_t.h>\n#undef __need_wchar_t\n#endif /* defined(__need_wchar_t) */\n\n#if defined(__need_NULL)\n#include <__stddef_null.h>\n#undef __need_NULL\n#endif /* defined(__need_NULL) */\n\n#if defined(__need_nullptr_t)\n#include <__stddef_nullptr_t.h>\n#undef __need_nullptr_t\n#endif /* defined(__need_nullptr_t) */\n\n#if defined(__need_unreachable)\n#include <__stddef_unreachable.h>\n#undef __need_unreachable\n#endif /* defined(__need_unreachable) */\n\n#if defined(__need_max_align_t)\n#include <__stddef_max_align_t.h>\n#undef __need_max_align_t\n#endif /* defined(__need_max_align_t) */\n\n#if defined(__need_offsetof)\n#include <__stddef_offsetof.h>\n#undef __need_offsetof\n#endif /* defined(__need_offsetof) */\n\n/* Some C libraries expect to see a wint_t here. Others (notably MinGW) will use\n__WINT_TYPE__ directly; accommodate both by requiring __need_wint_t */\n#if defined(__need_wint_t)\n#include <__stddef_wint_t.h>\n#undef __need_wint_t\n#endif /* __need_wint_t */\n\n#endif /* __MVS__ */\n",
    "stddefer.h": "/*===---- stddefer.h - Standard header for 'defer' -------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __CLANG_STDDEFER_H\n#define __CLANG_STDDEFER_H\n\n/* Provide 'defer' if '_Defer' is supported. */\n#ifdef __STDC_DEFER_TS25755__\n#define __STDC_VERSION_STDDEFER_H__ 202602L\n#define defer _Defer\n#endif\n\n#endif /* __CLANG_STDDEFER_H */\n",
    "__stddef_header_macro.h": "/*===---- __stddef_header_macro.h ------------------------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDDEF_H\n#define __STDDEF_H\n#endif\n",
    "__stddef_max_align_t.h": "/*===---- __stddef_max_align_t.h - Definition of max_align_t ---------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __CLANG_MAX_ALIGN_T_DEFINED\n#define __CLANG_MAX_ALIGN_T_DEFINED\n\n#if defined(_MSC_VER)\ntypedef double max_align_t;\n#elif defined(__APPLE__)\ntypedef long double max_align_t;\n#else\n// Define 'max_align_t' to match the GCC definition.\ntypedef struct {\n  long long __clang_max_align_nonce1\n      __attribute__((__aligned__(__alignof__(long long))));\n  long double __clang_max_align_nonce2\n      __attribute__((__aligned__(__alignof__(long double))));\n} max_align_t;\n#endif\n\n#endif\n",
    "__stddef_null.h": "/*===---- __stddef_null.h - Definition of NULL -----------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#if !defined(NULL) || !__building_module(_Builtin_stddef)\n\n/* linux/stddef.h will define NULL to 0. glibc (and other) headers then define\n * __need_NULL and rely on stddef.h to redefine NULL to the correct value again.\n * Modules don't support redefining macros like that, but support that pattern\n * in the non-modules case.\n */\n#undef NULL\n\n#ifdef __cplusplus\n#if !defined(__MINGW32__) && !defined(_MSC_VER)\n#define NULL __null\n#else\n#define NULL 0\n#endif\n#else\n#define NULL ((void*)0)\n#endif\n\n#endif\n",
    "__stddef_nullptr_t.h": "/*===---- __stddef_nullptr_t.h - Definition of nullptr_t -------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(_NULLPTR_T) ||                                                    \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define _NULLPTR_T\n\n#ifdef __cplusplus\n#if defined(_MSC_EXTENSIONS) && defined(_NATIVE_NULLPTR_SUPPORTED)\nnamespace std {\ntypedef decltype(nullptr) nullptr_t;\n}\nusing ::std::nullptr_t;\n#endif\n#elif defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\ntypedef typeof(nullptr) nullptr_t;\n#endif\n\n#endif\n",
    "__stddef_offsetof.h": "/*===---- __stddef_offsetof.h - Definition of offsetof ---------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(offsetof) ||                                                      \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define offsetof(t, d) __builtin_offsetof(t, d)\n#endif\n",
    "__stddef_ptrdiff_t.h": "/*===---- __stddef_ptrdiff_t.h - Definition of ptrdiff_t -------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(_PTRDIFF_T) ||                                                    \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define _PTRDIFF_T\n\ntypedef __PTRDIFF_TYPE__ ptrdiff_t;\n\n#endif\n",
    "__stddef_rsize_t.h": "/*===---- __stddef_rsize_t.h - Definition of rsize_t -----------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(_RSIZE_T) ||                                                      \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define _RSIZE_T\n\ntypedef __SIZE_TYPE__ rsize_t;\n\n#endif\n",
    "__stddef_size_t.h": "/*===---- __stddef_size_t.h - Definition of size_t -------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(_SIZE_T) ||                                                       \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define _SIZE_T\n\ntypedef __SIZE_TYPE__ size_t;\n\n#endif\n",
    "__stddef_unreachable.h": "/*===---- __stddef_unreachable.h - Definition of unreachable ---------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __cplusplus\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(unreachable) ||                                                   \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define unreachable() __builtin_unreachable()\n#endif\n\n#endif\n",
    "__stddef_wchar_t.h": "/*===---- __stddef_wchar.h - Definition of wchar_t -------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#if !defined(__cplusplus) || (defined(_MSC_VER) && !_NATIVE_WCHAR_T_DEFINED)\n\n/*\n * When -fbuiltin-headers-in-system-modules is set this is a non-modular header\n * and needs to behave as if it was textual.\n */\n#if !defined(_WCHAR_T) ||                                                      \\\n    (__has_feature(modules) && !__building_module(_Builtin_stddef))\n#define _WCHAR_T\n\n#ifdef _MSC_EXTENSIONS\n#define _WCHAR_T_DEFINED\n#endif\n\ntypedef __WCHAR_TYPE__ wchar_t;\n\n#endif\n\n#endif\n",
    "__stddef_wint_t.h": "/*===---- __stddef_wint.h - Definition of wint_t ---------------------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef _WINT_T\n#define _WINT_T\n\ntypedef __WINT_TYPE__ wint_t;\n\n#endif\n",
    "stdint.h": "/*===---- stdint.h - Standard header for sized integer types --------------===*\\\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n\\*===----------------------------------------------------------------------===*/\n\n#ifndef __CLANG_STDINT_H\n// AIX system headers need stdint.h to be re-enterable while _STD_TYPES_T\n// is defined until an inclusion of it without _STD_TYPES_T occurs, in which\n// case the header guard macro is defined.\n#if !defined(_AIX) || !defined(_STD_TYPES_T) || !defined(__STDC_HOSTED__)\n#define __CLANG_STDINT_H\n#endif\n\n#if defined(__MVS__) && __has_include_next(<stdint.h>)\n#include_next <stdint.h>\n#else\n\n/* If we're hosted, fall back to the system's stdint.h, which might have\n * additional definitions.\n */\n#if __STDC_HOSTED__ && __has_include_next(<stdint.h>)\n\n// C99 7.18.3 Limits of other integer types\n//\n//  Footnote 219, 220: C++ implementations should define these macros only when\n//  __STDC_LIMIT_MACROS is defined before <stdint.h> is included.\n//\n//  Footnote 222: C++ implementations should define these macros only when\n//  __STDC_CONSTANT_MACROS is defined before <stdint.h> is included.\n//\n// C++11 [cstdint.syn]p2:\n//\n//  The macros defined by <cstdint> are provided unconditionally. In particular,\n//  the symbols __STDC_LIMIT_MACROS and __STDC_CONSTANT_MACROS (mentioned in\n//  footnotes 219, 220, and 222 in the C standard) play no role in C++.\n//\n// C11 removed the problematic footnotes.\n//\n// Work around this inconsistency by always defining those macros in C++ mode,\n// so that a C library implementation which follows the C99 standard can be\n// used in C++.\n# ifdef __cplusplus\n#  if !defined(__STDC_LIMIT_MACROS)\n#   define __STDC_LIMIT_MACROS\n#   define __STDC_LIMIT_MACROS_DEFINED_BY_CLANG\n#  endif\n#  if !defined(__STDC_CONSTANT_MACROS)\n#   define __STDC_CONSTANT_MACROS\n#   define __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG\n#  endif\n# endif\n\n# include_next <stdint.h>\n\n# ifdef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG\n#  undef __STDC_LIMIT_MACROS\n#  undef __STDC_LIMIT_MACROS_DEFINED_BY_CLANG\n# endif\n# ifdef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG\n#  undef __STDC_CONSTANT_MACROS\n#  undef __STDC_CONSTANT_MACROS_DEFINED_BY_CLANG\n# endif\n\n#else\n\n/* C99 7.18.1.1 Exact-width integer types.\n * C99 7.18.1.2 Minimum-width integer types.\n * C99 7.18.1.3 Fastest minimum-width integer types.\n *\n * The standard requires that exact-width type be defined for 8-, 16-, 32-, and\n * 64-bit types if they are implemented. Other exact width types are optional.\n * This implementation defines an exact-width types for every integer width\n * that is represented in the standard integer types.\n *\n * The standard also requires minimum-width types be defined for 8-, 16-, 32-,\n * and 64-bit widths regardless of whether there are corresponding exact-width\n * types.\n *\n * To accommodate targets that are missing types that are exactly 8, 16, 32, or\n * 64 bits wide, this implementation takes an approach of cascading\n * redefinitions, redefining __int_leastN_t to successively smaller exact-width\n * types. It is therefore important that the types are defined in order of\n * descending widths.\n *\n * We currently assume that the minimum-width types and the fastest\n * minimum-width types are the same. This is allowed by the standard, but is\n * suboptimal.\n *\n * In violation of the standard, some targets do not implement a type that is\n * wide enough to represent all of the required widths (8-, 16-, 32-, 64-bit).\n * To accommodate these targets, a required minimum-width type is only\n * defined if there exists an exact-width type of equal or greater width.\n */\n\n#ifdef __INT64_TYPE__\n# ifndef __int8_t_defined /* glibc sys/types.h also defines int64_t*/\ntypedef __INT64_TYPE__ int64_t;\n# endif /* __int8_t_defined */\ntypedef __UINT64_TYPE__ uint64_t;\n# undef __int_least64_t\n# define __int_least64_t int64_t\n# undef __uint_least64_t\n# define __uint_least64_t uint64_t\n# undef __int_least32_t\n# define __int_least32_t int64_t\n# undef __uint_least32_t\n# define __uint_least32_t uint64_t\n# undef __int_least16_t\n# define __int_least16_t int64_t\n# undef __uint_least16_t\n# define __uint_least16_t uint64_t\n# undef __int_least8_t\n# define __int_least8_t int64_t\n# undef __uint_least8_t\n# define __uint_least8_t uint64_t\n#endif /* __INT64_TYPE__ */\n\n#ifdef __int_least64_t\ntypedef __int_least64_t int_least64_t;\ntypedef __uint_least64_t uint_least64_t;\ntypedef __int_least64_t int_fast64_t;\ntypedef __uint_least64_t uint_fast64_t;\n#endif /* __int_least64_t */\n\n#ifdef __INT56_TYPE__\ntypedef __INT56_TYPE__ int56_t;\ntypedef __UINT56_TYPE__ uint56_t;\ntypedef int56_t int_least56_t;\ntypedef uint56_t uint_least56_t;\ntypedef int56_t int_fast56_t;\ntypedef uint56_t uint_fast56_t;\n# undef __int_least32_t\n# define __int_least32_t int56_t\n# undef __uint_least32_t\n# define __uint_least32_t uint56_t\n# undef __int_least16_t\n# define __int_least16_t int56_t\n# undef __uint_least16_t\n# define __uint_least16_t uint56_t\n# undef __int_least8_t\n# define __int_least8_t int56_t\n# undef __uint_least8_t\n# define __uint_least8_t uint56_t\n#endif /* __INT56_TYPE__ */\n\n\n#ifdef __INT48_TYPE__\ntypedef __INT48_TYPE__ int48_t;\ntypedef __UINT48_TYPE__ uint48_t;\ntypedef int48_t int_least48_t;\ntypedef uint48_t uint_least48_t;\ntypedef int48_t int_fast48_t;\ntypedef uint48_t uint_fast48_t;\n# undef __int_least32_t\n# define __int_least32_t int48_t\n# undef __uint_least32_t\n# define __uint_least32_t uint48_t\n# undef __int_least16_t\n# define __int_least16_t int48_t\n# undef __uint_least16_t\n# define __uint_least16_t uint48_t\n# undef __int_least8_t\n# define __int_least8_t int48_t\n# undef __uint_least8_t\n# define __uint_least8_t uint48_t\n#endif /* __INT48_TYPE__ */\n\n\n#ifdef __INT40_TYPE__\ntypedef __INT40_TYPE__ int40_t;\ntypedef __UINT40_TYPE__ uint40_t;\ntypedef int40_t int_least40_t;\ntypedef uint40_t uint_least40_t;\ntypedef int40_t int_fast40_t;\ntypedef uint40_t uint_fast40_t;\n# undef __int_least32_t\n# define __int_least32_t int40_t\n# undef __uint_least32_t\n# define __uint_least32_t uint40_t\n# undef __int_least16_t\n# define __int_least16_t int40_t\n# undef __uint_least16_t\n# define __uint_least16_t uint40_t\n# undef __int_least8_t\n# define __int_least8_t int40_t\n# undef __uint_least8_t\n# define __uint_least8_t uint40_t\n#endif /* __INT40_TYPE__ */\n\n\n#ifdef __INT32_TYPE__\n\n# ifndef __int8_t_defined /* glibc sys/types.h also defines int32_t*/\ntypedef __INT32_TYPE__ int32_t;\n# endif /* __int8_t_defined */\n\n# ifndef __uint32_t_defined  /* more glibc compatibility */\n# define __uint32_t_defined\ntypedef __UINT32_TYPE__ uint32_t;\n# endif /* __uint32_t_defined */\n\n# undef __int_least32_t\n# define __int_least32_t int32_t\n# undef __uint_least32_t\n# define __uint_least32_t uint32_t\n# undef __int_least16_t\n# define __int_least16_t int32_t\n# undef __uint_least16_t\n# define __uint_least16_t uint32_t\n# undef __int_least8_t\n# define __int_least8_t int32_t\n# undef __uint_least8_t\n# define __uint_least8_t uint32_t\n#endif /* __INT32_TYPE__ */\n\n#ifdef __int_least32_t\ntypedef __int_least32_t int_least32_t;\ntypedef __uint_least32_t uint_least32_t;\ntypedef __int_least32_t int_fast32_t;\ntypedef __uint_least32_t uint_fast32_t;\n#endif /* __int_least32_t */\n\n#ifdef __INT24_TYPE__\ntypedef __INT24_TYPE__ int24_t;\ntypedef __UINT24_TYPE__ uint24_t;\ntypedef int24_t int_least24_t;\ntypedef uint24_t uint_least24_t;\ntypedef int24_t int_fast24_t;\ntypedef uint24_t uint_fast24_t;\n# undef __int_least16_t\n# define __int_least16_t int24_t\n# undef __uint_least16_t\n# define __uint_least16_t uint24_t\n# undef __int_least8_t\n# define __int_least8_t int24_t\n# undef __uint_least8_t\n# define __uint_least8_t uint24_t\n#endif /* __INT24_TYPE__ */\n\n#ifdef __INT16_TYPE__\n#ifndef __int8_t_defined /* glibc sys/types.h also defines int16_t*/\ntypedef __INT16_TYPE__ int16_t;\n#endif /* __int8_t_defined */\ntypedef __UINT16_TYPE__ uint16_t;\n# undef __int_least16_t\n# define __int_least16_t int16_t\n# undef __uint_least16_t\n# define __uint_least16_t uint16_t\n# undef __int_least8_t\n# define __int_least8_t int16_t\n# undef __uint_least8_t\n# define __uint_least8_t uint16_t\n#endif /* __INT16_TYPE__ */\n\n#ifdef __int_least16_t\ntypedef __int_least16_t int_least16_t;\ntypedef __uint_least16_t uint_least16_t;\ntypedef __int_least16_t int_fast16_t;\ntypedef __uint_least16_t uint_fast16_t;\n#endif /* __int_least16_t */\n\n\n#ifdef __INT8_TYPE__\n#ifndef __int8_t_defined  /* glibc sys/types.h also defines int8_t*/\ntypedef __INT8_TYPE__ int8_t;\n#endif /* __int8_t_defined */\ntypedef __UINT8_TYPE__ uint8_t;\n# undef __int_least8_t\n# define __int_least8_t int8_t\n# undef __uint_least8_t\n# define __uint_least8_t uint8_t\n#endif /* __INT8_TYPE__ */\n\n#ifdef __int_least8_t\ntypedef __int_least8_t int_least8_t;\ntypedef __uint_least8_t uint_least8_t;\ntypedef __int_least8_t int_fast8_t;\ntypedef __uint_least8_t uint_fast8_t;\n#endif /* __int_least8_t */\n\n/* prevent glibc sys/types.h from defining conflicting types */\n#ifndef __int8_t_defined\n# define __int8_t_defined\n#endif /* __int8_t_defined */\n\n/* C99 7.18.1.4 Integer types capable of holding object pointers.\n */\n#define __stdint_join3(a,b,c) a ## b ## c\n\n#ifndef _INTPTR_T\n#ifndef __intptr_t_defined\ntypedef __INTPTR_TYPE__ intptr_t;\n#define __intptr_t_defined\n#define _INTPTR_T\n#endif\n#endif\n\n#ifndef _UINTPTR_T\ntypedef __UINTPTR_TYPE__ uintptr_t;\n#define _UINTPTR_T\n#endif\n\n/* C99 7.18.1.5 Greatest-width integer types.\n */\ntypedef __INTMAX_TYPE__  intmax_t;\ntypedef __UINTMAX_TYPE__ uintmax_t;\n\n/* C99 7.18.4 Macros for minimum-width integer constants.\n *\n * The standard requires that integer constant macros be defined for all the\n * minimum-width types defined above. As 8-, 16-, 32-, and 64-bit minimum-width\n * types are required, the corresponding integer constant macros are defined\n * here. This implementation also defines minimum-width types for every other\n * integer width that the target implements, so corresponding macros are\n * defined below, too.\n *\n * Note that C++ should not check __STDC_CONSTANT_MACROS here, contrary to the\n * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).\n */\n\n#ifdef __int_least64_t\n#define INT64_C(v) __INT64_C(v)\n#define UINT64_C(v) __UINT64_C(v)\n#endif /* __int_least64_t */\n\n\n#ifdef __INT56_TYPE__\n#define INT56_C(v) __INT56_C(v)\n#define UINT56_C(v) __UINT56_C(v)\n#endif /* __INT56_TYPE__ */\n\n\n#ifdef __INT48_TYPE__\n#define INT48_C(v) __INT48_C(v)\n#define UINT48_C(v) __UINT48_C(v)\n#endif /* __INT48_TYPE__ */\n\n\n#ifdef __INT40_TYPE__\n#define INT40_C(v) __INT40_C(v)\n#define UINT40_C(v) __UINT40_C(v)\n#endif /* __INT40_TYPE__ */\n\n\n#ifdef __int_least32_t\n#define INT32_C(v) __INT32_C(v)\n#define UINT32_C(v) __UINT32_C(v)\n#endif /* __int_least32_t */\n\n\n#ifdef __INT24_TYPE__\n#define INT24_C(v) __INT24_C(v)\n#define UINT24_C(v) __UINT24_C(v)\n#endif /* __INT24_TYPE__ */\n\n\n#ifdef __int_least16_t\n#define INT16_C(v) __INT16_C(v)\n#define UINT16_C(v) __UINT16_C(v)\n#endif /* __int_least16_t */\n\n\n#ifdef __int_least8_t\n#define INT8_C(v) __INT8_C(v)\n#define UINT8_C(v) __UINT8_C(v)\n#endif /* __int_least8_t */\n\n\n/* C99 7.18.2.1 Limits of exact-width integer types.\n * C99 7.18.2.2 Limits of minimum-width integer types.\n * C99 7.18.2.3 Limits of fastest minimum-width integer types.\n *\n * The presence of limit macros are completely optional in C99.  This\n * implementation defines limits for all of the types (exact- and\n * minimum-width) that it defines above, using the limits of the minimum-width\n * type for any types that do not have exact-width representations.\n *\n * As in the type definitions, this section takes an approach of\n * successive-shrinking to determine which limits to use for the standard (8,\n * 16, 32, 64) bit widths when they don't have exact representations. It is\n * therefore important that the definitions be kept in order of decending\n * widths.\n *\n * Note that C++ should not check __STDC_LIMIT_MACROS here, contrary to the\n * claims of the C standard (see C++ 18.3.1p2, [cstdint.syn]).\n */\n\n#ifdef __INT64_TYPE__\n# define INT64_MAX           INT64_C( 9223372036854775807)\n# define INT64_MIN         (-INT64_C( 9223372036854775807)-1)\n# define UINT64_MAX         UINT64_C(18446744073709551615)\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT64_WIDTH         64\n# define INT64_WIDTH          UINT64_WIDTH\n\n# define __UINT_LEAST64_WIDTH UINT64_WIDTH\n# undef __UINT_LEAST32_WIDTH\n# define __UINT_LEAST32_WIDTH UINT64_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT64_WIDTH\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX UINT64_MAX\n#endif /* __STDC_VERSION__ */\n\n# define __INT_LEAST64_MIN   INT64_MIN\n# define __INT_LEAST64_MAX   INT64_MAX\n# define __UINT_LEAST64_MAX UINT64_MAX\n# undef __INT_LEAST32_MIN\n# define __INT_LEAST32_MIN   INT64_MIN\n# undef __INT_LEAST32_MAX\n# define __INT_LEAST32_MAX   INT64_MAX\n# undef __UINT_LEAST32_MAX\n# define __UINT_LEAST32_MAX UINT64_MAX\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT64_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT64_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT64_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT64_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT64_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT64_MAX\n#endif /* __INT64_TYPE__ */\n\n#ifdef __INT_LEAST64_MIN\n# define INT_LEAST64_MIN   __INT_LEAST64_MIN\n# define INT_LEAST64_MAX   __INT_LEAST64_MAX\n# define UINT_LEAST64_MAX __UINT_LEAST64_MAX\n# define INT_FAST64_MIN    __INT_LEAST64_MIN\n# define INT_FAST64_MAX    __INT_LEAST64_MAX\n# define UINT_FAST64_MAX  __UINT_LEAST64_MAX\n\n#if defined(__STDC_VERSION__) &&  __STDC_VERSION__ >= 202311L\n# define UINT_LEAST64_WIDTH __UINT_LEAST64_WIDTH\n# define INT_LEAST64_WIDTH  UINT_LEAST64_WIDTH\n# define UINT_FAST64_WIDTH  __UINT_LEAST64_WIDTH\n# define INT_FAST64_WIDTH   UINT_FAST64_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT_LEAST64_MIN */\n\n\n#ifdef __INT56_TYPE__\n# define INT56_MAX           INT56_C(36028797018963967)\n# define INT56_MIN         (-INT56_C(36028797018963967)-1)\n# define UINT56_MAX         UINT56_C(72057594037927935)\n# define INT_LEAST56_MIN     INT56_MIN\n# define INT_LEAST56_MAX     INT56_MAX\n# define UINT_LEAST56_MAX   UINT56_MAX\n# define INT_FAST56_MIN      INT56_MIN\n# define INT_FAST56_MAX      INT56_MAX\n# define UINT_FAST56_MAX    UINT56_MAX\n\n# undef __INT_LEAST32_MIN\n# define __INT_LEAST32_MIN   INT56_MIN\n# undef __INT_LEAST32_MAX\n# define __INT_LEAST32_MAX   INT56_MAX\n# undef __UINT_LEAST32_MAX\n# define __UINT_LEAST32_MAX UINT56_MAX\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT56_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT56_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT56_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT56_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT56_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT56_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT56_WIDTH         56\n# define INT56_WIDTH          UINT56_WIDTH\n# define UINT_LEAST56_WIDTH   UINT56_WIDTH\n# define INT_LEAST56_WIDTH    UINT_LEAST56_WIDTH\n# define UINT_FAST56_WIDTH    UINT56_WIDTH\n# define INT_FAST56_WIDTH     UINT_FAST56_WIDTH\n# undef __UINT_LEAST32_WIDTH\n# define __UINT_LEAST32_WIDTH UINT56_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT56_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH  UINT56_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT56_TYPE__ */\n\n\n#ifdef __INT48_TYPE__\n# define INT48_MAX           INT48_C(140737488355327)\n# define INT48_MIN         (-INT48_C(140737488355327)-1)\n# define UINT48_MAX         UINT48_C(281474976710655)\n# define INT_LEAST48_MIN     INT48_MIN\n# define INT_LEAST48_MAX     INT48_MAX\n# define UINT_LEAST48_MAX   UINT48_MAX\n# define INT_FAST48_MIN      INT48_MIN\n# define INT_FAST48_MAX      INT48_MAX\n# define UINT_FAST48_MAX    UINT48_MAX\n\n# undef __INT_LEAST32_MIN\n# define __INT_LEAST32_MIN   INT48_MIN\n# undef __INT_LEAST32_MAX\n# define __INT_LEAST32_MAX   INT48_MAX\n# undef __UINT_LEAST32_MAX\n# define __UINT_LEAST32_MAX UINT48_MAX\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT48_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT48_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT48_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT48_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT48_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT48_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n#define UINT48_WIDTH         48\n#define INT48_WIDTH          UINT48_WIDTH\n#define UINT_LEAST48_WIDTH   UINT48_WIDTH\n#define INT_LEAST48_WIDTH    UINT_LEAST48_WIDTH\n#define UINT_FAST48_WIDTH    UINT48_WIDTH\n#define INT_FAST48_WIDTH     UINT_FAST48_WIDTH\n#undef __UINT_LEAST32_WIDTH\n#define __UINT_LEAST32_WIDTH UINT48_WIDTH\n# undef __UINT_LEAST16_WIDTH\n#define __UINT_LEAST16_WIDTH UINT48_WIDTH\n# undef __UINT_LEAST8_WIDTH\n#define __UINT_LEAST8_WIDTH  UINT48_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT48_TYPE__ */\n\n\n#ifdef __INT40_TYPE__\n# define INT40_MAX           INT40_C(549755813887)\n# define INT40_MIN         (-INT40_C(549755813887)-1)\n# define UINT40_MAX         UINT40_C(1099511627775)\n# define INT_LEAST40_MIN     INT40_MIN\n# define INT_LEAST40_MAX     INT40_MAX\n# define UINT_LEAST40_MAX   UINT40_MAX\n# define INT_FAST40_MIN      INT40_MIN\n# define INT_FAST40_MAX      INT40_MAX\n# define UINT_FAST40_MAX    UINT40_MAX\n\n# undef __INT_LEAST32_MIN\n# define __INT_LEAST32_MIN   INT40_MIN\n# undef __INT_LEAST32_MAX\n# define __INT_LEAST32_MAX   INT40_MAX\n# undef __UINT_LEAST32_MAX\n# define __UINT_LEAST32_MAX UINT40_MAX\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT40_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT40_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT40_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT40_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT40_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT40_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT40_WIDTH         40\n# define INT40_WIDTH          UINT40_WIDTH\n# define UINT_LEAST40_WIDTH   UINT40_WIDTH\n# define INT_LEAST40_WIDTH    UINT_LEAST40_WIDTH\n# define UINT_FAST40_WIDTH    UINT40_WIDTH\n# define INT_FAST40_WIDTH     UINT_FAST40_WIDTH\n# undef __UINT_LEAST32_WIDTH\n# define __UINT_LEAST32_WIDTH UINT40_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT40_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH  UINT40_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT40_TYPE__ */\n\n\n#ifdef __INT32_TYPE__\n# define INT32_MAX           INT32_C(2147483647)\n# define INT32_MIN         (-INT32_C(2147483647)-1)\n# define UINT32_MAX         UINT32_C(4294967295)\n\n# undef __INT_LEAST32_MIN\n# define __INT_LEAST32_MIN   INT32_MIN\n# undef __INT_LEAST32_MAX\n# define __INT_LEAST32_MAX   INT32_MAX\n# undef __UINT_LEAST32_MAX\n# define __UINT_LEAST32_MAX UINT32_MAX\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT32_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT32_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT32_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT32_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT32_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT32_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT32_WIDTH         32\n# define INT32_WIDTH          UINT32_WIDTH\n# undef __UINT_LEAST32_WIDTH\n# define __UINT_LEAST32_WIDTH UINT32_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT32_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH  UINT32_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT32_TYPE__ */\n\n#ifdef __INT_LEAST32_MIN\n# define INT_LEAST32_MIN   __INT_LEAST32_MIN\n# define INT_LEAST32_MAX   __INT_LEAST32_MAX\n# define UINT_LEAST32_MAX __UINT_LEAST32_MAX\n# define INT_FAST32_MIN    __INT_LEAST32_MIN\n# define INT_FAST32_MAX    __INT_LEAST32_MAX\n# define UINT_FAST32_MAX  __UINT_LEAST32_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT_LEAST32_WIDTH __UINT_LEAST32_WIDTH\n# define INT_LEAST32_WIDTH  UINT_LEAST32_WIDTH\n# define UINT_FAST32_WIDTH  __UINT_LEAST32_WIDTH\n# define INT_FAST32_WIDTH   UINT_FAST32_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT_LEAST32_MIN */\n\n\n#ifdef __INT24_TYPE__\n# define INT24_MAX           INT24_C(8388607)\n# define INT24_MIN         (-INT24_C(8388607)-1)\n# define UINT24_MAX         UINT24_C(16777215)\n# define INT_LEAST24_MIN     INT24_MIN\n# define INT_LEAST24_MAX     INT24_MAX\n# define UINT_LEAST24_MAX   UINT24_MAX\n# define INT_FAST24_MIN      INT24_MIN\n# define INT_FAST24_MAX      INT24_MAX\n# define UINT_FAST24_MAX    UINT24_MAX\n\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT24_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT24_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT24_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT24_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT24_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT24_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT24_WIDTH         24\n# define INT24_WIDTH          UINT24_WIDTH\n# define UINT_LEAST24_WIDTH   UINT24_WIDTH\n# define INT_LEAST24_WIDTH    UINT_LEAST24_WIDTH\n# define UINT_FAST24_WIDTH    UINT24_WIDTH\n# define INT_FAST24_WIDTH     UINT_FAST24_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT24_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH  UINT24_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT24_TYPE__ */\n\n\n#ifdef __INT16_TYPE__\n#define INT16_MAX            INT16_C(32767)\n#define INT16_MIN          (-INT16_C(32767)-1)\n#define UINT16_MAX          UINT16_C(65535)\n\n# undef __INT_LEAST16_MIN\n# define __INT_LEAST16_MIN   INT16_MIN\n# undef __INT_LEAST16_MAX\n# define __INT_LEAST16_MAX   INT16_MAX\n# undef __UINT_LEAST16_MAX\n# define __UINT_LEAST16_MAX UINT16_MAX\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT16_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT16_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT16_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT16_WIDTH         16\n# define INT16_WIDTH          UINT16_WIDTH\n# undef __UINT_LEAST16_WIDTH\n# define __UINT_LEAST16_WIDTH UINT16_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH  UINT16_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT16_TYPE__ */\n\n#ifdef __INT_LEAST16_MIN\n# define INT_LEAST16_MIN   __INT_LEAST16_MIN\n# define INT_LEAST16_MAX   __INT_LEAST16_MAX\n# define UINT_LEAST16_MAX __UINT_LEAST16_MAX\n# define INT_FAST16_MIN    __INT_LEAST16_MIN\n# define INT_FAST16_MAX    __INT_LEAST16_MAX\n# define UINT_FAST16_MAX  __UINT_LEAST16_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT_LEAST16_WIDTH __UINT_LEAST16_WIDTH\n# define INT_LEAST16_WIDTH  UINT_LEAST16_WIDTH\n# define UINT_FAST16_WIDTH  __UINT_LEAST16_WIDTH\n# define INT_FAST16_WIDTH   UINT_FAST16_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT_LEAST16_MIN */\n\n\n#ifdef __INT8_TYPE__\n# define INT8_MAX            INT8_C(127)\n# define INT8_MIN          (-INT8_C(127)-1)\n# define UINT8_MAX          UINT8_C(255)\n\n# undef __INT_LEAST8_MIN\n# define __INT_LEAST8_MIN    INT8_MIN\n# undef __INT_LEAST8_MAX\n# define __INT_LEAST8_MAX    INT8_MAX\n# undef __UINT_LEAST8_MAX\n# define __UINT_LEAST8_MAX  UINT8_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT8_WIDTH         8\n# define INT8_WIDTH          UINT8_WIDTH\n# undef __UINT_LEAST8_WIDTH\n# define __UINT_LEAST8_WIDTH UINT8_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT8_TYPE__ */\n\n#ifdef __INT_LEAST8_MIN\n# define INT_LEAST8_MIN   __INT_LEAST8_MIN\n# define INT_LEAST8_MAX   __INT_LEAST8_MAX\n# define UINT_LEAST8_MAX __UINT_LEAST8_MAX\n# define INT_FAST8_MIN    __INT_LEAST8_MIN\n# define INT_FAST8_MAX    __INT_LEAST8_MAX\n# define UINT_FAST8_MAX  __UINT_LEAST8_MAX\n\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n# define UINT_LEAST8_WIDTH __UINT_LEAST8_WIDTH\n# define INT_LEAST8_WIDTH  UINT_LEAST8_WIDTH\n# define UINT_FAST8_WIDTH  __UINT_LEAST8_WIDTH\n# define INT_FAST8_WIDTH   UINT_FAST8_WIDTH\n#endif /* __STDC_VERSION__ */\n#endif /* __INT_LEAST8_MIN */\n\n/* Some utility macros */\n#define  __INTN_MIN(n)  __stdint_join3( INT, n, _MIN)\n#define  __INTN_MAX(n)  __stdint_join3( INT, n, _MAX)\n#define __UINTN_MAX(n)  __stdint_join3(UINT, n, _MAX)\n#define  __INTN_C(n, v) __stdint_join3( INT, n, _C(v))\n#define __UINTN_C(n, v) __stdint_join3(UINT, n, _C(v))\n\n/* C99 7.18.2.4 Limits of integer types capable of holding object pointers. */\n/* C99 7.18.3 Limits of other integer types. */\n\n#define  INTPTR_MIN  (-__INTPTR_MAX__-1)\n#define  INTPTR_MAX    __INTPTR_MAX__\n#define UINTPTR_MAX   __UINTPTR_MAX__\n#define PTRDIFF_MIN (-__PTRDIFF_MAX__-1)\n#define PTRDIFF_MAX   __PTRDIFF_MAX__\n#define    SIZE_MAX      __SIZE_MAX__\n\n/* C23 7.22.2.4 Width of integer types capable of holding object pointers. */\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n/* NB: The C standard requires that these be the same value, but the compiler\n   exposes separate internal width macros. */\n#define INTPTR_WIDTH  __INTPTR_WIDTH__\n#define UINTPTR_WIDTH __UINTPTR_WIDTH__\n#endif\n\n/* ISO9899:2011 7.20 (C11 Annex K): Define RSIZE_MAX if __STDC_WANT_LIB_EXT1__\n * is enabled. */\n#if defined(__STDC_WANT_LIB_EXT1__) && __STDC_WANT_LIB_EXT1__ >= 1\n#define   RSIZE_MAX            (SIZE_MAX >> 1)\n#endif\n\n/* C99 7.18.2.5 Limits of greatest-width integer types. */\n#define  INTMAX_MIN (-__INTMAX_MAX__-1)\n#define  INTMAX_MAX   __INTMAX_MAX__\n#define UINTMAX_MAX  __UINTMAX_MAX__\n\n/* C23 7.22.2.5 Width of greatest-width integer types. */\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n/* NB: The C standard requires that these be the same value, but the compiler\n   exposes separate internal width macros. */\n#define INTMAX_WIDTH __INTMAX_WIDTH__\n#define UINTMAX_WIDTH __UINTMAX_WIDTH__\n#endif\n\n/* C99 7.18.3 Limits of other integer types. */\n#define SIG_ATOMIC_MIN __INTN_MIN(__SIG_ATOMIC_WIDTH__)\n#define SIG_ATOMIC_MAX __INTN_MAX(__SIG_ATOMIC_WIDTH__)\n#ifdef __WINT_UNSIGNED__\n# define WINT_MIN       __UINTN_C(__WINT_WIDTH__, 0)\n# define WINT_MAX       __UINTN_MAX(__WINT_WIDTH__)\n#else\n# define WINT_MIN       __INTN_MIN(__WINT_WIDTH__)\n# define WINT_MAX       __INTN_MAX(__WINT_WIDTH__)\n#endif\n\n#ifndef WCHAR_MAX\n# define WCHAR_MAX __WCHAR_MAX__\n#endif\n#ifndef WCHAR_MIN\n# if __WCHAR_MAX__ == __INTN_MAX(__WCHAR_WIDTH__)\n#  define WCHAR_MIN __INTN_MIN(__WCHAR_WIDTH__)\n# else\n#  define WCHAR_MIN __UINTN_C(__WCHAR_WIDTH__, 0)\n# endif\n#endif\n\n/* 7.18.4.2 Macros for greatest-width integer constants. */\n#define  INTMAX_C(v) __INTMAX_C(v)\n#define UINTMAX_C(v) __UINTMAX_C(v)\n\n/* C23 7.22.3.x Width of other integer types. */\n#if defined(__STDC_VERSION__) && __STDC_VERSION__ >= 202311L\n#define PTRDIFF_WIDTH    __PTRDIFF_WIDTH__\n#define SIG_ATOMIC_WIDTH __SIG_ATOMIC_WIDTH__\n#define SIZE_WIDTH       __SIZE_WIDTH__\n#define WCHAR_WIDTH      __WCHAR_WIDTH__\n#define WINT_WIDTH       __WINT_WIDTH__\n#endif\n\n#endif /* __STDC_HOSTED__ */\n#endif /* __MVS__ */\n#endif /* __CLANG_STDINT_H */\n",
    "stdnoreturn.h": "/*===---- stdnoreturn.h - Standard header for noreturn macro ---------------===\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n *===-----------------------------------------------------------------------===\n */\n\n#ifndef __STDNORETURN_H\n#define __STDNORETURN_H\n\n#if defined(__MVS__) && __has_include_next(<stdnoreturn.h>)\n#include_next <stdnoreturn.h>\n#else\n\n#define noreturn _Noreturn\n#define __noreturn_is_defined 1\n\n#endif /* __MVS__ */\n\n#if (defined(__STDC_VERSION__) && __STDC_VERSION__ > 201710L) &&               \\\n    !defined(_CLANG_DISABLE_CRT_DEPRECATION_WARNINGS)\n/* The noreturn macro is deprecated in C23. We do not mark it as such because\n   including the header file in C23 is also deprecated and we do not want to\n   issue a confusing diagnostic for code which includes <stdnoreturn.h>\n   followed by code that writes [[noreturn]]. The issue with such code is not\n   with the attribute, or the use of 'noreturn', but the inclusion of the\n   header. */\n/* FIXME: We should be issuing a deprecation warning here, but cannot yet due\n * to system headers which include this header file unconditionally.\n */\n#endif\n\n#endif /* __STDNORETURN_H */\n",
    "tgmath.h": "/*===---- tgmath.h - Standard header for type generic math ----------------===*\\\n *\n * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n * See https://llvm.org/LICENSE.txt for license information.\n * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n *\n\\*===----------------------------------------------------------------------===*/\n\n#ifndef __CLANG_TGMATH_H\n#define __CLANG_TGMATH_H\n\n/* C99 7.22 Type-generic math <tgmath.h>. */\n#include <math.h>\n\n/*\n * Allow additional definitions and implementation-defined values on Apple\n * platforms. This is done after #include <math.h> to avoid depcycle conflicts\n * between libcxx and darwin in C++ modules builds.\n */\n#if defined(__APPLE__) && __STDC_HOSTED__ && __has_include_next(<tgmath.h>)\n#  include_next <tgmath.h>\n#else\n\n/* C++ handles type genericity with overloading in math.h. */\n#ifndef __cplusplus\n#include <complex.h>\n\n#define _TG_ATTRSp __attribute__((__overloadable__))\n#define _TG_ATTRS __attribute__((__overloadable__, __always_inline__))\n\n// promotion\n\ntypedef void _Argument_type_is_not_arithmetic;\nstatic _Argument_type_is_not_arithmetic __tg_promote(...)\n  __attribute__((__unavailable__,__overloadable__));\nstatic double               _TG_ATTRSp __tg_promote(int);\nstatic double               _TG_ATTRSp __tg_promote(unsigned int);\nstatic double               _TG_ATTRSp __tg_promote(long);\nstatic double               _TG_ATTRSp __tg_promote(unsigned long);\nstatic double               _TG_ATTRSp __tg_promote(long long);\nstatic double               _TG_ATTRSp __tg_promote(unsigned long long);\nstatic float                _TG_ATTRSp __tg_promote(float);\nstatic double               _TG_ATTRSp __tg_promote(double);\nstatic long double          _TG_ATTRSp __tg_promote(long double);\nstatic float _Complex       _TG_ATTRSp __tg_promote(float _Complex);\nstatic double _Complex      _TG_ATTRSp __tg_promote(double _Complex);\nstatic long double _Complex _TG_ATTRSp __tg_promote(long double _Complex);\n\n#define __tg_promote1(__x)           (__typeof__(__tg_promote(__x)))\n#define __tg_promote2(__x, __y)      (__typeof__(__tg_promote(__x) + \\\n                                                 __tg_promote(__y)))\n#define __tg_promote3(__x, __y, __z) (__typeof__(__tg_promote(__x) + \\\n                                                 __tg_promote(__y) + \\\n                                                 __tg_promote(__z)))\n\n// acos\n\nstatic float\n    _TG_ATTRS\n    __tg_acos(float __x) {return acosf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_acos(double __x) {return acos(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_acos(long double __x) {return acosl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_acos(float _Complex __x) {return cacosf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_acos(double _Complex __x) {return cacos(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_acos(long double _Complex __x) {return cacosl(__x);}\n\n#undef acos\n#define acos(__x) __tg_acos(__tg_promote1((__x))(__x))\n\n// asin\n\nstatic float\n    _TG_ATTRS\n    __tg_asin(float __x) {return asinf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_asin(double __x) {return asin(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_asin(long double __x) {return asinl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_asin(float _Complex __x) {return casinf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_asin(double _Complex __x) {return casin(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_asin(long double _Complex __x) {return casinl(__x);}\n\n#undef asin\n#define asin(__x) __tg_asin(__tg_promote1((__x))(__x))\n\n// atan\n\nstatic float\n    _TG_ATTRS\n    __tg_atan(float __x) {return atanf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_atan(double __x) {return atan(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_atan(long double __x) {return atanl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_atan(float _Complex __x) {return catanf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_atan(double _Complex __x) {return catan(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_atan(long double _Complex __x) {return catanl(__x);}\n\n#undef atan\n#define atan(__x) __tg_atan(__tg_promote1((__x))(__x))\n\n// acosh\n\nstatic float\n    _TG_ATTRS\n    __tg_acosh(float __x) {return acoshf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_acosh(double __x) {return acosh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_acosh(long double __x) {return acoshl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_acosh(float _Complex __x) {return cacoshf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_acosh(double _Complex __x) {return cacosh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_acosh(long double _Complex __x) {return cacoshl(__x);}\n\n#undef acosh\n#define acosh(__x) __tg_acosh(__tg_promote1((__x))(__x))\n\n// asinh\n\nstatic float\n    _TG_ATTRS\n    __tg_asinh(float __x) {return asinhf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_asinh(double __x) {return asinh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_asinh(long double __x) {return asinhl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_asinh(float _Complex __x) {return casinhf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_asinh(double _Complex __x) {return casinh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_asinh(long double _Complex __x) {return casinhl(__x);}\n\n#undef asinh\n#define asinh(__x) __tg_asinh(__tg_promote1((__x))(__x))\n\n// atanh\n\nstatic float\n    _TG_ATTRS\n    __tg_atanh(float __x) {return atanhf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_atanh(double __x) {return atanh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_atanh(long double __x) {return atanhl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_atanh(float _Complex __x) {return catanhf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_atanh(double _Complex __x) {return catanh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_atanh(long double _Complex __x) {return catanhl(__x);}\n\n#undef atanh\n#define atanh(__x) __tg_atanh(__tg_promote1((__x))(__x))\n\n// cos\n\nstatic float\n    _TG_ATTRS\n    __tg_cos(float __x) {return cosf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_cos(double __x) {return cos(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_cos(long double __x) {return cosl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_cos(float _Complex __x) {return ccosf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_cos(double _Complex __x) {return ccos(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_cos(long double _Complex __x) {return ccosl(__x);}\n\n#undef cos\n#define cos(__x) __tg_cos(__tg_promote1((__x))(__x))\n\n// sin\n\nstatic float\n    _TG_ATTRS\n    __tg_sin(float __x) {return sinf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_sin(double __x) {return sin(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_sin(long double __x) {return sinl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_sin(float _Complex __x) {return csinf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_sin(double _Complex __x) {return csin(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_sin(long double _Complex __x) {return csinl(__x);}\n\n#undef sin\n#define sin(__x) __tg_sin(__tg_promote1((__x))(__x))\n\n// tan\n\nstatic float\n    _TG_ATTRS\n    __tg_tan(float __x) {return tanf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_tan(double __x) {return tan(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_tan(long double __x) {return tanl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_tan(float _Complex __x) {return ctanf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_tan(double _Complex __x) {return ctan(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_tan(long double _Complex __x) {return ctanl(__x);}\n\n#undef tan\n#define tan(__x) __tg_tan(__tg_promote1((__x))(__x))\n\n// cosh\n\nstatic float\n    _TG_ATTRS\n    __tg_cosh(float __x) {return coshf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_cosh(double __x) {return cosh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_cosh(long double __x) {return coshl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_cosh(float _Complex __x) {return ccoshf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_cosh(double _Complex __x) {return ccosh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_cosh(long double _Complex __x) {return ccoshl(__x);}\n\n#undef cosh\n#define cosh(__x) __tg_cosh(__tg_promote1((__x))(__x))\n\n// sinh\n\nstatic float\n    _TG_ATTRS\n    __tg_sinh(float __x) {return sinhf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_sinh(double __x) {return sinh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_sinh(long double __x) {return sinhl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_sinh(float _Complex __x) {return csinhf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_sinh(double _Complex __x) {return csinh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_sinh(long double _Complex __x) {return csinhl(__x);}\n\n#undef sinh\n#define sinh(__x) __tg_sinh(__tg_promote1((__x))(__x))\n\n// tanh\n\nstatic float\n    _TG_ATTRS\n    __tg_tanh(float __x) {return tanhf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_tanh(double __x) {return tanh(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_tanh(long double __x) {return tanhl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_tanh(float _Complex __x) {return ctanhf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_tanh(double _Complex __x) {return ctanh(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_tanh(long double _Complex __x) {return ctanhl(__x);}\n\n#undef tanh\n#define tanh(__x) __tg_tanh(__tg_promote1((__x))(__x))\n\n// exp\n\nstatic float\n    _TG_ATTRS\n    __tg_exp(float __x) {return expf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_exp(double __x) {return exp(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_exp(long double __x) {return expl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_exp(float _Complex __x) {return cexpf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_exp(double _Complex __x) {return cexp(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_exp(long double _Complex __x) {return cexpl(__x);}\n\n#undef exp\n#define exp(__x) __tg_exp(__tg_promote1((__x))(__x))\n\n// log\n\nstatic float\n    _TG_ATTRS\n    __tg_log(float __x) {return logf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_log(double __x) {return log(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_log(long double __x) {return logl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_log(float _Complex __x) {return clogf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_log(double _Complex __x) {return clog(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_log(long double _Complex __x) {return clogl(__x);}\n\n#undef log\n#define log(__x) __tg_log(__tg_promote1((__x))(__x))\n\n// pow\n\nstatic float\n    _TG_ATTRS\n    __tg_pow(float __x, float __y) {return powf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_pow(double __x, double __y) {return pow(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_pow(long double __x, long double __y) {return powl(__x, __y);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_pow(float _Complex __x, float _Complex __y) {return cpowf(__x, __y);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_pow(double _Complex __x, double _Complex __y) {return cpow(__x, __y);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_pow(long double _Complex __x, long double _Complex __y)\n    {return cpowl(__x, __y);}\n\n#undef pow\n#define pow(__x, __y) __tg_pow(__tg_promote2((__x), (__y))(__x), \\\n                               __tg_promote2((__x), (__y))(__y))\n\n// sqrt\n\nstatic float\n    _TG_ATTRS\n    __tg_sqrt(float __x) {return sqrtf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_sqrt(double __x) {return sqrt(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_sqrt(long double __x) {return sqrtl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_sqrt(float _Complex __x) {return csqrtf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_sqrt(double _Complex __x) {return csqrt(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_sqrt(long double _Complex __x) {return csqrtl(__x);}\n\n#undef sqrt\n#define sqrt(__x) __tg_sqrt(__tg_promote1((__x))(__x))\n\n// fabs\n\nstatic float\n    _TG_ATTRS\n    __tg_fabs(float __x) {return fabsf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fabs(double __x) {return fabs(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fabs(long double __x) {return fabsl(__x);}\n\nstatic float\n    _TG_ATTRS\n    __tg_fabs(float _Complex __x) {return cabsf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fabs(double _Complex __x) {return cabs(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fabs(long double _Complex __x) {return cabsl(__x);}\n\n#undef fabs\n#define fabs(__x) __tg_fabs(__tg_promote1((__x))(__x))\n\n// atan2\n\nstatic float\n    _TG_ATTRS\n    __tg_atan2(float __x, float __y) {return atan2f(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_atan2(double __x, double __y) {return atan2(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_atan2(long double __x, long double __y) {return atan2l(__x, __y);}\n\n#undef atan2\n#define atan2(__x, __y) __tg_atan2(__tg_promote2((__x), (__y))(__x), \\\n                                   __tg_promote2((__x), (__y))(__y))\n\n// cbrt\n\nstatic float\n    _TG_ATTRS\n    __tg_cbrt(float __x) {return cbrtf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_cbrt(double __x) {return cbrt(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_cbrt(long double __x) {return cbrtl(__x);}\n\n#undef cbrt\n#define cbrt(__x) __tg_cbrt(__tg_promote1((__x))(__x))\n\n// ceil\n\nstatic float\n    _TG_ATTRS\n    __tg_ceil(float __x) {return ceilf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_ceil(double __x) {return ceil(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_ceil(long double __x) {return ceill(__x);}\n\n#undef ceil\n#define ceil(__x) __tg_ceil(__tg_promote1((__x))(__x))\n\n// copysign\n\nstatic float\n    _TG_ATTRS\n    __tg_copysign(float __x, float __y) {return copysignf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_copysign(double __x, double __y) {return copysign(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_copysign(long double __x, long double __y) {return copysignl(__x, __y);}\n\n#undef copysign\n#define copysign(__x, __y) __tg_copysign(__tg_promote2((__x), (__y))(__x), \\\n                                         __tg_promote2((__x), (__y))(__y))\n\n// erf\n\nstatic float\n    _TG_ATTRS\n    __tg_erf(float __x) {return erff(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_erf(double __x) {return erf(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_erf(long double __x) {return erfl(__x);}\n\n#undef erf\n#define erf(__x) __tg_erf(__tg_promote1((__x))(__x))\n\n// erfc\n\nstatic float\n    _TG_ATTRS\n    __tg_erfc(float __x) {return erfcf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_erfc(double __x) {return erfc(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_erfc(long double __x) {return erfcl(__x);}\n\n#undef erfc\n#define erfc(__x) __tg_erfc(__tg_promote1((__x))(__x))\n\n// exp2\n\nstatic float\n    _TG_ATTRS\n    __tg_exp2(float __x) {return exp2f(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_exp2(double __x) {return exp2(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_exp2(long double __x) {return exp2l(__x);}\n\n#undef exp2\n#define exp2(__x) __tg_exp2(__tg_promote1((__x))(__x))\n\n// expm1\n\nstatic float\n    _TG_ATTRS\n    __tg_expm1(float __x) {return expm1f(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_expm1(double __x) {return expm1(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_expm1(long double __x) {return expm1l(__x);}\n\n#undef expm1\n#define expm1(__x) __tg_expm1(__tg_promote1((__x))(__x))\n\n// fdim\n\nstatic float\n    _TG_ATTRS\n    __tg_fdim(float __x, float __y) {return fdimf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fdim(double __x, double __y) {return fdim(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fdim(long double __x, long double __y) {return fdiml(__x, __y);}\n\n#undef fdim\n#define fdim(__x, __y) __tg_fdim(__tg_promote2((__x), (__y))(__x), \\\n                                 __tg_promote2((__x), (__y))(__y))\n\n// floor\n\nstatic float\n    _TG_ATTRS\n    __tg_floor(float __x) {return floorf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_floor(double __x) {return floor(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_floor(long double __x) {return floorl(__x);}\n\n#undef floor\n#define floor(__x) __tg_floor(__tg_promote1((__x))(__x))\n\n// fma\n\nstatic float\n    _TG_ATTRS\n    __tg_fma(float __x, float __y, float __z)\n    {return fmaf(__x, __y, __z);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fma(double __x, double __y, double __z)\n    {return fma(__x, __y, __z);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fma(long double __x,long double __y, long double __z)\n    {return fmal(__x, __y, __z);}\n\n#undef fma\n#define fma(__x, __y, __z)                                \\\n        __tg_fma(__tg_promote3((__x), (__y), (__z))(__x), \\\n                 __tg_promote3((__x), (__y), (__z))(__y), \\\n                 __tg_promote3((__x), (__y), (__z))(__z))\n\n// fmax\n\nstatic float\n    _TG_ATTRS\n    __tg_fmax(float __x, float __y) {return fmaxf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fmax(double __x, double __y) {return fmax(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fmax(long double __x, long double __y) {return fmaxl(__x, __y);}\n\n#undef fmax\n#define fmax(__x, __y) __tg_fmax(__tg_promote2((__x), (__y))(__x), \\\n                                 __tg_promote2((__x), (__y))(__y))\n\n// fmin\n\nstatic float\n    _TG_ATTRS\n    __tg_fmin(float __x, float __y) {return fminf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fmin(double __x, double __y) {return fmin(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fmin(long double __x, long double __y) {return fminl(__x, __y);}\n\n#undef fmin\n#define fmin(__x, __y) __tg_fmin(__tg_promote2((__x), (__y))(__x), \\\n                                 __tg_promote2((__x), (__y))(__y))\n\n// fmod\n\nstatic float\n    _TG_ATTRS\n    __tg_fmod(float __x, float __y) {return fmodf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_fmod(double __x, double __y) {return fmod(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_fmod(long double __x, long double __y) {return fmodl(__x, __y);}\n\n#undef fmod\n#define fmod(__x, __y) __tg_fmod(__tg_promote2((__x), (__y))(__x), \\\n                                 __tg_promote2((__x), (__y))(__y))\n\n// frexp\n\nstatic float\n    _TG_ATTRS\n    __tg_frexp(float __x, int* __y) {return frexpf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_frexp(double __x, int* __y) {return frexp(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_frexp(long double __x, int* __y) {return frexpl(__x, __y);}\n\n#undef frexp\n#define frexp(__x, __y) __tg_frexp(__tg_promote1((__x))(__x), __y)\n\n// hypot\n\nstatic float\n    _TG_ATTRS\n    __tg_hypot(float __x, float __y) {return hypotf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_hypot(double __x, double __y) {return hypot(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_hypot(long double __x, long double __y) {return hypotl(__x, __y);}\n\n#undef hypot\n#define hypot(__x, __y) __tg_hypot(__tg_promote2((__x), (__y))(__x), \\\n                                   __tg_promote2((__x), (__y))(__y))\n\n// ilogb\n\nstatic int\n    _TG_ATTRS\n    __tg_ilogb(float __x) {return ilogbf(__x);}\n\nstatic int\n    _TG_ATTRS\n    __tg_ilogb(double __x) {return ilogb(__x);}\n\nstatic int\n    _TG_ATTRS\n    __tg_ilogb(long double __x) {return ilogbl(__x);}\n\n#undef ilogb\n#define ilogb(__x) __tg_ilogb(__tg_promote1((__x))(__x))\n\n// ldexp\n\nstatic float\n    _TG_ATTRS\n    __tg_ldexp(float __x, int __y) {return ldexpf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_ldexp(double __x, int __y) {return ldexp(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_ldexp(long double __x, int __y) {return ldexpl(__x, __y);}\n\n#undef ldexp\n#define ldexp(__x, __y) __tg_ldexp(__tg_promote1((__x))(__x), __y)\n\n// lgamma\n\nstatic float\n    _TG_ATTRS\n    __tg_lgamma(float __x) {return lgammaf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_lgamma(double __x) {return lgamma(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_lgamma(long double __x) {return lgammal(__x);}\n\n#undef lgamma\n#define lgamma(__x) __tg_lgamma(__tg_promote1((__x))(__x))\n\n// llrint\n\nstatic long long\n    _TG_ATTRS\n    __tg_llrint(float __x) {return llrintf(__x);}\n\nstatic long long\n    _TG_ATTRS\n    __tg_llrint(double __x) {return llrint(__x);}\n\nstatic long long\n    _TG_ATTRS\n    __tg_llrint(long double __x) {return llrintl(__x);}\n\n#undef llrint\n#define llrint(__x) __tg_llrint(__tg_promote1((__x))(__x))\n\n// llround\n\nstatic long long\n    _TG_ATTRS\n    __tg_llround(float __x) {return llroundf(__x);}\n\nstatic long long\n    _TG_ATTRS\n    __tg_llround(double __x) {return llround(__x);}\n\nstatic long long\n    _TG_ATTRS\n    __tg_llround(long double __x) {return llroundl(__x);}\n\n#undef llround\n#define llround(__x) __tg_llround(__tg_promote1((__x))(__x))\n\n// log10\n\nstatic float\n    _TG_ATTRS\n    __tg_log10(float __x) {return log10f(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_log10(double __x) {return log10(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_log10(long double __x) {return log10l(__x);}\n\n#undef log10\n#define log10(__x) __tg_log10(__tg_promote1((__x))(__x))\n\n// log1p\n\nstatic float\n    _TG_ATTRS\n    __tg_log1p(float __x) {return log1pf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_log1p(double __x) {return log1p(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_log1p(long double __x) {return log1pl(__x);}\n\n#undef log1p\n#define log1p(__x) __tg_log1p(__tg_promote1((__x))(__x))\n\n// log2\n\nstatic float\n    _TG_ATTRS\n    __tg_log2(float __x) {return log2f(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_log2(double __x) {return log2(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_log2(long double __x) {return log2l(__x);}\n\n#undef log2\n#define log2(__x) __tg_log2(__tg_promote1((__x))(__x))\n\n// logb\n\nstatic float\n    _TG_ATTRS\n    __tg_logb(float __x) {return logbf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_logb(double __x) {return logb(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_logb(long double __x) {return logbl(__x);}\n\n#undef logb\n#define logb(__x) __tg_logb(__tg_promote1((__x))(__x))\n\n// lrint\n\nstatic long\n    _TG_ATTRS\n    __tg_lrint(float __x) {return lrintf(__x);}\n\nstatic long\n    _TG_ATTRS\n    __tg_lrint(double __x) {return lrint(__x);}\n\nstatic long\n    _TG_ATTRS\n    __tg_lrint(long double __x) {return lrintl(__x);}\n\n#undef lrint\n#define lrint(__x) __tg_lrint(__tg_promote1((__x))(__x))\n\n// lround\n\nstatic long\n    _TG_ATTRS\n    __tg_lround(float __x) {return lroundf(__x);}\n\nstatic long\n    _TG_ATTRS\n    __tg_lround(double __x) {return lround(__x);}\n\nstatic long\n    _TG_ATTRS\n    __tg_lround(long double __x) {return lroundl(__x);}\n\n#undef lround\n#define lround(__x) __tg_lround(__tg_promote1((__x))(__x))\n\n// nearbyint\n\nstatic float\n    _TG_ATTRS\n    __tg_nearbyint(float __x) {return nearbyintf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_nearbyint(double __x) {return nearbyint(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_nearbyint(long double __x) {return nearbyintl(__x);}\n\n#undef nearbyint\n#define nearbyint(__x) __tg_nearbyint(__tg_promote1((__x))(__x))\n\n// nextafter\n\nstatic float\n    _TG_ATTRS\n    __tg_nextafter(float __x, float __y) {return nextafterf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_nextafter(double __x, double __y) {return nextafter(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_nextafter(long double __x, long double __y) {return nextafterl(__x, __y);}\n\n#undef nextafter\n#define nextafter(__x, __y) __tg_nextafter(__tg_promote2((__x), (__y))(__x), \\\n                                           __tg_promote2((__x), (__y))(__y))\n\n// nexttoward\n\nstatic float\n    _TG_ATTRS\n    __tg_nexttoward(float __x, long double __y) {return nexttowardf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_nexttoward(double __x, long double __y) {return nexttoward(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_nexttoward(long double __x, long double __y) {return nexttowardl(__x, __y);}\n\n#undef nexttoward\n#define nexttoward(__x, __y) __tg_nexttoward(__tg_promote1((__x))(__x), (__y))\n\n// remainder\n\nstatic float\n    _TG_ATTRS\n    __tg_remainder(float __x, float __y) {return remainderf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_remainder(double __x, double __y) {return remainder(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_remainder(long double __x, long double __y) {return remainderl(__x, __y);}\n\n#undef remainder\n#define remainder(__x, __y) __tg_remainder(__tg_promote2((__x), (__y))(__x), \\\n                                           __tg_promote2((__x), (__y))(__y))\n\n// remquo\n\nstatic float\n    _TG_ATTRS\n    __tg_remquo(float __x, float __y, int* __z)\n    {return remquof(__x, __y, __z);}\n\nstatic double\n    _TG_ATTRS\n    __tg_remquo(double __x, double __y, int* __z)\n    {return remquo(__x, __y, __z);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_remquo(long double __x,long double __y, int* __z)\n    {return remquol(__x, __y, __z);}\n\n#undef remquo\n#define remquo(__x, __y, __z)                         \\\n        __tg_remquo(__tg_promote2((__x), (__y))(__x), \\\n                    __tg_promote2((__x), (__y))(__y), \\\n                    (__z))\n\n// rint\n\nstatic float\n    _TG_ATTRS\n    __tg_rint(float __x) {return rintf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_rint(double __x) {return rint(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_rint(long double __x) {return rintl(__x);}\n\n#undef rint\n#define rint(__x) __tg_rint(__tg_promote1((__x))(__x))\n\n// round\n\nstatic float\n    _TG_ATTRS\n    __tg_round(float __x) {return roundf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_round(double __x) {return round(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_round(long double __x) {return roundl(__x);}\n\n#undef round\n#define round(__x) __tg_round(__tg_promote1((__x))(__x))\n\n// scalbn\n\nstatic float\n    _TG_ATTRS\n    __tg_scalbn(float __x, int __y) {return scalbnf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_scalbn(double __x, int __y) {return scalbn(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_scalbn(long double __x, int __y) {return scalbnl(__x, __y);}\n\n#undef scalbn\n#define scalbn(__x, __y) __tg_scalbn(__tg_promote1((__x))(__x), __y)\n\n// scalbln\n\nstatic float\n    _TG_ATTRS\n    __tg_scalbln(float __x, long __y) {return scalblnf(__x, __y);}\n\nstatic double\n    _TG_ATTRS\n    __tg_scalbln(double __x, long __y) {return scalbln(__x, __y);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_scalbln(long double __x, long __y) {return scalblnl(__x, __y);}\n\n#undef scalbln\n#define scalbln(__x, __y) __tg_scalbln(__tg_promote1((__x))(__x), __y)\n\n// tgamma\n\nstatic float\n    _TG_ATTRS\n    __tg_tgamma(float __x) {return tgammaf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_tgamma(double __x) {return tgamma(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_tgamma(long double __x) {return tgammal(__x);}\n\n#undef tgamma\n#define tgamma(__x) __tg_tgamma(__tg_promote1((__x))(__x))\n\n// trunc\n\nstatic float\n    _TG_ATTRS\n    __tg_trunc(float __x) {return truncf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_trunc(double __x) {return trunc(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_trunc(long double __x) {return truncl(__x);}\n\n#undef trunc\n#define trunc(__x) __tg_trunc(__tg_promote1((__x))(__x))\n\n// carg\n\nstatic float\n    _TG_ATTRS\n    __tg_carg(float __x) {return atan2f(0.F, __x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_carg(double __x) {return atan2(0., __x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_carg(long double __x) {return atan2l(0.L, __x);}\n\nstatic float\n    _TG_ATTRS\n    __tg_carg(float _Complex __x) {return cargf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_carg(double _Complex __x) {return carg(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_carg(long double _Complex __x) {return cargl(__x);}\n\n#undef carg\n#define carg(__x) __tg_carg(__tg_promote1((__x))(__x))\n\n// cimag\n\nstatic float\n    _TG_ATTRS\n    __tg_cimag(float __x) {return 0;}\n\nstatic double\n    _TG_ATTRS\n    __tg_cimag(double __x) {return 0;}\n\nstatic long double\n    _TG_ATTRS\n    __tg_cimag(long double __x) {return 0;}\n\nstatic float\n    _TG_ATTRS\n    __tg_cimag(float _Complex __x) {return cimagf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_cimag(double _Complex __x) {return cimag(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_cimag(long double _Complex __x) {return cimagl(__x);}\n\n#undef cimag\n#define cimag(__x) __tg_cimag(__tg_promote1((__x))(__x))\n\n// conj\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_conj(float __x) {return __x;}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_conj(double __x) {return __x;}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_conj(long double __x) {return __x;}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_conj(float _Complex __x) {return conjf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_conj(double _Complex __x) {return conj(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_conj(long double _Complex __x) {return conjl(__x);}\n\n#undef conj\n#define conj(__x) __tg_conj(__tg_promote1((__x))(__x))\n\n// cproj\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_cproj(float __x) {return cprojf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_cproj(double __x) {return cproj(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_cproj(long double __x) {return cprojl(__x);}\n\nstatic float _Complex\n    _TG_ATTRS\n    __tg_cproj(float _Complex __x) {return cprojf(__x);}\n\nstatic double _Complex\n    _TG_ATTRS\n    __tg_cproj(double _Complex __x) {return cproj(__x);}\n\nstatic long double _Complex\n    _TG_ATTRS\n    __tg_cproj(long double _Complex __x) {return cprojl(__x);}\n\n#undef cproj\n#define cproj(__x) __tg_cproj(__tg_promote1((__x))(__x))\n\n// creal\n\nstatic float\n    _TG_ATTRS\n    __tg_creal(float __x) {return __x;}\n\nstatic double\n    _TG_ATTRS\n    __tg_creal(double __x) {return __x;}\n\nstatic long double\n    _TG_ATTRS\n    __tg_creal(long double __x) {return __x;}\n\nstatic float\n    _TG_ATTRS\n    __tg_creal(float _Complex __x) {return crealf(__x);}\n\nstatic double\n    _TG_ATTRS\n    __tg_creal(double _Complex __x) {return creal(__x);}\n\nstatic long double\n    _TG_ATTRS\n    __tg_creal(long double _Complex __x) {return creall(__x);}\n\n#undef creal\n#define creal(__x) __tg_creal(__tg_promote1((__x))(__x))\n\n#undef _TG_ATTRSp\n#undef _TG_ATTRS\n\n#endif /* __cplusplus */\n#endif /* __has_include_next */\n#endif /* __CLANG_TGMATH_H */\n",
    "unwind.h": `/*===---- unwind.h - Stack unwinding ----------------------------------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

/* See "Data Definitions for libgcc_s" in the Linux Standard Base.*/

#ifndef __CLANG_UNWIND_H
#define __CLANG_UNWIND_H

#if defined(__APPLE__) && __has_include_next(<unwind.h>)
/* Darwin (from 11.x on) provide an unwind.h. If that's available,
 * use it. libunwind wraps some of its definitions in #ifdef _GNU_SOURCE,
 * so define that around the include.*/
# ifndef _GNU_SOURCE
#  define _SHOULD_UNDEFINE_GNU_SOURCE
#  define _GNU_SOURCE
# endif
// libunwind's unwind.h reflects the current visibility.  However, Mozilla
// builds with -fvisibility=hidden and relies on gcc's unwind.h to reset the
// visibility to default and export its contents.  gcc also allows users to
// override its override by #defining HIDE_EXPORTS (but note, this only obeys
// the user's -fvisibility setting; it doesn't hide any exports on its own).  We
// imitate gcc's header here:
# ifdef HIDE_EXPORTS
#  include_next <unwind.h>
# else
#  pragma GCC visibility push(default)
#  include_next <unwind.h>
#  pragma GCC visibility pop
# endif
# ifdef _SHOULD_UNDEFINE_GNU_SOURCE
#  undef _GNU_SOURCE
#  undef _SHOULD_UNDEFINE_GNU_SOURCE
# endif
#else

#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

/* It is a bit strange for a header to play with the visibility of the
   symbols it declares, but this matches gcc's behavior and some programs
   depend on it */
#ifndef HIDE_EXPORTS
#pragma GCC visibility push(default)
#endif

typedef uintptr_t _Unwind_Word __attribute__((__mode__(__unwind_word__)));
typedef intptr_t _Unwind_Sword __attribute__((__mode__(__unwind_word__)));
typedef uintptr_t _Unwind_Ptr;
typedef uintptr_t _Unwind_Internal_Ptr;
typedef uint64_t _Unwind_Exception_Class;

typedef intptr_t _sleb128_t;
typedef uintptr_t _uleb128_t;

struct _Unwind_Context;
#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
struct _Unwind_Control_Block;
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
#define _Unwind_Exception _Unwind_Control_Block /* Alias */
#else
struct _Unwind_Exception;
typedef struct _Unwind_Exception _Unwind_Exception;
#endif
typedef enum {
  _URC_NO_REASON = 0,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_OK = 0, /* used by ARM EHABI */
#endif
  _URC_FOREIGN_EXCEPTION_CAUGHT = 1,

  _URC_FATAL_PHASE2_ERROR = 2,
  _URC_FATAL_PHASE1_ERROR = 3,
  _URC_NORMAL_STOP = 4,

  _URC_END_OF_STACK = 5,
  _URC_HANDLER_FOUND = 6,
  _URC_INSTALL_CONTEXT = 7,
  _URC_CONTINUE_UNWIND = 8,
#if defined(__arm__) && !defined(__USING_SJLJ_EXCEPTIONS__) && \\
    !defined(__ARM_DWARF_EH__) && !defined(__SEH__)
  _URC_FAILURE = 9 /* used by ARM EHABI */
#endif
} _Unwind_Reason_Code;

typedef enum {
  _UA_SEARCH_PHASE = 1,
  _UA_CLEANUP_PHASE = 2,

  _UA_HANDLER_FRAME = 4,
  _UA_FORCE_UNWIND = 8,
  _UA_END_OF_STACK = 16 /* gcc extension to C++ ABI */
} _Unwind_Action;

typedef void (*_Unwind_Exception_Cleanup_Fn)(_Unwind_Reason_Code,
                                             _Unwind_Exception *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) || \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef struct _Unwind_Control_Block _Unwind_Control_Block;
typedef uint32_t _Unwind_EHT_Header;

struct _Unwind_Control_Block {
  uint64_t exception_class;
  void (*exception_cleanup)(_Unwind_Reason_Code, _Unwind_Control_Block *);
  /* unwinder cache (private fields for the unwinder's use) */
  struct {
    uint32_t reserved1; /* forced unwind stop function, 0 if not forced */
    uint32_t reserved2; /* personality routine */
    uint32_t reserved3; /* callsite */
    uint32_t reserved4; /* forced unwind stop argument */
    uint32_t reserved5;
  } unwinder_cache;
  /* propagation barrier cache (valid after phase 1) */
  struct {
    uint32_t sp;
    uint32_t bitpattern[5];
  } barrier_cache;
  /* cleanup cache (preserved over cleanup) */
  struct {
    uint32_t bitpattern[4];
  } cleanup_cache;
  /* personality cache (for personality's benefit) */
  struct {
    uint32_t fnstart;         /* function start address */
    _Unwind_EHT_Header *ehtp; /* pointer to EHT entry header word */
    uint32_t additional;      /* additional data */
    uint32_t reserved1;
  } pr_cache;
  long long int : 0; /* force alignment of next item to 8-byte boundary */
} __attribute__((__aligned__(8)));
#else
struct _Unwind_Exception {
  _Unwind_Exception_Class exception_class;
  _Unwind_Exception_Cleanup_Fn exception_cleanup;
#if !defined (__USING_SJLJ_EXCEPTIONS__) && defined (__SEH__)
  _Unwind_Word private_[6];
#else
  _Unwind_Word private_1;
  _Unwind_Word private_2;
#endif
  /* The Itanium ABI requires that _Unwind_Exception objects are "double-word
   * aligned".  GCC has interpreted this to mean "use the maximum useful
   * alignment for the target"; so do we. */
} __attribute__((__aligned__));
#endif

typedef _Unwind_Reason_Code (*_Unwind_Stop_Fn)(int, _Unwind_Action,
                                               _Unwind_Exception_Class,
                                               _Unwind_Exception *,
                                               struct _Unwind_Context *,
                                               void *);

typedef _Unwind_Reason_Code (*_Unwind_Personality_Fn)(int, _Unwind_Action,
                                                      _Unwind_Exception_Class,
                                                      _Unwind_Exception *,
                                                      struct _Unwind_Context *);
typedef _Unwind_Personality_Fn __personality_routine;

typedef _Unwind_Reason_Code (*_Unwind_Trace_Fn)(struct _Unwind_Context *,
                                                void *);

#if defined(__arm__) && !(defined(__USING_SJLJ_EXCEPTIONS__) ||                \\
                          defined(__ARM_DWARF_EH__) || defined(__SEH__))
typedef enum {
  _UVRSC_CORE = 0,        /* integer register */
  _UVRSC_VFP = 1,         /* vfp */
  _UVRSC_WMMXD = 3,       /* Intel WMMX data register */
  _UVRSC_WMMXC = 4,       /* Intel WMMX control register */
  _UVRSC_PSEUDO = 5       /* Special purpose pseudo register */
} _Unwind_VRS_RegClass;

typedef enum {
  _UVRSD_UINT32 = 0,
  _UVRSD_VFPX = 1,
  _UVRSD_UINT64 = 3,
  _UVRSD_FLOAT = 4,
  _UVRSD_DOUBLE = 5
} _Unwind_VRS_DataRepresentation;

typedef enum {
  _UVRSR_OK = 0,
  _UVRSR_NOT_IMPLEMENTED = 1,
  _UVRSR_FAILED = 2
} _Unwind_VRS_Result;

typedef uint32_t _Unwind_State;
#define _US_VIRTUAL_UNWIND_FRAME  ((_Unwind_State)0)
#define _US_UNWIND_FRAME_STARTING ((_Unwind_State)1)
#define _US_UNWIND_FRAME_RESUME   ((_Unwind_State)2)
#define _US_ACTION_MASK           ((_Unwind_State)3)
#define _US_FORCE_UNWIND          ((_Unwind_State)8)

_Unwind_VRS_Result _Unwind_VRS_Get(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

_Unwind_VRS_Result _Unwind_VRS_Set(struct _Unwind_Context *__context,
  _Unwind_VRS_RegClass __regclass,
  uint32_t __regno,
  _Unwind_VRS_DataRepresentation __representation,
  void *__valuep);

static __inline__
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *__context, int __index) {
  _Unwind_Word __value;
  _Unwind_VRS_Get(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
  return __value;
}

static __inline__
void _Unwind_SetGR(struct _Unwind_Context *__context, int __index,
                   _Unwind_Word __value) {
  _Unwind_VRS_Set(__context, _UVRSC_CORE, __index, _UVRSD_UINT32, &__value);
}

static __inline__
_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *__context) {
  _Unwind_Word __ip = _Unwind_GetGR(__context, 15);
  return __ip & ~(_Unwind_Word)(0x1); /* Remove thumb mode bit. */
}

static __inline__
void _Unwind_SetIP(struct _Unwind_Context *__context, _Unwind_Word __value) {
  _Unwind_Word __thumb_mode_bit = _Unwind_GetGR(__context, 15) & 0x1;
  _Unwind_SetGR(__context, 15, __value | __thumb_mode_bit);
}
#else
_Unwind_Word _Unwind_GetGR(struct _Unwind_Context *, int);
void _Unwind_SetGR(struct _Unwind_Context *, int, _Unwind_Word);

_Unwind_Word _Unwind_GetIP(struct _Unwind_Context *);
void _Unwind_SetIP(struct _Unwind_Context *, _Unwind_Word);
#endif


_Unwind_Word _Unwind_GetIPInfo(struct _Unwind_Context *, int *);

_Unwind_Word _Unwind_GetCFA(struct _Unwind_Context *);

_Unwind_Word _Unwind_GetBSP(struct _Unwind_Context *);

void *_Unwind_GetLanguageSpecificData(struct _Unwind_Context *);

_Unwind_Ptr _Unwind_GetRegionStart(struct _Unwind_Context *);

/* DWARF EH functions; currently not available on Darwin/ARM */
#if !defined(__APPLE__) || !defined(__arm__)
_Unwind_Reason_Code _Unwind_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_ForcedUnwind(_Unwind_Exception *, _Unwind_Stop_Fn,
                                         void *);
void _Unwind_DeleteException(_Unwind_Exception *);
void _Unwind_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_Resume_or_Rethrow(_Unwind_Exception *);

#endif

_Unwind_Reason_Code _Unwind_Backtrace(_Unwind_Trace_Fn, void *);

/* setjmp(3)/longjmp(3) stuff */
typedef struct SjLj_Function_Context *_Unwind_FunctionContext_t;

void _Unwind_SjLj_Register(_Unwind_FunctionContext_t);
void _Unwind_SjLj_Unregister(_Unwind_FunctionContext_t);
_Unwind_Reason_Code _Unwind_SjLj_RaiseException(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_ForcedUnwind(_Unwind_Exception *,
                                              _Unwind_Stop_Fn, void *);
void _Unwind_SjLj_Resume(_Unwind_Exception *);
_Unwind_Reason_Code _Unwind_SjLj_Resume_or_Rethrow(_Unwind_Exception *);

void *_Unwind_FindEnclosingFunction(void *);

#ifdef __APPLE__

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *)
    __attribute__((__unavailable__));

/* Darwin-specific functions */
void __register_frame(const void *);
void __deregister_frame(const void *);

struct dwarf_eh_bases {
  uintptr_t tbase;
  uintptr_t dbase;
  uintptr_t func;
};
void *_Unwind_Find_FDE(const void *, struct dwarf_eh_bases *);

void __register_frame_info_bases(const void *, void *, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info(const void *, void *) __attribute__((__unavailable__));
void __register_frame_info_table_bases(const void *, void*, void *, void *)
  __attribute__((__unavailable__));
void __register_frame_info_table(const void *, void *)
  __attribute__((__unavailable__));
void __register_frame_table(const void *) __attribute__((__unavailable__));
void __deregister_frame_info(const void *) __attribute__((__unavailable__));
void __deregister_frame_info_bases(const void *)__attribute__((__unavailable__));

#else

_Unwind_Ptr _Unwind_GetDataRelBase(struct _Unwind_Context *);
_Unwind_Ptr _Unwind_GetTextRelBase(struct _Unwind_Context *);

#endif


#ifndef HIDE_EXPORTS
#pragma GCC visibility pop
#endif

#ifdef __cplusplus
}
#endif

#endif

#endif /* __CLANG_UNWIND_H */
`,
    "varargs.h": '/*===---- varargs.h - Variable argument handling -------------------------------------===\n*\n* Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n* See https://llvm.org/LICENSE.txt for license information.\n* SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n*\n*===-----------------------------------------------------------------------===\n*/\n#ifndef __VARARGS_H\n#define __VARARGS_H\n#if defined(__MVS__) && __has_include_next(<varargs.h>)\n#include_next <varargs.h>\n#else\n#error "Please use <stdarg.h> instead of <varargs.h>"\n#endif /* __MVS__ */\n#endif\n'
  });

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-resource-headers.js
  var CLANG_RESOURCE_HEADER_PROVENANCE = Object.freeze({
    name: "clang",
    version: "22.1.8",
    revision: "ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"
  });
  var CLANG_RESOURCE_HEADER_DIRECTORY = "/lib/clang/22";
  function installClangResourceHeaders(fs, provenance, resourceDir) {
    if (provenance?.name !== CLANG_RESOURCE_HEADER_PROVENANCE.name || provenance.version !== CLANG_RESOURCE_HEADER_PROVENANCE.version || provenance.revision !== CLANG_RESOURCE_HEADER_PROVENANCE.revision || resourceDir !== CLANG_RESOURCE_HEADER_DIRECTORY)
      return false;
    const decoder3 = new TextDecoder("utf-8", { fatal: true });
    const missing = [];
    for (const [name, contents] of Object.entries(CLANG_RESOURCE_HEADERS)) {
      const path = `${resourceDir}/include/${name}`;
      try {
        const existing = fs.readFile(path);
        if (existing !== null) {
          if (decoder3.decode(existing) !== contents) {
            throw new Error(`Clang ${provenance.version} resource header differs from its pinned source: ${name}`);
          }
        } else {
          missing.push([path, contents]);
        }
      } catch (error) {
        throw new Error(`Unable to inspect Clang ${provenance.version} resource header ${name}: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
      }
    }
    if (missing.length) {
      try {
        fs.mkdirTree(`${resourceDir}/include`);
      } catch (error) {
        throw new Error(`Unable to prepare Clang ${provenance.version} resource header directory: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
      }
    }
    const encoder3 = new TextEncoder();
    for (const [path, contents] of missing) {
      try {
        fs.writeFile(path, encoder3.encode(contents));
      } catch (error) {
        throw new Error(`Unable to install Clang ${provenance.version} resource header ${path.slice(path.lastIndexOf("/") + 1)}: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
      }
    }
    return true;
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-simd-headers.generated.js
  var CLANG_SIMD_HEADER_PROVENANCE = Object.freeze({
    "name": "emscripten",
    "version": "6.0.0",
    "revision": "afa15e0c56d1292e073c2c91bafc1d5e0cdf0dd3"
  });
  var CLANG_SIMD_WASM_HEADER_PROVENANCE = Object.freeze({
    "name": "clang",
    "version": "22.1.8",
    "revision": "ca7933e47d3a3451d81e72ac174dcb5aa28b59d1"
  });
  var CLANG_SIMD_DEFINES = Object.freeze([
    "-D__SSE__=1",
    "-D__SSE2__=1",
    "-D__SSE3__=1",
    "-D__SSSE3__=1",
    "-D__SSE4_1__=1",
    "-D__SSE4_2__=1",
    "-D__AVX__=1",
    "-D__AVX2__=1"
  ]);
  var CLANG_SIMD_HEADERS = Object.freeze({
    "immintrin.h": "/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n#ifndef __emscripten_immintrin_h__\n#define __emscripten_immintrin_h__\n\n#ifdef __SSE__\n#include <xmmintrin.h>\n#endif\n\n#ifdef __SSE2__\n#include <emmintrin.h>\n#endif\n\n#ifdef __SSE3__\n#include <pmmintrin.h>\n#endif\n\n#ifdef __SSSE3__\n#include <tmmintrin.h>\n#endif\n\n#ifdef __SSE4_1__\n#include <smmintrin.h>\n#endif\n\n#ifdef __SSE4_2__\n#include <nmmintrin.h>\n#endif\n\n#ifdef __AVX__\n#include <avxintrin.h>\n#endif\n\n#ifdef __AVX2__\n#include <avx2intrin.h>\n#endif\n\n#endif /* __emscripten_immintrin_h__ */\n",
    "xmmintrin.h": `/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_xmmintrin_h__
#define __emscripten_xmmintrin_h__

#include <wasm_simd128.h>

#include <limits.h>
#include <math.h>
#include <string.h>

#ifndef __SSE__
#error "SSE instruction set not enabled"
#endif

#ifdef WASM_SIMD_COMPAT_SLOW
#define DIAGNOSE_SLOW diagnose_if(1, "Instruction emulated via slow path.", "warning")
#else
#define DIAGNOSE_SLOW
#endif

// Emscripten SIMD support doesn't support MMX/float32x2/__m64.
// However, we support loading and storing 2-vectors, so
// recognize the type at least.
typedef float __m64 __attribute__((__vector_size__(8), __aligned__(8)));
typedef __f32x4 __m128;
typedef v128_t __m128i;

#define __f32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)(__builtin_shufflevector((__f32x4)(__a), (__f32x4)(__b), __c0,   \\
                                    __c1, __c2, __c3)))

// This is defined as a macro because __builtin_shufflevector requires its
// mask argument to be a compile-time constant.
#define _mm_shuffle_ps(__a, __b, __mask) __extension__ ({ \\
  ((__m128)__f32x4_shuffle(__a, __b, \\
                           (((__mask) >> 0) & 0x3) + 0, \\
                           (((__mask) >> 2) & 0x3) + 0, \\
                           (((__mask) >> 4) & 0x3) + 4, \\
                           (((__mask) >> 6) & 0x3) + 4)); })

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__w, __x, __y, __z);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setr_ps(float __z, float __y, float __x, float __w)
{
  return (__m128)wasm_f32x4_make(__z, __y, __x, __w);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ss(float __w)
{
  return (__m128)wasm_f32x4_make(__w, 0, 0, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_set_ps1(float __w)
{
  return (__m128)wasm_f32x4_splat(__w);
}

#define _mm_set1_ps _mm_set_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_setzero_ps(void)
{
  return (__m128)wasm_f32x4_const(0.f, 0.f, 0.f, 0.f);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps(const float *__p)
{
  return *(__m128*)__p;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadl_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_loadh_pi(__m128 __a, const void /*__m64*/ *__p)
{
  return (__m128)wasm_v128_load64_lane(__p, (v128_t)__a, 1);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadr_ps(const float *__p)
{
  __m128 __v = _mm_load_ps(__p);
  return (__m128)__f32x4_shuffle(__v, __v, 3, 2, 1, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_loadu_ps(const float *__p)
{
  return (__m128)wasm_v128_load(__p);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_load_ps1(const float *__p)
{
  return (__m128)wasm_v32x4_load_splat(__p);
}
#define _mm_load1_ps _mm_load_ps1

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_load_ss(const float *__p)
{
  return (__m128)wasm_v128_load32_zero(__p);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storel_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_storeh_pi(__m64 *__p, __m128 __a)
{
  wasm_v128_store64_lane((void*)__p, (v128_t)__a, 1);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps(float *__p, __m128 __a)
{
  *(__m128 *)__p = __a;
}
// No NTA cache hint available.
#define _mm_stream_ps _mm_store_ps

#define _MM_HINT_T0 3
#define _MM_HINT_T1 2
#define _MM_HINT_T2 1
#define _MM_HINT_NTA 0
// No prefetch available, dummy it out.
static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_prefetch(const void *__p, int __i)
{
  ((void)__p);
  ((void)__i);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_sfence(void)
{
  // Wasm/SharedArrayBuffer memory model is sequentially consistent.
  // Perhaps a future version of the spec can provide a related fence.
  __sync_synchronize();
}

#define _MM_SHUFFLE(w, z, y, x) (((w) << 6) | ((z) << 4) | ((y) << 2) | (x))

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storer_ps(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 1, 2, 3)));
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ps1(float *__p, __m128 __a)
{
  _mm_store_ps(__p, _mm_shuffle_ps(__a, __a, _MM_SHUFFLE(0, 0, 0, 0)));
}
#define _mm_store1_ps _mm_store_ps1

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_store_ss(float *__p, __m128 __a)
{
  wasm_v128_store32_lane((void*)__p, (v128_t)__a, 0);
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_storeu_ps(float *__p, __m128 __a)
{
  struct __unaligned {
    __m128 __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __unaligned *)__p)->__v = __a;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_movemask_ps(__m128 __a)
{
  return (int)wasm_i32x4_bitmask((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_move_ss(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 4, 1, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_add((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_add_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_add_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_sub((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sub_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_sub_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_mul((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_mul_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_mul_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_div((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_div_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_div_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_lt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_min_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_min_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ps(__m128 __a, __m128 __b)
{
//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs
  return (__m128)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f32x4_gt((v128_t)__a, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_max_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_max_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ps(__m128 __a)
{
    return (__m128)wasm_f32x4_div((v128_t)_mm_set1_ps(1.0f), (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_rcp_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rcp_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_sqrt((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_sqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_sqrt_ps(__a));
}

#define _mm_rsqrt_ps(__a) _mm_rcp_ps(_mm_sqrt_ps((__a)))

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_rsqrt_ss(__m128 __a)
{
  return _mm_move_ss(__a, _mm_rsqrt_ps(__a));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpackhi_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 2, 6, 3, 7);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_unpacklo_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 4, 1, 5);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movehl_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 6, 7, 2, 3);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_movelh_ps(__m128 __a, __m128 __b)
{
  return (__m128)__f32x4_shuffle(__a, __b, 0, 1, 4, 5);
}

#define _MM_TRANSPOSE4_PS(row0, row1, row2, row3) \\
  do { \\
    __m128 __row0 = (row0); \\
    __m128 __row1 = (row1); \\
    __m128 __row2 = (row2); \\
    __m128 __row3 = (row3); \\
    __m128 __tmp0 = _mm_unpacklo_ps(__row0, __row1); \\
    __m128 __tmp1 = _mm_unpackhi_ps(__row0, __row1); \\
    __m128 __tmp2 = _mm_unpacklo_ps(__row2, __row3); \\
    __m128 __tmp3 = _mm_unpackhi_ps(__row2, __row3); \\
    (row0) = _mm_movelh_ps(__tmp0, __tmp2); \\
    (row1) = _mm_movehl_ps(__tmp2, __tmp0); \\
    (row2) = _mm_movelh_ps(__tmp1, __tmp3); \\
    (row3) = _mm_movehl_ps(__tmp3, __tmp1); \\
  } while (0)

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_lt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmplt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_le((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmple_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_eq((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpeq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ge((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_gt((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpgt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and(wasm_f32x4_eq((v128_t)__a, (v128_t)__a),
                               wasm_f32x4_eq((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or(wasm_f32x4_ne((v128_t)__a, (v128_t)__a),
                              wasm_f32x4_ne((v128_t)__b, (v128_t)__b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cmpunord_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpunord_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_and_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_and((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_andnot_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_andnot((v128_t)__b, (v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_or_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_or((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_xor_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_xor((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_f32x4_ne((v128_t)__a, (v128_t)__b);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpneq_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpneq_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnge_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnge_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmpgt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpngt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpngt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmple_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnle_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnle_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ps(__m128 __a, __m128 __b)
{
  return (__m128)wasm_v128_not((v128_t)_mm_cmplt_ps(__a, __b));
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_cmpnlt_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_cmpnlt_ps(__a, __b));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_comineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomieq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) == wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomige_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) >= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomigt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) > wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomile_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) <= wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomilt_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) < wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_ucomineq_ss(__m128 __a, __m128 __b)
{
  return wasm_f32x4_extract_lane((v128_t)__a, 0) != wasm_f32x4_extract_lane((v128_t)__b, 0);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi32_ss(__m128 __a, int __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}
#define _mm_cvt_si2ss _mm_cvtsi32_ss

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvtss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return lrint(e);
  else
    return (int)0x80000000;
}
#define _mm_cvt_ss2si _mm_cvtss_si32

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW)) _mm_cvttss_si32(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabsf(e) < 2.f))
    return (int)e;
  else
    return (int)0x80000000;
}
#define _mm_cvtt_ss2si _mm_cvttss_si32

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtsi64_ss(__m128 __a, long long __b)
{
  __f32x4 __v = (__f32x4)__a;
  __v[0] = (float)__b;
  return (__m128)__v;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvtss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return x;
  else
    return 0x8000000000000000LL;
}

static __inline__ long long __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_cvttss_si64(__m128 __a)
{
  float e = ((__f32x4)__a)[0];
  long long x = llrintf(e);
  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabsf(e) < 2.f))
    return (long long)e;
  else
    return 0x8000000000000000LL;
}

static __inline__ float __attribute__((__always_inline__, __nodebug__))
_mm_cvtss_f32(__m128 __a)
{
  return (float)((__f32x4)__a)[0];
}

#define _mm_malloc(__size, __align) memalign((__align), (__size))
#define _mm_free free

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined()
{
  __m128 val;
  return val;
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_undefined_ps()
{
  __m128 val;
  return val;
}

#define _MM_EXCEPT_MASK       0x003f
#define _MM_EXCEPT_INVALID    0x0001
#define _MM_EXCEPT_DENORM     0x0002
#define _MM_EXCEPT_DIV_ZERO   0x0004
#define _MM_EXCEPT_OVERFLOW   0x0008
#define _MM_EXCEPT_UNDERFLOW  0x0010
#define _MM_EXCEPT_INEXACT    0x0020

#define _MM_MASK_MASK         0x1f80
#define _MM_MASK_INVALID      0x0080
#define _MM_MASK_DENORM       0x0100
#define _MM_MASK_DIV_ZERO     0x0200
#define _MM_MASK_OVERFLOW     0x0400
#define _MM_MASK_UNDERFLOW    0x0800
#define _MM_MASK_INEXACT      0x1000

#define _MM_ROUND_MASK        0x6000
#define _MM_ROUND_NEAREST     0x0000
#define _MM_ROUND_DOWN        0x2000
#define _MM_ROUND_UP          0x4000
#define _MM_ROUND_TOWARD_ZERO 0x6000

#define _MM_FLUSH_ZERO_MASK   0x8000
#define _MM_FLUSH_ZERO_ON     0x8000
#define _MM_FLUSH_ZERO_OFF    0x0000

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_getcsr()
{
  return _MM_MASK_INEXACT | _MM_MASK_DENORM | _MM_MASK_DIV_ZERO | _MM_MASK_OVERFLOW | _MM_MASK_UNDERFLOW | _MM_MASK_INVALID
    | _MM_ROUND_NEAREST | _MM_FLUSH_ZERO_OFF;
}

#define _MM_GET_EXCEPTION_STATE() (_mm_getcsr() & _MM_EXCEPT_MASK)
#define _MM_GET_EXCEPTION_MASK() (_mm_getcsr() & _MM_MASK_MASK)
#define _MM_GET_ROUNDING_MODE() (_mm_getcsr() & _MM_ROUND_MASK)
#define _MM_GET_FLUSH_ZERO_MODE() (_mm_getcsr() & _MM_FLUSH_ZERO_MASK)

// Unavailable functions:
// void _MM_SET_EXCEPTION_STATE(unsigned int __a);
// void _MM_SET_EXCEPTION_MASK(unsigned int __a);
// void _MM_GET_ROUNDING_MODE(unsigned int __a);
// void _MM_GET_FLUSH_ZERO_MODE(unsigned int __a);

#endif /* __emscripten_xmmintrin_h__ */
`,
    "emmintrin.h": '/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n#ifndef __emscripten_emmintrin_h__\n#define __emscripten_emmintrin_h__\n\n#ifndef __SSE2__\n#error "SSE2 instruction set not enabled"\n#endif\n\n#include <xmmintrin.h>\n\n// Alias different (functionally) equivalent intrinsics.\n#define _mm_set_epi64x _mm_set_epi64\n#define _mm_cvtsd_si64x _mm_cvtsd_si64\n#define _mm_cvtsi128_si64x _mm_cvtsi128_si64\n#define _mm_cvtsi64x_sd _mm_cvtsi64_sd\n#define _mm_cvtsi64x_si128 _mm_cvtsi64_si128\n#define _mm_cvttsd_si64x _mm_cvttsd_si64\n#define _mm_store_pd1 _mm_store1_pd\n\ntypedef __f64x2 __m128d;\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_move_sd(__m128d __a, __m128d __b)\n{\n  return (__m128d){ __b[0], __a[1] };\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_add_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_add((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_add_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_add_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_sub_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_sub((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_sub_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_sub_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_mul_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_mul((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_mul_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_mul_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_div_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_div((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_div_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_div_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_sqrt_pd(__m128d __a)\n{\n  return (__m128d)wasm_f64x2_sqrt((v128_t)__a);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_sqrt_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_sqrt_pd(__b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_min_pd(__m128d __a, __m128d __b)\n{\n//  return (__m128d)wasm_f32x4_pmin((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs\n  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_lt((v128_t)__a, (v128_t)__b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_min_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_min_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_max_pd(__m128d __a, __m128d __b)\n{\n//  return (__m128)wasm_f32x4_pmax((v128_t)__a, (v128_t)__b); // TODO: Migrate to this, once it works in VMs\n  return (__m128d)wasm_v128_bitselect((v128_t)__a, (v128_t)__b, (v128_t)wasm_f64x2_gt((v128_t)__a, (v128_t)__b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_max_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_max_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_and_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_and((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_andnot_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_andnot((v128_t)__b, (v128_t)__a);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_or_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_or((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_xor_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_xor((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpeq_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_eq((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmplt_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_lt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmple_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_le((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_gt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpge_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_ge((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpord_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_and(wasm_f64x2_eq((v128_t)__a, (v128_t)__a),\n                                wasm_f64x2_eq((v128_t)__b, (v128_t)__b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpunord_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_or(wasm_f64x2_ne((v128_t)__a, (v128_t)__a),\n                               wasm_f64x2_ne((v128_t)__b, (v128_t)__b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpneq_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_f64x2_ne((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnlt_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_not((v128_t)_mm_cmplt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnle_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_not((v128_t)_mm_cmple_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpngt_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_not((v128_t)_mm_cmpgt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnge_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_v128_not((v128_t)_mm_cmpge_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpeq_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpeq_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmplt_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmplt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmple_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmple_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpgt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpge_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpge_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpord_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpord_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpunord_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpunord_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpneq_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpneq_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnlt_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpnlt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnle_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpnle_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpngt_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpngt_pd(__a, __b));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cmpnge_sd(__m128d __a, __m128d __b)\n{\n  return _mm_move_sd(__a, _mm_cmpnge_pd(__a, __b));\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comieq_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comilt_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comile_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comigt_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comige_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_comineq_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomieq_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) == wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomilt_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) < wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomile_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) <= wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomigt_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) > wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomige_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) >= wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_ucomineq_sd(__m128d __a, __m128d __b)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0) != wasm_f64x2_extract_lane((v128_t)__b, 0);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_cvtpd_ps(__m128d __a)\n{\n  return (__m128)wasm_f32x4_demote_f64x2_zero((v128_t)__a);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cvtps_pd(__m128 __a)\n{\n  return (__m128d)wasm_f64x2_promote_low_f32x4((v128_t)__a);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cvtepi32_pd(__m128i __a)\n{\n  return (__m128d)wasm_f64x2_convert_low_i32x4((v128_t)__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvtpd_epi32(__m128d __a)\n{\n  // TODO: OPTIMIZE!\n  int m[2];\n  for(int i = 0; i < 2; ++i)\n  {\n    double e = __a[i];\n    int x = lrint(e);\n    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))\n      m[i] = x;\n    else\n      m[i] = (int)0x80000000;\n  }\n  return wasm_i32x4_make(m[0], m[1], 0, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsd_si32(__m128d __a)\n{\n  // TODO: OPTIMIZE!\n  double e = __a[0];\n  int x = lrint(e);\n  if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))\n    return x;\n  else\n    return (int)0x80000000;\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsd_ss(__m128 __a, __m128d __b)\n{\n  __a[0] = __b[0];\n  return __a;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi32_sd(__m128d __a, int __b)\n{\n  __a[0] = __b;\n  return __a;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cvtss_sd(__m128d __a, __m128 __b)\n{\n  __a[0] = __b[0];\n  return __a;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvttpd_epi32(__m128d __a)\n{\n  // TODO: OPTIMIZE!\n  int m[2];\n  for(int i = 0; i < 2; ++i)\n  {\n    double elem = __a[i];\n    if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))\n      // Use the trapping instruction here since we have explicit bounds checks\n      // above.\n      m[i] = __builtin_wasm_trunc_s_i32_f64(elem);\n    else\n      m[i] = (int)0x80000000;\n  }\n  return wasm_i32x4_make(m[0], m[1], 0, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_cvttsd_si32(__m128d __a)\n{\n  // TODO: OPTIMIZE!\n  double elem = __a[0];\n  if (elem < 2147483648.0 && elem >= -2147483648.0 && (lrint(elem) != 0 || fabs(elem) < 2.0))\n    // Use the trapping instruction here since we have explicit bounds checks\n    // above.\n    return __builtin_wasm_trunc_s_i32_f64(elem);\n  else\n    return (int)0x80000000;\n}\n\nstatic __inline__ double __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsd_f64(__m128d __a)\n{\n  return wasm_f64x2_extract_lane((v128_t)__a, 0);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_load_pd(double const *__dp)\n{\n  return *(__m128d*)__dp;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_load1_pd(double const *__dp)\n{\n  return (__m128d)wasm_v64x2_load_splat(__dp);\n}\n\n#define        _mm_load_pd1(dp)        _mm_load1_pd(dp)\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_loadr_pd(double const *__p)\n{\n  __m128d __u = *(__m128d*)__p; // aligned load\n  return (__m128d)wasm_i64x2_shuffle((v128_t)__u, (v128_t)__u, 1, 0);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_loadu_pd(double const *__dp)\n{\n  struct __loadu_pd {\n    __m128d __v;\n  } __attribute__((__packed__, __may_alias__));\n  return ((struct __loadu_pd*)__dp)->__v;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_load_sd(double const *__p)\n{\n  return (__m128d)wasm_v128_load64_zero((const void*)__p);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_loadh_pd(__m128d __a, double const *__dp)\n{\n  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 1);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_loadl_pd(__m128d __a, double const *__dp)\n{\n  return (__m128d)wasm_v128_load64_lane((const void*)__dp, (v128_t)__a, 0);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_set_sd(double __w)\n{\n  return (__m128d)wasm_f64x2_make(__w, 0);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_set1_pd(double __w)\n{\n  return (__m128d)wasm_f64x2_splat(__w);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_set_pd(double __c1, double __c0)\n{\n  return (__m128d)wasm_f64x2_make(__c0, __c1);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_setr_pd(double __c0, double __c1)\n{\n  return (__m128d)wasm_f64x2_make(__c0, __c1);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_setzero_pd(void)\n{\n  return (__m128d)wasm_f64x2_const(0.0, 0.0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_store_sd(double *__dp, __m128d __a)\n{\n  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_store1_pd(double *__dp, __m128d __a)\n{\n  struct __mm_store1_pd_struct {\n    double __u[2];\n  } __attribute__((__packed__, __may_alias__));\n  ((struct __mm_store1_pd_struct*)__dp)->__u[0] = __a[0];\n  ((struct __mm_store1_pd_struct*)__dp)->__u[1] = __a[0];\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_store_pd(double *__dp, __m128d __a)\n{\n  *(__m128d *)__dp = __a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeu_pd(double *__dp, __m128d __a)\n{\n  struct __unaligned {\n    __m128d __v;\n  } __attribute__((__packed__, __may_alias__));\n\n  ((struct __unaligned *)__dp)->__v = __a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storer_pd(double *__p, __m128d __a)\n{\n  *(__m128d *)__p = (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__a, 1, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeh_pd(double *__dp, __m128d __a)\n{\n  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storel_pd(double *__dp, __m128d __a)\n{\n  wasm_v128_store64_lane((void*)__dp, (v128_t)__a, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_add_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_add((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_add_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_add((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_add_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_add((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_add_epi64(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i64x2_add((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_adds_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_add_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_adds_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_add_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_adds_epu8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u8x16_add_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_adds_epu16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u16x8_add_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_avg_epu8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u8x16_avgr((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_avg_epu16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u16x8_avgr((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_madd_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_dot_i16x8((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_max_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_max((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_max_epu8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u8x16_max((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_min_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_min((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_min_epu8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u8x16_min((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_mulhi_epi16(__m128i __a, __m128i __b)\n{\n  const v128_t lo = wasm_i32x4_extmul_low_i16x8((v128_t)__a, (v128_t)__b);\n  const v128_t hi = wasm_i32x4_extmul_high_i16x8((v128_t)__a, (v128_t)__b);\n  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_mulhi_epu16(__m128i __a, __m128i __b)\n{\n  const v128_t lo = wasm_u32x4_extmul_low_u16x8((v128_t)__a, (v128_t)__b);\n  const v128_t hi = wasm_u32x4_extmul_high_u16x8((v128_t)__a, (v128_t)__b);\n  return (__m128i)wasm_i16x8_shuffle(lo, hi, 1, 3, 5, 7, 9, 11, 13, 15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_mullo_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_mul((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_mul_epu32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u64x2_extmul_low_u32x4(\n      wasm_v32x4_shuffle((v128_t)__a, (v128_t)__a, 0, 2, 0, 2),\n      wasm_v32x4_shuffle((v128_t)__b, (v128_t)__b, 0, 2, 0, 2));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sub_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_sub((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sub_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_sub((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sub_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_sub((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sub_epi64(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i64x2_sub((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_subs_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_sub_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_subs_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_sub_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_subs_epu8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u8x16_sub_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_subs_epu16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_u16x8_sub_saturate((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_and_si128(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_v128_and((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_andnot_si128(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_v128_andnot((v128_t)__b, (v128_t)__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_or_si128(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_v128_or((v128_t)__b, (v128_t)__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_xor_si128(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_v128_xor((v128_t)__b, (v128_t)__a);\n}\n\n#define _mm_slli_si128(__a, __imm) __extension__ ({               \\\n  (__m128i)wasm_i8x16_shuffle(_mm_setzero_si128(),                \\\n                             (__a),                               \\\n                             ((__imm)&0xF0) ? 0 : 16 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 17 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 18 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 19 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 20 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 21 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 22 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 23 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 24 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 25 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 26 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 27 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 28 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 29 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 30 - ((__imm)&0xF), \\\n                             ((__imm)&0xF0) ? 0 : 31 - ((__imm)&0xF)); })\n#define _mm_bslli_si128(__a, __imm) \\\n  _mm_slli_si128((__a), (__imm))\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_slli_epi16(__m128i __a, int __count)\n{\n  return (__m128i)((__count < 16) ? wasm_i16x8_shl((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sll_epi16(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 16) ? wasm_i16x8_shl((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_slli_epi32(__m128i __a, int __count)\n{\n  return (__m128i)((__count < 32) ? wasm_i32x4_shl((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sll_epi32(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 32) ? wasm_i32x4_shl((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_slli_epi64(__m128i __a, int __count)\n{\n  return (__m128i)((__count < 64) ? wasm_i64x2_shl((v128_t)__a, __count) : wasm_i64x2_const(0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sll_epi64(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 64) ? wasm_i64x2_shl((v128_t)__a, __c) : wasm_i64x2_const(0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srai_epi16(__m128i __a, int __count)\n{\n  __count = __count < 15 ? __count : 15;\n  return (__m128i)wasm_i16x8_shr((v128_t)__a, __count);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sra_epi16(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  __c = __c < 15 ? __c : 15;\n  return (__m128i)wasm_i16x8_shr((v128_t)__a, __c);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srai_epi32(__m128i __a, int __count)\n{\n  __count = __count < 31 ? __count : 31;\n  return (__m128i)wasm_i32x4_shr((v128_t)__a, __count);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sra_epi32(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  __c = __c < 31 ? __c : 31;\n  return (__m128i)wasm_i32x4_shr((v128_t)__a, __c);\n}\n\n#define _mm_srli_si128(__a, __imm) __extension__ ({                     \\\n  (__m128i)wasm_i8x16_shuffle((__a),                                    \\\n                              _mm_setzero_si128(),                      \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 0,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 1,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 2,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 3,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 4,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 5,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 6,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 7,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 8,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 9,  \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 10, \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 11, \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 12, \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 13, \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 14, \\\n                              ((__imm)&0xF0) ? 16 : ((__imm)&0xF) + 15); })\n\n#define _mm_bsrli_si128(__a, __imm) \\\n  _mm_srli_si128((__a), (__imm))\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srli_epi16(__m128i __a, int __count)\n{\n  return (__m128i)(((unsigned int)__count < 16) ? wasm_u16x8_shr((v128_t)__a, __count) : wasm_i16x8_const(0,0,0,0,0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srl_epi16(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 16) ? wasm_u16x8_shr((v128_t)__a, __c) : wasm_i16x8_const(0,0,0,0,0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srli_epi32(__m128i __a, int __count)\n{\n  return (__m128i)(((unsigned int)__count < 32) ? wasm_u32x4_shr((v128_t)__a, __count) : wasm_i32x4_const(0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srl_epi32(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 32) ? wasm_u32x4_shr((v128_t)__a, __c) : wasm_i32x4_const(0,0,0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srli_epi64(__m128i __a, int __count)\n{\n  return (__m128i)(((unsigned int)__count < 64) ? wasm_u64x2_shr((v128_t)__a, __count) : wasm_i64x2_const(0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_srl_epi64(__m128i __a, __m128i __count)\n{\n  unsigned long long __c = (unsigned long long)((__u64x2)__count)[0];\n  return (__m128i)((__c < 64) ? wasm_u64x2_shr((v128_t)__a, __c) : wasm_i64x2_const(0,0));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpeq_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_eq((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpeq_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_eq((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpeq_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_eq((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_gt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_gt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_gt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmplt_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_lt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmplt_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_lt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmplt_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_lt((v128_t)__a, (v128_t)__b);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi64_sd(__m128d __a, long long __b)\n{\n  // TODO: optimize\n  union {\n    double x[2];\n    __m128d m;\n  } m;\n  m.m = __a;\n  m.x[0] = (double)__b;\n  return m.m;\n}\n\nstatic __inline__ long long __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsd_si64(__m128d __a)\n{\n  // TODO: optimize\n  double e = __a[0];\n  if (isnan(e) || isinf(e)) return 0x8000000000000000LL;\n  long long x = llrint(e);\n  if (e <= LLONG_MAX && e >= LLONG_MIN && (x != 0 || fabs(e) < 2.f))\n    return x;\n  else\n    return 0x8000000000000000LL;\n}\n\nstatic __inline__ long long __attribute__((__always_inline__, __nodebug__))\n_mm_cvttsd_si64(__m128d __a)\n{\n  // TODO: optimize\n  double e = __a[0];\n  if (isnan(e) || isinf(e) || e > LLONG_MAX || e < LLONG_MIN) return 0x8000000000000000LL;\n  long long x = llrint(e);\n  if (x != 0 || fabs(e) < 2.f)\n    // Use the trapping instruction here since we have explicit bounds checks\n    // above\n    return __builtin_wasm_trunc_s_i64_f64(e);\n  else\n    return 0x8000000000000000LL;\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_cvtepi32_ps(__m128i __a)\n{\n  return (__m128)wasm_f32x4_convert_i32x4(__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvtps_epi32(__m128 __a)\n{\n  // TODO: optimize\n  union {\n    int x[4];\n    __m128i m;\n  } u;\n  for(int i = 0; i < 4; ++i)\n  {\n    double e = __a[i];\n    int x = lrint(e);\n    if (e <= INT_MAX && e >= INT_MIN && (x != 0 || fabs(e) < 2.0))\n      u.x[i] = x;\n    else\n      u.x[i] = (int)0x80000000;\n  }\n  return u.m;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvttps_epi32(__m128 __a)\n{\n  // TODO: optimize\n  union {\n    int x[4];\n    __m128i m;\n  } u;\n  for(int i = 0; i < 4; ++i)\n  {\n    float e = __a[i];\n    if (e < 2147483648.0f && e >= -2147483648.0f && (lrint(e) != 0 || fabs(e) < 2.0))\n      // Use the trapping instruction here since we have explicit bounds checks\n      // above.\n      u.x[i] = __builtin_wasm_trunc_s_i32_f32(e);\n    else\n      u.x[i] = (int)0x80000000;\n  }\n  return u.m;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi32_si128(int __a)\n{\n  return (__m128i)wasm_i32x4_make(__a, 0, 0, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi64_si128(long long __a)\n{\n  return (__m128i)wasm_i64x2_make(__a, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi128_si32(__m128i __a)\n{\n  return wasm_i32x4_extract_lane(__a, 0);\n}\n\nstatic __inline__ long long __attribute__((__always_inline__, __nodebug__))\n_mm_cvtsi128_si64(__m128i __a)\n{\n  return wasm_i64x2_extract_lane(__a, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_load_si128(__m128i const *__p)\n{\n  return *__p;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_loadu_si128(__m128i const *__p)\n{\n  // UB-free unaligned access copied from wasm_simd128.h\n  struct __mm_loadu_si128_struct {\n    __m128i __v;\n  } __attribute__((__packed__, __may_alias__));\n  return ((struct __mm_loadu_si128_struct*)__p)->__v;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_loadu_si16(void const *__p)\n{\n  return (__m128i)wasm_v128_load16_lane(__p, wasm_i64x2_const(0, 0), 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_loadu_si32(void const *__p)\n{\n  return (__m128i)wasm_v128_load32_zero(__p);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_loadu_si64(void const *__p)\n{\n  return (__m128i)wasm_v128_load64_zero(__p);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_loadl_epi64(__m128i const *__p)\n{\n  return _mm_loadu_si64(__p);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set_epi64(long long q1, long long q0)\n{\n  return (__m128i)wasm_i64x2_make(q0, q1);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set_epi32(int i3, int i2, int i1, int i0)\n{\n  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set_epi16(short w7, short w6, short w5, short w4, short w3, short w2, short w1, short w0)\n{\n  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set_epi8(char b15, char b14, char b13, char b12, char b11, char b10, char b9, char b8, char b7, char b6, char b5, char b4, char b3, char b2, char b1, char b0)\n{\n  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set1_epi64x(long long __q)\n{\n  return (__m128i)wasm_i64x2_splat(__q);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set1_epi32(int __i)\n{\n  return (__m128i)wasm_i32x4_splat(__i);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set1_epi16(short __w)\n{\n  return (__m128i)wasm_i16x8_splat(__w);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_set1_epi8(char __b)\n{\n  return (__m128i)wasm_i8x16_splat(__b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_setr_epi32(int i0, int i1, int i2, int i3)\n{\n  return (__m128i)wasm_i32x4_make(i0, i1, i2, i3);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_setr_epi16(short w0, short w1, short w2, short w3, short w4, short w5, short w6, short w7)\n{\n  return (__m128i)wasm_i16x8_make(w0, w1, w2, w3, w4, w5, w6, w7);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_setr_epi8(char b0, char b1, char b2, char b3, char b4, char b5, char b6, char b7, char b8, char b9, char b10, char b11, char b12, char b13, char b14, char b15)\n{\n  return (__m128i)wasm_i8x16_make(b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, b10, b11, b12, b13, b14, b15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_setzero_si128(void)\n{\n  return wasm_i64x2_const(0, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_store_si128(__m128i *__p, __m128i __b)\n{\n  *__p = __b;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeu_si16(void *__p, __m128i __a)\n{\n  wasm_v128_store16_lane(__p, (v128_t)__a, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeu_si32(void *__p, __m128i __a)\n{\n  wasm_v128_store32_lane(__p, (v128_t)__a, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeu_si64(void *__p, __m128i __a)\n{\n  wasm_v128_store64_lane(__p, (v128_t)__a, 0);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storeu_si128(__m128i *__p, __m128i __a)\n{\n  // UB-free unaligned access copied from wasm_simd128.h\n  struct __mm_storeu_si128_struct {\n    __m128i __v;\n  } __attribute__((__packed__, __may_alias__));\n  ((struct __mm_storeu_si128_struct *)__p)->__v = __a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_maskmoveu_si128(__m128i __d, __m128i __n, char *__p)\n{\n  // TODO: optimize\n  union {\n    unsigned char x[16];\n    __m128i m;\n  } mask, data;\n  mask.m = __n;\n  data.m = __d;\n  for(int i = 0; i < 16; ++i)\n    if (mask.x[i] & 0x80)\n      __p[i] = data.x[i];\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_storel_epi64(__m128i *__p, __m128i __a)\n{\n  _mm_storeu_si64(__p, __a);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_stream_pd(double *__p, __m128d __a)\n{\n  // Emscripten/SIMD.js does not have cache hinting.\n  _mm_store_pd(__p, __a);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_stream_si128(__m128i *__p, __m128i __a)\n{\n  // Emscripten/SIMD.js does not have cache hinting.\n  _mm_store_si128(__p, __a);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_stream_si32(int *__p, int __a)\n{\n  // No cache hinting available.\n  *__p = __a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_stream_si64(long long *__p, long long __a)\n{\n  // No cache hinting available.\n  *__p = __a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_clflush(void const *__p)\n{\n  // Wasm SIMD does not have cache hinting\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_lfence(void)\n{\n  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_mfence(void)\n{\n  __sync_synchronize(); // Wasm/SharedArrayBuffer has only a full barrier instruction, which gives a stronger guarantee.\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_packs_epi16(__m128i __a, __m128i __b)\n{\n  return wasm_i8x16_narrow_i16x8(__a, __b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_packs_epi32(__m128i __a, __m128i __b)\n{\n  return wasm_i16x8_narrow_i32x4(__a, __b);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_packus_epi16(__m128i __a, __m128i __b)\n{\n  return wasm_u8x16_narrow_i16x8(__a, __b);\n}\n\n#define _mm_extract_epi16(__a, __imm) wasm_u16x8_extract_lane((v128_t)(__a), (__imm) & 7)\n#define _mm_insert_epi16(__a, __b, __imm) wasm_i16x8_replace_lane((__a), (__imm) & 7, (__b))\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_movemask_epi8(__m128i __a)\n{\n  return (int)wasm_i8x16_bitmask((v128_t)__a);\n}\n\n#define _mm_shuffle_epi32(__a, __imm) __extension__ ({ \\\n  (__m128i)wasm_i32x4_shuffle((__a), \\\n                              _mm_set1_epi32(0), \\\n                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\\n                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6)); })\n\n#define _mm_shufflelo_epi16(__a, __imm) __extension__ ({ \\\n  (__m128i)wasm_i16x8_shuffle((__a), \\\n                              _mm_set1_epi16(0), \\\n                              ((__imm) & 0x3), (((__imm) & 0xc) >> 2), \\\n                              (((__imm) & 0x30) >> 4), (((__imm) & 0xc0) >> 6), \\\n                              4, 5, 6, 7); })\n\n#define _mm_shufflehi_epi16(__a, __imm) __extension__ ({ \\\n  (__m128i)wasm_i16x8_shuffle((__a), \\\n                              _mm_set1_epi16(0), \\\n                              0, 1, 2, 3, \\\n                              (4 + (((__imm) & 0x03) >> 0)), \\\n                              (4 + (((__imm) & 0x0c) >> 2)), \\\n                              (4 + (((__imm) & 0x30) >> 4)), \\\n                              (4 + (((__imm) & 0xc0) >> 6))); })\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpackhi_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_shuffle(__a, __b, 8, 24, 9, 25, 10, 26, 11, 27, 12, 28, 13, 29, 14, 30, 15, 31);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpackhi_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_shuffle(__a, __b, 4, 12, 5, 13, 6, 14, 7, 15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpackhi_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_shuffle(__a, __b, 2, 6, 3, 7);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpackhi_epi64(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i64x2_shuffle(__a, __b, 1, 3);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpacklo_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i8x16_shuffle(__a, __b, 0, 16, 1, 17, 2, 18, 3, 19, 4, 20, 5, 21, 6, 22, 7, 23);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpacklo_epi16(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i16x8_shuffle(__a, __b, 0, 8, 1, 9, 2, 10, 3, 11);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpacklo_epi32(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i32x4_shuffle(__a, __b, 0, 4, 1, 5);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_unpacklo_epi64(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_i64x2_shuffle(__a, __b, 0, 2);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_move_epi64(__m128i __a)\n{\n  return wasm_i64x2_shuffle(__a, wasm_i64x2_const(0, 0), 0, 2);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_unpackhi_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 1, 3);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_unpacklo_pd(__m128d __a, __m128d __b)\n{\n  return (__m128d)wasm_i64x2_shuffle((v128_t)__a, (v128_t)__b, 0, 2);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_movemask_pd(__m128d __a)\n{\n  return (int)wasm_i64x2_bitmask((v128_t)__a);\n}\n\n#define _mm_shuffle_pd(__a, __b, __i) __extension__ ({ \\\n  (__m128d) __builtin_shufflevector((__u64x2)(__a), (__u64x2)(__b), \\\n                                    (__i) & 1, \\\n                                    (((__i) & 2) >> 1) + 2); })\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_castpd_ps(__m128d __a)\n{\n  return (__m128)__a;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_castpd_si128(__m128d __a)\n{\n  return (__m128i)__a;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_castps_pd(__m128 __a)\n{\n  return (__m128d)__a;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_castps_si128(__m128 __a)\n{\n  return (__m128i)__a;\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_castsi128_ps(__m128i __a)\n{\n  return (__m128)__a;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_castsi128_pd(__m128i __a)\n{\n  return (__m128d)__a;\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm_pause(void)\n{\n  // No pause/wait instruction in Wasm/SIMD.\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_undefined_pd()\n{\n  __m128d val;\n  return val;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_undefined_si128()\n{\n  __m128i val;\n  return val;\n}\n\n// Must be in the very end as it uses other SSE2 intrinsics\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sad_epu8(__m128i __a, __m128i __b)\n{\n  __m128i __diff = _mm_or_si128(_mm_subs_epu8(__a, __b),\n                                _mm_subs_epu8(__b, __a));\n  __diff = _mm_add_epi16(_mm_srli_epi16(__diff, 8),\n                         _mm_and_si128(__diff, _mm_set1_epi16(0x00FF)));\n  __diff = _mm_add_epi16(__diff, _mm_slli_epi32(__diff, 16));\n  __diff = _mm_add_epi16(__diff, _mm_slli_epi64(__diff, 32));\n  return _mm_srli_epi64(__diff, 48);\n}\n\n#define _MM_SHUFFLE2(x, y) (((x) << 1) | (y))\n\n#endif /* __emscripten_emmintrin_h__ */\n',
    "pmmintrin.h": '/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n#ifndef __emscripten_pmmintrin_h__\n#define __emscripten_pmmintrin_h__\n\n#ifndef __SSE3__\n#error "SSE3 instruction set not enabled"\n#endif\n\n#include <emmintrin.h>\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_lddqu_si128(__m128i const *__p)\n{\n  return _mm_loadu_si128(__p);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_addsub_ps(__m128 __a, __m128 __b)\n{\n  return _mm_add_ps(__a, _mm_mul_ps(__b, _mm_set_ps(1.f, -1.f, 1.f, -1.f)));\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_hadd_ps(__m128 __a, __m128 __b)\n{\n  return _mm_add_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_hsub_ps(__m128 __a, __m128 __b)\n{\n  return _mm_sub_ps(_mm_shuffle_ps(__a, __b, _MM_SHUFFLE(2, 0, 2, 0)), _mm_shuffle_ps(__a, __b, _MM_SHUFFLE(3, 1, 3, 1)));\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_movehdup_ps(__m128 __a)\n{\n  return (__m128)wasm_i32x4_shuffle(__a, __a, 1, 1, 3, 3);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_moveldup_ps(__m128 __a)\n{\n  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 2, 2);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_addsub_pd(__m128d __a, __m128d __b)\n{\n  return _mm_add_pd(__a, _mm_mul_pd(__b, _mm_set_pd(1.0, -1.0)));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_hadd_pd(__m128d __a, __m128d __b)\n{\n  return _mm_add_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_hsub_pd(__m128d __a, __m128d __b)\n{\n  return _mm_sub_pd(_mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(0, 0)), _mm_shuffle_pd(__a, __b, _MM_SHUFFLE2(1, 1)));\n}\n\n#define        _mm_loaddup_pd(dp)        _mm_load1_pd(dp)\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_movedup_pd(__m128d __a)\n{\n  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);\n}\n\n#define _MM_DENORMALS_ZERO_ON   (0x0040)\n#define _MM_DENORMALS_ZERO_OFF  (0x0000)\n#define _MM_DENORMALS_ZERO_MASK (0x0040)\n#define _MM_GET_DENORMALS_ZERO_MODE() (_mm_getcsr() & _MM_DENORMALS_ZERO_MASK)\n\n// Unavailable functions:\n// #define _MM_SET_DENORMALS_ZERO_MODE(x) (_mm_setcsr((_mm_getcsr() & ~_MM_DENORMALS_ZERO_MASK) | (x)))\n// void _mm_monitor(void const *__p, unsigned __extensions, unsigned __hints);\n// void _mm_mwait(unsigned __extensions, unsigned __hints);\n\n#endif /* __emscripten_pmmintrin_h__ */\n',
    "tmmintrin.h": '/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n#ifndef __emscripten_tmmintrin_h__\n#define __emscripten_tmmintrin_h__\n\n#ifndef __SSSE3__\n#error "SSSE3 instruction set not enabled"\n#endif\n\n#include <pmmintrin.h>\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_abs_epi8(__m128i __a)\n{\n  return (__m128i)wasm_i8x16_abs((v128_t)__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_abs_epi16(__m128i __a)\n{\n  return (__m128i)wasm_i16x8_abs((v128_t)__a);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_abs_epi32(__m128i __a)\n{\n  return (__m128i)wasm_i32x4_abs((v128_t)__a);\n}\n\n#define _mm_alignr_epi8(__a, __b, __count) \\\n    ((__count <= 16) \\\n    ? (_mm_or_si128(_mm_bslli_si128((__a), 16 - (((unsigned int)(__count)) & 0xFF)), _mm_bsrli_si128((__b), (((unsigned int)(__count)) & 0xFF)))) \\\n    : (_mm_bsrli_si128((__a), (((unsigned int)(__count)) & 0xFF) - 16)))\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hadd_epi16(__m128i __a, __m128i __b)\n{\n  return _mm_add_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),\n                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hadd_epi32(__m128i __a, __m128i __b)\n{\n  return _mm_add_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),\n                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hadds_epi16(__m128i __a, __m128i __b)\n{\n  return _mm_adds_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),\n                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hsub_epi16(__m128i __a, __m128i __b)\n{\n  return _mm_sub_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),\n                       (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hsub_epi32(__m128i __a, __m128i __b)\n{\n  return _mm_sub_epi32((__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(2, 0, 2, 0)),\n                       (__m128i)_mm_shuffle_ps((__m128)__a, (__m128)__b, _MM_SHUFFLE(3, 1, 3, 1)));\n}\n\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_hsubs_epi16(__m128i __a, __m128i __b)\n{\n  return _mm_subs_epi16((__m128i)wasm_i16x8_shuffle(__a, __b, 0, 2, 4, 6, 8, 10, 12, 14),\n                        (__m128i)wasm_i16x8_shuffle(__a, __b, 1, 3, 5, 7, 9, 11, 13, 15));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_maddubs_epi16(__m128i __a, __m128i __b)\n{\n  return _mm_adds_epi16(\n    _mm_mullo_epi16(\n      _mm_and_si128(__a, _mm_set1_epi16(0x00FF)),\n      _mm_srai_epi16(_mm_slli_epi16(__b, 8), 8)),\n    _mm_mullo_epi16(_mm_srli_epi16(__a, 8), _mm_srai_epi16(__b, 8)));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_mulhrs_epi16(__m128i __a, __m128i __b)\n{\n  v128_t __lo = wasm_i32x4_mul(wasm_i32x4_widen_low_i16x8((v128_t)__a), wasm_i32x4_widen_low_i16x8((v128_t)__b));\n  v128_t __hi = wasm_i32x4_mul(wasm_i32x4_widen_high_i16x8((v128_t)__a), wasm_i32x4_widen_high_i16x8((v128_t)__b));\n  const v128_t __inc = wasm_i32x4_splat(0x4000);\n  __lo = wasm_i32x4_add(__lo, __inc);\n  __hi = wasm_i32x4_add(__hi, __inc);\n  __lo = wasm_i32x4_add(__lo, __lo);\n  __hi = wasm_i32x4_add(__hi, __hi);\n  return (__m128i)wasm_i16x8_shuffle(__lo, __hi, 1, 3, 5, 7, 9, 11, 13, 15);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_shuffle_epi8(__m128i __a, __m128i __b)\n{\n  return (__m128i)wasm_v8x16_swizzle((v128_t)__a, (v128_t)_mm_and_si128(__b, _mm_set1_epi8(0x8F)));\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sign_epi8(__m128i __a, __m128i __b)\n{\n  const __m128i __zero = _mm_setzero_si128();\n  __a = _mm_andnot_si128(_mm_cmpeq_epi8(__b, __zero), __a);\n  const __m128i __mask = _mm_cmpgt_epi8(__zero, __b);\n  return _mm_xor_si128(_mm_add_epi8(__a, __mask), __mask);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sign_epi16(__m128i __a, __m128i __b)\n{\n  const __m128i __zero = _mm_setzero_si128();\n  __a = _mm_andnot_si128(_mm_cmpeq_epi16(__b, __zero), __a);\n  const __m128i __mask = _mm_cmpgt_epi16(__zero, __b);\n  return _mm_xor_si128(_mm_add_epi16(__a, __mask), __mask);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_sign_epi32(__m128i __a, __m128i __b)\n{\n  const __m128i __zero = _mm_setzero_si128();\n  __a = _mm_andnot_si128(_mm_cmpeq_epi32(__b, __zero), __a);\n  const __m128i __mask = _mm_cmpgt_epi32(__zero, __b);\n  return _mm_xor_si128(_mm_add_epi32(__a, __mask), __mask);\n}\n\n// Unavailable functions:\n// _mm_abs_pi8\n// _mm_abs_pi16\n// _mm_abs_pi32\n// _mm_alignr_pi8\n// _mm_hadd_pi16\n// _mm_hadd_pi32\n// _mm_hadds_pi16\n// _mm_hsub_pi16\n// _mm_hsub_pi32\n// _mm_hsubs_pi16\n// _mm_maddubs_pi16\n// _mm_mulhrs_pi16\n// _mm_shuffle_pi8\n// _mm_sign_pi8\n// _mm_sign_pi16\n// _mm_sign_pi32\n\n#endif /* __emscripten_tmmintrin_h__ */\n',
    "smmintrin.h": `/*
 * Copyright 2020 The Emscripten Authors.  All rights reserved.
 * Emscripten is available under two separate licenses, the MIT license and the
 * University of Illinois/NCSA Open Source License.  Both these licenses can be
 * found in the LICENSE file.
 */
#ifndef __emscripten_smmintrin_h__
#define __emscripten_smmintrin_h__

#ifndef __SSE4_1__
#error "SSE4.1 instruction set not enabled"
#endif

#include <tmmintrin.h>
#include <math.h> // For rint and rintf

#define _mm_blend_epi16(__a, __b, __imm8) __extension__ ({     \\
  (__m128i)__builtin_shufflevector((__i16x8)(__m128i)(__a),    \\
                                   (__i16x8)(__m128i)(__b),    \\
                                   (((__imm8) & 1) ?  8 : 0),  \\
                                   (((__imm8) & 2) ?  9 : 1),  \\
                                   (((__imm8) & 4) ? 10 : 2),  \\
                                   (((__imm8) & 8) ? 11 : 3),  \\
                                   (((__imm8) & 16) ? 12 : 4), \\
                                   (((__imm8) & 32) ? 13 : 5), \\
                                   (((__imm8) & 64) ? 14 : 6), \\
                                   (((__imm8) & 128) ? 15 : 7)); })

#define _mm_blend_pd(__a, __b, __imm8) __extension__ ({         \\
  (__m128d)__builtin_shufflevector((__f64x2)(__m128d)(__a),     \\
                                   (__f64x2)(__m128d)(__b),     \\
                                   (((__imm8) & 0x01) ? 2 : 0), \\
                                   (((__imm8) & 0x02) ? 3 : 1)); })

#define _mm_blend_ps(__a, __b, __imm8) __extension__ ({ \\
  (__m128)__builtin_shufflevector((__f32x4)(__m128)(__a), (__f32x4)(__m128)(__b), \\
                                  (((__imm8) & 0x01) ? 4 : 0), \\
                                  (((__imm8) & 0x02) ? 5 : 1), \\
                                  (((__imm8) & 0x04) ? 6 : 2), \\
                                  (((__imm8) & 0x08) ? 7 : 3)); })

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_blendv_epi8(__m128i __a, __m128i __b, __m128i __mask)
{
  v128_t __M = wasm_i8x16_shr((v128_t)__mask, 7);
  return (__m128i)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_blendv_pd(__m128d __a, __m128d __b, __m128d __mask)
{
  v128_t __M = wasm_i64x2_shr((v128_t)__mask, 63);
  return (__m128d)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_blendv_ps(__m128 __a, __m128 __b, __m128 __mask)
{
  v128_t __M = wasm_i32x4_shr((v128_t)__mask, 31);
  return (__m128)wasm_v128_bitselect((v128_t)__b, (v128_t)__a, __M);
}

#define _MM_FROUND_TO_NEAREST_INT    0x00
#define _MM_FROUND_TO_NEG_INF        0x01
#define _MM_FROUND_TO_POS_INF        0x02
#define _MM_FROUND_TO_ZERO           0x03
#define _MM_FROUND_CUR_DIRECTION     0x04

#define _MM_FROUND_RAISE_EXC         0x00
#define _MM_FROUND_NO_EXC            0x08

#define _MM_FROUND_NINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEAREST_INT)
#define _MM_FROUND_FLOOR     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_NEG_INF)
#define _MM_FROUND_CEIL      (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_POS_INF)
#define _MM_FROUND_TRUNC     (_MM_FROUND_RAISE_EXC | _MM_FROUND_TO_ZERO)
#define _MM_FROUND_RINT      (_MM_FROUND_RAISE_EXC | _MM_FROUND_CUR_DIRECTION)
#define _MM_FROUND_NEARBYINT (_MM_FROUND_NO_EXC | _MM_FROUND_CUR_DIRECTION)

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_ceil((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_ceil_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_ceil_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_ceil_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_ceil_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_pd(__m128d __a)
{
  return (__m128d)wasm_f64x2_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ps(__m128 __a)
{
  return (__m128)wasm_f32x4_floor((v128_t)__a);
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_floor_ss(__m128 __a, __m128 __b)
{
  return _mm_move_ss(__a, _mm_floor_ps(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_floor_sd(__m128d __a, __m128d __b)
{
  return _mm_move_sd(__a, _mm_floor_pd(__b));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_pd(__m128d __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_pd(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_pd(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128d)wasm_f64x2_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128d)wasm_f64x2_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ps(__m128 __a, int __rounding)
{
  switch(__rounding & 7)
  {
    case _MM_FROUND_TO_NEG_INF: return _mm_floor_ps(__a);
    case _MM_FROUND_TO_POS_INF: return _mm_ceil_ps(__a);
    case _MM_FROUND_TO_ZERO:
      return (__m128)wasm_f32x4_trunc((v128_t)__a);
    default:
      // _MM_FROUND_TO_NEAREST_INT and _MM_FROUND_CUR_DIRECTION (which is always nearest in Wasm SIMD)
      // SSE implements "Banker's rounding", where even half-ways, e.g. 2.5 are rounded down,
      // and odd numbers e.g. 3.5 are rounded up.
      return (__m128)wasm_f32x4_nearest((v128_t)__a);
  }
}

static __inline__ __m128 __attribute__((__always_inline__, __nodebug__))
_mm_round_ss(__m128 __a, __m128 __b, int __rounding)
{
  return _mm_move_ss(__a, _mm_round_ps(__b, __rounding));
}

static __inline__ __m128d __attribute__((__always_inline__, __nodebug__))
_mm_round_sd(__m128d __a, __m128d __b, int __rounding)
{
  return _mm_move_sd(__a, _mm_round_pd(__b, __rounding));
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mullo_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_mul(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mul_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i64x2_extmul_low_i32x4(
      (v128_t)_mm_shuffle_epi32(__a, _MM_SHUFFLE(2, 0, 2, 0)),
      (v128_t)_mm_shuffle_epi32(__b, _MM_SHUFFLE(2, 0, 2, 0)));
}

#define _mm_dp_ps(__a, __b, __imm8) __extension__ ({ \\
        __m128 __tmp = _mm_mul_ps(__a, __b); \\
        __m128 __zero = _mm_setzero_ps(); \\
        __tmp = _mm_blend_ps(__zero, __tmp, __imm8 >> 4); \\
        __m128 __sum = _mm_add_ps(__tmp, _mm_shuffle_ps(__tmp, __tmp, _MM_SHUFFLE(2, 3, 0, 1))); \\
        __sum = _mm_add_ps(__sum, _mm_shuffle_ps(__sum, __sum, _MM_SHUFFLE(1, 0, 3, 2))); \\
        _mm_blend_ps(__zero, __sum, __imm8); })

#define _mm_dp_pd(__a, __b, __imm8) __extension__ ({ \\
        __m128d __tmp = _mm_mul_pd(__a, __b); \\
        __m128d __zero = _mm_setzero_pd(); \\
        __tmp = _mm_blend_pd(__zero, __tmp, __imm8 >> 4); \\
        __m128d __sum = _mm_add_pd(__tmp, _mm_shuffle_pd(__tmp, __tmp, _MM_SHUFFLE2(0, 1))); \\
        _mm_blend_pd(__zero, __sum, __imm8); })

#define _mm_stream_load_si128 _mm_load_si128

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi8(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i8x16_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu16(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_i32x4_max(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_min_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_min(__a, __b);
}

static __inline__  __m128i __attribute__((__always_inline__, __nodebug__))
_mm_max_epu32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u32x4_max(__a, __b);
}

#define _mm_insert_ps(__a, __b, __imm8) __extension__ ({       \\
        _Static_assert(__builtin_constant_p(__imm8), "Expected constant"); \\
        __m128 __tmp = __builtin_shufflevector((__f32x4)__a, (__f32x4)__b, \\
                            ((((__imm8) >> 4) & 3) == 0) ? ((((__imm8) >> 6) & 3) + 4) : 0, \\
                            ((((__imm8) >> 4) & 3) == 1) ? ((((__imm8) >> 6) & 3) + 4) : 1, \\
                            ((((__imm8) >> 4) & 3) == 2) ? ((((__imm8) >> 6) & 3) + 4) : 2, \\
                            ((((__imm8) >> 4) & 3) == 3) ? ((((__imm8) >> 6) & 3) + 4) : 3); \\
        (__m128)__builtin_shufflevector(__tmp, _mm_setzero_ps(), \\
                                        (((__imm8) & 1) ? 4 : 0), \\
                                        (((__imm8) & 2) ? 5 : 1), \\
                                        (((__imm8) & 4) ? 6 : 2), \\
                                        (((__imm8) & 8) ? 7 : 3)); })

#define _mm_extract_ps(__a, __imm8)                                                                \\
  __extension__({ wasm_i32x4_extract_lane((v128_t)(__a), (__imm8)&3); })

#define _MM_EXTRACT_FLOAT(D, X, N) (__extension__ ({ __f32x4 __a = (__f32x4)(X); \\
                                                    (D) = __a[N]; }))

#define _MM_MK_INSERTPS_NDX(X, Y, Z) (((X) << 6) | ((Y) << 4) | (Z))

#define _MM_PICK_OUT_PS(X, N) _mm_insert_ps(_mm_setzero_ps(), (X),   \\
                                             _MM_MK_INSERTPS_NDX((N), 0, 0x0e))

#define _mm_insert_epi8(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i8x16_replace_lane((__a), (__imm8) & 15, (__i)); })

#define _mm_insert_epi32(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i32x4_replace_lane((__a), (__imm8) & 3, (__i)); })

#define _mm_insert_epi64(__a, __i, __imm8) __extension__ ({    \\
                                     (__m128i)wasm_i64x2_replace_lane((__a), (__imm8) & 1, (__i)); })

#define _mm_extract_epi8(__a, __imm8) __extension__ ({       \\
                                       wasm_u8x16_extract_lane((__a), (__imm8) & 15); })

#define _mm_extract_epi32(__a, __imm8) __extension__ ({       \\
                                       wasm_i32x4_extract_lane((__a), (__imm8) & 3); })

#define _mm_extract_epi64(__a, __imm8) __extension__ ({       \\
                                       wasm_i64x2_extract_lane((__a), (__imm8) & 1); })

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testz_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_and(__a, __b);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_testc_si128(__m128i __a, __m128i __b)
{
  v128_t __m = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__))
_mm_testnzc_si128(__m128i __a, __m128i __b)
{
  v128_t __m1 = wasm_v128_and(__a, __b);
  v128_t __m2 = wasm_v128_andnot(__b, __a);
  return (wasm_i64x2_extract_lane(__m1, 0) | wasm_i64x2_extract_lane(__m1, 1))
      && (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_ones(__m128i __a)
{
  return (wasm_i64x2_extract_lane(__a, 0) & wasm_i64x2_extract_lane(__a, 1)) == 0xFFFFFFFFFFFFFFFFull;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_all_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) == 0;
}

static __inline__ int __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))
_mm_test_mix_ones_zeros(__m128i __a, __m128i __mask)
{
  v128_t __m = wasm_v128_and(__a, __mask);
  long long __c0 = wasm_i64x2_extract_lane(__m, 0);
  long long __c1 = wasm_i64x2_extract_lane(__m, 1);
  long long __ones = __c0 | __c1;
  long long __zeros = ~(__c0 & __c1);
  return __ones && __zeros;
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cmpeq_epi64(__m128i __a, __m128i __b)
{
  const __m128i __mask = _mm_cmpeq_epi32(__a, __b);
  return _mm_and_si128(__mask, _mm_shuffle_epi32(__mask, _MM_SHUFFLE(2, 3, 0, 1)));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi16(__m128i __a)
{
  return (__m128i)wasm_i16x8_widen_low_i8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8(wasm_i16x8_widen_low_i8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi8_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi8_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi32(__m128i __a)
{
  return (__m128i)wasm_i32x4_widen_low_i16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi16_epi64(__m128i __a)
{
  const __m128i __exta = _mm_cvtepi16_epi32(__a);
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __exta);
  return _mm_unpacklo_epi32(__exta, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepi32_epi64(__m128i __a)
{
  const __m128i __sign = _mm_cmpgt_epi32(_mm_setzero_si128(), __a);
  return _mm_unpacklo_epi32(__a, __sign);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi16(__m128i __a)
{
  return (__m128i)wasm_u16x8_extend_low_u8x16((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8(wasm_i16x8_widen_low_u8x16((v128_t)__a));
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu8_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(_mm_unpacklo_epi8(__a, __zero), __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi32(__m128i __a)
{
  return (__m128i)wasm_u32x4_extend_low_u16x8((v128_t)__a);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu16_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(_mm_unpacklo_epi16(__a, __zero), __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_cvtepu32_epi64(__m128i __a)
{
  const __m128i __zero = _mm_setzero_si128();
  return _mm_unpacklo_epi32(__a, __zero);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_packus_epi32(__m128i __a, __m128i __b)
{
  return (__m128i)wasm_u16x8_narrow_i32x4(__a, __b);
}

static __inline__ unsigned short __attribute__((__always_inline__, __nodebug__))
__uabs(int __i)
{
  return (unsigned short)((__i >= 0) ? __i : -__i);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_mpsadbw_epu8(__m128i __a, __m128i __b, int __imm8)
{
  int __aOffset = __imm8 & 4;
  int __bOffset = (__imm8 & 3) << 2;
  unsigned short __ret[8];
  for(int __i = 0; __i < 8; ++__i)
  {
    __ret[__i] = __uabs(((__u8x16)__a)[__i + __aOffset    ] - ((__u8x16)__b)[__bOffset    ])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 1] - ((__u8x16)__b)[__bOffset + 1])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 2] - ((__u8x16)__b)[__bOffset + 2])
               + __uabs(((__u8x16)__a)[__i + __aOffset + 3] - ((__u8x16)__b)[__bOffset + 3]);
  }
  return (__m128i)wasm_v128_load(__ret);
}

static __inline__ __m128i __attribute__((__always_inline__, __nodebug__))
_mm_minpos_epu16(__m128i __a)
{
  unsigned short __min[2] = { 0xFFFF, 0 };
  for(int __i = 0; __i < 8; ++__i)
  {
    unsigned short __v = ((__u16x8)__a)[__i];
    if (__v < __min[0])
    {
      __min[0] = __v;
      __min[1] = __i;
    }
  }
  return (__m128i)wasm_i32x4_make(*(int*)__min, 0, 0, 0);
}

// Clang and GCC compatibility: Both Clang and GCC include SSE4.2 headers from SSE4.1 headers
#ifdef __SSE4_2__
#include <nmmintrin.h>
#endif

#endif /* __emscripten_smmintrin_h__ */
`,
    "nmmintrin.h": '/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n#ifndef __emscripten_nmmintrin_h__\n#define __emscripten_nmmintrin_h__\n\n#ifndef __SSE4_2__\n#error "SSE4.2 instruction set not enabled"\n#endif\n\n#include <smmintrin.h>\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_cmpgt_epi64(__m128i __a, __m128i __b)\n{\n  return wasm_i64x2_gt(__a, __b);\n}\n\n// Unsupported functions:\n// _mm_cmpestra\n// _mm_cmpestrc\n// _mm_cmpestri\n// _mm_cmpestrm\n// _mm_cmpestro\n// _mm_cmpestrs\n// _mm_cmpestrz\n// _mm_cmpistra\n// _mm_cmpistrc\n// _mm_cmpistri\n// _mm_cmpistrm\n// _mm_cmpistro\n// _mm_cmpistrs\n// _mm_cmpistrz\n// _mm_crc32_u16\n// _mm_crc32_u32\n// _mm_crc32_u64\n// _mm_crc32_u8\n\n#endif /* __emscripten_nmmintrin_h__ */\n',
    "avxintrin.h": '/*\n * Copyright 2020 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n\n#ifndef __emscripten_immintrin_h__\n#error "Never use <avxintrin.h> directly; include <immintrin.h> instead."\n#endif\n\n#ifndef __emscripten_avxintrin_h__\n#define __emscripten_avxintrin_h__\n\n#ifndef __AVX__\n#error "AVX instruction set not enabled"\n#endif\n\ntypedef float __m256 __attribute__((__vector_size__(32), __aligned__(32)));\ntypedef double __m256d __attribute__((__vector_size__(32), __aligned__(32)));\ntypedef int32_t __m256i __attribute__((__vector_size__(32), __aligned__(32)));\n\ntypedef int32_t __m128i_u __attribute__((__vector_size__(16), __aligned__(1)));\ntypedef int32_t __m256i_u __attribute__((__vector_size__(32), __aligned__(1)));\n\ntypedef struct {\n  __m128d v0;\n  __m128d v1;\n} __m256d_internal;\n\ntypedef struct {\n  __m128 v0;\n  __m128 v1;\n} __m256_internal;\n\ntypedef struct {\n    __m128i v0;\n    __m128i v1;\n} __m256i_internal;\n\nstatic __inline__ __m256_internal __m256_to_internal(__m256 a) {\n  union {\n    __m256 in;\n    __m256_internal out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nstatic __inline__ __m256 __m256_from_internal(__m256_internal a) {\n  union {\n    __m256_internal in;\n    __m256 out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nstatic __inline__ __m256d_internal __m256d_to_internal(__m256d a) {\n  union {\n    __m256d in;\n    __m256d_internal out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nstatic __inline__ __m256d __m256d_from_internal(__m256d_internal a) {\n  union {\n    __m256d_internal in;\n    __m256d out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nstatic __inline__ __m256i_internal __m256i_to_internal(__m256i a) {\n  union {\n    __m256i in;\n    __m256i_internal out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nstatic __inline__ __m256i __m256i_from_internal(__m256i_internal a) {\n  union {\n    __m256i_internal in;\n    __m256i out;\n  } ret;\n  ret.in = a;\n  return ret.out;\n}\n\nunion __m256_data {\n  __m256i int_view;\n  __m256d double_view;\n  __m256 float_view;\n  __m128i_u int_u_view;\n};\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_add_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_add_pd(a.v0, b.v0);\n  ret.v1 = _mm_add_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_add_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_add_ps(a.v0, b.v0);\n  ret.v1 = _mm_add_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_sub_pd(a.v0, b.v0);\n  ret.v1 = _mm_sub_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_sub_ps(a.v0, b.v0);\n  ret.v1 = _mm_sub_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_addsub_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_addsub_pd(a.v0, b.v0);\n  ret.v1 = _mm_addsub_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_addsub_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_addsub_ps(a.v0, b.v0);\n  ret.v1 = _mm_addsub_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_div_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_div_pd(a.v0, b.v0);\n  ret.v1 = _mm_div_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_div_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_div_ps(a.v0, b.v0);\n  ret.v1 = _mm_div_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_max_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_max_pd(a.v0, b.v0);\n  ret.v1 = _mm_max_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_max_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_max_ps(a.v0, b.v0);\n  ret.v1 = _mm_max_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_min_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_min_pd(a.v0, b.v0);\n  ret.v1 = _mm_min_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_min_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_min_ps(a.v0, b.v0);\n  ret.v1 = _mm_min_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_mul_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_mul_pd(a.v0, b.v0);\n  ret.v1 = _mm_mul_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_mul_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_mul_ps(a.v0, b.v0);\n  ret.v1 = _mm_mul_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_sqrt_pd(__m256d __a) {\n  __m256d_internal ret, a;\n  a = __m256d_to_internal(__a);\n  ret.v0 = _mm_sqrt_pd(a.v0);\n  ret.v1 = _mm_sqrt_pd(a.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_sqrt_ps(__m256 __a) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_sqrt_ps(a.v0);\n  ret.v1 = _mm_sqrt_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_rsqrt_ps(__m256 __a) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_rsqrt_ps(a.v0);\n  ret.v1 = _mm_rsqrt_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_rcp_ps(__m256 __a) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_rcp_ps(a.v0);\n  ret.v1 = _mm_rcp_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_round_pd(__m256d __a, int __rounding) {\n  __m256d_internal ret, a;\n  a = __m256d_to_internal(__a);\n  ret.v0 = _mm_round_pd(a.v0, __rounding);\n  ret.v1 = _mm_round_pd(a.v1, __rounding);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_round_ps(__m256 __a, int __rounding) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_round_ps(a.v0, __rounding);\n  ret.v1 = _mm_round_ps(a.v1, __rounding);\n  return __m256_from_internal(ret);\n}\n\n#define _mm256_ceil_pd(V) _mm256_round_pd((V), _MM_FROUND_CEIL)\n#define _mm256_floor_pd(V) _mm256_round_pd((V), _MM_FROUND_FLOOR)\n#define _mm256_ceil_ps(V) _mm256_round_ps((V), _MM_FROUND_CEIL)\n#define _mm256_floor_ps(V) _mm256_round_ps((V), _MM_FROUND_FLOOR)\n\nstatic __inline__ __m256d\n  __attribute__((__always_inline__, __nodebug__)) _mm256_and_pd(__m256d __a,\n                                                                __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_and_pd(a.v0, b.v0);\n  ret.v1 = _mm_and_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_and_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_and_ps(a.v0, b.v0);\n  ret.v1 = _mm_and_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_andnot_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_andnot_pd(a.v0, b.v0);\n  ret.v1 = _mm_andnot_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_andnot_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_andnot_ps(a.v0, b.v0);\n  ret.v1 = _mm_andnot_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_or_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_or_pd(a.v0, b.v0);\n  ret.v1 = _mm_or_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_or_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_or_ps(a.v0, b.v0);\n  ret.v1 = _mm_or_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_xor_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_xor_pd(a.v0, b.v0);\n  ret.v1 = _mm_xor_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_xor_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_xor_ps(a.v0, b.v0);\n  ret.v1 = _mm_xor_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_hadd_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_hadd_pd(a.v0, b.v0);\n  ret.v1 = _mm_hadd_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_hadd_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_hadd_ps(a.v0, b.v0);\n  ret.v1 = _mm_hadd_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_hsub_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_hsub_pd(a.v0, b.v0);\n  ret.v1 = _mm_hsub_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_hsub_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_hsub_ps(a.v0, b.v0);\n  ret.v1 = _mm_hsub_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_permutevar_pd(__m128d __a, __m128i __c) {\n  return (__m128d)wasm_f64x2_make(\n    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 0) >> 1) & 1],\n    ((__f64x2)__a)[(wasm_i64x2_extract_lane(__c, 1) >> 1) & 1]);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_permutevar_pd(__m256d __a, __m256i __c) {\n  __m256d_internal ret, a;\n  __m256i_internal c;\n  a = __m256d_to_internal(__a);\n  c = __m256i_to_internal(__c);\n  ret.v0 = _mm_permutevar_pd(a.v0, c.v0);\n  ret.v1 = _mm_permutevar_pd(a.v1, c.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_permutevar_ps(__m128 __a, __m128i __c) {\n  return (__m128)wasm_f32x4_make(\n    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 0) & 3],\n    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 1) & 3],\n    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 2) & 3],\n    ((__f32x4)__a)[wasm_i32x4_extract_lane(__c, 3) & 3]);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_permutevar_ps(__m256 __a, __m256i __c) {\n  __m256_internal ret, a;\n  __m256i_internal c;\n  a = __m256_to_internal(__a);\n  c = __m256i_to_internal(__c);\n  ret.v0 = _mm_permutevar_ps(a.v0, c.v0);\n  ret.v1 = _mm_permutevar_ps(a.v1, c.v1);\n  return __m256_from_internal(ret);\n}\n\n#define _mm_permute_pd(__a, __imm)                                             \\\n  ((__m128d)wasm_i64x2_shuffle(                                                \\\n    (__m128d)(__a), (__m128d)(__a), ((__imm) & 1), (((__imm) >> 1) & 1)))\n\n#define _mm256_permute_pd(__A, __imm)                                          \\\n  __extension__({                                                              \\\n    __m256d_internal __a = __m256d_to_internal(__A);                             \\\n    _mm256_set_m128d(_mm_permute_pd(__a.v1, (__imm) >> 2),                     \\\n                     _mm_permute_pd(__a.v0, (__imm)));                         \\\n  })\n\n#define _mm_permute_ps(__a, __imm)                                             \\\n  ((__m128)wasm_i32x4_shuffle((__m128)(__a),                                   \\\n                              (__m128)(__a),                                   \\\n                              ((__imm) & 3),                                   \\\n                              (((__imm) >> 2) & 3),                            \\\n                              (((__imm) >> 4) & 3),                            \\\n                              (((__imm) >> 6) & 3)))\n\n#define _mm256_permute_ps(__A, __imm)                                          \\\n  __extension__({                                                              \\\n    __m256_internal __a = __m256_to_internal(__A);                               \\\n    _mm256_set_m128(_mm_permute_ps(__a.v1, (__imm)),                           \\\n                    _mm_permute_ps(__a.v0, (__imm)));                          \\\n  })\n\nstatic __inline__ __m128d\n__avx_select4d(__m256d __a, __m256d __b, const int imm8) {\n  __m256d_internal a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  switch (imm8 & 0xF) {\n    case 0:\n    case 4:\n      return a.v0;\n    case 1:\n    case 5:\n      return a.v1;\n    case 2:\n    case 6:\n      return b.v0;\n    case 3:\n    case 7:\n      return b.v1;\n    default:\n      return (__m128d)wasm_i64x2_const_splat(0);\n  }\n}\n\nstatic __inline__ __m128 __avx_select4(__m256 __a, __m256 __b, const int imm8) {\n  __m256_internal a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  switch (imm8 & 0xF) {\n    case 0:\n    case 4:\n      return a.v0;\n    case 1:\n    case 5:\n      return a.v1;\n    case 2:\n    case 6:\n      return b.v0;\n    case 3:\n    case 7:\n      return b.v1;\n    default:\n      return (__m128)wasm_i64x2_const_splat(0);\n  }\n}\n\nstatic __inline__ __m128i\n__avx_select4i(__m256i __a, __m256i __b, const int imm8) {\n  __m256i_internal a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  switch (imm8 & 0xF) {\n    case 0:\n    case 4:\n      return a.v0;\n    case 1:\n    case 5:\n      return a.v1;\n    case 2:\n    case 6:\n      return b.v0;\n    case 3:\n    case 7:\n      return b.v1;\n    default:\n      return wasm_i64x2_const_splat(0);\n  }\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_permute2f128_pd(__m256d __a, __m256d __b, const int imm8) {\n  __m256d_internal ret;\n  ret.v0 = __avx_select4d(__a, __b, imm8);\n  ret.v1 = __avx_select4d(__a, __b, imm8 >> 4);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_permute2f128_ps(__m256 __a, __m256 __b, const int imm8) {\n  __m256_internal ret;\n  ret.v0 = __avx_select4(__a, __b, imm8);\n  ret.v1 = __avx_select4(__a, __b, imm8 >> 4);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_permute2f128_si256(__m256i __a, __m256i __b, const int imm8) {\n  __m256i_internal ret;\n  ret.v0 = __avx_select4i(__a, __b, imm8);\n  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_blend_pd(__A, __B, imm8)                                        \\\n  __extension__({                                                              \\\n    __m256d_internal __a = __m256d_to_internal(__A);                             \\\n    __m256d_internal __b = __m256d_to_internal(__B);                             \\\n    _mm256_set_m128d(_mm_blend_pd(__a.v1, __b.v1, (imm8) >> 2),                \\\n                     _mm_blend_pd(__a.v0, __b.v0, (imm8)));                    \\\n  })\n\n#define _mm256_blend_ps(__A, __B, imm)                                         \\\n  __extension__({                                                              \\\n    __m256_internal __a = __m256_to_internal(__A);                               \\\n    __m256_internal __b = __m256_to_internal(__B);                               \\\n    _mm256_set_m128(_mm_blend_ps(__a.v1, __b.v1, (imm) >> 4),                  \\\n                    _mm_blend_ps(__a.v0, __b.v0, (imm)));                      \\\n  })\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_blendv_pd(__m256d __a, __m256d __b, __m256d __c) {\n  __m256d_internal ret, a, b, c;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  c = __m256d_to_internal(__c);\n  ret.v0 = _mm_blendv_pd(a.v0, b.v0, c.v0);\n  ret.v1 = _mm_blendv_pd(a.v1, b.v1, c.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_blendv_ps(__m256 __a, __m256 __b, __m256 __c) {\n  __m256_internal ret, a, b, c;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  c = __m256_to_internal(__c);\n  ret.v0 = _mm_blendv_ps(a.v0, b.v0, c.v0);\n  ret.v1 = _mm_blendv_ps(a.v1, b.v1, c.v1);\n  return __m256_from_internal(ret);\n}\n\n#define _mm256_dp_ps(__A, __B, imm)                                            \\\n  __extension__({                                                              \\\n    __m256_internal __a = __m256_to_internal(__A);                               \\\n    __m256_internal __b = __m256_to_internal(__B);                               \\\n    _mm256_set_m128(_mm_dp_ps(__a.v1, __b.v1, (imm)),                          \\\n                    _mm_dp_ps(__a.v0, __b.v0, (imm)));                         \\\n  })\n\n#define _mm256_shuffle_ps(__A, __B, mask)                                      \\\n  __extension__({                                                              \\\n    __m256_internal __a = __m256_to_internal(__A);                               \\\n    __m256_internal __b = __m256_to_internal(__B);                               \\\n    _mm256_set_m128(_mm_shuffle_ps(__a.v1, __b.v1, (mask)),                    \\\n                    _mm_shuffle_ps(__a.v0, __b.v0, (mask)));                   \\\n  })\n\n#define _mm256_shuffle_pd(__A, __B, mask)                                      \\\n  __extension__({                                                              \\\n    __m256d_internal __a = __m256d_to_internal(__A);                             \\\n    __m256d_internal __b = __m256d_to_internal(__B);                             \\\n    _mm256_set_m128d(_mm_shuffle_pd(__a.v1, __b.v1, (mask) >> 2),              \\\n                     _mm_shuffle_pd(__a.v0, __b.v0, (mask)));                  \\\n  })\n\n#define _CMP_EQ_OQ 0\n#define _CMP_LT_OS 1\n#define _CMP_LE_OS 2\n#define _CMP_UNORD_Q 3\n#define _CMP_NEQ_UQ 4\n#define _CMP_NLT_US 5\n#define _CMP_NLE_US 6\n#define _CMP_ORD_Q 7\n#define _CMP_EQ_UQ 8\n#define _CMP_NGE_US 9\n#define _CMP_NGT_US 10\n#define _CMP_FALSE_OQ 11\n#define _CMP_NEQ_OQ 12\n#define _CMP_GE_OS 13\n#define _CMP_GT_OS 14\n#define _CMP_TRUE_UQ 15\n#define _CMP_EQ_OS 16\n#define _CMP_LT_OQ 17\n#define _CMP_LE_OQ 18\n#define _CMP_UNORD_S 19\n#define _CMP_NEQ_US 20\n#define _CMP_NLT_UQ 21\n#define _CMP_NLE_UQ 22\n#define _CMP_ORD_S 23\n#define _CMP_EQ_US 24\n#define _CMP_NGE_UQ 25\n#define _CMP_NGT_UQ 26\n#define _CMP_FALSE_OS 27\n#define _CMP_NEQ_OS 28\n#define _CMP_GE_OQ 29\n#define _CMP_GT_OQ 30\n#define _CMP_TRUE_US 31\n\n#define _mm_cmp_pd(__a, __b, __imm)                                            \\\n  __extension__({                                                              \\\n    __m128d __ret;                                                             \\\n    switch ((__imm)) {                                                         \\\n      case _CMP_EQ_OQ:                                                         \\\n      case _CMP_EQ_OS:                                                         \\\n        __ret = _mm_cmpeq_pd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_EQ_UQ:                                                         \\\n      case _CMP_EQ_US:                                                         \\\n        __ret = _mm_or_pd(_mm_cmpeq_pd((__a), (__b)),                          \\\n                          _mm_cmpunord_pd((__a), (__b)));                      \\\n        break;                                                                 \\\n      case _CMP_LT_OS:                                                         \\\n      case _CMP_LT_OQ:                                                         \\\n        __ret = _mm_cmplt_pd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_LE_OS:                                                         \\\n      case _CMP_LE_OQ:                                                         \\\n        __ret = _mm_cmple_pd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_UNORD_Q:                                                       \\\n      case _CMP_UNORD_S:                                                       \\\n        __ret = _mm_cmpunord_pd((__a), (__b));                                 \\\n        break;                                                                 \\\n      case _CMP_NEQ_UQ:                                                        \\\n      case _CMP_NEQ_US:                                                        \\\n        __ret = _mm_cmpneq_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NEQ_OQ:                                                        \\\n      case _CMP_NEQ_OS:                                                        \\\n        __ret = _mm_andnot_pd(_mm_cmpunord_pd((__a), (__b)),                   \\\n                              _mm_cmpneq_pd((__a), (__b)));                    \\\n        break;                                                                 \\\n      case _CMP_NLT_US:                                                        \\\n      case _CMP_NLT_UQ:                                                        \\\n        __ret = _mm_cmpnlt_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_ORD_Q:                                                         \\\n      case _CMP_ORD_S:                                                         \\\n        __ret = _mm_cmpord_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGE_US:                                                        \\\n      case _CMP_NGE_UQ:                                                        \\\n        __ret = _mm_cmpnge_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGT_US:                                                        \\\n      case _CMP_NGT_UQ:                                                        \\\n        __ret = _mm_cmpngt_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_FALSE_OQ:                                                      \\\n      case _CMP_FALSE_OS:                                                      \\\n        __ret = _mm_setzero_pd();                                              \\\n        break;                                                                 \\\n      case _CMP_GE_OS:                                                         \\\n      case _CMP_GE_OQ:                                                         \\\n        __ret = _mm_cmpge_pd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_GT_OS:                                                         \\\n      case _CMP_GT_OQ:                                                         \\\n        __ret = _mm_cmpgt_pd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_TRUE_UQ:                                                       \\\n      case _CMP_TRUE_US:                                                       \\\n        __ret = (__m128d)wasm_i8x16_splat(0xFF);                               \\\n        break;                                                                 \\\n      case _CMP_NLE_US:                                                        \\\n      case _CMP_NLE_UQ:                                                        \\\n        __ret = _mm_cmpnle_pd((__a), (__b));                                   \\\n        break;                                                                 \\\n    }                                                                          \\\n    __ret;                                                                     \\\n  })\n\n#define _mm_cmp_ps(__a, __b, __imm)                                            \\\n  __extension__({                                                              \\\n    __m128 __ret;                                                              \\\n    switch ((__imm)) {                                                         \\\n      case _CMP_EQ_OQ:                                                         \\\n      case _CMP_EQ_OS:                                                         \\\n        __ret = _mm_cmpeq_ps((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_EQ_UQ:                                                         \\\n      case _CMP_EQ_US:                                                         \\\n        __ret = _mm_or_ps(_mm_cmpeq_ps((__a), (__b)),                          \\\n                          _mm_cmpunord_ps((__a), (__b)));                      \\\n        break;                                                                 \\\n      case _CMP_LT_OS:                                                         \\\n      case _CMP_LT_OQ:                                                         \\\n        __ret = _mm_cmplt_ps((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_LE_OS:                                                         \\\n      case _CMP_LE_OQ:                                                         \\\n        __ret = _mm_cmple_ps((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_UNORD_Q:                                                       \\\n      case _CMP_UNORD_S:                                                       \\\n        __ret = _mm_cmpunord_ps((__a), (__b));                                 \\\n        break;                                                                 \\\n      case _CMP_NEQ_UQ:                                                        \\\n      case _CMP_NEQ_US:                                                        \\\n        __ret = _mm_cmpneq_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NEQ_OQ:                                                        \\\n      case _CMP_NEQ_OS:                                                        \\\n        __ret = _mm_andnot_ps(_mm_cmpunord_ps((__a), (__b)),                   \\\n                              _mm_cmpneq_ps((__a), (__b)));                    \\\n        break;                                                                 \\\n      case _CMP_NLT_US:                                                        \\\n      case _CMP_NLT_UQ:                                                        \\\n        __ret = _mm_cmpnlt_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_ORD_Q:                                                         \\\n      case _CMP_ORD_S:                                                         \\\n        __ret = _mm_cmpord_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGE_US:                                                        \\\n      case _CMP_NGE_UQ:                                                        \\\n        __ret = _mm_cmpnge_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGT_US:                                                        \\\n      case _CMP_NGT_UQ:                                                        \\\n        __ret = _mm_cmpngt_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_FALSE_OQ:                                                      \\\n      case _CMP_FALSE_OS:                                                      \\\n        __ret = _mm_setzero_ps();                                              \\\n        break;                                                                 \\\n      case _CMP_GE_OS:                                                         \\\n      case _CMP_GE_OQ:                                                         \\\n        __ret = _mm_cmpge_ps((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_GT_OS:                                                         \\\n      case _CMP_GT_OQ:                                                         \\\n        __ret = _mm_cmpgt_ps((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_TRUE_UQ:                                                       \\\n      case _CMP_TRUE_US:                                                       \\\n        __ret = (__m128)wasm_i8x16_splat(0xFF);                                \\\n        break;                                                                 \\\n      case _CMP_NLE_US:                                                        \\\n      case _CMP_NLE_UQ:                                                        \\\n        __ret = _mm_cmpnle_ps((__a), (__b));                                   \\\n        break;                                                                 \\\n    }                                                                          \\\n    __ret;                                                                     \\\n  })\n\n#define _mm_cmp_sd(__a, __b, __imm)                                            \\\n  __extension__({                                                              \\\n    __m128d __ret;                                                             \\\n    switch ((__imm)) {                                                         \\\n      case _CMP_EQ_OQ:                                                         \\\n      case _CMP_EQ_OS:                                                         \\\n        __ret = _mm_cmpeq_sd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_EQ_UQ:                                                         \\\n      case _CMP_EQ_US:                                                         \\\n        __ret = _mm_move_sd((__a),                                             \\\n                            _mm_or_pd(_mm_cmpeq_sd((__a), (__b)),              \\\n                                      _mm_cmpunord_sd((__a), (__b))));         \\\n        break;                                                                 \\\n      case _CMP_LT_OS:                                                         \\\n      case _CMP_LT_OQ:                                                         \\\n        __ret = _mm_cmplt_sd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_LE_OS:                                                         \\\n      case _CMP_LE_OQ:                                                         \\\n        __ret = _mm_cmple_sd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_UNORD_Q:                                                       \\\n      case _CMP_UNORD_S:                                                       \\\n        __ret = _mm_cmpunord_sd((__a), (__b));                                 \\\n        break;                                                                 \\\n      case _CMP_NEQ_UQ:                                                        \\\n      case _CMP_NEQ_US:                                                        \\\n        __ret = _mm_cmpneq_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NEQ_OQ:                                                        \\\n      case _CMP_NEQ_OS:                                                        \\\n        __ret = _mm_move_sd((__a),                                             \\\n                            _mm_andnot_pd(_mm_cmpunord_sd((__a), (__b)),       \\\n                                          _mm_cmpneq_sd((__a), (__b))));       \\\n        break;                                                                 \\\n      case _CMP_NLT_US:                                                        \\\n      case _CMP_NLT_UQ:                                                        \\\n        __ret = _mm_cmpnlt_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_ORD_Q:                                                         \\\n      case _CMP_ORD_S:                                                         \\\n        __ret = _mm_cmpord_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGE_US:                                                        \\\n      case _CMP_NGE_UQ:                                                        \\\n        __ret = _mm_cmpnge_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGT_US:                                                        \\\n      case _CMP_NGT_UQ:                                                        \\\n        __ret = _mm_cmpngt_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_FALSE_OQ:                                                      \\\n      case _CMP_FALSE_OS:                                                      \\\n        __ret = _mm_move_sd((__a), _mm_setzero_pd());                          \\\n        break;                                                                 \\\n      case _CMP_GE_OS:                                                         \\\n      case _CMP_GE_OQ:                                                         \\\n        __ret = _mm_cmpge_sd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_GT_OS:                                                         \\\n      case _CMP_GT_OQ:                                                         \\\n        __ret = _mm_cmpgt_sd((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_TRUE_UQ:                                                       \\\n      case _CMP_TRUE_US:                                                       \\\n        __ret = _mm_move_sd((__a), (__m128d)wasm_i8x16_splat(0xFF));           \\\n        break;                                                                 \\\n      case _CMP_NLE_US:                                                        \\\n      case _CMP_NLE_UQ:                                                        \\\n        __ret = _mm_cmpnle_sd((__a), (__b));                                   \\\n        break;                                                                 \\\n    }                                                                          \\\n    __ret;                                                                     \\\n  })\n\n#define _mm_cmp_ss(__a, __b, __imm)                                            \\\n  __extension__({                                                              \\\n    __m128 __ret;                                                              \\\n    switch ((__imm)) {                                                         \\\n      case _CMP_EQ_OQ:                                                         \\\n      case _CMP_EQ_OS:                                                         \\\n        __ret = _mm_cmpeq_ss((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_EQ_UQ:                                                         \\\n      case _CMP_EQ_US:                                                         \\\n        __ret = _mm_move_ss((__a),                                             \\\n                            _mm_or_ps(_mm_cmpeq_ss((__a), (__b)),              \\\n                                      _mm_cmpunord_ss((__a), (__b))));         \\\n        break;                                                                 \\\n      case _CMP_LT_OS:                                                         \\\n      case _CMP_LT_OQ:                                                         \\\n        __ret = _mm_cmplt_ss((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_LE_OS:                                                         \\\n      case _CMP_LE_OQ:                                                         \\\n        __ret = _mm_cmple_ss((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_UNORD_Q:                                                       \\\n      case _CMP_UNORD_S:                                                       \\\n        __ret = _mm_cmpunord_ss((__a), (__b));                                 \\\n        break;                                                                 \\\n      case _CMP_NEQ_UQ:                                                        \\\n      case _CMP_NEQ_US:                                                        \\\n        __ret = _mm_cmpneq_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NEQ_OQ:                                                        \\\n      case _CMP_NEQ_OS:                                                        \\\n        __ret = _mm_move_ss((__a),                                             \\\n                            _mm_andnot_ps(_mm_cmpunord_ss((__a), (__b)),       \\\n                                          _mm_cmpneq_ss((__a), (__b))));       \\\n        break;                                                                 \\\n      case _CMP_NLT_US:                                                        \\\n      case _CMP_NLT_UQ:                                                        \\\n        __ret = _mm_cmpnlt_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_ORD_Q:                                                         \\\n      case _CMP_ORD_S:                                                         \\\n        __ret = _mm_cmpord_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGE_US:                                                        \\\n      case _CMP_NGE_UQ:                                                        \\\n        __ret = _mm_cmpnge_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_NGT_US:                                                        \\\n      case _CMP_NGT_UQ:                                                        \\\n        __ret = _mm_cmpngt_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n      case _CMP_FALSE_OQ:                                                      \\\n      case _CMP_FALSE_OS:                                                      \\\n        __ret = _mm_move_ss((__a), _mm_setzero_ps());                          \\\n        break;                                                                 \\\n      case _CMP_GE_OS:                                                         \\\n      case _CMP_GE_OQ:                                                         \\\n        __ret = _mm_cmpge_ss((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_GT_OS:                                                         \\\n      case _CMP_GT_OQ:                                                         \\\n        __ret = _mm_cmpgt_ss((__a), (__b));                                    \\\n        break;                                                                 \\\n      case _CMP_TRUE_UQ:                                                       \\\n      case _CMP_TRUE_US:                                                       \\\n        __ret = _mm_move_ss((__a), (__m128)wasm_i8x16_splat(0xFF));            \\\n        break;                                                                 \\\n      case _CMP_NLE_US:                                                        \\\n      case _CMP_NLE_UQ:                                                        \\\n        __ret = _mm_cmpnle_ss((__a), (__b));                                   \\\n        break;                                                                 \\\n    }                                                                          \\\n    __ret;                                                                     \\\n  })\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_cmp_pd(__m256d __a, __m256d __b, const int imm8) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_cmp_pd(a.v0, b.v0, imm8);\n  ret.v1 = _mm_cmp_pd(a.v1, b.v1, imm8);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_cmp_ps(__m256 __a, __m256 __b, const int imm8) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_cmp_ps(a.v0, b.v0, imm8);\n  ret.v1 = _mm_cmp_ps(a.v1, b.v1, imm8);\n  return __m256_from_internal(ret);\n}\n\n#define _mm256_extract_epi32(__A, N)                                           \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    ((N) & 0x7) < 4 ? _mm_extract_epi32(__a.v0, (N) & 0x3)                     \\\n                    : _mm_extract_epi32(__a.v1, (N) & 0x3);                    \\\n  })\n\n#define _mm256_extract_epi16(__A, N)                                           \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    ((N) & 0xF) < 8 ? _mm_extract_epi16(__a.v0, (N) & 0x7)                     \\\n                    : _mm_extract_epi16(__a.v1, (N) & 0x7);                    \\\n  })\n\n#define _mm256_extract_epi8(__A, N)                                            \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    ((N) & 0x1F) < 16 ? _mm_extract_epi8(__a.v0, (N) & 0xF)                    \\\n                      : _mm_extract_epi8(__a.v1, (N) & 0xF);                   \\\n  })\n\n#define _mm256_extract_epi64(__A, N)                                           \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    ((N) & 0x3) < 2 ? _mm_extract_epi64(__a.v0, (N) & 0x1)                     \\\n                    : _mm_extract_epi64(__a.v1, (N) & 0x1);                    \\\n  })\n\n#define _mm256_insert_epi32(__A, __I, N)                                       \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    int32_t __i = (__I);                                                       \\\n    ((N) & 0x7) < 4                                                            \\\n      ? _mm256_set_m128i(__a.v1, _mm_insert_epi32(__a.v0, __i, (N) & 0x3))     \\\n      : _mm256_set_m128i(_mm_insert_epi32(__a.v1, __i, (N) & 0x3), __a.v0);    \\\n  })\n\n#define _mm256_insert_epi16(__A, __I, N)                                       \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    int16_t __i = (__I);                                                       \\\n    ((N) & 0xF) < 8                                                            \\\n      ? _mm256_set_m128i(__a.v1, _mm_insert_epi16(__a.v0, __i, (N) & 0x7))     \\\n      : _mm256_set_m128i(_mm_insert_epi16(__a.v1, __i, (N) & 0x7), __a.v0);    \\\n  })\n\n#define _mm256_insert_epi8(__A, __I, N)                                        \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    int8_t __i = (__I);                                                        \\\n    ((N) & 0x1F) < 16                                                          \\\n      ? _mm256_set_m128i(__a.v1, _mm_insert_epi8(__a.v0, __i, (N) & 0xF))      \\\n      : _mm256_set_m128i(_mm_insert_epi8(__a.v1, __i, (N) & 0xF), __a.v0);     \\\n  })\n\n#define _mm256_insert_epi64(__A, __I, N)                                       \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    int64_t __i = (__I);                                                       \\\n    ((N) & 0x3) < 2                                                            \\\n      ? _mm256_set_m128i(__a.v1, _mm_insert_epi64(__a.v0, __i, (N) & 0x1))     \\\n      : _mm256_set_m128i(_mm_insert_epi64(__a.v1, __i, (N) & 0x1), __a.v0);    \\\n  })\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi32_pd(__m128i __a) {\n  __m256d_internal ret;\n  ret.v0 = _mm_cvtepi32_pd(__a);\n  __m128i __a1 = wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);\n  ret.v1 = _mm_cvtepi32_pd(__a1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi32_ps(__m256i __a) {\n  __m256_internal ret;\n  __m256i_internal a = __m256i_to_internal(__a);\n  ret.v0 = _mm_cvtepi32_ps(a.v0);\n  ret.v1 = _mm_cvtepi32_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtpd_ps(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  __m128 low = _mm_cvtpd_ps(a.v0);\n  __m128 high = _mm_cvtpd_ps(a.v1);\n  __m128 ret = (__m128)wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);\n  return ret;\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtps_epi32(__m256 __a) {\n  __m256i_internal ret;\n  __m256_internal a = __m256_to_internal(__a);\n  ret.v0 = _mm_cvtps_epi32(a.v0);\n  ret.v1 = _mm_cvtps_epi32(a.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtps_pd(__m128 __a) {\n  __m256d_internal ret;\n  ret.v0 = _mm_cvtps_pd(__a);\n  __m128 __a1 = (__m128)wasm_i32x4_shuffle(__a, __a, 2, 3, 0, 0);\n  ret.v1 = _mm_cvtps_pd(__a1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvttpd_epi32(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  __m128i low = _mm_cvttpd_epi32(a.v0);\n  __m128i high = _mm_cvttpd_epi32(a.v1);\n  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);\n  return ret;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtpd_epi32(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  __m128i low = _mm_cvtpd_epi32(a.v0);\n  __m128i high = _mm_cvtpd_epi32(a.v1);\n  __m128i ret = wasm_i32x4_shuffle(low, high, 0, 1, 4, 5);\n  return ret;\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvttps_epi32(__m256 __a) {\n  __m256i_internal ret;\n  __m256_internal a = __m256_to_internal(__a);\n  ret.v0 = _mm_cvttps_epi32(a.v0);\n  ret.v1 = _mm_cvttps_epi32(a.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ double __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtsd_f64(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  return _mm_cvtsd_f64(a.v0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtsi256_si32(__m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  return _mm_cvtsi128_si32(a.v0);\n}\n\nstatic __inline__ float __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtss_f32(__m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  return _mm_cvtss_f32(a.v0);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_movehdup_ps(__m256 __a) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_movehdup_ps(a.v0);\n  ret.v1 = _mm_movehdup_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_moveldup_ps(__m256 __a) {\n  __m256_internal ret, a;\n  a = __m256_to_internal(__a);\n  ret.v0 = _mm_moveldup_ps(a.v0);\n  ret.v1 = _mm_moveldup_ps(a.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_movedup_pd(__m256d __a) {\n  __m256d_internal ret, a;\n  a = __m256d_to_internal(__a);\n  ret.v0 = _mm_movedup_pd(a.v0);\n  ret.v1 = _mm_movedup_pd(a.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_unpackhi_pd(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_pd(__m256d __a, __m256d __b) {\n  __m256d_internal ret, a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  ret.v0 = _mm_unpacklo_pd(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_pd(a.v1, b.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_unpackhi_ps(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_ps(__m256 __a, __m256 __b) {\n  __m256_internal ret, a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  ret.v0 = _mm_unpacklo_ps(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_ps(a.v1, b.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testz_pd(__m128d __a, __m128d __b) {\n  v128_t __m =\n    wasm_u64x2_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 63);\n  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testc_pd(__m128d __a, __m128d __b) {\n  v128_t __m =\n    wasm_u64x2_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 63);\n  return wasm_i64x2_extract_lane(__m, 0) & wasm_i64x2_extract_lane(__m, 1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testnzc_pd(__m128d __a, __m128d __b) {\n  v128_t __m = wasm_u64x2_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 63);\n  v128_t __m2 = wasm_u64x2_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 63);\n  return (wasm_i64x2_extract_lane(__m, 0) | wasm_i64x2_extract_lane(__m, 1)) &\n         (wasm_i64x2_extract_lane(__m2, 0) | wasm_i64x2_extract_lane(__m2, 1));\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testz_ps(__m128 __a, __m128 __b) {\n  v128_t __m =\n    wasm_u32x4_shr(wasm_v128_not(wasm_v128_and((v128_t)__a, (v128_t)__b)), 31);\n  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));\n  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));\n  return wasm_i32x4_extract_lane(__m, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testc_ps(__m128 __a, __m128 __b) {\n  v128_t __m =\n    wasm_u32x4_shr(wasm_v128_or(wasm_v128_not((v128_t)__b), (v128_t)__a), 31);\n  __m = wasm_v128_and(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));\n  __m = wasm_v128_and(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));\n  return wasm_i32x4_extract_lane(__m, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm_testnzc_ps(__m128 __a, __m128 __b) {\n  v128_t __m = wasm_u32x4_shr(wasm_v128_and((v128_t)__a, (v128_t)__b), 31);\n  v128_t __m2 = wasm_u32x4_shr(wasm_v128_andnot((v128_t)__b, (v128_t)__a), 31);\n\n  __m = wasm_v128_or(__m, (v128_t)_mm_movehl_ps((__m128)__m, (__m128)__m));\n  __m2 = wasm_v128_or(__m2, (v128_t)_mm_movehl_ps((__m128)__m2, (__m128)__m2));\n  __m = wasm_v128_or(__m, _mm_shuffle_epi32(__m, _MM_SHUFFLE(3, 2, 0, 1)));\n  __m2 = wasm_v128_or(__m2, _mm_shuffle_epi32(__m2, _MM_SHUFFLE(3, 2, 0, 1)));\n\n  return wasm_i32x4_extract_lane(__m, 0) & wasm_i32x4_extract_lane(__m2, 0);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testz_pd(__m256d __a, __m256d __b) {\n  __m256d_internal a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  return _mm_testz_pd(a.v0, b.v0) & _mm_testz_pd(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testc_pd(__m256d __a, __m256d __b) {\n  __m256d_internal a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  return _mm_testc_pd(a.v0, b.v0) & _mm_testc_pd(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testnzc_pd(__m256d __a, __m256d __b) {\n  __m256d_internal a, b;\n  a = __m256d_to_internal(__a);\n  b = __m256d_to_internal(__b);\n  v128_t __m =\n    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 63);\n  v128_t __m1 =\n    wasm_u64x2_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 63);\n  v128_t __m2 =\n    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 63);\n  v128_t __m3 =\n    wasm_u64x2_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 63);\n  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &\n         wasm_v128_any_true(wasm_v128_or(__m2, __m3));\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testz_ps(__m256 __a, __m256 __b) {\n  __m256_internal a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  return _mm_testz_ps(a.v0, b.v0) & _mm_testz_ps(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testc_ps(__m256 __a, __m256 __b) {\n  __m256_internal a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  return _mm_testc_ps(a.v0, b.v0) & _mm_testc_ps(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testnzc_ps(__m256 __a, __m256 __b) {\n  __m256_internal a, b;\n  a = __m256_to_internal(__a);\n  b = __m256_to_internal(__b);\n  v128_t __m =\n    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v0, (v128_t)b.v0), 31);\n  v128_t __m1 =\n    wasm_u32x4_shr(wasm_v128_and((v128_t)a.v1, (v128_t)b.v1), 31);\n  v128_t __m2 =\n    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v0, (v128_t)a.v0), 31);\n  v128_t __m3 =\n    wasm_u32x4_shr(wasm_v128_andnot((v128_t)b.v1, (v128_t)a.v1), 31);\n\n  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &\n         wasm_v128_any_true(wasm_v128_or(__m2, __m3));\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testz_si256(__m256i __a, __m256i __b) {\n  __m256i_internal a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  return _mm_testz_si128(a.v0, b.v0) & _mm_testz_si128(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testc_si256(__m256i __a, __m256i __b) {\n  __m256i_internal a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  return _mm_testc_si128(a.v0, b.v0) & _mm_testc_si128(a.v1, b.v1);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_testnzc_si256(__m256i __a, __m256i __b) {\n  __m256i_internal a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  v128_t __m = wasm_v128_and(a.v0, b.v0);\n  v128_t __m1 = wasm_v128_and(a.v1, b.v1);\n  v128_t __m2 = wasm_v128_andnot(b.v0, a.v0);\n  v128_t __m3 = wasm_v128_andnot(b.v1, a.v1);\n  return wasm_v128_any_true(wasm_v128_or(__m, __m1)) &\n         wasm_v128_any_true(wasm_v128_or(__m2, __m3));\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_movemask_pd(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  return _mm_movemask_pd(a.v0) | (_mm_movemask_pd(a.v1) << 2);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_movemask_ps(__m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  return _mm_movemask_ps(a.v0) | (_mm_movemask_ps(a.v1) << 4);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_zeroall(void) {\n  // Do nothing\n  // when porting any assembly code that would have calls to these functions\n  // around, that assembly code in the first place will not compile.\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_zeroupper(void) {\n  // Do nothing\n  // when porting any assembly code that would have calls to these functions\n  // around, that assembly code in the first place will not compile.\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_broadcast_ss(float const* __a) {\n  return (__m128)wasm_v128_load32_splat(__a);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcast_sd(double const* __a) {\n  __m256d_internal ret;\n  ret.v1 = ret.v0 = (__m128d)wasm_v128_load64_splat(__a);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcast_ss(float const* __a) {\n  __m256_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcast_ss(__a);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcast_pd(__m128d const* __a) {\n  __m256d_internal ret;\n  ret.v1 = ret.v0 = (__m128d)wasm_v128_load(__a);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcast_ps(__m128 const* __a) {\n  __m256_internal ret;\n  ret.v1 = ret.v0 = (__m128)wasm_v128_load(__a);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_load_pd(double const* __p) {\n  __m256d_internal ret;\n  ret.v0 = _mm_load_pd(__p);\n  ret.v1 = _mm_load_pd(__p + 2);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_load_ps(float const* __p) {\n  __m256_internal ret;\n  ret.v0 = _mm_load_ps(__p);\n  ret.v1 = _mm_load_ps(__p + 4);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu_pd(double const* __p) {\n  __m256d_internal ret;\n  ret.v0 = _mm_loadu_pd(__p);\n  ret.v1 = _mm_loadu_pd(__p + 2);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu_ps(float const* __p) {\n  __m256_internal ret;\n  ret.v0 = _mm_loadu_ps(__p);\n  ret.v1 = _mm_loadu_ps(__p + 4);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_load_si256(__m256i const* __p) {\n  __m256i_internal ret;\n  ret.v0 = _mm_load_si128((__m128i const*)__p);\n  ret.v1 = _mm_load_si128(((__m128i const*)__p) + 1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu_si256(__m256i_u const* __p) {\n  __m256i_internal ret;\n  ret.v0 = _mm_loadu_si128((__m128i const*)__p);\n  ret.v1 = _mm_loadu_si128(((__m128i const*)__p) + 1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_lddqu_si256(__m256i_u const* __p) {\n  __m256i_internal ret;\n  ret.v0 = _mm_lddqu_si128((__m128i const*)__p);\n  ret.v1 = _mm_lddqu_si128(((__m128i const*)__p) + 1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_store_pd(double* __p, __m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  _mm_store_pd(__p, a.v0);\n  _mm_store_pd(__p + 2, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_store_ps(float* __p, __m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  _mm_store_ps(__p, a.v0);\n  _mm_store_ps(__p + 4, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu_pd(double* __p, __m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  _mm_storeu_pd(__p, a.v0);\n  _mm_storeu_pd(__p + 2, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu_ps(float* __p, __m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  _mm_storeu_ps(__p, a.v0);\n  _mm_storeu_ps(__p + 4, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_store_si256(__m256i* __p, __m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  _mm_store_si128((__m128i*)__p, a.v0);\n  _mm_store_si128(((__m128i*)__p) + 1, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu_si256(__m256i_u* __p, __m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  _mm_storeu_si128((__m128i*)__p, a.v0);\n  _mm_storeu_si128(((__m128i*)__p) + 1, a.v1);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_maskload_pd(double const* __p, __m128i __m) {\n  // This may cause an out-of-bounds memory load since we first load and\n  // then mask, but since there are no segmentation faults in Wasm memory\n  // accesses, that is ok (as long as we are within the heap bounds -\n  // a negligible limitation in practice)\n  return _mm_and_pd(_mm_load_pd(__p), (__m128d)wasm_i64x2_shr(__m, 63));\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_maskload_pd(double const* __p, __m256i __m) {\n  __m256d_internal ret;\n  __m256i_internal m = __m256i_to_internal(__m);\n  ret.v0 = _mm_maskload_pd(__p, m.v0);\n  ret.v1 = _mm_maskload_pd(__p + 2, m.v1);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_maskload_ps(float const* __p, __m128i __m) {\n  // This may cause an out-of-bounds memory load since we first load and\n  // then mask, but since there are no segmentation faults in Wasm memory\n  // accesses, that is ok (as long as we are within the heap bounds -\n  // a negligible limitation in practice)\n  return _mm_and_ps(_mm_load_ps(__p), (__m128)_mm_srai_epi32(__m, 31));\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_maskload_ps(float const* __p, __m256i __m) {\n  __m256_internal ret;\n  __m256i_internal m = __m256i_to_internal(__m);\n  ret.v0 = _mm_maskload_ps(__p, m.v0);\n  ret.v1 = _mm_maskload_ps(__p + 4, m.v1);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ void\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_maskstore_ps(float* __p, __m128i __m, __m128 __a) {\n  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)\n    __p[0] = wasm_f32x4_extract_lane((v128_t)__a, 0);\n  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)\n    __p[1] = wasm_f32x4_extract_lane((v128_t)__a, 1);\n  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)\n    __p[2] = wasm_f32x4_extract_lane((v128_t)__a, 2);\n  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)\n    __p[3] = wasm_f32x4_extract_lane((v128_t)__a, 3);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_maskstore_ps(float* __p, __m256i __m, __m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  __m256i_internal m = __m256i_to_internal(__m);\n  _mm_maskstore_ps(__p, m.v0, a.v0);\n  _mm_maskstore_ps(__p + 4, m.v1, a.v1);\n}\n\nstatic __inline__ void\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_maskstore_pd(double* __p, __m128i __m, __m128d __a) {\n  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)\n    __p[0] = wasm_f64x2_extract_lane((v128_t)__a, 0);\n  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)\n    __p[1] = wasm_f64x2_extract_lane((v128_t)__a, 1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_maskstore_pd(double* __p, __m256i __m, __m256d __a) {\n  __m256i_internal m = __m256i_to_internal(__m);\n  __m256d_internal a = __m256d_to_internal(__a);\n  _mm_maskstore_pd(__p, m.v0, a.v0);\n  _mm_maskstore_pd(__p + 2, m.v1, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_stream_si256(void* __a, __m256i __b) {\n  __m256i_internal b = __m256i_to_internal(__b);\n  _mm_stream_si128((__m128i*)__a, b.v0);\n  _mm_stream_si128(((__m128i*)__a) + 1, b.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_stream_pd(void* __a, __m256d __b) {\n  __m256d_internal b = __m256d_to_internal(__b);\n  _mm_stream_pd((double*)__a, b.v0);\n  _mm_stream_pd(((double*)__a) + 2, b.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_stream_ps(void* __p, __m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  _mm_stream_ps((float*)__p, a.v0);\n  _mm_stream_ps(((float*)__p) + 4, a.v1);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_undefined_pd(void) {\n  __m256d val;\n  return val;\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_undefined_ps(void) {\n  __m256 val;\n  return val;\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_undefined_si256(void) {\n  __m256i val;\n  return val;\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_set_pd(double __a, double __b, double __c, double __d) {\n  __m256d_internal ret;\n  ret.v0 = _mm_set_pd(__c, __d);\n  ret.v1 = _mm_set_pd(__a, __b);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_set_ps(float __a,\n              float __b,\n              float __c,\n              float __d,\n              float __e,\n              float __f,\n              float __g,\n              float __h) {\n  __m256_internal ret;\n  ret.v0 = _mm_set_ps(__e, __f, __g, __h);\n  ret.v1 = _mm_set_ps(__a, __b, __c, __d);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set_epi32(int __i0,\n                 int __i1,\n                 int __i2,\n                 int __i3,\n                 int __i4,\n                 int __i5,\n                 int __i6,\n                 int __i7) {\n  __m256i_internal ret;\n  ret.v0 = _mm_set_epi32(__i4, __i5, __i6, __i7);\n  ret.v1 = _mm_set_epi32(__i0, __i1, __i2, __i3);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set_epi16(short __w15,\n                 short __w14,\n                 short __w13,\n                 short __w12,\n                 short __w11,\n                 short __w10,\n                 short __w09,\n                 short __w08,\n                 short __w07,\n                 short __w06,\n                 short __w05,\n                 short __w04,\n                 short __w03,\n                 short __w02,\n                 short __w01,\n                 short __w00) {\n  __m256i_internal ret;\n  ret.v0 =\n    _mm_set_epi16(__w07, __w06, __w05, __w04, __w03, __w02, __w01, __w00);\n  ret.v1 =\n    _mm_set_epi16(__w15, __w14, __w13, __w12, __w11, __w10, __w09, __w08);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set_epi8(char __b31,\n                char __b30,\n                char __b29,\n                char __b28,\n                char __b27,\n                char __b26,\n                char __b25,\n                char __b24,\n                char __b23,\n                char __b22,\n                char __b21,\n                char __b20,\n                char __b19,\n                char __b18,\n                char __b17,\n                char __b16,\n                char __b15,\n                char __b14,\n                char __b13,\n                char __b12,\n                char __b11,\n                char __b10,\n                char __b09,\n                char __b08,\n                char __b07,\n                char __b06,\n                char __b05,\n                char __b04,\n                char __b03,\n                char __b02,\n                char __b01,\n                char __b00) {\n  __m256i_internal ret;\n  ret.v0 = _mm_set_epi8(__b15,\n                        __b14,\n                        __b13,\n                        __b12,\n                        __b11,\n                        __b10,\n                        __b09,\n                        __b08,\n                        __b07,\n                        __b06,\n                        __b05,\n                        __b04,\n                        __b03,\n                        __b02,\n                        __b01,\n                        __b00);\n  ret.v1 = _mm_set_epi8(__b31,\n                        __b30,\n                        __b29,\n                        __b28,\n                        __b27,\n                        __b26,\n                        __b25,\n                        __b24,\n                        __b23,\n                        __b22,\n                        __b21,\n                        __b20,\n                        __b19,\n                        __b18,\n                        __b17,\n                        __b16);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set_epi64x(long long __a, long long __b, long long __c, long long __d) {\n  __m256i_internal ret;\n  ret.v0 = _mm_set_epi64x(__c, __d);\n  ret.v1 = _mm_set_epi64x(__a, __b);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_pd(double __a, double __b, double __c, double __d) {\n  return _mm256_set_pd(__d, __c, __b, __a);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_ps(float __a,\n               float __b,\n               float __c,\n               float __d,\n               float __e,\n               float __f,\n               float __g,\n               float __h) {\n  return _mm256_set_ps(__h, __g, __f, __e, __d, __c, __b, __a);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_epi32(int __i0,\n                  int __i1,\n                  int __i2,\n                  int __i3,\n                  int __i4,\n                  int __i5,\n                  int __i6,\n                  int __i7) {\n  return _mm256_set_epi32(__i7, __i6, __i5, __i4, __i3, __i2, __i1, __i0);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_epi16(short __w15,\n                  short __w14,\n                  short __w13,\n                  short __w12,\n                  short __w11,\n                  short __w10,\n                  short __w09,\n                  short __w08,\n                  short __w07,\n                  short __w06,\n                  short __w05,\n                  short __w04,\n                  short __w03,\n                  short __w02,\n                  short __w01,\n                  short __w00) {\n  return _mm256_set_epi16(__w00,\n                          __w01,\n                          __w02,\n                          __w03,\n                          __w04,\n                          __w05,\n                          __w06,\n                          __w07,\n                          __w08,\n                          __w09,\n                          __w10,\n                          __w11,\n                          __w12,\n                          __w13,\n                          __w14,\n                          __w15);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_epi8(char __b31,\n                 char __b30,\n                 char __b29,\n                 char __b28,\n                 char __b27,\n                 char __b26,\n                 char __b25,\n                 char __b24,\n                 char __b23,\n                 char __b22,\n                 char __b21,\n                 char __b20,\n                 char __b19,\n                 char __b18,\n                 char __b17,\n                 char __b16,\n                 char __b15,\n                 char __b14,\n                 char __b13,\n                 char __b12,\n                 char __b11,\n                 char __b10,\n                 char __b09,\n                 char __b08,\n                 char __b07,\n                 char __b06,\n                 char __b05,\n                 char __b04,\n                 char __b03,\n                 char __b02,\n                 char __b01,\n                 char __b00) {\n  return _mm256_set_epi8(__b00,\n                         __b01,\n                         __b02,\n                         __b03,\n                         __b04,\n                         __b05,\n                         __b06,\n                         __b07,\n                         __b08,\n                         __b09,\n                         __b10,\n                         __b11,\n                         __b12,\n                         __b13,\n                         __b14,\n                         __b15,\n                         __b16,\n                         __b17,\n                         __b18,\n                         __b19,\n                         __b20,\n                         __b21,\n                         __b22,\n                         __b23,\n                         __b24,\n                         __b25,\n                         __b26,\n                         __b27,\n                         __b28,\n                         __b29,\n                         __b30,\n                         __b31);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_epi64x(long long __a, long long __b, long long __c, long long __d) {\n  return _mm256_set_epi64x(__d, __c, __b, __a);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_pd(double __w) {\n  __m256d_internal ret;\n  ret.v1 = ret.v0 = (__m128d)wasm_f64x2_splat(__w);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_ps(float __w) {\n  __m256_internal ret;\n  ret.v1 = ret.v0 = (__m128)wasm_f32x4_splat(__w);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_epi32(int __i) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = wasm_i32x4_splat(__i);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_epi16(short __w) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = wasm_i16x8_splat(__w);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_epi8(char __b) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = wasm_i8x16_splat(__b);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set1_epi64x(long long __q) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = wasm_i64x2_splat(__q);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_setzero_pd(void) {\n  __m256d_internal ret;\n  ret.v1 = ret.v0 = _mm_setzero_pd();\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_setzero_ps(void) {\n  __m256_internal ret;\n  ret.v1 = ret.v0 = _mm_setzero_ps();\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setzero_si256(void) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = _mm_setzero_si128();\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_castpd_ps(__m256d __a) {\n  union __m256_data ret;\n  ret.double_view = __a;\n  return ret.float_view;\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_castpd_si256(__m256d __a) {\n  union __m256_data ret;\n  ret.double_view = __a;\n  return ret.int_view;\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_castps_pd(__m256 __a) {\n  union __m256_data ret;\n  ret.float_view = __a;\n  return ret.double_view;\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_castps_si256(__m256 __a) {\n  union __m256_data ret;\n  ret.float_view = __a;\n  return ret.int_view;\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_castsi256_ps(__m256i __a) {\n  union __m256_data ret;\n  ret.int_view = __a;\n  return ret.float_view;\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_castsi256_pd(__m256i __a) {\n  union __m256_data ret;\n  ret.int_view = __a;\n  return ret.double_view;\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm256_castpd256_pd128(__m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  return a.v0;\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm256_castps256_ps128(__m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  return a.v0;\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm256_castsi256_si128(__m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  return a.v0;\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_castpd128_pd256(__m128d __a) {\n  __m256d_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_pd();\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_castps128_ps256(__m128 __a) {\n  __m256_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_ps();\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_castsi128_si256(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_si128();\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_zextpd128_pd256(__m128d __a) {\n  __m256d_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_pd();\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_zextps128_ps256(__m128 __a) {\n  __m256_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_ps();\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_zextsi128_si256(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = __a;\n  ret.v1 = _mm_setzero_si128();\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_insertf128_ps(__m256 __a, __m128 __b, const int imm8) {\n  __m256_internal ret = __m256_to_internal(__a);\n  if (imm8 & 0x1) {\n    ret.v1 = __b;\n  } else {\n    ret.v0 = __b;\n  }\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_insertf128_pd(__m256d __a, __m128d __b, const int imm8) {\n  __m256d_internal ret = __m256d_to_internal(__a);\n  if (imm8 & 0x1) {\n    ret.v1 = __b;\n  } else {\n    ret.v0 = __b;\n  }\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_insertf128_si256(__m256i __a, __m128i __b, const int imm8) {\n  __m256i_internal ret = __m256i_to_internal(__a);\n  if (imm8 & 0x1) {\n    ret.v1 = __b;\n  } else {\n    ret.v0 = __b;\n  }\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm256_extractf128_ps(__m256 __a, const int imm8) {\n  __m256_internal a = __m256_to_internal(__a);\n  if (imm8 & 0x1) {\n    return a.v1;\n  } else {\n    return a.v0;\n  }\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm256_extractf128_pd(__m256d __a, const int imm8) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  if (imm8 & 0x1) {\n    return a.v1;\n  } else {\n    return a.v0;\n  }\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm256_extractf128_si256(__m256i __a, const int imm8) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  if (imm8 & 0x1) {\n    return a.v1;\n  } else {\n    return a.v0;\n  }\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_set_m128(__m128 __hi, __m128 __lo) {\n  __m256_internal ret;\n  ret.v0 = __lo;\n  ret.v1 = __hi;\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_set_m128d(__m128d __hi, __m128d __lo) {\n  __m256d_internal ret;\n  ret.v0 = __lo;\n  ret.v1 = __hi;\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_set_m128i(__m128i __hi, __m128i __lo) {\n  __m256i_internal ret;\n  ret.v0 = __lo;\n  ret.v1 = __hi;\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_m128(__m128 __lo, __m128 __hi) {\n  return _mm256_set_m128(__hi, __lo);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_m128d(__m128d __lo, __m128d __hi) {\n  return (__m256d)_mm256_set_m128d(__hi, __lo);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_setr_m128i(__m128i __lo, __m128i __hi) {\n  return (__m256i)_mm256_set_m128i(__hi, __lo);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu2_m128(float const* __addr_hi, float const* __addr_lo) {\n  return _mm256_set_m128(_mm_loadu_ps(__addr_hi), _mm_loadu_ps(__addr_lo));\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu2_m128d(double const* __addr_hi, double const* __addr_lo) {\n  return _mm256_set_m128d(_mm_loadu_pd(__addr_hi), _mm_loadu_pd(__addr_lo));\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_loadu2_m128i(__m128i_u const* __addr_hi, __m128i_u const* __addr_lo) {\n  return _mm256_set_m128i(_mm_loadu_si128((__m128i const*)__addr_hi),\n                          _mm_loadu_si128((__m128i const*)__addr_lo));\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu2_m128(float* __addr_hi, float* __addr_lo, __m256 __a) {\n  __m256_internal a = __m256_to_internal(__a);\n  _mm_storeu_ps(__addr_lo, a.v0);\n  _mm_storeu_ps(__addr_hi, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu2_m128d(double* __addr_hi, double* __addr_lo, __m256d __a) {\n  __m256d_internal a = __m256d_to_internal(__a);\n  _mm_storeu_pd(__addr_lo, a.v0);\n  _mm_storeu_pd(__addr_hi, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_storeu2_m128i(__m128i_u* __addr_hi, __m128i_u* __addr_lo, __m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  _mm_storeu_si128((__m128i*)__addr_lo, a.v0);\n  _mm_storeu_si128((__m128i*)__addr_hi, a.v1);\n}\n\n#endif /* __emscripten_avxintrin_h__ */\n',
    "avx2intrin.h": '/*\n * Copyright 2024 The Emscripten Authors.  All rights reserved.\n * Emscripten is available under two separate licenses, the MIT license and the\n * University of Illinois/NCSA Open Source License.  Both these licenses can be\n * found in the LICENSE file.\n */\n\n#ifndef __emscripten_immintrin_h__\n#error "Never use <avx2intrin.h> directly; include <immintrin.h> instead."\n#endif\n\n#ifndef __emscripten_avx2intrin_h__\n#define __emscripten_avx2intrin_h__\n\n#ifndef __AVX2__\n#error "AVX2 instruction set not enabled"\n#endif\n\n#define _mm256_mpsadbw_epu8(__A, __B, __imm)                                   \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                           \\\n    __m256i_internal __b = __m256i_to_internal(__B);                           \\\n    _mm256_set_m128i(_mm_mpsadbw_epu8(__a.v1, __b.v1, (__imm) >> 3),           \\\n                     _mm_mpsadbw_epu8(__a.v0, __b.v0, (__imm)));               \\\n  })\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_abs_epi8(__m256i __a) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_abs_epi8(a.v0);\n  ret.v1 = _mm_abs_epi8(a.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_abs_epi16(__m256i __a) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_abs_epi16(a.v0);\n  ret.v1 = _mm_abs_epi16(a.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_abs_epi32(__m256i __a) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_abs_epi32(a.v0);\n  ret.v1 = _mm_abs_epi32(a.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_packs_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_packs_epi16(a.v0, b.v0);\n  ret.v1 = _mm_packs_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_packs_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_packs_epi32(a.v0, b.v0);\n  ret.v1 = _mm_packs_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_packus_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_packus_epi16(a.v0, b.v0);\n  ret.v1 = _mm_packus_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_packus_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_packus_epi32(a.v0, b.v0);\n  ret.v1 = _mm_packus_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_add_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_add_epi8(a.v0, b.v0);\n  ret.v1 = _mm_add_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_add_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_add_epi16(a.v0, b.v0);\n  ret.v1 = _mm_add_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_add_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_add_epi32(a.v0, b.v0);\n  ret.v1 = _mm_add_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_add_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_add_epi64(a.v0, b.v0);\n  ret.v1 = _mm_add_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_adds_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_adds_epi8(a.v0, b.v0);\n  ret.v1 = _mm_adds_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_adds_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_adds_epi16(a.v0, b.v0);\n  ret.v1 = _mm_adds_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_adds_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_adds_epu8(a.v0, b.v0);\n  ret.v1 = _mm_adds_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_adds_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_adds_epu16(a.v0, b.v0);\n  ret.v1 = _mm_adds_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_alignr_epi8(__A, __B, __imm)                                    \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    __m256i_internal __b = __m256i_to_internal(__B);                             \\\n    _mm256_set_m128i(_mm_alignr_epi8(__a.v1, __b.v1, (__imm)),                 \\\n                     _mm_alignr_epi8(__a.v0, __b.v0, (__imm)));                \\\n  })\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_and_si256(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_and_si128(a.v0, b.v0);\n  ret.v1 = _mm_and_si128(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_andnot_si256(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_andnot_si128(a.v0, b.v0);\n  ret.v1 = _mm_andnot_si128(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_avg_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_avg_epu8(a.v0, b.v0);\n  ret.v1 = _mm_avg_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_avg_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_avg_epu16(a.v0, b.v0);\n  ret.v1 = _mm_avg_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_blendv_epi8(__m256i __a, __m256i __b, __m256i __mask) {\n  __m256i_internal ret, a, b, mask;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  mask = __m256i_to_internal(__mask);\n  ret.v0 = _mm_blendv_epi8(a.v0, b.v0, mask.v0);\n  ret.v1 = _mm_blendv_epi8(a.v1, b.v1, mask.v1);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_blend_epi16(__A, __B, __imm)                                    \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    __m256i_internal __b = __m256i_to_internal(__B);                             \\\n    _mm256_set_m128i(_mm_blend_epi16(__a.v1, __b.v1, (__imm)),                 \\\n                     _mm_blend_epi16(__a.v0, __b.v0, (__imm)));                \\\n  })\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpeq_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpeq_epi8(a.v0, b.v0);\n  ret.v1 = _mm_cmpeq_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpeq_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpeq_epi16(a.v0, b.v0);\n  ret.v1 = _mm_cmpeq_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpeq_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpeq_epi32(a.v0, b.v0);\n  ret.v1 = _mm_cmpeq_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpeq_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpeq_epi64(a.v0, b.v0);\n  ret.v1 = _mm_cmpeq_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpgt_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpgt_epi8(a.v0, b.v0);\n  ret.v1 = _mm_cmpgt_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpgt_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpgt_epi16(a.v0, b.v0);\n  ret.v1 = _mm_cmpgt_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpgt_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpgt_epi32(a.v0, b.v0);\n  ret.v1 = _mm_cmpgt_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cmpgt_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_cmpgt_epi64(a.v0, b.v0);\n  ret.v1 = _mm_cmpgt_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hadd_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hadd_epi16(a.v0, b.v0);\n  ret.v1 = _mm_hadd_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hadd_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hadd_epi32(a.v0, b.v0);\n  ret.v1 = _mm_hadd_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hadds_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hadds_epi16(a.v0, b.v0);\n  ret.v1 = _mm_hadds_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hsub_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hsub_epi16(a.v0, b.v0);\n  ret.v1 = _mm_hsub_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hsub_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hsub_epi32(a.v0, b.v0);\n  ret.v1 = _mm_hsub_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_hsubs_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_hsubs_epi16(a.v0, b.v0);\n  ret.v1 = _mm_hsubs_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_maddubs_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_maddubs_epi16(a.v0, b.v0);\n  ret.v1 = _mm_maddubs_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_madd_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_madd_epi16(a.v0, b.v0);\n  ret.v1 = _mm_madd_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epi8(a.v0, b.v0);\n  ret.v1 = _mm_max_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epi16(a.v0, b.v0);\n  ret.v1 = _mm_max_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epi32(a.v0, b.v0);\n  ret.v1 = _mm_max_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epu8(a.v0, b.v0);\n  ret.v1 = _mm_max_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epu16(a.v0, b.v0);\n  ret.v1 = _mm_max_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_max_epu32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_max_epu32(a.v0, b.v0);\n  ret.v1 = _mm_max_epu32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epi8(a.v0, b.v0);\n  ret.v1 = _mm_min_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epi16(a.v0, b.v0);\n  ret.v1 = _mm_min_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epi32(a.v0, b.v0);\n  ret.v1 = _mm_min_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epu8(a.v0, b.v0);\n  ret.v1 = _mm_min_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epu16(a.v0, b.v0);\n  ret.v1 = _mm_min_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_min_epu32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_min_epu32(a.v0, b.v0);\n  ret.v1 = _mm_min_epu32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ int __attribute__((__always_inline__, __nodebug__))\n_mm256_movemask_epi8(__m256i __a) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  return (_mm_movemask_epi8(a.v1) << 16) | _mm_movemask_epi8(a.v0);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi8_epi16(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi8_epi16(__a);\n  ret.v1 = _mm_cvtepi8_epi16(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi8_epi32(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi8_epi32(__a);\n  ret.v1 = _mm_cvtepi8_epi32(_mm_shuffle_epi32(__a, 0xE1));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi8_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi8_epi64(__a);\n  ret.v1 = _mm_cvtepi8_epi64(_mm_srli_epi32(__a, 16));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi16_epi32(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi16_epi32(__a);\n  ret.v1 = _mm_cvtepi16_epi32(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi16_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi16_epi64(__a);\n  ret.v1 = _mm_cvtepi16_epi64(_mm_shuffle_epi32(__a, 0xE1));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepi32_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepi32_epi64(__a);\n  ret.v1 = _mm_cvtepi32_epi64(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu8_epi16(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu8_epi16(__a);\n  ret.v1 = _mm_cvtepu8_epi16(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu8_epi32(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu8_epi32(__a);\n  ret.v1 = _mm_cvtepu8_epi32(_mm_shuffle_epi32(__a, 0xE1));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu8_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu8_epi64(__a);\n  ret.v1 = _mm_cvtepu8_epi64(_mm_srli_epi32(__a, 16));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu16_epi32(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu16_epi32(__a);\n  ret.v1 = _mm_cvtepu16_epi32(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu16_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu16_epi64(__a);\n  ret.v1 = _mm_cvtepu16_epi64(_mm_shuffle_epi32(__a, 0xE1));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_cvtepu32_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v0 = _mm_cvtepu32_epi64(__a);\n  ret.v1 = _mm_cvtepu32_epi64(_mm_shuffle_epi32(__a, 0x4E));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mul_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mul_epi32(a.v0, b.v0);\n  ret.v1 = _mm_mul_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mulhrs_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mulhrs_epi16(a.v0, b.v0);\n  ret.v1 = _mm_mulhrs_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mulhi_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mulhi_epu16(a.v0, b.v0);\n  ret.v1 = _mm_mulhi_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mulhi_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mulhi_epi16(a.v0, b.v0);\n  ret.v1 = _mm_mulhi_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mullo_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mullo_epi16(a.v0, b.v0);\n  ret.v1 = _mm_mullo_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mullo_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mullo_epi32(a.v0, b.v0);\n  ret.v1 = _mm_mullo_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_mul_epu32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_mul_epu32(a.v0, b.v0);\n  ret.v1 = _mm_mul_epu32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_or_si256(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_or_si128(a.v0, b.v0);\n  ret.v1 = _mm_or_si128(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sad_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sad_epu8(a.v0, b.v0);\n  ret.v1 = _mm_sad_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_shuffle_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_shuffle_epi8(a.v0, b.v0);\n  ret.v1 = _mm_shuffle_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_shuffle_epi32(__A, __imm)                                       \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(_mm_shuffle_epi32(__a.v1, (__imm)),                       \\\n                     _mm_shuffle_epi32(__a.v0, (__imm)));                      \\\n  })\n\n#define _mm256_shufflehi_epi16(__A, __imm)                                     \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(_mm_shufflehi_epi16(__a.v1, (__imm)),                     \\\n                     _mm_shufflehi_epi16(__a.v0, (__imm)));                    \\\n  })\n\n#define _mm256_shufflelo_epi16(__A, __imm)                                     \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(_mm_shufflelo_epi16(__a.v1, (__imm)),                     \\\n                     _mm_shufflelo_epi16(__a.v0, (__imm)));                    \\\n  })\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sign_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sign_epi8(a.v0, b.v0);\n  ret.v1 = _mm_sign_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sign_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sign_epi16(a.v0, b.v0);\n  ret.v1 = _mm_sign_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sign_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sign_epi32(a.v0, b.v0);\n  ret.v1 = _mm_sign_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_slli_si256(__A, __imm)                                          \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(_mm_slli_si128(__a.v1, (__imm)),                          \\\n                     _mm_slli_si128(__a.v0, (__imm)));                         \\\n  })\n\n#define _mm256_bslli_epi128(__A, __imm) _mm256_slli_si256(__A, __imm)\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_slli_epi16(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_slli_epi16(a.v0, __count);\n  ret.v1 = _mm_slli_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sll_epi16(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_sll_epi16(a.v0, __count);\n  ret.v1 = _mm_sll_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_slli_epi32(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_slli_epi32(a.v0, __count);\n  ret.v1 = _mm_slli_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sll_epi32(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_sll_epi32(a.v0, __count);\n  ret.v1 = _mm_sll_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_slli_epi64(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_slli_epi64(a.v0, __count);\n  ret.v1 = _mm_slli_epi64(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sll_epi64(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_sll_epi64(a.v0, __count);\n  ret.v1 = _mm_sll_epi64(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srai_epi16(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srai_epi16(a.v0, __count);\n  ret.v1 = _mm_srai_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sra_epi16(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_sra_epi16(a.v0, __count);\n  ret.v1 = _mm_sra_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srai_epi32(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srai_epi32(a.v0, __count);\n  ret.v1 = _mm_srai_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sra_epi32(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_sra_epi32(a.v0, __count);\n  ret.v1 = _mm_sra_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_srli_si256(__A, __imm)                                          \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(_mm_srli_si128(__a.v1, (__imm)),                          \\\n                     _mm_srli_si128(__a.v0, (__imm)));                         \\\n  })\n\n#define _mm256_bsrli_epi128(a, imm) _mm256_srli_si256(a, imm)\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srli_epi16(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srli_epi16(a.v0, __count);\n  ret.v1 = _mm_srli_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srl_epi16(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srl_epi16(a.v0, __count);\n  ret.v1 = _mm_srl_epi16(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srli_epi32(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srli_epi32(a.v0, __count);\n  ret.v1 = _mm_srli_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srl_epi32(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srl_epi32(a.v0, __count);\n  ret.v1 = _mm_srl_epi32(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srli_epi64(__m256i __a, int __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srli_epi64(a.v0, __count);\n  ret.v1 = _mm_srli_epi64(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_srl_epi64(__m256i __a, __m128i __count) {\n  __m256i_internal ret, a;\n  a = __m256i_to_internal(__a);\n  ret.v0 = _mm_srl_epi64(a.v0, __count);\n  ret.v1 = _mm_srl_epi64(a.v1, __count);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sub_epi8(a.v0, b.v0);\n  ret.v1 = _mm_sub_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sub_epi16(a.v0, b.v0);\n  ret.v1 = _mm_sub_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sub_epi32(a.v0, b.v0);\n  ret.v1 = _mm_sub_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_sub_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_sub_epi64(a.v0, b.v0);\n  ret.v1 = _mm_sub_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_subs_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_subs_epi8(a.v0, b.v0);\n  ret.v1 = _mm_subs_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_subs_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_subs_epi16(a.v0, b.v0);\n  ret.v1 = _mm_subs_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_subs_epu8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_subs_epu8(a.v0, b.v0);\n  ret.v1 = _mm_subs_epu8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_subs_epu16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_subs_epu16(a.v0, b.v0);\n  ret.v1 = _mm_subs_epu16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpackhi_epi8(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpackhi_epi16(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpackhi_epi32(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpackhi_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpackhi_epi64(a.v0, b.v0);\n  ret.v1 = _mm_unpackhi_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_epi8(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpacklo_epi8(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_epi8(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_epi16(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpacklo_epi16(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_epi16(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpacklo_epi32(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_epi32(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_unpacklo_epi64(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_unpacklo_epi64(a.v0, b.v0);\n  ret.v1 = _mm_unpacklo_epi64(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_xor_si256(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  ret.v0 = _mm_xor_si128(a.v0, b.v0);\n  ret.v1 = _mm_xor_si128(a.v1, b.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_stream_load_si256(const void* __V) {\n  __m256i_internal ret;\n  ret.v0 = _mm_stream_load_si128((const __m128i*)__V);\n  ret.v1 = _mm_stream_load_si128((const __m128i*)(((const uint8_t*)__V) + 16));\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128 __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastss_ps(__m128 __a) {\n  return (__m128)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);\n}\n\nstatic __inline__ __m128d __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastsd_pd(__m128d __a) {\n  return (__m128d)wasm_i64x2_shuffle(__a, __a, 0, 0);\n}\n\nstatic __inline__ __m256 __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastss_ps(__m128 __a) {\n  __m256_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastss_ps(__a);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m256d __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastsd_pd(__m128d __a) {\n  __m256d_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastsd_pd(__a);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastsi128_si256(__m128i __a) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = __a;\n  return __m256i_from_internal(ret);\n}\n\n#define _mm_broadcastsi128_si256(X) _mm256_broadcastsi128_si256(X)\n\n#define _mm_blend_epi32(__a, __b, __imm8)                                      \\\n  __extension__({                                                              \\\n    (__m128i) __builtin_shufflevector((__i32x4)(__m128i)(__a),                 \\\n                                      (__i32x4)(__m128i)(__b),                 \\\n                                      (((__imm8) & 0x01) ? 4 : 0),             \\\n                                      (((__imm8) & 0x02) ? 5 : 1),             \\\n                                      (((__imm8) & 0x04) ? 6 : 2),             \\\n                                      (((__imm8) & 0x08) ? 7 : 3));            \\\n  })\n\n#define _mm256_blend_epi32(__A, __B, __imm)                                    \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    __m256i_internal __b = __m256i_to_internal(__B);                             \\\n    _mm256_set_m128i(_mm_blend_epi32(__a.v1, __b.v1, (__imm) >> 4),            \\\n                     _mm_blend_epi32(__a.v0, __b.v0, (__imm)));                \\\n  })\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastb_epi8(__m128i __a) {\n  return (__m128i)wasm_i8x16_shuffle(\n    __a, __a, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastw_epi16(__m128i __a) {\n  return (__m128i)wasm_i16x8_shuffle(__a, __a, 0, 0, 0, 0, 0, 0, 0, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastd_epi32(__m128i __a) {\n  return (__m128i)wasm_i32x4_shuffle(__a, __a, 0, 0, 0, 0);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_broadcastq_epi64(__m128i __a) {\n  return (__m128i)wasm_i64x2_shuffle(__a, __a, 0, 0);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastb_epi8(__m128i __a) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastb_epi8(__a);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastw_epi16(__m128i __a) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastw_epi16(__a);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastd_epi32(__m128i __a) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastd_epi32(__a);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_broadcastq_epi64(__m128i __a) {\n  __m256i_internal ret;\n  ret.v1 = ret.v0 = _mm_broadcastq_epi64(__a);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_permutevar8x32_epi32(__m256i __a, __m256i __b) {\n  __m256i_internal ret, a, b;\n  a = __m256i_to_internal(__a);\n  b = __m256i_to_internal(__b);\n  int index[8];\n  int lane[8];\n  for (int i = 0; i < 4; i++) {\n    index[i] = ((__i32x4)b.v0)[i] & 7;\n    index[i + 4] = ((__i32x4)b.v1)[i] & 7;\n  }\n\n  for (int j = 0; j < 8; j++) {\n    lane[j] = index[j] < 4 ? ((__i32x4)(a.v0))[index[j]]\n                           : ((__i32x4)(a.v1))[index[j] - 4];\n  }\n\n  ret.v0 = (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n  ret.v1 = (__m128i)wasm_i32x4_make(lane[4], lane[5], lane[6], lane[7]);\n  return __m256i_from_internal(ret);\n}\n\n#define _mm256_permute4x64_pd(__A, __imm)                                      \\\n  __extension__({                                                              \\\n    __m256d_internal __a = __m256d_to_internal(__A);                             \\\n    _mm256_set_m128d(                                                          \\\n      (__m128d)wasm_i64x2_shuffle(                                             \\\n        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\\n      (__m128d)wasm_i64x2_shuffle(                                             \\\n        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\\n  })\n\nstatic __inline__ __m256\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_permutevar8x32_ps(__m256 __a, __m256i __b) {\n  __m256_internal ret;\n  __m256_internal a = __m256_to_internal(__a);\n  __m256i_internal b = __m256i_to_internal(__b);\n  int index[8];\n  float lane[8];\n  for (int i = 0; i < 4; i++) {\n    index[i] = ((__i32x4)b.v0)[i] & 7;\n    index[i + 4] = ((__i32x4)b.v1)[i] & 7;\n  }\n  for (int j = 0; j < 8; j++) {\n    lane[j] = index[j] < 4 ? ((__f32x4)(a.v0))[index[j]]\n                           : ((__f32x4)(a.v1))[index[j] - 4];\n  }\n  ret.v0 = (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);\n  ret.v1 = (__m128)wasm_f32x4_make(lane[4], lane[5], lane[6], lane[7]);\n  return __m256_from_internal(ret);\n}\n\n#define _mm256_permute4x64_epi64(__A, __imm)                                   \\\n  __extension__({                                                              \\\n    __m256i_internal __a = __m256i_to_internal(__A);                             \\\n    _mm256_set_m128i(                                                          \\\n      wasm_i64x2_shuffle(                                                      \\\n        __a.v0, __a.v1, (((__imm) >> 4) & 3), (((__imm) >> 6) & 3)),           \\\n      wasm_i64x2_shuffle(                                                      \\\n        __a.v0, __a.v1, ((__imm) & 3), (((__imm) >> 2) & 3)));                 \\\n  })\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_permute2x128_si256(__m256i __a, __m256i __b, const int imm8) {\n  __m256i_internal ret;\n  ret.v0 = __avx_select4i(__a, __b, imm8);\n  ret.v1 = __avx_select4i(__a, __b, imm8 >> 4);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm256_extracti128_si256(__m256i __a, const int imm8) {\n  __m256i_internal a = __m256i_to_internal(__a);\n  if (imm8 & 0x1) {\n    return a.v1;\n  } else {\n    return a.v0;\n  }\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_inserti128_si256(__m256i __a, __m128i __b, const int imm8) {\n  __m256i_internal ret = __m256i_to_internal(__a);\n  if (imm8 & 0x1) {\n    ret.v1 = __b;\n  } else {\n    ret.v0 = __b;\n  }\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_maskload_epi32(int32_t const* __p, __m128i __m) {\n  int32_t lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    uint32_t mask = ((__i32x4)__m)[i];\n    lane[i] = ((mask >> 31) & 0x1) ? __p[i] : 0;\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m128i __attribute__((__always_inline__, __nodebug__))\n_mm_maskload_epi64(int64_t const* __p, __m128i __m) {\n  int64_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    uint64_t mask = ((__i64x2)__m)[i];\n    lane[i] = ((mask >> 63) & 0x1) ? __p[i] : 0;\n  }\n  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_maskload_epi32(int const* __p, __m256i __m) {\n  __m256i_internal ret, m;\n  m = __m256i_to_internal(__m);\n  ret.v0 = _mm_maskload_epi32(__p, m.v0);\n  ret.v1 = _mm_maskload_epi32(((int32_t*)__p) + 4, m.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m256i __attribute__((__always_inline__, __nodebug__))\n_mm256_maskload_epi64(long long const* __p, __m256i __m) {\n  __m256i_internal ret, m;\n  m = __m256i_to_internal(__m);\n  ret.v0 = _mm_maskload_epi64(__p, m.v0);\n  ret.v1 = _mm_maskload_epi64(((int64_t*)__p) + 2, m.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ void\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_maskstore_epi32(int* __p, __m128i __m, __m128i __a) {\n  if ((wasm_i32x4_extract_lane(__m, 0) & 0x80000000ull) != 0)\n    __p[0] = wasm_i32x4_extract_lane((v128_t)__a, 0);\n  if ((wasm_i32x4_extract_lane(__m, 1) & 0x80000000ull) != 0)\n    __p[1] = wasm_i32x4_extract_lane((v128_t)__a, 1);\n  if ((wasm_i32x4_extract_lane(__m, 2) & 0x80000000ull) != 0)\n    __p[2] = wasm_i32x4_extract_lane((v128_t)__a, 2);\n  if ((wasm_i32x4_extract_lane(__m, 3) & 0x80000000ull) != 0)\n    __p[3] = wasm_i32x4_extract_lane((v128_t)__a, 3);\n}\n\nstatic __inline__ void\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_maskstore_epi64(long long* __p, __m128i __m, __m128i __a) {\n  if ((wasm_i64x2_extract_lane(__m, 0) & 0x8000000000000000ull) != 0)\n    __p[0] = wasm_i64x2_extract_lane((v128_t)__a, 0);\n  if ((wasm_i64x2_extract_lane(__m, 1) & 0x8000000000000000ull) != 0)\n    __p[1] = wasm_i64x2_extract_lane((v128_t)__a, 1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_maskstore_epi32(int* __p, __m256i __m, __m256i __a) {\n  __m256i_internal m, a;\n  m = __m256i_to_internal(__m);\n  a = __m256i_to_internal(__a);\n  _mm_maskstore_epi32(__p, m.v0, a.v0);\n  _mm_maskstore_epi32(((int32_t*)__p) + 4, m.v1, a.v1);\n}\n\nstatic __inline__ void __attribute__((__always_inline__, __nodebug__))\n_mm256_maskstore_epi64(long long* __p, __m256i __m, __m256i __a) {\n  __m256i_internal m, a;\n  m = __m256i_to_internal(__m);\n  a = __m256i_to_internal(__a);\n  _mm_maskstore_epi64(__p, m.v0, a.v0);\n  _mm_maskstore_epi64(((int64_t*)__p) + 2, m.v1, a.v1);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_sllv_epi32(__m128i __a, __m128i __count) {\n  int32_t lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    uint32_t shift = ((__u32x4)__count)[i];\n    lane[i] = shift < 32 ? ((__u32x4)__a)[i] << shift : 0;\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_sllv_epi32(__m256i __a, __m256i __count) {\n  __m256i_internal ret, a, count;\n  a = __m256i_to_internal(__a);\n  count = __m256i_to_internal(__count);\n  ret.v0 = _mm_sllv_epi32(a.v0, count.v0);\n  ret.v1 = _mm_sllv_epi32(a.v1, count.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_sllv_epi64(__m128i __a, __m128i __count) {\n\n  int64_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    uint64_t shift = (uint64_t)((__u64x2)__count)[i];\n    lane[i] = shift < 64 ? ((__u64x2)__a)[i] << shift : 0;\n  }\n  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_sllv_epi64(__m256i __a, __m256i __count) {\n  __m256i_internal ret, a, count;\n  a = __m256i_to_internal(__a);\n  count = __m256i_to_internal(__count);\n  ret.v0 = _mm_sllv_epi64(a.v0, count.v0);\n  ret.v1 = _mm_sllv_epi64(a.v1, count.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_srav_epi32(__m128i __a, __m128i __count) {\n  int32_t lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    uint32_t shift = ((__u32x4)__count)[i];\n    shift = shift < 31 ? shift : 31;\n    lane[i] = ((__i32x4)__a)[i] >> shift;\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_srav_epi32(__m256i __a, __m256i __count) {\n  __m256i_internal ret, a, count;\n  a = __m256i_to_internal(__a);\n  count = __m256i_to_internal(__count);\n  ret.v0 = _mm_srav_epi32(a.v0, count.v0);\n  ret.v1 = _mm_srav_epi32(a.v1, count.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_srlv_epi32(__m128i __a, __m128i __count) {\n  int32_t lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    uint32_t shift = ((__u32x4)__count)[i];\n    lane[i] = shift < 32 ? ((__u32x4)__a)[i] >> shift : 0;\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_srlv_epi32(__m256i __a, __m256i __count) {\n  __m256i_internal ret, a, count;\n  a = __m256i_to_internal(__a);\n  count = __m256i_to_internal(__count);\n  ret.v0 = _mm_srlv_epi32(a.v0, count.v0);\n  ret.v1 = _mm_srlv_epi32(a.v1, count.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_srlv_epi64(__m128i __a, __m128i __count) {\n  int64_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    uint64_t shift = ((__u64x2)__count)[i];\n    lane[i] = shift < 64 ? ((__u64x2)__a)[i] >> shift : 0;\n  }\n  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_srlv_epi64(__m256i __a, __m256i __count) {\n  __m256i_internal ret, a, count;\n  a = __m256i_to_internal(__a);\n  count = __m256i_to_internal(__count);\n  ret.v0 = _mm_srlv_epi64(a.v0, count.v0);\n  ret.v1 = _mm_srlv_epi64(a.v1, count.v1);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i32gather_pd(__m128d src,\n                        const double* base_addr,\n                        __m128i vindex,\n                        __m128d mask,\n                        const int scale) {\n  double lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i64x2)mask)[i] >> 63) & 0x1) {\n      double* addr =\n        (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                          (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__f64x2)src)[i];\n    }\n  }\n  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i32gather_pd(__m256d __src,\n                           const double* base_addr,\n                           __m128i vindex,\n                           __m256d __mask,\n                           const int scale) {\n  __m256d_internal ret, src, mask;\n  src = __m256d_to_internal(__src);\n  mask = __m256d_to_internal(__mask);\n  ret.v0 = _mm_mask_i32gather_pd(src.v0, base_addr, vindex, mask.v0, scale);\n  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);\n  ret.v1 = _mm_mask_i32gather_pd(src.v1, base_addr, vindex1, mask.v1, scale);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i64gather_pd(__m128d src,\n                        const double* base_addr,\n                        __m128i vindex,\n                        __m128d mask,\n                        const int scale) {\n  double lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i64x2)mask)[i] >> 63) & 0x1) {\n      double* addr =\n        (double*)((uint8_t*)base_addr +\n                  ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__f64x2)src)[i];\n    }\n  }\n  return (__m128d)wasm_f64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i64gather_pd(__m256d __src,\n                           const double* base_addr,\n                           __m256i __vindex,\n                           __m256d __mask,\n                           const int scale) {\n  __m256d_internal ret, src, mask;\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  src = __m256d_to_internal(__src);\n  mask = __m256d_to_internal(__mask);\n  ret.v0 = _mm_mask_i64gather_pd(src.v0, base_addr, vindex.v0, mask.v0, scale);\n  ret.v1 = _mm_mask_i64gather_pd(src.v1, base_addr, vindex.v1, mask.v1, scale);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i32gather_ps(__m128 src,\n                        const float* base_addr,\n                        __m128i vindex,\n                        __m128 mask,\n                        const int scale) {\n  float lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      float* addr =\n        (float*)((uint8_t*)base_addr +\n                 (int64_t)(((__i32x4)vindex)[i]) * (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__f32x4)src)[i];\n    }\n  }\n  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m256\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i32gather_ps(__m256 __src,\n                           const float* base_addr,\n                           __m256i __vindex,\n                           __m256 __mask,\n                           const int scale) {\n  __m256_internal ret, src, mask;\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  src = __m256_to_internal(__src);\n  mask = __m256_to_internal(__mask);\n  ret.v0 = _mm_mask_i32gather_ps(src.v0, base_addr, vindex.v0, mask.v0, scale);\n  ret.v1 = _mm_mask_i32gather_ps(src.v1, base_addr, vindex.v1, mask.v1, scale);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i64gather_ps(__m128 src,\n                        const float* base_addr,\n                        __m128i vindex,\n                        __m128 mask,\n                        const int scale) {\n  float lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      float* addr =\n        (float*)((uint8_t*)base_addr +\n                 ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__f32x4)src)[i];\n    }\n  }\n  return (__m128)wasm_f32x4_make(lane[0], lane[1], 0, 0);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i64gather_ps(__m128 src,\n                           const float* base_addr,\n                           __m256i __vindex,\n                           __m128 mask,\n                           const int scale) {\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  float lane[4];\n  __m128i current_vindex;\n  for (size_t i = 0; i < 4; i++) {\n    current_vindex = i < 2 ? vindex.v0 : vindex.v1;\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      float* addr =\n        (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *\n                                         (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__f32x4)src)[i];\n    }\n  }\n  return (__m128)wasm_f32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i32gather_epi32(__m128i src,\n                           const int* base_addr,\n                           __m128i vindex,\n                           __m128i mask,\n                           const int scale) {\n  int32_t lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      int32_t* addr =\n        (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                           (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__i32x4)src)[i];\n    }\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i32gather_epi32(__m256i __src,\n                              const int* base_addr,\n                              __m256i __vindex,\n                              __m256i __mask,\n                              const int scale) {\n  __m256i_internal ret, src, vindex, mask;\n  src = __m256i_to_internal(__src);\n  vindex = __m256i_to_internal(__vindex);\n  mask = __m256i_to_internal(__mask);\n  ret.v0 =\n    _mm_mask_i32gather_epi32(src.v0, base_addr, vindex.v0, mask.v0, scale);\n  ret.v1 =\n    _mm_mask_i32gather_epi32(src.v1, base_addr, vindex.v1, mask.v1, scale);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i64gather_epi32(__m128i src,\n                           const int* base_addr,\n                           __m128i vindex,\n                           __m128i mask,\n                           const int scale) {\n  int32_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      int32_t* addr =\n        (int32_t*)((uint8_t*)base_addr +\n                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__i32x4)src)[i];\n    }\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], 0, 0);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i64gather_epi32(__m128i src,\n                              const int* base_addr,\n                              __m256i __vindex,\n                              __m128i mask,\n                              const int scale) {\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  int32_t lane[4];\n  __m128i current_vindex;\n  for (size_t i = 0; i < 4; i++) {\n    current_vindex = i < 2 ? vindex.v0 : vindex.v1;\n    if ((((__i32x4)mask)[i] >> 31) & 0x1) {\n      int32_t* addr =\n        (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *\n                                           (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__i32x4)src)[i];\n    }\n  }\n  return (__m128i)wasm_i32x4_make(lane[0], lane[1], lane[2], lane[3]);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i32gather_epi64(__m128i src,\n                           const long long* base_addr,\n                           __m128i vindex,\n                           __m128i mask,\n                           const int scale) {\n  int64_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i64x2)mask)[i] >> 63) & 0x1) {\n      int64_t* addr =\n        (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                           (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__i64x2)src)[i];\n    }\n  }\n  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i32gather_epi64(__m256i __src,\n                              const long long* base_addr,\n                              __m128i vindex,\n                              __m256i __mask,\n                              const int scale) {\n  __m256i_internal ret, src, mask;\n  src = __m256i_to_internal(__src);\n  mask = __m256i_to_internal(__mask);\n  ret.v0 = _mm_mask_i32gather_epi64(src.v0, base_addr, vindex, mask.v0, scale);\n  __m128i vindex1 = (__m128i)wasm_i32x4_shuffle(vindex, vindex, 2, 3, 0, 1);\n  ret.v1 = _mm_mask_i32gather_epi64(src.v1, base_addr, vindex1, mask.v1, scale);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_mask_i64gather_epi64(__m128i src,\n                           const long long* base_addr,\n                           __m128i vindex,\n                           __m128i mask,\n                           const int scale) {\n  int64_t lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    if ((((__i64x2)mask)[i] >> 63) & 0x1) {\n      int64_t* addr =\n        (int64_t*)((uint8_t*)base_addr +\n                   ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n      lane[i] = *addr;\n    } else {\n      lane[i] = ((__i64x2)src)[i];\n    }\n  }\n  return (__m128i)wasm_i64x2_make(lane[0], lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_mask_i64gather_epi64(__m256i __src,\n                              const long long* base_addr,\n                              __m256i __vindex,\n                              __m256i __mask,\n                              const int scale) {\n  __m256i_internal ret, src, vindex, mask;\n  src = __m256i_to_internal(__src);\n  vindex = __m256i_to_internal(__vindex);\n  mask = __m256i_to_internal(__mask);\n  ret.v0 =\n    _mm_mask_i64gather_epi64(src.v0, base_addr, vindex.v0, mask.v0, scale);\n  ret.v1 =\n    _mm_mask_i64gather_epi64(src.v1, base_addr, vindex.v1, mask.v1, scale);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i32gather_pd(const double* base_addr, __m128i vindex, const int scale) {\n  double* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                                (uint64_t)((uint32_t)scale));\n  }\n  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);\n}\n\nstatic __inline__ __m256d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i32gather_pd(const double* base_addr,\n                      __m128i vindex,\n                      const int scale) {\n  __m256d_internal ret;\n  double* lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    lane[i] = (double*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                                (uint64_t)((uint32_t)scale));\n  }\n  ret.v0 = (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);\n  ret.v1 = (__m128d)wasm_f64x2_make(*lane[2], *lane[3]);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i64gather_pd(const double* base_addr, __m128i vindex, const int scale) {\n  double* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (double*)((uint8_t*)base_addr +\n                        ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n  }\n  return (__m128d)wasm_f64x2_make(*lane[0], *lane[1]);\n}\n\nstatic __inline__ __m256d\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i64gather_pd(const double* base_addr,\n                      __m256i __vindex,\n                      const int scale) {\n  __m256d_internal ret;\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  ret.v0 = _mm_i64gather_pd(base_addr, vindex.v0, scale);\n  ret.v1 = _mm_i64gather_pd(base_addr, vindex.v1, scale);\n  return __m256d_from_internal(ret);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i32gather_ps(const float* base_addr, __m128i vindex, const int scale) {\n  float* lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    lane[i] = (float*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                               (uint64_t)((uint32_t)scale));\n  }\n  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);\n}\n\nstatic __inline__ __m256\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i32gather_ps(const float* base_addr, __m256i __vindex, const int scale) {\n  __m256_internal ret;\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  ret.v0 = _mm_i32gather_ps(base_addr, vindex.v0, scale);\n  ret.v1 = _mm_i32gather_ps(base_addr, vindex.v1, scale);\n  return __m256_from_internal(ret);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i64gather_ps(const float* base_addr, __m128i vindex, const int scale) {\n  float* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (float*)((uint8_t*)base_addr +\n                       ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n  }\n  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], 0, 0);\n}\n\nstatic __inline__ __m128\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i64gather_ps(const float* base_addr, __m256i __vindex, const int scale) {\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  float* lane[4];\n  __m128i current_vindex;\n  for (size_t i = 0; i < 4; i++) {\n    current_vindex = i < 2 ? vindex.v0 : vindex.v1;\n    lane[i] = (float*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *\n                                               (uint64_t)((uint32_t)scale));\n  }\n  return (__m128)wasm_f32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i32gather_epi32(const int* base_addr, __m128i vindex, const int scale) {\n  int32_t* lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    lane[i] = (int32_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                                 (uint64_t)((uint32_t)scale));\n  }\n  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i32gather_epi32(const int* base_addr,\n                         __m256i __vindex,\n                         const int scale) {\n  __m256i_internal ret;\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  ret.v0 = _mm_i32gather_epi32(base_addr, vindex.v0, scale);\n  ret.v1 = _mm_i32gather_epi32(base_addr, vindex.v1, scale);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i64gather_epi32(const int* base_addr, __m128i vindex, const int scale) {\n  int32_t* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (int32_t*)((uint8_t*)base_addr +\n                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n  }\n  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], 0, 0);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i64gather_epi32(const int* base_addr,\n                         __m256i __vindex,\n                         const int scale) {\n  __m256i_internal vindex = __m256i_to_internal(__vindex);\n  int32_t* lane[4];\n  __m128i current_vindex;\n  for (size_t i = 0; i < 4; i++) {\n    current_vindex = i < 2 ? vindex.v0 : vindex.v1;\n    lane[i] =\n      (int32_t*)((uint8_t*)base_addr + ((__i64x2)current_vindex)[i & 1] *\n                                         (uint64_t)((uint32_t)scale));\n  }\n  return (__m128i)wasm_i32x4_make(*lane[0], *lane[1], *lane[2], *lane[3]);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i32gather_epi64(const long long* base_addr,\n                      __m128i vindex,\n                      const int scale) {\n  int64_t* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                                 (uint64_t)((uint32_t)scale));\n  }\n  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i32gather_epi64(const long long* base_addr,\n                         __m128i vindex,\n                         const int scale) {\n\n  __m256i_internal ret;\n  int64_t* lane[4];\n  for (size_t i = 0; i < 4; i++) {\n    lane[i] = (int64_t*)((uint8_t*)base_addr + (int64_t)(((__i32x4)vindex)[i]) *\n                                                 (uint64_t)((uint32_t)scale));\n  }\n  ret.v0 = (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);\n  ret.v1 = (__m128i)wasm_i64x2_make(*lane[2], *lane[3]);\n  return __m256i_from_internal(ret);\n}\n\nstatic __inline__ __m128i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm_i64gather_epi64(const long long* base_addr,\n                      __m128i vindex,\n                      const int scale) {\n  int64_t* lane[2];\n  for (size_t i = 0; i < 2; i++) {\n    lane[i] = (int64_t*)((uint8_t*)base_addr +\n                         ((__i64x2)vindex)[i] * (uint64_t)((uint32_t)scale));\n  }\n  return (__m128i)wasm_i64x2_make(*lane[0], *lane[1]);\n}\n\nstatic __inline__ __m256i\n  __attribute__((__always_inline__, __nodebug__, DIAGNOSE_SLOW))\n  _mm256_i64gather_epi64(const long long* base_addr,\n                         __m256i __vindex,\n                         const int scale) {\n  __m256i_internal ret, vindex;\n  vindex = __m256i_to_internal(__vindex);\n  ret.v0 = _mm_i64gather_epi64(base_addr, vindex.v0, scale);\n  ret.v1 = _mm_i64gather_epi64(base_addr, vindex.v1, scale);\n  return __m256i_from_internal(ret);\n}\n\n#endif /* __emscripten_avx2intrin_h__ */\n',
    "wasm_simd128.h": `/*===---- wasm_simd128.h - WebAssembly portable SIMD intrinsics ------------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __WASM_SIMD128_H
#define __WASM_SIMD128_H

#include <stdbool.h>
#include <stdint.h>

// User-facing type
typedef int32_t v128_t __attribute__((__vector_size__(16), __aligned__(16)));

// Internal types determined by clang builtin definitions
typedef int32_t __v128_u __attribute__((__vector_size__(16), __aligned__(1)));
typedef signed char __i8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned char __u8x16
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef short __i16x8 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned short __u16x8
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef int __i32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned int __u32x4
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef long long __i64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef unsigned long long __u64x2
    __attribute__((__vector_size__(16), __aligned__(16)));
typedef float __f32x4 __attribute__((__vector_size__(16), __aligned__(16)));
typedef double __f64x2 __attribute__((__vector_size__(16), __aligned__(16)));
typedef __fp16 __f16x8 __attribute__((__vector_size__(16), __aligned__(16)));

typedef signed char __i8x8 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned char __u8x8
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef short __i16x4 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned short __u16x4
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef int __i32x2 __attribute__((__vector_size__(8), __aligned__(8)));
typedef unsigned int __u32x2
    __attribute__((__vector_size__(8), __aligned__(8)));
typedef float __f32x2 __attribute__((__vector_size__(8), __aligned__(8)));

#define __DEFAULT_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("simd128"),        \\
                 __min_vector_width__(128)))

#define __REQUIRE_CONSTANT(c)                                                  \\
  __attribute__((__diagnose_if__(!__builtin_constant_p(c),                     \\
                                 #c " must be constant", "error")))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load(const void *__mem) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_load_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  return ((const struct __wasm_v128_load_struct *)__mem)->__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load8_splat(const void *__mem) {
  struct __wasm_v128_load8_splat_struct {
    uint8_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint8_t __v = ((const struct __wasm_v128_load8_splat_struct *)__mem)->__v;
  return (v128_t)(__u8x16){__v, __v, __v, __v, __v, __v, __v, __v,
                           __v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load16_splat(const void *__mem) {
  struct __wasm_v128_load16_splat_struct {
    uint16_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint16_t __v = ((const struct __wasm_v128_load16_splat_struct *)__mem)->__v;
  return (v128_t)(__u16x8){__v, __v, __v, __v, __v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_splat(const void *__mem) {
  struct __wasm_v128_load32_splat_struct {
    uint32_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint32_t __v = ((const struct __wasm_v128_load32_splat_struct *)__mem)->__v;
  return (v128_t)(__u32x4){__v, __v, __v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_splat(const void *__mem) {
  struct __wasm_v128_load64_splat_struct {
    uint64_t __v;
  } __attribute__((__packed__, __may_alias__));
  uint64_t __v = ((const struct __wasm_v128_load64_splat_struct *)__mem)->__v;
  return (v128_t)(__u64x2){__v, __v};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_load8x8(const void *__mem) {
  struct __wasm_i16x8_load8x8_struct {
    __i8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __i8x8 __v = ((const struct __wasm_i16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_load8x8(const void *__mem) {
  struct __wasm_u16x8_load8x8_struct {
    __u8x8 __v;
  } __attribute__((__packed__, __may_alias__));
  __u8x8 __v = ((const struct __wasm_u16x8_load8x8_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_load16x4(const void *__mem) {
  struct __wasm_i32x4_load16x4_struct {
    __i16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __i16x4 __v = ((const struct __wasm_i32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_load16x4(const void *__mem) {
  struct __wasm_u32x4_load16x4_struct {
    __u16x4 __v;
  } __attribute__((__packed__, __may_alias__));
  __u16x4 __v = ((const struct __wasm_u32x4_load16x4_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_load32x2(const void *__mem) {
  struct __wasm_i64x2_load32x2_struct {
    __i32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __i32x2 __v = ((const struct __wasm_i64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_load32x2(const void *__mem) {
  struct __wasm_u64x2_load32x2_struct {
    __u32x2 __v;
  } __attribute__((__packed__, __may_alias__));
  __u32x2 __v = ((const struct __wasm_u64x2_load32x2_struct *)__mem)->__v;
  return (v128_t) __builtin_convertvector(__v, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load32_zero(const void *__mem) {
  struct __wasm_v128_load32_zero_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_zero_struct *)__mem)->__v;
  return (v128_t)(__i32x4){__v, 0, 0, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_v128_load64_zero(const void *__mem) {
  struct __wasm_v128_load64_zero_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_zero_struct *)__mem)->__v;
  return (v128_t)(__i64x2){__v, 0};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load8_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  int8_t __v = ((const struct __wasm_v128_load8_lane_struct *)__mem)->__v;
  __i8x16 __ret = (__i8x16)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load16_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  int16_t __v = ((const struct __wasm_v128_load16_lane_struct *)__mem)->__v;
  __i16x8 __ret = (__i16x8)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load32_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  int32_t __v = ((const struct __wasm_v128_load32_lane_struct *)__mem)->__v;
  __i32x4 __ret = (__i32x4)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_load64_lane(
    const void *__mem, v128_t __vec, int __i) __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_load64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  int64_t __v = ((const struct __wasm_v128_load64_lane_struct *)__mem)->__v;
  __i64x2 __ret = (__i64x2)__vec;
  __ret[__i] = __v;
  return (v128_t)__ret;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store(void *__mem,
                                                          v128_t __a) {
  // UB-free unaligned access copied from xmmintrin.h
  struct __wasm_v128_store_struct {
    __v128_u __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store_struct *)__mem)->__v = __a;
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store8_lane(void *__mem,
                                                                v128_t __vec,
                                                                int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store8_lane_struct {
    int8_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store8_lane_struct *)__mem)->__v = ((__i8x16)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store16_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store16_lane_struct {
    int16_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store16_lane_struct *)__mem)->__v =
      ((__i16x8)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store32_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store32_lane_struct {
    int32_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store32_lane_struct *)__mem)->__v =
      ((__i32x4)__vec)[__i];
}

static __inline__ void __DEFAULT_FN_ATTRS wasm_v128_store64_lane(void *__mem,
                                                                 v128_t __vec,
                                                                 int __i)
    __REQUIRE_CONSTANT(__i) {
  struct __wasm_v128_store64_lane_struct {
    int64_t __v;
  } __attribute__((__packed__, __may_alias__));
  ((struct __wasm_v128_store64_lane_struct *)__mem)->__v =
      ((__i64x2)__vec)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_make(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3, int8_t __c4,
                int8_t __c5, int8_t __c6, int8_t __c7, int8_t __c8, int8_t __c9,
                int8_t __c10, int8_t __c11, int8_t __c12, int8_t __c13,
                int8_t __c14, int8_t __c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_make(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_make(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_make(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_make(int32_t __c0,
                                                            int32_t __c1,
                                                            int32_t __c2,
                                                            int32_t __c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_make(uint32_t __c0,
                                                            uint32_t __c1,
                                                            uint32_t __c2,
                                                            uint32_t __c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_make(int64_t __c0,
                                                            int64_t __c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_make(uint64_t __c0,
                                                            uint64_t __c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_make(float __c0,
                                                            float __c1,
                                                            float __c2,
                                                            float __c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_make(double __c0,
                                                            double __c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_const(int8_t __c0, int8_t __c1, int8_t __c2, int8_t __c3,
                 int8_t __c4, int8_t __c5, int8_t __c6, int8_t __c7,
                 int8_t __c8, int8_t __c9, int8_t __c10, int8_t __c11,
                 int8_t __c12, int8_t __c13, int8_t __c14, int8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__i8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_const(uint8_t __c0, uint8_t __c1, uint8_t __c2, uint8_t __c3,
                 uint8_t __c4, uint8_t __c5, uint8_t __c6, uint8_t __c7,
                 uint8_t __c8, uint8_t __c9, uint8_t __c10, uint8_t __c11,
                 uint8_t __c12, uint8_t __c13, uint8_t __c14, uint8_t __c15)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) __REQUIRE_CONSTANT(__c8)
                    __REQUIRE_CONSTANT(__c9) __REQUIRE_CONSTANT(__c10)
                        __REQUIRE_CONSTANT(__c11) __REQUIRE_CONSTANT(__c12)
                            __REQUIRE_CONSTANT(__c13) __REQUIRE_CONSTANT(__c14)
                                __REQUIRE_CONSTANT(__c15) {
  return (v128_t)(__u8x16){__c0,  __c1,  __c2,  __c3, __c4,  __c5,
                           __c6,  __c7,  __c8,  __c9, __c10, __c11,
                           __c12, __c13, __c14, __c15};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_const(int16_t __c0, int16_t __c1, int16_t __c2, int16_t __c3,
                 int16_t __c4, int16_t __c5, int16_t __c6, int16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__i16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_const(uint16_t __c0, uint16_t __c1, uint16_t __c2, uint16_t __c3,
                 uint16_t __c4, uint16_t __c5, uint16_t __c6, uint16_t __c7)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) __REQUIRE_CONSTANT(__c4)
            __REQUIRE_CONSTANT(__c5) __REQUIRE_CONSTANT(__c6)
                __REQUIRE_CONSTANT(__c7) {
  return (v128_t)(__u16x8){__c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_const(int32_t __c0, int32_t __c1, int32_t __c2, int32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__i32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_const(uint32_t __c0, uint32_t __c1, uint32_t __c2, uint32_t __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__u32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const(int64_t __c0,
                                                             int64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__i64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const(uint64_t __c0,
                                                             uint64_t __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__u64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_const(float __c0, float __c1, float __c2, float __c3)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) __REQUIRE_CONSTANT(__c2)
        __REQUIRE_CONSTANT(__c3) {
  return (v128_t)(__f32x4){__c0, __c1, __c2, __c3};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const(double __c0,
                                                             double __c1)
    __REQUIRE_CONSTANT(__c0) __REQUIRE_CONSTANT(__c1) {
  return (v128_t)(__f64x2){__c0, __c1};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_const_splat(int8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_const_splat(uint8_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u8x16){__c, __c, __c, __c, __c, __c, __c, __c,
                           __c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_const_splat(int16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_const_splat(uint16_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u16x8){__c, __c, __c, __c, __c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_const_splat(int32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_const_splat(uint32_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_const_splat(int64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__i64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_const_splat(uint64_t __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__u64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_const_splat(float __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f32x4){__c, __c, __c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_const_splat(double __c)
    __REQUIRE_CONSTANT(__c) {
  return (v128_t)(__f64x2){__c, __c};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_splat(int8_t __a) {
  return (v128_t)(__i8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_splat(uint8_t __a) {
  return (v128_t)(__u8x16){__a, __a, __a, __a, __a, __a, __a, __a,
                           __a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int8_t __DEFAULT_FN_ATTRS wasm_i8x16_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i8x16)__a)[__i];
}

static __inline__ uint8_t __DEFAULT_FN_ATTRS wasm_u8x16_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__u8x16)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i8x16 __v = (__i8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    uint8_t __b)
    __REQUIRE_CONSTANT(__i) {
  __u8x16 __v = (__u8x16)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_splat(int16_t __a) {
  return (v128_t)(__i16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_splat(uint16_t __a) {
  return (v128_t)(__u16x8){__a, __a, __a, __a, __a, __a, __a, __a};
}

static __inline__ int16_t __DEFAULT_FN_ATTRS wasm_i16x8_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i16x8)__a)[__i];
}

static __inline__ uint16_t __DEFAULT_FN_ATTRS
wasm_u16x8_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u16x8)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int16_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i16x8 __v = (__i16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_replace_lane(
    v128_t __a, int __i, uint16_t __b) __REQUIRE_CONSTANT(__i) {
  __u16x8 __v = (__u16x8)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_splat(int32_t __a) {
  return (v128_t)(__i32x4){__a, __a, __a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_splat(uint32_t __a) {
  return (v128_t)(__u32x4){__a, __a, __a, __a};
}

static __inline__ int32_t __DEFAULT_FN_ATTRS wasm_i32x4_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i32x4)__a)[__i];
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS
wasm_u32x4_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int32_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i32x4 __v = (__i32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_replace_lane(
    v128_t __a, int __i, uint32_t __b) __REQUIRE_CONSTANT(__i) {
  __u32x4 __v = (__u32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_splat(int64_t __a) {
  return (v128_t)(__i64x2){__a, __a};
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_splat(uint64_t __a) {
  return (v128_t)(__u64x2){__a, __a};
}

static __inline__ int64_t __DEFAULT_FN_ATTRS wasm_i64x2_extract_lane(v128_t __a,
                                                                     int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__i64x2)__a)[__i];
}

static __inline__ uint64_t __DEFAULT_FN_ATTRS
wasm_u64x2_extract_lane(v128_t __a, int __i) __REQUIRE_CONSTANT(__i) {
  return ((__u64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    int64_t __b)
    __REQUIRE_CONSTANT(__i) {
  __i64x2 __v = (__i64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_replace_lane(
    v128_t __a, int __i, uint64_t __b) __REQUIRE_CONSTANT(__i) {
  __u64x2 __v = (__u64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_splat(float __a) {
  return (v128_t)(__f32x4){__a, __a, __a, __a};
}

static __inline__ float __DEFAULT_FN_ATTRS wasm_f32x4_extract_lane(v128_t __a,
                                                                   int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f32x4)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    float __b)
    __REQUIRE_CONSTANT(__i) {
  __f32x4 __v = (__f32x4)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_splat(double __a) {
  return (v128_t)(__f64x2){__a, __a};
}

static __inline__ double __DEFAULT_FN_ATTRS wasm_f64x2_extract_lane(v128_t __a,
                                                                    int __i)
    __REQUIRE_CONSTANT(__i) {
  return ((__f64x2)__a)[__i];
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_replace_lane(v128_t __a,
                                                                    int __i,
                                                                    double __b)
    __REQUIRE_CONSTANT(__i) {
  __f64x2 __v = (__f64x2)__a;
  __v[__i] = __b;
  return (v128_t)__v;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a == (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a != (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a < (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a < (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a > (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a > (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a <= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a <= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i8x16)__a >= (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u8x16)__a >= (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a == (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a != (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a < (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a < (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a > (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a > (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a <= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a <= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i16x8)__a >= (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u16x8)__a >= (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a == (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a != (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a < (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a < (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a > (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a > (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a <= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a <= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i32x4)__a >= (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__u32x4)__a >= (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a == (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a != (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a < (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a > (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a <= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__i64x2)__a >= (__i64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a == (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a != (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a < (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a > (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a <= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f32x4)__a >= (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_eq(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a == (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ne(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a != (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_lt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a < (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_gt(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a > (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_le(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a <= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ge(v128_t __a,
                                                          v128_t __b) {
  return (v128_t)((__f64x2)__a >= (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_not(v128_t __a) {
  return ~__a;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_and(v128_t __a,
                                                          v128_t __b) {
  return __a & __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_or(v128_t __a,
                                                         v128_t __b) {
  return __a | __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_xor(v128_t __a,
                                                          v128_t __b) {
  return __a ^ __b;
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_andnot(v128_t __a,
                                                             v128_t __b) {
  return __a & ~__b;
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_v128_any_true(v128_t __a) {
  return __builtin_wasm_any_true_v128((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_v128_bitselect(v128_t __a,
                                                                v128_t __b,
                                                                v128_t __mask) {
  return (v128_t)__builtin_wasm_bitselect((__i32x4)__a, (__i32x4)__b,
                                          (__i32x4)__mask);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_neg(v128_t __a) {
  return (v128_t)(-(__u8x16)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i8x16_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i8x16((__i8x16)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i8x16_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i8x16((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_popcnt(v128_t __a) {
  return (v128_t)__builtin_elementwise_popcount((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a << (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u8x16)__a >> (__b & 0x7));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a + (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u8x16)__a - (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u8x16_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i8x16((__u8x16)__a, (__u8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_neg(v128_t __a) {
  return (v128_t)(-(__u16x8)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i16x8_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i16x8((__i16x8)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i16x8_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i16x8((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a << (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u16x8)__a >> (__b & 0xF));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a + (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_add_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_add_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__i16x8)__a - (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_sub_sat(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_elementwise_sub_sat((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u16x8)__a * (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u16x8_avgr(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_avgr_u_i16x8((__u16x8)__a, (__u16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_neg(v128_t __a) {
  return (v128_t)(-(__u32x4)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i32x4_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i32x4((__i32x4)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i32x4_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i32x4((__i32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a << (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u32x4)__a >> (__b & 0x1F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a + (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a - (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u32x4)__a * (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_min((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__i32x4)__a, (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_elementwise_max((__u32x4)__a, (__u32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i32x4_dot_i16x8(v128_t __a,
                                                                 v128_t __b) {
  return (v128_t)__builtin_wasm_dot_s_i32x4_i16x8((__i16x8)__a, (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_neg(v128_t __a) {
  return (v128_t)(-(__u64x2)__a);
}

static __inline__ bool __DEFAULT_FN_ATTRS wasm_i64x2_all_true(v128_t __a) {
  return __builtin_wasm_all_true_i64x2((__i64x2)__a);
}

static __inline__ uint32_t __DEFAULT_FN_ATTRS wasm_i64x2_bitmask(v128_t __a) {
  return __builtin_wasm_bitmask_i64x2((__i64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shl(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a << ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__i64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_u64x2_shr(v128_t __a,
                                                           uint32_t __b) {
  return (v128_t)((__u64x2)__a >> ((int64_t)__b & 0x3F));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a + (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a - (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__u64x2)__a * (__u64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_neg(v128_t __a) {
  return (v128_t)(-(__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a + (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a - (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a * (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f32x4)__a / (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f32x4_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_neg(v128_t __a) {
  return (v128_t)(-(__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f64x2((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_add(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a + (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_sub(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a - (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_mul(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a * (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_div(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)((__f64x2)__a / (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_min(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_max(v128_t __a,
                                                           v128_t __b) {
  return (v128_t)__builtin_wasm_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmin(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_f64x2_pmax(v128_t __a,
                                                            v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_convert_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x4)__a, __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_convert_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u32x2){__a[0], __a[1]}, __f64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_s_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_trunc_sat_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_sat_u_zero_f64x2_i32x4((__f64x2)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f32x4_demote_f64x2_zero(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      __builtin_shufflevector((__f64x2)__a, (__f64x2){0, 0}, 0, 1, 2, 3),
      __f32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_f64x2_promote_low_f32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__f32x2){((__f32x4)__a)[0], ((__f32x4)__a)[1]}, __f64x2);
}

#define wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), __c0, __c1, __c2, __c3, __c4, __c5,      \\
      __c6, __c7, __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15))

#define wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*2, (__c0)*2 + 1, (__c1)*2,        \\
      (__c1)*2 + 1, (__c2)*2, (__c2)*2 + 1, (__c3)*2, (__c3)*2 + 1, (__c4)*2,  \\
      (__c4)*2 + 1, (__c5)*2, (__c5)*2 + 1, (__c6)*2, (__c6)*2 + 1, (__c7)*2,  \\
      (__c7)*2 + 1))

#define wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*4, (__c0)*4 + 1, (__c0)*4 + 2,    \\
      (__c0)*4 + 3, (__c1)*4, (__c1)*4 + 1, (__c1)*4 + 2, (__c1)*4 + 3,        \\
      (__c2)*4, (__c2)*4 + 1, (__c2)*4 + 2, (__c2)*4 + 3, (__c3)*4,            \\
      (__c3)*4 + 1, (__c3)*4 + 2, (__c3)*4 + 3))

#define wasm_i64x2_shuffle(__a, __b, __c0, __c1)                               \\
  ((v128_t)__builtin_wasm_shuffle_i8x16(                                       \\
      (__i8x16)(__a), (__i8x16)(__b), (__c0)*8, (__c0)*8 + 1, (__c0)*8 + 2,    \\
      (__c0)*8 + 3, (__c0)*8 + 4, (__c0)*8 + 5, (__c0)*8 + 6, (__c0)*8 + 7,    \\
      (__c1)*8, (__c1)*8 + 1, (__c1)*8 + 2, (__c1)*8 + 3, (__c1)*8 + 4,        \\
      (__c1)*8 + 5, (__c1)*8 + 6, (__c1)*8 + 7))

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i8x16_swizzle(v128_t __a,
                                                               v128_t __b) {
  return (v128_t)__builtin_wasm_swizzle_i8x16((__i8x16)__a, (__i8x16)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u8x16_narrow_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i8x16_i16x8((__i16x8)__a,
                                                     (__i16x8)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_s_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_narrow_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_narrow_u_i16x8_i32x4((__i32x4)__a,
                                                     (__i32x4)__b);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_low_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[0], ((__i8x16)__a)[1], ((__i8x16)__a)[2],
               ((__i8x16)__a)[3], ((__i8x16)__a)[4], ((__i8x16)__a)[5],
               ((__i8x16)__a)[6], ((__i8x16)__a)[7]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extend_high_i8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i8x8){((__i8x16)__a)[8], ((__i8x16)__a)[9], ((__i8x16)__a)[10],
               ((__i8x16)__a)[11], ((__i8x16)__a)[12], ((__i8x16)__a)[13],
               ((__i8x16)__a)[14], ((__i8x16)__a)[15]},
      __i16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_low_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[0], ((__u8x16)__a)[1], ((__u8x16)__a)[2],
               ((__u8x16)__a)[3], ((__u8x16)__a)[4], ((__u8x16)__a)[5],
               ((__u8x16)__a)[6], ((__u8x16)__a)[7]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extend_high_u8x16(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u8x8){((__u8x16)__a)[8], ((__u8x16)__a)[9], ((__u8x16)__a)[10],
               ((__u8x16)__a)[11], ((__u8x16)__a)[12], ((__u8x16)__a)[13],
               ((__u8x16)__a)[14], ((__u8x16)__a)[15]},
      __u16x8);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_low_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[0], ((__i16x8)__a)[1], ((__i16x8)__a)[2],
                ((__i16x8)__a)[3]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extend_high_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i16x4){((__i16x8)__a)[4], ((__i16x8)__a)[5], ((__i16x8)__a)[6],
                ((__i16x8)__a)[7]},
      __i32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_low_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[0], ((__u16x8)__a)[1], ((__u16x8)__a)[2],
                ((__u16x8)__a)[3]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extend_high_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u16x4){((__u16x8)__a)[4], ((__u16x8)__a)[5], ((__u16x8)__a)[6],
                ((__u16x8)__a)[7]},
      __u32x4);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_low_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[0], ((__i32x4)__a)[1]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extend_high_i32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__i32x2){((__i32x4)__a)[2], ((__i32x4)__a)[3]}, __i64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_low_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[0], ((__u32x4)__a)[1]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extend_high_u32x4(v128_t __a) {
  return (v128_t) __builtin_convertvector(
      (__u32x2){((__u32x4)__a)[2], ((__u32x4)__a)[3]}, __u64x2);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extadd_pairwise_i8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_s_i16x8((__i8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extadd_pairwise_u8x16(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i8x16_u_i16x8((__u8x16)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extadd_pairwise_i16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_s_i32x4((__i16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extadd_pairwise_u16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_extadd_pairwise_i16x8_u_i32x4((__u16x8)__a);
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_low_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_low_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_low_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i16x8_extmul_high_i8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__i16x8)wasm_i16x8_extend_high_i8x16(__a) *
                  (__i16x8)wasm_i16x8_extend_high_i8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_low_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_low_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_low_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u16x8_extmul_high_u8x16(v128_t __a, v128_t __b) {
  return (v128_t)((__u16x8)wasm_u16x8_extend_high_u8x16(__a) *
                  (__u16x8)wasm_u16x8_extend_high_u8x16(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_low_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_low_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_low_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i32x4_extmul_high_i16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__i32x4)wasm_i32x4_extend_high_i16x8(__a) *
                  (__i32x4)wasm_i32x4_extend_high_i16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_low_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_low_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_low_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u32x4_extmul_high_u16x8(v128_t __a, v128_t __b) {
  return (v128_t)((__u32x4)wasm_u32x4_extend_high_u16x8(__a) *
                  (__u32x4)wasm_u32x4_extend_high_u16x8(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_low_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_low_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_low_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_i64x2_extmul_high_i32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__i64x2)wasm_i64x2_extend_high_i32x4(__a) *
                  (__i64x2)wasm_i64x2_extend_high_i32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_low_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_low_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_low_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS
wasm_u64x2_extmul_high_u32x4(v128_t __a, v128_t __b) {
  return (v128_t)((__u64x2)wasm_u64x2_extend_high_u32x4(__a) *
                  (__u64x2)wasm_u64x2_extend_high_u32x4(__b));
}

static __inline__ v128_t __DEFAULT_FN_ATTRS wasm_i16x8_q15mulr_sat(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_q15mulr_sat_s_i16x8((__i16x8)__a, (__i16x8)__b);
}

// Old intrinsic names supported to ease transitioning to the standard names. Do
// not use these; they will be removed in the near future.

#define __DEPRECATED_FN_ATTRS(__replacement)                                   \\
  __DEFAULT_FN_ATTRS __attribute__(                                            \\
      (deprecated("use " __replacement " instead", __replacement)))

#define __WASM_STR(X) #X

#ifdef __DEPRECATED
#define __DEPRECATED_WASM_MACRO(__name, __replacement)                         \\
  _Pragma(__WASM_STR(GCC warning(                                              \\
      "'" __name "' is deprecated: use '" __replacement "' instead")))
#else
#define __DEPRECATED_WASM_MACRO(__name, __replacement)
#endif

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load8_splat")
wasm_v8x16_load_splat(const void *__mem) {
  return wasm_v128_load8_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load16_splat")
wasm_v16x8_load_splat(const void *__mem) {
  return wasm_v128_load16_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load32_splat")
wasm_v32x4_load_splat(const void *__mem) {
  return wasm_v128_load32_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_v128_load64_splat")
wasm_v64x2_load_splat(const void *__mem) {
  return wasm_v128_load64_splat(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_load8x8")
wasm_i16x8_load_8x8(const void *__mem) {
  return wasm_i16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_load8x8")
wasm_u16x8_load_8x8(const void *__mem) {
  return wasm_u16x8_load8x8(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_load16x4")
wasm_i32x4_load_16x4(const void *__mem) {
  return wasm_i32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_load16x4")
wasm_u32x4_load_16x4(const void *__mem) {
  return wasm_u32x4_load16x4(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i64x2_load32x2")
wasm_i64x2_load_32x2(const void *__mem) {
  return wasm_i64x2_load32x2(__mem);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u64x2_load32x2")
wasm_u64x2_load_32x2(const void *__mem) {
  return wasm_u64x2_load32x2(__mem);
}

#define wasm_v8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7, __c8, __c9, __c10, __c11, __c12, __c13,       \\
                           __c14, __c15)                                       \\
  __DEPRECATED_WASM_MACRO("wasm_v8x16_shuffle", "wasm_i8x16_shuffle")          \\
  wasm_i8x16_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7, \\
                     __c8, __c9, __c10, __c11, __c12, __c13, __c14, __c15)

#define wasm_v16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, \\
                           __c7)                                               \\
  __DEPRECATED_WASM_MACRO("wasm_v16x8_shuffle", "wasm_i16x8_shuffle")          \\
  wasm_i16x8_shuffle(__a, __b, __c0, __c1, __c2, __c3, __c4, __c5, __c6, __c7)

#define wasm_v32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)                   \\
  __DEPRECATED_WASM_MACRO("wasm_v32x4_shuffle", "wasm_i32x4_shuffle")          \\
  wasm_i32x4_shuffle(__a, __b, __c0, __c1, __c2, __c3)

#define wasm_v64x2_shuffle(__a, __b, __c0, __c1)                               \\
  __DEPRECATED_WASM_MACRO("wasm_v64x2_shuffle", "wasm_i64x2_shuffle")          \\
  wasm_i64x2_shuffle(__a, __b, __c0, __c1)

// Relaxed SIMD intrinsics

#define __RELAXED_FN_ATTRS                                                     \\
  __attribute__((__always_inline__, __nodebug__, __target__("relaxed-simd"),   \\
                 __min_vector_width__(128)))

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                   (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f32x4_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f32x4((__f32x4)__a, (__f32x4)__b,
                                                    (__f32x4)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_madd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                   (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_f64x2_relaxed_nmadd(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f64x2((__f64x2)__a, (__f64x2)__b,
                                                    (__f64x2)__c);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i8x16(
      (__i8x16)__a, (__i8x16)__b, (__i8x16)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i16x8(
      (__i16x8)__a, (__i16x8)__b, (__i16x8)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i32x4(
      (__i32x4)__a, (__i32x4)__b, (__i32x4)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i64x2_relaxed_laneselect(v128_t __a, v128_t __b, v128_t __m) {
  return (v128_t)__builtin_wasm_relaxed_laneselect_i64x2(
      (__i64x2)__a, (__i64x2)__b, (__i64x2)__m);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i8x16_relaxed_swizzle(v128_t __a, v128_t __s) {
  return (v128_t)__builtin_wasm_relaxed_swizzle_i8x16((__i8x16)__a,
                                                      (__i8x16)__s);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f32x4_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f32x4((__f32x4)__a, (__f32x4)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_min(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_min_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS wasm_f64x2_relaxed_max(v128_t __a,
                                                                   v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_max_f64x2((__f64x2)__a, (__f64x2)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f32x4(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_i32x4_f32x4((__f32x4)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_s_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_u32x4_relaxed_trunc_f64x2_zero(v128_t __a) {
  return (v128_t)__builtin_wasm_relaxed_trunc_u_zero_i32x4_f64x2((__f64x2)__a);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_q15mulr(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_q15mulr_s_i16x8((__i16x8)__a,
                                                        (__i16x8)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i16x8_relaxed_dot_i8x16_i7x16(v128_t __a, v128_t __b) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_s_i16x8((__i8x16)__a,
                                                                (__i8x16)__b);
}

static __inline__ v128_t __RELAXED_FN_ATTRS
wasm_i32x4_relaxed_dot_i8x16_i7x16_add(v128_t __a, v128_t __b, v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_dot_i8x16_i7x16_add_s_i32x4(
      (__i8x16)__a, (__i8x16)__b, (__i32x4)__c);
}

// FP16 intrinsics
#define __FP16_FN_ATTRS                                                        \\
  __attribute__((__always_inline__, __nodebug__, __target__("fp16"),           \\
                 __min_vector_width__(128)))

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_splat(float __a) {
  return (v128_t)__builtin_wasm_splat_f16x8(__a);
}

#ifdef __wasm_fp16__
// TODO Replace the following macros with regular C functions and use normal
// target-independent vector code like the other replace/extract instructions.

#define wasm_f16x8_extract_lane(__a, __i)                                      \\
  (__builtin_wasm_extract_lane_f16x8((__f16x8)(__a), __i))

#define wasm_f16x8_replace_lane(__a, __i, __b)                                 \\
  ((v128_t)__builtin_wasm_replace_lane_f16x8((__f16x8)(__a), __i, __b))

#endif

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_abs(v128_t __a) {
  return (v128_t)__builtin_wasm_abs_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_neg(v128_t __a) {
  return (v128_t)(-(__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sqrt(v128_t __a) {
  return (v128_t)__builtin_wasm_sqrt_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ceil(v128_t __a) {
  return (v128_t)__builtin_wasm_ceil_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_floor(v128_t __a) {
  return (v128_t)__builtin_wasm_floor_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_trunc(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_nearest(v128_t __a) {
  return (v128_t)__builtin_wasm_nearest_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_eq(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a == (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ne(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a != (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_lt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a < (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_gt(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a > (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_le(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a <= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_ge(v128_t __a, v128_t __b) {
  return (v128_t)((__f16x8)__a >= (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_add(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a + (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_sub(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a - (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_mul(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a * (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_div(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)((__f16x8)__a / (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_min(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_min_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_max(v128_t __a,
                                                        v128_t __b) {
  return (v128_t)__builtin_wasm_max_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmin(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmin_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_pmax(v128_t __a,
                                                         v128_t __b) {
  return (v128_t)__builtin_wasm_pmax_f16x8((__f16x8)__a, (__f16x8)__b);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_i16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_s_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS
wasm_u16x8_trunc_sat_f16x8(v128_t __a) {
  return (v128_t)__builtin_wasm_trunc_saturate_u_i16x8_f16x8((__f16x8)__a);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_i16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__i16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_convert_u16x8(v128_t __a) {
  return (v128_t) __builtin_convertvector((__u16x8)__a, __f16x8);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_madd(v128_t __a,
                                                                 v128_t __b,
                                                                 v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_madd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                   (__f16x8)__c);
}

static __inline__ v128_t __FP16_FN_ATTRS wasm_f16x8_relaxed_nmadd(v128_t __a,
                                                                  v128_t __b,
                                                                  v128_t __c) {
  return (v128_t)__builtin_wasm_relaxed_nmadd_f16x8((__f16x8)__a, (__f16x8)__b,
                                                    (__f16x8)__c);
}

// Deprecated intrinsics

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_swizzle")
wasm_v8x16_swizzle(v128_t __a, v128_t __b) {
  return wasm_i8x16_swizzle(__a, __b);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i8x16_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i16x8_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ bool __DEPRECATED_FN_ATTRS("wasm_v128_any_true")
wasm_i32x4_any_true(v128_t __a) {
  return wasm_v128_any_true(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_add_sat")
wasm_i8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_add_sat")
wasm_u8x16_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i8x16_sub_sat")
wasm_i8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u8x16_sub_sat")
wasm_u8x16_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u8x16_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_add_sat")
wasm_i16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_add_sat")
wasm_u16x8_add_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_add_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_sub_sat")
wasm_i16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_i16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_sub_sat")
wasm_u16x8_sub_saturate(v128_t __a, v128_t __b) {
  return wasm_u16x8_sub_sat(__a, __b);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_low_i8x16")
wasm_i16x8_widen_low_i8x16(v128_t __a) {
  return wasm_i16x8_extend_low_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i16x8_extend_high_i8x16")
wasm_i16x8_widen_high_i8x16(v128_t __a) {
  return wasm_i16x8_extend_high_i8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_low_u8x16")
wasm_i16x8_widen_low_u8x16(v128_t __a) {
  return wasm_u16x8_extend_low_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u16x8_extend_high_u8x16")
wasm_i16x8_widen_high_u8x16(v128_t __a) {
  return wasm_u16x8_extend_high_u8x16(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_low_i16x8")
wasm_i32x4_widen_low_i16x8(v128_t __a) {
  return wasm_i32x4_extend_low_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_extend_high_i16x8")
wasm_i32x4_widen_high_i16x8(v128_t __a) {
  return wasm_i32x4_extend_high_i16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_low_u16x8")
wasm_i32x4_widen_low_u16x8(v128_t __a) {
  return wasm_u32x4_extend_low_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_extend_high_u16x8")
wasm_i32x4_widen_high_u16x8(v128_t __a) {
  return wasm_u32x4_extend_high_u16x8(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_i32x4_trunc_sat_f32x4")
wasm_i32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_i32x4_trunc_sat_f32x4(__a);
}

static __inline__ v128_t __DEPRECATED_FN_ATTRS("wasm_u32x4_trunc_sat_f32x4")
wasm_u32x4_trunc_saturate_f32x4(v128_t __a) {
  return wasm_u32x4_trunc_sat_f32x4(__a);
}

// Undefine helper macros
#undef __DEFAULT_FN_ATTRS
#undef __DEPRECATED_FN_ATTRS

#endif // __WASM_SIMD128_H
`,
    "mm_malloc.h": `/*===---- mm_malloc.h - Allocating and Freeing Aligned Memory Blocks -------===
 *
 * Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
 * See https://llvm.org/LICENSE.txt for license information.
 * SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
 *
 *===-----------------------------------------------------------------------===
 */

#ifndef __MM_MALLOC_H
#define __MM_MALLOC_H

#include <stdlib.h>

#ifdef _WIN32
#include <malloc.h>
#else
#ifndef __cplusplus
extern int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#else
// Some systems (e.g. those with GNU libc) declare posix_memalign with an
// exception specifier. Via an "egregious workaround" in
// Sema::CheckEquivalentExceptionSpec, Clang accepts the following as a valid
// redeclaration of glibc's declaration.
extern "C" int posix_memalign(void **__memptr, size_t __alignment, size_t __size);
#endif
#endif

#if !(defined(_WIN32) && defined(_mm_malloc))
static __inline__ void *__attribute__((__always_inline__, __nodebug__,
                                       __malloc__, __alloc_size__(1),
                                       __alloc_align__(2)))
_mm_malloc(size_t __size, size_t __align) {
  if (__align == 1) {
    return malloc(__size);
  }

  if (!(__align & (__align - 1)) && __align < sizeof(void *))
    __align = sizeof(void *);

  void *__mallocedMemory;
#if defined(__MINGW32__)
  __mallocedMemory = __mingw_aligned_malloc(__size, __align);
#elif defined(_WIN32)
  __mallocedMemory = _aligned_malloc(__size, __align);
#else
  if (posix_memalign(&__mallocedMemory, __align, __size))
    return 0;
#endif

  return __mallocedMemory;
}

static __inline__ void __attribute__((__always_inline__, __nodebug__))
_mm_free(void *__p)
{
#if defined(__MINGW32__)
  __mingw_aligned_free(__p);
#elif defined(_WIN32)
  _aligned_free(__p);
#else
  free(__p);
#endif
}
#endif

#endif /* __MM_MALLOC_H */
`
  });

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-simd.js
  var CLANG_SIMD_INCLUDE_PATH = "include/wasm-idle/simd";
  var simdTargetHeaderName = "__wasm_idle_simd_target.h";
  var simdTargetHeader = `#ifndef __wasm_idle_simd_target_h__
#define __wasm_idle_simd_target_h__
#ifndef __wasm_simd128__
#undef __SSE__
#undef __SSE2__
#undef __SSE3__
#undef __SSSE3__
#undef __SSE4_1__
#undef __SSE4_2__
#undef __AVX__
#undef __AVX2__
#endif
#endif
`;
  function simdIncludeDirectory(root) {
    return `${root.replace(/\/+$/, "")}/${CLANG_SIMD_INCLUDE_PATH}`;
  }
  function clangSimdFrontendArgs(root = "", includeHeaders = true) {
    const directory = simdIncludeDirectory(root);
    return [
      "-target-feature",
      "+simd128",
      ...CLANG_SIMD_DEFINES,
      "-include",
      `${directory}/${simdTargetHeaderName}`,
      ...includeHeaders ? ["-internal-isystem", directory] : []
    ];
  }
  function installClangSimdHeaders(fs, root = "") {
    const directory = simdIncludeDirectory(root);
    const parts = directory.split("/").filter(Boolean);
    for (let count = 1; count <= parts.length; count++) {
      fs.mkdirTree(`${directory.startsWith("/") ? "/" : ""}${parts.slice(0, count).join("/")}`);
    }
    const encoder3 = new TextEncoder();
    fs.mkdirTree(`${directory}/emscripten`);
    for (const [name, contents] of Object.entries(CLANG_SIMD_HEADERS)) {
      const installedName = name === "xmmintrin.h" ? `emscripten/${name}` : name;
      fs.writeFile(`${directory}/${installedName}`, encoder3.encode(contents));
    }
    fs.writeFile(`${directory}/xmmintrin.h`, encoder3.encode(`#ifndef __wasm_idle_xmmintrin_h__
#define __wasm_idle_xmmintrin_h__
#include "emscripten/xmmintrin.h"
#undef _mm_malloc
#undef _mm_free
#include <mm_malloc.h>
#endif
`));
    fs.writeFile(`${directory}/x86intrin.h`, encoder3.encode(`#ifndef __wasm_idle_x86intrin_h__
#define __wasm_idle_x86intrin_h__
/* Wasm compatibility for SSE through AVX2; native x86-only intrinsics are excluded. */
#include <immintrin.h>
#endif
`));
    fs.writeFile(`${directory}/${simdTargetHeaderName}`, encoder3.encode(simdTargetHeader));
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-cpp-headers.generated.js
  var CLANG_CPP_HEADER_PROVENANCE = Object.freeze({ "name": "clang", "version": "22.1.8", "revision": "ca7933e47d3a3451d81e72ac174dcb5aa28b59d1" });
  var CLANG_CPP_HEADER_ANCHOR = Object.freeze({ "path": "ostream", "bytes": 8445, "sha256": "f193fb44780e6aed1fb4cf9da83142fcceb62efc7d4087cd051c117db12fce81" });
  var CLANG_CPP_HEADERS = Object.freeze({
    "__algorithm/ranges_contains_subrange.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H\n#define _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H\n\n#include <__algorithm/ranges_search.h>\n#include <__config>\n#include <__functional/identity.h>\n#include <__functional/ranges_operations.h>\n#include <__functional/reference_wrapper.h>\n#include <__iterator/concepts.h>\n#include <__iterator/indirectly_comparable.h>\n#include <__iterator/projected.h>\n#include <__ranges/access.h>\n#include <__ranges/concepts.h>\n#include <__ranges/size.h>\n#include <__ranges/subrange.h>\n#include <__utility/move.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_PUSH_MACROS\n#include <__undef_macros>\n\n#if _LIBCPP_STD_VER >= 23\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\nnamespace ranges {\nstruct __contains_subrange {\n  template <forward_iterator _Iter1,\n            sentinel_for<_Iter1> _Sent1,\n            forward_iterator _Iter2,\n            sentinel_for<_Iter2> _Sent2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static operator()(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred __pred   = {},\n      _Proj1 __proj1 = {},\n      _Proj2 __proj2 = {}) {\n    if (__first2 == __last2)\n      return true;\n\n    auto __ret = ranges::search(\n        std::move(__first1), __last1, std::move(__first2), __last2, __pred, std::ref(__proj1), std::ref(__proj2));\n    return __ret.empty() == false;\n  }\n\n  template <forward_range _Range1,\n            forward_range _Range2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool static\n  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {\n    if constexpr (sized_range<_Range2>) {\n      if (ranges::size(__range2) == 0)\n        return true;\n    } else {\n      if (ranges::begin(__range2) == ranges::end(__range2))\n        return true;\n    }\n\n    auto __ret = ranges::search(__range1, __range2, __pred, std::ref(__proj1), std::ref(__proj2));\n    return __ret.empty() == false;\n  }\n};\n\ninline namespace __cpo {\ninline constexpr auto contains_subrange = __contains_subrange{};\n} // namespace __cpo\n} // namespace ranges\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP_STD_VER >= 23\n\n_LIBCPP_POP_MACROS\n\n#endif // _LIBCPP___ALGORITHM_RANGES_CONTAINS_SUBRANGE_H\n",
    "__algorithm/ranges_ends_with.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H\n#define _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H\n\n#include <__algorithm/ranges_equal.h>\n#include <__algorithm/ranges_starts_with.h>\n#include <__config>\n#include <__functional/identity.h>\n#include <__functional/ranges_operations.h>\n#include <__functional/reference_wrapper.h>\n#include <__iterator/advance.h>\n#include <__iterator/concepts.h>\n#include <__iterator/distance.h>\n#include <__iterator/indirectly_comparable.h>\n#include <__iterator/reverse_iterator.h>\n#include <__ranges/access.h>\n#include <__ranges/concepts.h>\n#include <__ranges/size.h>\n#include <__utility/move.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_PUSH_MACROS\n#include <__undef_macros>\n\n#if _LIBCPP_STD_VER >= 23\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\nnamespace ranges {\nstruct __ends_with {\n  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>\n  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl_bidirectional(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred& __pred,\n      _Proj1& __proj1,\n      _Proj2& __proj2) {\n    auto __rbegin1 = std::make_reverse_iterator(__last1);\n    auto __rend1   = std::make_reverse_iterator(__first1);\n    auto __rbegin2 = std::make_reverse_iterator(__last2);\n    auto __rend2   = std::make_reverse_iterator(__first2);\n    return ranges::starts_with(\n        __rbegin1, __rend1, __rbegin2, __rend2, std::ref(__pred), std::ref(__proj1), std::ref(__proj2));\n  }\n\n  template <class _Iter1, class _Sent1, class _Iter2, class _Sent2, class _Pred, class _Proj1, class _Proj2>\n  _LIBCPP_HIDE_FROM_ABI static constexpr bool __ends_with_fn_impl(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred& __pred,\n      _Proj1& __proj1,\n      _Proj2& __proj2) {\n    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&\n                  (!std::random_access_iterator<_Sent1>) && (!std::random_access_iterator<_Sent2>)) {\n      return __ends_with_fn_impl_bidirectional(__first1, __last1, __first2, __last2, __pred, __proj1, __proj2);\n\n    } else {\n      auto __n1 = ranges::distance(__first1, __last1);\n      auto __n2 = ranges::distance(__first2, __last2);\n      if (__n2 == 0)\n        return true;\n      if (__n2 > __n1)\n        return false;\n\n      return __ends_with_fn_impl_with_offset(\n          std::move(__first1),\n          std::move(__last1),\n          std::move(__first2),\n          std::move(__last2),\n          __pred,\n          __proj1,\n          __proj2,\n          __n1 - __n2);\n    }\n  }\n\n  template <class _Iter1,\n            class _Sent1,\n            class _Iter2,\n            class _Sent2,\n            class _Pred,\n            class _Proj1,\n            class _Proj2,\n            class _Offset>\n  static _LIBCPP_HIDE_FROM_ABI constexpr bool __ends_with_fn_impl_with_offset(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred& __pred,\n      _Proj1& __proj1,\n      _Proj2& __proj2,\n      _Offset __offset) {\n    if constexpr (std::bidirectional_iterator<_Sent1> && std::bidirectional_iterator<_Sent2> &&\n                  !std::random_access_iterator<_Sent1> && !std::random_access_iterator<_Sent2>) {\n      return __ends_with_fn_impl_bidirectional(\n          std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);\n\n    } else {\n      ranges::advance(__first1, __offset);\n      return ranges::equal(\n          std::move(__first1),\n          std::move(__last1),\n          std::move(__first2),\n          std::move(__last2),\n          std::ref(__pred),\n          std::ref(__proj1),\n          std::ref(__proj2));\n    }\n  }\n\n  template <input_iterator _Iter1,\n            sentinel_for<_Iter1> _Sent1,\n            input_iterator _Iter2,\n            sentinel_for<_Iter2> _Sent2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires(forward_iterator<_Iter1> || sized_sentinel_for<_Sent1, _Iter1>) &&\n            (forward_iterator<_Iter2> || sized_sentinel_for<_Sent2, _Iter2>) &&\n            indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred __pred   = {},\n      _Proj1 __proj1 = {},\n      _Proj2 __proj2 = {}) const {\n    return __ends_with_fn_impl(\n        std::move(__first1), std::move(__last1), std::move(__first2), std::move(__last2), __pred, __proj1, __proj2);\n  }\n\n  template <input_range _Range1,\n            input_range _Range2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires(forward_range<_Range1> || sized_range<_Range1>) && (forward_range<_Range2> || sized_range<_Range2>) &&\n            indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr bool operator()(\n      _Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) const {\n    if constexpr (sized_range<_Range1> && sized_range<_Range2>) {\n      auto __n1 = ranges::size(__range1);\n      auto __n2 = ranges::size(__range2);\n      if (__n2 == 0)\n        return true;\n      if (__n2 > __n1)\n        return false;\n      auto __offset = __n1 - __n2;\n\n      return __ends_with_fn_impl_with_offset(\n          ranges::begin(__range1),\n          ranges::end(__range1),\n          ranges::begin(__range2),\n          ranges::end(__range2),\n          __pred,\n          __proj1,\n          __proj2,\n          __offset);\n\n    } else {\n      return __ends_with_fn_impl(\n          ranges::begin(__range1),\n          ranges::end(__range1),\n          ranges::begin(__range2),\n          ranges::end(__range2),\n          __pred,\n          __proj1,\n          __proj2);\n    }\n  }\n};\n\ninline namespace __cpo {\ninline constexpr auto ends_with = __ends_with{};\n} // namespace __cpo\n} // namespace ranges\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP_STD_VER >= 23\n\n_LIBCPP_POP_MACROS\n\n#endif // _LIBCPP___ALGORITHM_RANGES_ENDS_WITH_H\n",
    "__algorithm/ranges_find_last.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H\n#define _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H\n\n#include <__config>\n#include <__functional/identity.h>\n#include <__functional/invoke.h>\n#include <__functional/ranges_operations.h>\n#include <__iterator/concepts.h>\n#include <__iterator/indirectly_comparable.h>\n#include <__iterator/next.h>\n#include <__iterator/prev.h>\n#include <__iterator/projected.h>\n#include <__ranges/access.h>\n#include <__ranges/concepts.h>\n#include <__ranges/subrange.h>\n#include <__utility/forward.h>\n#include <__utility/move.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_PUSH_MACROS\n#include <__undef_macros>\n\n#if _LIBCPP_STD_VER >= 23\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\nnamespace ranges {\n\ntemplate <class _Iter, class _Sent, class _Pred, class _Proj>\n_LIBCPP_HIDE_FROM_ABI constexpr subrange<_Iter>\n__find_last_impl(_Iter __first, _Sent __last, _Pred __pred, _Proj& __proj) {\n  if (__first == __last) {\n    return subrange<_Iter>(__first, __first);\n  }\n\n  if constexpr (bidirectional_iterator<_Iter>) {\n    auto __last_it = ranges::next(__first, __last);\n    for (auto __it = ranges::prev(__last_it); __it != __first; --__it) {\n      if (__pred(std::invoke(__proj, *__it))) {\n        return subrange<_Iter>(std::move(__it), std::move(__last_it));\n      }\n    }\n    if (__pred(std::invoke(__proj, *__first))) {\n      return subrange<_Iter>(std::move(__first), std::move(__last_it));\n    }\n    return subrange<_Iter>(__last_it, __last_it);\n  } else {\n    bool __found = false;\n    _Iter __found_it;\n    for (; __first != __last; ++__first) {\n      if (__pred(std::invoke(__proj, *__first))) {\n        __found    = true;\n        __found_it = __first;\n      }\n    }\n\n    if (__found) {\n      return subrange<_Iter>(std::move(__found_it), std::move(__first));\n    } else {\n      return subrange<_Iter>(__first, __first);\n    }\n  }\n}\n\nstruct __find_last {\n  template <class _Type>\n  struct __op {\n    const _Type& __value;\n    template <class _Elem>\n    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {\n      return std::forward<_Elem>(__elem) == __value;\n    }\n  };\n\n  template <forward_iterator _Iter, sentinel_for<_Iter> _Sent, class _Type, class _Proj = identity>\n    requires indirect_binary_predicate<ranges::equal_to, projected<_Iter, _Proj>, const _Type*>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>\n  operator()(_Iter __first, _Sent __last, const _Type& __value, _Proj __proj = {}) {\n    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Type>{__value}, __proj);\n  }\n\n  template <forward_range _Range, class _Type, class _Proj = identity>\n    requires indirect_binary_predicate<ranges::equal_to, projected<iterator_t<_Range>, _Proj>, const _Type*>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>\n  operator()(_Range&& __range, const _Type& __value, _Proj __proj = {}) {\n    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Type>{__value}, __proj);\n  }\n};\n\nstruct __find_last_if {\n  template <class _Pred>\n  struct __op {\n    _Pred& __pred;\n    template <class _Elem>\n    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {\n      return std::invoke(__pred, std::forward<_Elem>(__elem));\n    }\n  };\n\n  template <forward_iterator _Iter,\n            sentinel_for<_Iter> _Sent,\n            class _Proj = identity,\n            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>\n  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {\n    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);\n  }\n\n  template <forward_range _Range,\n            class _Proj = identity,\n            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>\n  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {\n    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);\n  }\n};\n\nstruct __find_last_if_not {\n  template <class _Pred>\n  struct __op {\n    _Pred& __pred;\n    template <class _Elem>\n    _LIBCPP_HIDE_FROM_ABI constexpr decltype(auto) operator()(_Elem&& __elem) const {\n      return !std::invoke(__pred, std::forward<_Elem>(__elem));\n    }\n  };\n\n  template <forward_iterator _Iter,\n            sentinel_for<_Iter> _Sent,\n            class _Proj = identity,\n            indirect_unary_predicate<projected<_Iter, _Proj>> _Pred>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static subrange<_Iter>\n  operator()(_Iter __first, _Sent __last, _Pred __pred, _Proj __proj = {}) {\n    return ranges::__find_last_impl(std::move(__first), std::move(__last), __op<_Pred>{__pred}, __proj);\n  }\n\n  template <forward_range _Range,\n            class _Proj = identity,\n            indirect_unary_predicate<projected<iterator_t<_Range>, _Proj>> _Pred>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI constexpr static borrowed_subrange_t<_Range>\n  operator()(_Range&& __range, _Pred __pred, _Proj __proj = {}) {\n    return ranges::__find_last_impl(ranges::begin(__range), ranges::end(__range), __op<_Pred>{__pred}, __proj);\n  }\n};\n\ninline namespace __cpo {\ninline constexpr auto find_last        = __find_last{};\ninline constexpr auto find_last_if     = __find_last_if{};\ninline constexpr auto find_last_if_not = __find_last_if_not{};\n} // namespace __cpo\n} // namespace ranges\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP_STD_VER >= 23\n\n_LIBCPP_POP_MACROS\n\n#endif // _LIBCPP___ALGORITHM_RANGES_FIND_LAST_H\n",
    "__algorithm/ranges_fold.h": "// -*- C++ -*-\n//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___ALGORITHM_RANGES_FOLD_H\n#define _LIBCPP___ALGORITHM_RANGES_FOLD_H\n\n#include <__concepts/assignable.h>\n#include <__concepts/constructible.h>\n#include <__concepts/convertible_to.h>\n#include <__concepts/invocable.h>\n#include <__concepts/movable.h>\n#include <__config>\n#include <__functional/invoke.h>\n#include <__functional/reference_wrapper.h>\n#include <__iterator/concepts.h>\n#include <__iterator/iterator_traits.h>\n#include <__iterator/next.h>\n#include <__ranges/access.h>\n#include <__ranges/concepts.h>\n#include <__ranges/dangling.h>\n#include <__type_traits/decay.h>\n#include <__type_traits/invoke.h>\n#include <__utility/forward.h>\n#include <__utility/move.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_PUSH_MACROS\n#include <__undef_macros>\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\n#if _LIBCPP_STD_VER >= 23\n\nnamespace ranges {\ntemplate <class _Ip, class _Tp>\nstruct in_value_result {\n  _LIBCPP_NO_UNIQUE_ADDRESS _Ip in;\n  _LIBCPP_NO_UNIQUE_ADDRESS _Tp value;\n\n  template <class _I2, class _T2>\n    requires convertible_to<const _Ip&, _I2> && convertible_to<const _Tp&, _T2>\n  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() const& {\n    return {in, value};\n  }\n\n  template <class _I2, class _T2>\n    requires convertible_to<_Ip, _I2> && convertible_to<_Tp, _T2>\n  _LIBCPP_HIDE_FROM_ABI constexpr operator in_value_result<_I2, _T2>() && {\n    return {std::move(in), std::move(value)};\n  }\n};\n\ntemplate <class _Ip, class _Tp>\nusing fold_left_with_iter_result = in_value_result<_Ip, _Tp>;\n\ntemplate <class _Fp, class _Tp, class _Ip, class _Rp, class _Up = decay_t<_Rp>>\nconcept __indirectly_binary_left_foldable_impl =\n    convertible_to<_Rp, _Up> &&                    //\n    movable<_Tp> &&                                //\n    movable<_Up> &&                                //\n    convertible_to<_Tp, _Up> &&                    //\n    invocable<_Fp&, _Up, iter_reference_t<_Ip>> && //\n    assignable_from<_Up&, invoke_result_t<_Fp&, _Up, iter_reference_t<_Ip>>>;\n\ntemplate <class _Fp, class _Tp, class _Ip>\nconcept __indirectly_binary_left_foldable =\n    copy_constructible<_Fp> &&                     //\n    invocable<_Fp&, _Tp, iter_reference_t<_Ip>> && //\n    __indirectly_binary_left_foldable_impl<_Fp, _Tp, _Ip, invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;\n\nstruct __fold_left_with_iter {\n  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {\n    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, iter_reference_t<_Ip>>>;\n\n    if (__first == __last) {\n      return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), _Up(std::move(__init))};\n    }\n\n    _Up __result = std::invoke(__f, std::move(__init), *__first);\n    for (++__first; __first != __last; ++__first) {\n      __result = std::invoke(__f, std::move(__result), *__first);\n    }\n\n    return fold_left_with_iter_result<_Ip, _Up>{std::move(__first), std::move(__result)};\n  }\n\n  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {\n    auto __result = operator()(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f));\n\n    using _Up = decay_t<invoke_result_t<_Fp&, _Tp, range_reference_t<_Rp>>>;\n    return fold_left_with_iter_result<borrowed_iterator_t<_Rp>, _Up>{std::move(__result.in), std::move(__result.value)};\n  }\n};\n\ninline constexpr auto fold_left_with_iter = __fold_left_with_iter();\n\nstruct __fold_left {\n  template <input_iterator _Ip, sentinel_for<_Ip> _Sp, class _Tp, __indirectly_binary_left_foldable<_Tp, _Ip> _Fp>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Ip __first, _Sp __last, _Tp __init, _Fp __f) {\n    return fold_left_with_iter(std::move(__first), std::move(__last), std::move(__init), std::ref(__f)).value;\n  }\n\n  template <input_range _Rp, class _Tp, __indirectly_binary_left_foldable<_Tp, iterator_t<_Rp>> _Fp>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr auto operator()(_Rp&& __r, _Tp __init, _Fp __f) {\n    return fold_left_with_iter(ranges::begin(__r), ranges::end(__r), std::move(__init), std::ref(__f)).value;\n  }\n};\n\ninline constexpr auto fold_left = __fold_left();\n} // namespace ranges\n\n#endif // _LIBCPP_STD_VER >= 23\n\n_LIBCPP_END_NAMESPACE_STD\n\n_LIBCPP_POP_MACROS\n\n#endif // _LIBCPP___ALGORITHM_RANGES_FOLD_H\n",
    "__algorithm/ranges_starts_with.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H\n#define _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H\n\n#include <__algorithm/in_in_result.h>\n#include <__algorithm/ranges_mismatch.h>\n#include <__config>\n#include <__functional/identity.h>\n#include <__functional/ranges_operations.h>\n#include <__iterator/concepts.h>\n#include <__iterator/indirectly_comparable.h>\n#include <__ranges/access.h>\n#include <__ranges/concepts.h>\n#include <__utility/move.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_PUSH_MACROS\n#include <__undef_macros>\n\n#if _LIBCPP_STD_VER >= 23\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\nnamespace ranges {\nstruct __starts_with {\n  template <input_iterator _Iter1,\n            sentinel_for<_Iter1> _Sent1,\n            input_iterator _Iter2,\n            sentinel_for<_Iter2> _Sent2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires indirectly_comparable<_Iter1, _Iter2, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool operator()(\n      _Iter1 __first1,\n      _Sent1 __last1,\n      _Iter2 __first2,\n      _Sent2 __last2,\n      _Pred __pred   = {},\n      _Proj1 __proj1 = {},\n      _Proj2 __proj2 = {}) {\n    return __mismatch::__go(\n               std::move(__first1),\n               std::move(__last1),\n               std::move(__first2),\n               std::move(__last2),\n               __pred,\n               __proj1,\n               __proj2)\n               .in2 == __last2;\n  }\n\n  template <input_range _Range1,\n            input_range _Range2,\n            class _Pred  = ranges::equal_to,\n            class _Proj1 = identity,\n            class _Proj2 = identity>\n    requires indirectly_comparable<iterator_t<_Range1>, iterator_t<_Range2>, _Pred, _Proj1, _Proj2>\n  [[nodiscard]] _LIBCPP_HIDE_FROM_ABI static constexpr bool\n  operator()(_Range1&& __range1, _Range2&& __range2, _Pred __pred = {}, _Proj1 __proj1 = {}, _Proj2 __proj2 = {}) {\n    return __mismatch::__go(\n               ranges::begin(__range1),\n               ranges::end(__range1),\n               ranges::begin(__range2),\n               ranges::end(__range2),\n               __pred,\n               __proj1,\n               __proj2)\n               .in2 == ranges::end(__range2);\n  }\n};\ninline namespace __cpo {\ninline constexpr auto starts_with = __starts_with{};\n} // namespace __cpo\n} // namespace ranges\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP_STD_VER >= 23\n\n_LIBCPP_POP_MACROS\n\n#endif // _LIBCPP___ALGORITHM_RANGES_STARTS_WITH_H\n",
    "__ostream/print.h": `//===---------------------------------------------------------------------===//
//
// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.
// See https://llvm.org/LICENSE.txt for license information.
// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception
//
//===---------------------------------------------------------------------===//

#ifndef _LIBCPP___OSTREAM_PRINT_H
#define _LIBCPP___OSTREAM_PRINT_H

#include <__config>

#if _LIBCPP_HAS_LOCALIZATION

#  include <__fwd/ostream.h>
#  include <__iterator/ostreambuf_iterator.h>
#  include <__ostream/basic_ostream.h>
#  include <format>
#  include <ios>
#  include <print>
#  include <streambuf>

#  if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)
#    pragma GCC system_header
#  endif

_LIBCPP_BEGIN_NAMESPACE_STD

#  if _LIBCPP_STD_VER >= 23

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void
__vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
  // [ostream.formatted.print]/3
  // Effects: Behaves as a formatted output function
  // ([ostream.formatted.reqmts]) of os, except that:
  // - failure to generate output is reported as specified below, and
  // - any exception thrown by the call to vformat is propagated without regard
  //   to the value of os.exceptions() and without turning on ios_base::badbit
  //   in the error state of os.
  // After constructing a sentry object, the function initializes an automatic
  // variable via
  //   string out = vformat(os.getloc(), fmt, args);

  ostream::sentry __s(__os);
  if (__s) {
    string __o = std::vformat(__os.getloc(), __fmt, __args);
    if (__write_nl)
      __o += '\\n';

#    if _LIBCPP_HAS_EXCEPTIONS
    try {
#    endif // _LIBCPP_HAS_EXCEPTIONS
      if (auto __rdbuf = __os.rdbuf();
          !__rdbuf || __rdbuf->sputn(__o.data(), __o.size()) != static_cast<streamsize>(__o.size()))
        __os.setstate(ios_base::badbit | ios_base::failbit);

#    if _LIBCPP_HAS_EXCEPTIONS
    } catch (...) {
      __os.__set_badbit_and_consider_rethrow();
    }
#    endif // _LIBCPP_HAS_EXCEPTIONS
  }
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_nonunicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_nonunicode(__os, __fmt, __args, false);
}

// Returns the FILE* associated with the __os.
// Returns a nullptr when no FILE* is associated with __os.
// This function is in the dylib since the type of the buffer associated
// with std::cout, std::cerr, and std::clog is only known in the dylib.
//
// This function implements part of the implementation-defined behavior
// of [ostream.formatted.print]/3
//   If the function is vprint_unicode and os is a stream that refers to
//   a terminal capable of displaying Unicode which is determined in an
//   implementation-defined manner, writes out to the terminal using the
//   native Unicode API;
// Whether the returned FILE* is "a terminal capable of displaying Unicode"
// is determined in the same way as the print(FILE*, ...) overloads.
_LIBCPP_EXPORTED_FROM_ABI FILE* __get_ostream_file(ostream& __os);

#    if _LIBCPP_HAS_UNICODE
template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI void __vprint_unicode(ostream& __os, string_view __fmt, format_args __args, bool __write_nl) {
#      if _LIBCPP_AVAILABILITY_HAS_PRINT == 0
  return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);
#      else
  FILE* __file = std::__get_ostream_file(__os);
  if (!__file || !__print::__is_terminal(__file))
    return std::__vprint_nonunicode(__os, __fmt, __args, __write_nl);

  // [ostream.formatted.print]/3
  //    If the function is vprint_unicode and os is a stream that refers to a
  //    terminal capable of displaying Unicode which is determined in an
  //    implementation-defined manner, writes out to the terminal using the
  //    native Unicode API; if out contains invalid code units, the behavior is
  //    undefined and implementations are encouraged to diagnose it. If the
  //    native Unicode API is used, the function flushes os before writing out.
  //
  // This is the path for the native API, start with flushing.
  __os.flush();

#        if _LIBCPP_HAS_EXCEPTIONS
  try {
#        endif // _LIBCPP_HAS_EXCEPTIONS
    ostream::sentry __s(__os);
    if (__s) {
#        ifndef _LIBCPP_WIN32API
      __print::__vprint_unicode_posix(__file, __fmt, __args, __write_nl, true);
#        elif _LIBCPP_HAS_WIDE_CHARACTERS
    __print::__vprint_unicode_windows(__file, __fmt, __args, __write_nl, true);
#        else
#          error "Windows builds with wchar_t disabled are not supported."
#        endif
    }

#        if _LIBCPP_HAS_EXCEPTIONS
  } catch (...) {
    __os.__set_badbit_and_consider_rethrow();
  }
#        endif // _LIBCPP_HAS_EXCEPTIONS
#      endif   // _LIBCPP_AVAILABILITY_HAS_PRINT
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void vprint_unicode(ostream& __os, string_view __fmt, format_args __args) {
  std::__vprint_unicode(__os, __fmt, __args, false);
}
#    endif // _LIBCPP_HAS_UNICODE

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void print(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), false);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), false);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class... _Args>
_LIBCPP_HIDE_FROM_ABI void println(ostream& __os, format_string<_Args...> __fmt, _Args&&... __args) {
#    if _LIBCPP_HAS_UNICODE
  // Note the wording in the Standard is inefficient. The output of
  // std::format is a std::string which is then copied. This solution
  // just appends a newline at the end of the output.
  if constexpr (__print::__use_unicode_execution_charset)
    std::__vprint_unicode(__os, __fmt.get(), std::make_format_args(__args...), true);
  else
    std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    else  // _LIBCPP_HAS_UNICODE
  std::__vprint_nonunicode(__os, __fmt.get(), std::make_format_args(__args...), true);
#    endif // _LIBCPP_HAS_UNICODE
}

template <class = void> // TODO PRINT template or availability markup fires too eagerly (http://llvm.org/PR61563).
_LIBCPP_HIDE_FROM_ABI inline void println(ostream& __os) {
  std::print(__os, "\\n");
}

#  endif // _LIBCPP_STD_VER >= 23

_LIBCPP_END_NAMESPACE_STD

#endif // _LIBCPP_HAS_LOCALIZATION

#endif // _LIBCPP___OSTREAM_PRINT_H
`,
    "__type_traits/is_implicit_lifetime.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H\n#define _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H\n\n#include <__config>\n#include <__type_traits/integral_constant.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\n#if _LIBCPP_STD_VER >= 23\n#  if __has_builtin(__builtin_is_implicit_lifetime)\n\ntemplate <class _Tp>\nstruct _LIBCPP_NO_SPECIALIZATIONS is_implicit_lifetime : bool_constant<__builtin_is_implicit_lifetime(_Tp)> {};\n\ntemplate <class _Tp>\n_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool is_implicit_lifetime_v = __builtin_is_implicit_lifetime(_Tp);\n\n#  endif\n#endif\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP___TYPE_TRAITS_IS_IMPLICIT_LIFETIME_H\n",
    "__type_traits/is_within_lifetime.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H\n#define _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H\n\n#include <__config>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\n#if _LIBCPP_STD_VER >= 26 && __has_builtin(__builtin_is_within_lifetime)\ntemplate <class _Tp>\n_LIBCPP_HIDE_FROM_ABI consteval bool is_within_lifetime(const _Tp* __p) noexcept {\n  return __builtin_is_within_lifetime(__p);\n}\n#endif\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP___TYPE_TRAITS_IS_WITHIN_LIFETIME_H\n",
    "__type_traits/reference_converts_from_temporary.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H\n#define _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H\n\n#include <__config>\n#include <__type_traits/integral_constant.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\n#if _LIBCPP_STD_VER >= 23\n\ntemplate <class _Tp, class _Up>\nstruct _LIBCPP_NO_SPECIALIZATIONS reference_converts_from_temporary\n    : public bool_constant<__reference_converts_from_temporary(_Tp, _Up)> {};\n\ntemplate <class _Tp, class _Up>\n_LIBCPP_NO_SPECIALIZATIONS inline constexpr bool reference_converts_from_temporary_v =\n    __reference_converts_from_temporary(_Tp, _Up);\n\n#endif\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP___TYPE_TRAITS_REFERENCE_CONVERTS_FROM_TEMPORARY_H\n",
    "__vector/vector_bool_formatter.h": "//===----------------------------------------------------------------------===//\n//\n// Part of the LLVM Project, under the Apache License v2.0 with LLVM Exceptions.\n// See https://llvm.org/LICENSE.txt for license information.\n// SPDX-License-Identifier: Apache-2.0 WITH LLVM-exception\n//\n//===----------------------------------------------------------------------===//\n\n#ifndef _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H\n#define _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H\n\n#include <__concepts/same_as.h>\n#include <__config>\n#include <__format/formatter.h>\n#include <__format/formatter_bool.h>\n#include <__fwd/vector.h>\n\n#if !defined(_LIBCPP_HAS_NO_PRAGMA_SYSTEM_HEADER)\n#  pragma GCC system_header\n#endif\n\n#if _LIBCPP_STD_VER >= 23\n\n_LIBCPP_BEGIN_NAMESPACE_STD\n\ntemplate <class _Tp, class _CharT>\n// Since is-vector-bool-reference is only used once it's inlined here.\n  requires same_as<typename _Tp::__container, vector<bool, typename _Tp::__container::allocator_type>>\nstruct formatter<_Tp, _CharT> {\nprivate:\n  formatter<bool, _CharT> __underlying_;\n\npublic:\n  template <class _ParseContext>\n  _LIBCPP_HIDE_FROM_ABI constexpr typename _ParseContext::iterator parse(_ParseContext& __ctx) {\n    return __underlying_.parse(__ctx);\n  }\n\n  template <class _FormatContext>\n  _LIBCPP_HIDE_FROM_ABI typename _FormatContext::iterator format(const _Tp& __ref, _FormatContext& __ctx) const {\n    return __underlying_.format(__ref, __ctx);\n  }\n};\n\n_LIBCPP_END_NAMESPACE_STD\n\n#endif // _LIBCPP_STD_VER >= 23\n\n#endif // _LIBCPP___VECTOR_VECTOR_BOOL_FORMATTER_H\n"
  });

  // node_modules/@wasm-idle/llvm-core/dist/core/src/clang-cpp-headers.js
  async function installClangCppHeaders(fs, provenance) {
    if (provenance?.name !== CLANG_CPP_HEADER_PROVENANCE.name || provenance.version !== CLANG_CPP_HEADER_PROVENANCE.version || provenance.revision !== CLANG_CPP_HEADER_PROVENANCE.revision)
      return false;
    const prefix = "/include/c++/v1/";
    const decoder3 = new TextDecoder("utf-8", { fatal: true });
    const anchor = fs.readFile(`${prefix}${CLANG_CPP_HEADER_ANCHOR.path}`);
    if (anchor === null || anchor.byteLength !== CLANG_CPP_HEADER_ANCHOR.bytes)
      return false;
    const digest2 = new Uint8Array(await crypto.subtle.digest("SHA-256", Uint8Array.from(anchor).buffer));
    const sha256 = Array.from(digest2, (byte) => byte.toString(16).padStart(2, "0")).join("");
    if (sha256 !== CLANG_CPP_HEADER_ANCHOR.sha256)
      return false;
    const missing = [];
    for (const [name, contents] of Object.entries(CLANG_CPP_HEADERS)) {
      const path = `${prefix}${name}`;
      const existing = fs.readFile(path);
      if (existing === null) {
        missing.push([path, contents]);
      } else if (decoder3.decode(existing) !== contents) {
        throw new Error(`Clang ${provenance.version} C++ header differs from its pinned source: ${name}`);
      }
    }
    const encoder3 = new TextEncoder();
    for (const [path, contents] of missing) {
      fs.mkdirTree(path.slice(0, path.lastIndexOf("/")));
      fs.writeFile(path, encoder3.encode(contents));
    }
    return true;
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/memfs.js
  var ESUCCESS2 = 0;
  var textEncoder2 = new TextEncoder();
  var textDecoder = new TextDecoder();
  var emptyBytes = new Uint8Array(0);
  var noopTrace = () => {
  };
  var previewText = (text) => JSON.stringify(text.length > 96 ? text.slice(0, 93) + "..." : text);
  var MemFS = class {
    ready;
    mem = null;
    hostMem_ = null;
    stdinStr;
    stdinBytes = emptyBytes;
    stdinOffset = 0;
    stdin;
    stdout;
    trace;
    isTraceEnabled;
    instance = null;
    exports;
    out = true;
    filePaths = /* @__PURE__ */ new Set();
    nativeFilePaths = /* @__PURE__ */ new Set();
    deletedFilePaths = /* @__PURE__ */ new Set();
    fileOverlays = /* @__PURE__ */ new Map();
    directoryPaths = /* @__PURE__ */ new Set();
    outputDecoders = /* @__PURE__ */ new Map();
    constructor(options) {
      this.stdin = options.stdin;
      this.stdout = options.stdout;
      this.stdinStr = options.stdinStr || "";
      this.trace = options.trace || noopTrace;
      this.isTraceEnabled = options.isTraceEnabled;
      const env = bindNew(this, "abort", "host_write", "host_read", "memfs_log", "copy_in", "copy_out");
      this.ready = (options.fetchImpl ? compile(options.moduleUrl, options.progress, options.signal, options.maxAssetBytes, options.fetchImpl) : options.maxAssetBytes !== void 0 ? compile(options.moduleUrl, options.progress, options.signal, options.maxAssetBytes) : options.signal ? compile(options.moduleUrl, options.progress, options.signal) : compile(options.moduleUrl, options.progress)).then((module) => WebAssembly.instantiate(module, {
        env
      })).then((instance) => {
        this.instance = instance;
        this.exports = instance.exports;
        this.mem = new Memory(this.exports.memory);
        this.exports.init();
      });
    }
    set hostMem(mem) {
      this.outputDecoders.clear();
      this.hostMem_ = mem;
    }
    setStdinStr(str) {
      this.stdinStr = str;
      this.stdinBytes = emptyBytes;
      this.stdinOffset = 0;
    }
    addDirectory(path) {
      const normalizedPath = this.normalizePath(path);
      if (this.directoryPaths.has(normalizedPath))
        return;
      this.mem.check();
      this.mem.write(this.exports.GetPathBuf(), path);
      this.exports.AddDirectoryNode(path.length);
      this.directoryPaths.add(normalizedPath);
    }
    addFile(path, contents) {
      const length = contents instanceof ArrayBuffer ? contents.byteLength : contents.length;
      this.mem.check();
      this.mem.write(this.exports.GetPathBuf(), path);
      const inode = this.exports.AddFileNode(path.length, length);
      const addr = this.exports.GetFileNodeAddress(inode);
      this.mem.check();
      this.mem.write(addr, contents);
      this.fileOverlays.delete(this.normalizePath(path));
      this.deletedFilePaths.delete(this.normalizePath(path));
      this.filePaths.add(this.normalizePath(path));
      this.nativeFilePaths.add(this.normalizePath(path));
    }
    setFile(path, contents) {
      const normalizedPath = this.normalizePath(path);
      this.filePaths.add(normalizedPath);
      this.deletedFilePaths.delete(normalizedPath);
      this.fileOverlays.set(normalizedPath, Uint8Array.from(contents));
    }
    hasFile(path) {
      return this.filePaths.has(this.normalizePath(path));
    }
    /** Metadata lookup does not copy a file (notably large archives and PCHs). */
    getFileSize(path) {
      const normalizedPath = this.normalizePath(path);
      if (!this.filePaths.has(normalizedPath))
        return void 0;
      const overlay = this.fileOverlays.get(normalizedPath);
      if (overlay)
        return overlay.byteLength;
      this.mem.check();
      this.mem.write(this.exports.GetPathBuf(), normalizedPath);
      return this.exports.GetFileNodeSize(this.exports.FindNode(normalizedPath.length));
    }
    /** Compiler output lives in owned JS buffers; unlink releases those buffers. */
    removeFile(path) {
      const normalizedPath = this.normalizePath(path);
      this.fileOverlays.delete(normalizedPath);
      const existed = this.filePaths.delete(normalizedPath);
      if (existed && this.nativeFilePaths.has(normalizedPath)) {
        this.deletedFilePaths.add(normalizedPath);
      }
      return existed;
    }
    isFileDeleted(path) {
      return this.deletedFilePaths.has(this.normalizePath(path));
    }
    renameFile(source, target) {
      const from = this.normalizePath(source);
      const to = this.normalizePath(target);
      if (!this.filePaths.has(from))
        return false;
      if (from === to)
        return true;
      const contents = this.fileOverlays.get(from) ?? Uint8Array.from(this.getFileContents(from));
      this.fileOverlays.set(to, contents);
      this.filePaths.add(to);
      this.deletedFilePaths.delete(to);
      this.removeFile(from);
      return true;
    }
    tracingEnabled() {
      return this.trace !== noopTrace && this.isTraceEnabled?.() !== false;
    }
    normalizePath(path) {
      return path.replaceAll("\\", "/").replace(/^\.\//, "").replace(/^\/+/, "");
    }
    getFileContents(path) {
      if (!this.hasFile(path))
        throw new Error(`File not found: ${path}`);
      const overlay = this.fileOverlays.get(this.normalizePath(path));
      if (overlay)
        return overlay;
      this.mem.check();
      this.mem.write(this.exports.GetPathBuf(), path);
      const inode = this.exports.FindNode(path.length);
      const addr = this.exports.GetFileNodeAddress(inode);
      const size = this.exports.GetFileNodeSize(inode);
      return new Uint8Array(this.mem.buffer, addr, size);
    }
    abort() {
      this.trace("abort()");
      throw new AbortError();
    }
    host_write(fd2, iovs, iovs_len, nwritten_out) {
      this.hostMem_.check();
      assert(fd2 <= 2);
      let size = 0;
      let str = "";
      let decoder3 = this.outputDecoders.get(fd2);
      if (!decoder3) {
        decoder3 = new TextDecoder("utf-8", { ignoreBOM: true });
        this.outputDecoders.set(fd2, decoder3);
      }
      for (let i2 = 0; i2 < iovs_len; ++i2) {
        const buf = this.hostMem_.read32(iovs);
        iovs += 4;
        const len = this.hostMem_.read32(iovs);
        iovs += 4;
        str += decoder3.decode(this.hostMem_.u8.subarray(buf, buf + len), { stream: true });
        size += len;
      }
      this.hostMem_.write32(nwritten_out, size);
      if (this.tracingEnabled()) {
        this.trace(`host_write(fd=${fd2}, bytes=${size}, data=${previewText(str)})`);
      }
      if (this.out && str)
        this.stdout(str);
      return ESUCCESS2;
    }
    /** Finish an fd on close, or all guest streams when execution settles. */
    flushOutput(fd2) {
      const streams = fd2 === void 0 ? [...this.outputDecoders.keys()] : [fd2];
      for (const stream of streams) {
        const decoder3 = this.outputDecoders.get(stream);
        if (!decoder3)
          continue;
        this.outputDecoders.delete(stream);
        const tail = decoder3.decode();
        if (this.out && tail)
          this.stdout(tail);
      }
    }
    host_read(fd2, iovs, iovs_len, nread) {
      this.hostMem_.check();
      assert(fd2 === 0);
      let size = 0;
      for (let i2 = 0; i2 < iovs_len; ++i2) {
        const buf = this.hostMem_.read32(iovs);
        iovs += 4;
        const len = this.hostMem_.read32(iovs);
        iovs += 4;
        if (len === 0)
          continue;
        if (this.stdinOffset === this.stdinBytes.length) {
          const input = this.stdinStr.length ? this.stdinStr : this.stdin();
          this.stdinStr = "";
          this.stdinBytes = textEncoder2.encode(input);
          this.stdinOffset = 0;
        }
        const lenToWrite = Math.min(len, this.stdinBytes.length - this.stdinOffset);
        if (lenToWrite === 0)
          break;
        const chunk = this.stdinBytes.subarray(this.stdinOffset, this.stdinOffset + lenToWrite);
        this.hostMem_.write(buf, chunk);
        this.stdinOffset += lenToWrite;
        if (this.stdinOffset === this.stdinBytes.length) {
          this.stdinBytes = emptyBytes;
          this.stdinOffset = 0;
        }
        size += lenToWrite;
        if (this.tracingEnabled()) {
          this.trace(`host_read(fd=${fd2}, bytes=${lenToWrite}, data=${previewText(textDecoder.decode(chunk))})`);
        }
        if (lenToWrite !== len)
          break;
      }
      this.hostMem_.write32(nread, size);
      if (size === 0 && this.tracingEnabled())
        this.trace(`host_read(fd=${fd2}, bytes=0)`);
      return ESUCCESS2;
    }
    memfs_log(buf, len) {
      if (!this.tracingEnabled())
        return;
      this.mem.check();
      const message = this.mem.readStr(buf, len);
      this.trace(`memfs_log(${previewText(message)})`);
    }
    copy_out(clang_dst, memfs_src, size) {
      this.hostMem_.check();
      const dst = new Uint8Array(this.hostMem_.buffer, clang_dst, size);
      this.mem.check();
      const src = new Uint8Array(this.mem.buffer, memfs_src, size);
      dst.set(src);
    }
    copy_in(memfs_dst, clang_src, size) {
      this.mem.check();
      const dst = new Uint8Array(this.mem.buffer, memfs_dst, size);
      this.hostMem_.check();
      const src = new Uint8Array(this.hostMem_.buffer, clang_src, size);
      dst.set(src);
    }
  };

  // node_modules/@wasm-idle/core/dist/runtime-tar.js
  var utf8 = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
  function readUtf8Path(u82, offset, length) {
    const field = u82.subarray(offset, offset + length);
    const end = field.indexOf(0);
    return utf8.decode(end < 0 ? field : field.subarray(0, end));
  }
  function readPax(bytes, readPath) {
    const values = /* @__PURE__ */ new Map();
    let start = 0;
    while (start < bytes.length) {
      const space = bytes.indexOf(32, start);
      const lengthText = space > start ? readStr(bytes, start, space - start) : "";
      const end = start + Number(lengthText);
      const equals = bytes.indexOf(61, space + 1);
      if (!/^[1-9][0-9]*$/.test(lengthText) || !Number.isSafeInteger(end) || end > bytes.length || bytes[end - 1] !== 10 || equals <= space + 1 || equals >= end - 1) {
        throw new Error("Invalid PAX record");
      }
      const name = readStr(bytes, space + 1, equals - space - 1);
      if (name === "path" || name === "size") {
        values.set(name, readPath(bytes, equals + 1, end - equals - 2));
      }
      start = end;
    }
    return values;
  }
  function untar(buffer, memfs) {
    const readPath = memfs.pathEncoding === "utf-8" ? readUtf8Path : readStr;
    const u82 = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    let offset = 0;
    let nextFilename = "";
    const globalPax = /* @__PURE__ */ new Map();
    const localPax = /* @__PURE__ */ new Map();
    while (offset + 512 <= u82.length) {
      const header = offset;
      if (u82[header] === 0 && u82.subarray(header, header + 512).every((byte) => byte === 0))
        return;
      const paxPath = localPax.get("path") ?? globalPax.get("path");
      const type = readStr(u82, header + 156, 1);
      const pax = type === "x" || type === "g";
      const longName = type === "L";
      const useHeaderPath = !pax && !longName && !paxPath && !nextFilename;
      const name = useHeaderPath ? readPath(u82, header, 100) : "";
      readOct(u82, header + 100, 8);
      readOct(u82, header + 108, 8);
      readOct(u82, header + 116, 8);
      let size = readOct(u82, header + 124, 12);
      readOct(u82, header + 136, 12);
      readOct(u82, header + 148, 8);
      const prefix = useHeaderPath && u82[header + 257] ? readPath(u82, header + 345, 155) : "";
      const paxSize = localPax.get("size") ?? globalPax.get("size");
      if (!pax && !longName && paxSize) {
        size = Number(paxSize);
        if (!/^[0-9]+$/.test(paxSize) || !Number.isSafeInteger(size)) {
          throw new Error("Invalid PAX file size");
        }
      }
      const start = header + 512;
      offset = start + Math.ceil(size / 512) * 512;
      if (size < 0 || !Number.isSafeInteger(offset) || offset > u82.length) {
        throw new Error("TAR has a truncated or out-of-range payload");
      }
      if (pax) {
        const target = type === "g" ? globalPax : localPax;
        for (const [key, value] of readPax(u82.subarray(start, start + size), readPath)) {
          target.set(key, value);
        }
        continue;
      }
      if (longName) {
        nextFilename = readPath(u82, start, size);
        continue;
      }
      const path = paxPath || nextFilename || (prefix ? `${prefix}/${name}` : name);
      nextFilename = "";
      localPax.clear();
      switch (type) {
        case "":
          if (path.endsWith("/")) {
            memfs.addDirectory(path);
            break;
          }
        // Fall through for a regular file.
        case "0":
          memfs.addFile(path, u82.subarray(start, start + size));
          break;
        case "5":
          memfs.addDirectory(path);
          break;
        default:
          throw new Error(`unsupported tar entry type: ${type}`);
      }
    }
  }

  // node_modules/@wasm-idle/llvm-core/dist/core/src/color.js
  var green = "\x1B[92m";
  var normal = "\x1B[0m";
  var yellow = "\x1B[1;93m";

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/progress.js
  var clamp = (value) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
  function createCombinedProgress(report) {
    const state = {
      clang: 0,
      lld: 0,
      memfs: 0
    };
    const emit = () => {
      report((state.clang + state.memfs) / 2);
    };
    const createSink = (key) => ({
      set(value) {
        state[key] = clamp(value);
        emit();
      }
    });
    return {
      clang: createSink("clang"),
      lld: createSink("lld"),
      memfs: createSink("memfs")
    };
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/url.js
  var resolveHostedRuntimeUrl = (value, label) => {
    const href = value?.toString().trim();
    if (!href) {
      throw new Error(`${label} is required`);
    }
    let resolved;
    try {
      resolved = new URL(href, typeof location !== "undefined" ? location.href : void 0);
    } catch {
      throw new Error(`${label} must be an absolute HTTP(S) URL`);
    }
    if (resolved.protocol !== "http:" && resolved.protocol !== "https:") {
      throw new Error(`${label} must use HTTP(S)`);
    }
    return resolved;
  };
  var normalizeBaseUrl = (prefix) => {
    const resolved = resolveHostedRuntimeUrl(prefix, "wasm-clang runtime base URL");
    if (!resolved.pathname.endsWith("/"))
      resolved.pathname += "/";
    resolved.hash = "";
    return resolved;
  };
  var resolveVersionedAssetUrl = (prefix, assetPath) => new URL(assetPath, normalizeBaseUrl(prefix)).toString();
  var resolveRuntimeAssetUrl2 = (prefix, assetPath) => resolveVersionedAssetUrl(prefix, assetPath);
  var resolveRuntimeBaseUrl = (prefix) => normalizeBaseUrl(prefix).toString();
  var runtimeManifestUrl = (prefix) => resolveRuntimeAssetUrl2(prefix, "runtime-manifest.v1.json");

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/runtime-assets.js
  function resolveRuntimeAssetUrls(baseUrl, manifest) {
    const runtimeBaseUrl = resolveRuntimeBaseUrl(baseUrl);
    const profiles = manifest?.compiler.sysroot.profiles;
    if (profiles && (typeof profiles.c?.asset !== "string" || !profiles.c.asset || typeof profiles.cppAddon?.asset !== "string" || !profiles.cppAddon.asset)) {
      throw new TypeError("Clang sysroot profiles require both C and C++ add-on assets");
    }
    return {
      manifest: runtimeManifestUrl(runtimeBaseUrl).toString(),
      memfs: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.compiler.memfs.asset || "bin/memfs.wasm.gz").toString(),
      clang: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.compiler.clang.asset || "bin/clang.wasm.gz").toString(),
      lld: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.compiler.lld.asset || "bin/lld.wasm.gz").toString(),
      sysroot: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.compiler.sysroot.asset || "bin/sysroot.tar.gz").toString(),
      ...profiles ? {
        cSysroot: resolveVersionedAssetUrl(runtimeBaseUrl, profiles.c.asset).toString(),
        cppAddon: resolveVersionedAssetUrl(runtimeBaseUrl, profiles.cppAddon.asset).toString()
      } : {},
      ...manifest?.compiler.sysroot.printscanLongDouble ? {
        printscanLongDouble: resolveVersionedAssetUrl(runtimeBaseUrl, manifest.compiler.sysroot.printscanLongDouble.asset).toString()
      } : {},
      clangdJs: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.clangd.js || "clangd/clangd.js").toString(),
      clangdWasm: resolveVersionedAssetUrl(runtimeBaseUrl, manifest?.clangd.wasm || "clangd/clangd.wasm.gz").toString()
    };
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/workspace.js
  var normalizeWorkspacePath2 = (path) => path.replaceAll("\\", "/").split("/").filter((part) => part && part !== "." && part !== "..").join("/");
  var normalizeDwarfWorkspacePath = (path) => {
    const normalized = normalizeWorkspacePath2(path);
    return normalized.startsWith("workspace/") ? normalized.slice("workspace/".length) : normalized;
  };
  function resolveBuildArtifactNames(language, fileName) {
    const normalizedFileName = normalizeWorkspacePath2(fileName || "");
    const defaultStem = "main";
    const input = normalizedFileName && /\.[A-Za-z0-9_-]+$/.test(normalizedFileName) ? normalizedFileName : `${normalizedFileName || defaultStem}.${language === "C" ? "c" : language === "OBJC" ? "m" : "cc"}`;
    const stem = (input.split("/").pop() || input).replace(/\.[^.]+$/, "") || defaultStem;
    return {
      input,
      obj: `${stem}.o`,
      wasm: `${stem}.wasm`
    };
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/dwarf.js
  async function sha256Hex(value) {
    const bytes = typeof value === "string" ? new TextEncoder().encode(value) : value instanceof Uint8Array ? new Uint8Array(value) : new Uint8Array(value);
    const digest2 = await globalThis.crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest2), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  async function createDwarfDebugDescriptor(request, artifactBytes, provenance) {
    if (!provenance) {
      throw new Error("LLDB debug compilation requires compiler provenance in the wasm-clang runtime manifest");
    }
    const language = request.language || "CPP";
    const requestedInput = normalizeDwarfWorkspacePath(request.activePath || "") || normalizeDwarfWorkspacePath(request.fileName || "") || void 0;
    const { input } = resolveBuildArtifactNames(language, requestedInput);
    const sources = /* @__PURE__ */ new Map();
    for (const file of request.workspaceFiles || []) {
      const sourcePath = normalizeDwarfWorkspacePath(file.path);
      if (sourcePath)
        sources.set(sourcePath, file.content);
    }
    sources.set(input, request.code);
    const sourceEntries = [...sources.entries()].sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0);
    return {
      kind: "dwarf",
      sourceRoot: "/workspace",
      moduleSha256: await sha256Hex(artifactBytes),
      files: await Promise.all(sourceEntries.map(async ([path, content]) => ({
        path: `/workspace/${path}`,
        contentSha256: await sha256Hex(content)
      }))),
      compiler: provenance
    };
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/memory-limit.js
  var WASM_PAGE_BYTES = 65536;
  function resolveWasmMemoryLimit(bytes) {
    if (bytes === void 0)
      return void 0;
    if (!Number.isSafeInteger(bytes) || bytes < WASM_PAGE_BYTES) {
      throw new RuntimeConfigurationError("Clang Wasm memory limit must allow at least one 64 KiB page");
    }
    return Math.min(65536, Math.floor(bytes / WASM_PAGE_BYTES)) * WASM_PAGE_BYTES;
  }
  function assertWasmMemoryLimit(bytes, limit) {
    let offset = 8;
    let end = bytes.length;
    const readU32 = () => {
      let value = 0;
      for (let shift = 0; shift < 35; shift += 7) {
        if (offset >= end)
          throw new RuntimeConfigurationError("Truncated Wasm memory declaration");
        const byte = bytes[offset++];
        if (shift === 28 && byte > 15) {
          throw new RuntimeConfigurationError("Invalid Wasm section length or memory declaration");
        }
        value += (byte & 127) * 2 ** shift;
        if (!(byte & 128))
          return value;
      }
      throw new RuntimeConfigurationError("Invalid Wasm memory declaration");
    };
    while (offset < bytes.length) {
      const id = bytes[offset++];
      const length = readU32();
      const sectionEnd = offset + length;
      if (sectionEnd > bytes.length)
        throw new RuntimeConfigurationError("Truncated Wasm section");
      if (id === 5) {
        end = sectionEnd;
        if (readU32() !== 1 || readU32() !== 1) {
          throw new RuntimeConfigurationError("Clang memory limits require one bounded wasm32 memory");
        }
        const initial = readU32();
        const maximum = readU32();
        if (offset !== end || initial > maximum || maximum * WASM_PAGE_BYTES > limit) {
          throw new RuntimeConfigurationError(`Wasm memory declaration exceeds the ${limit} byte limit`);
        }
        return;
      }
      offset = sectionEnd;
    }
    throw new RuntimeConfigurationError("Clang memory limits require a bounded memory declaration");
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/precompiled-header.js
  var STDCPP_HEADER_PATH = "/include/bits/stdc++.h";
  var PRECOMPILED_HEADER_PATH = "__wasm_idle_build/pch/stdc++.pch";
  var eligibleArgumentPatterns = [
    /^-[DU][A-Za-z_]/,
    /^-W/,
    /^-w$/,
    /^-f[a-z]/,
    /^-O([0-3sz]|fast)?$/,
    /^-std=/,
    /^-pedantic(-errors)?$/
  ];
  var precompiledHeaderErrorPattern = /precompiled (header|file)|PCH file|AST file/i;
  async function fingerprintPrecompiledHeaderBytes(bytes) {
    try {
      const buffer = bytes.buffer;
      const input = buffer instanceof ArrayBuffer && !("resizable" in buffer && buffer.resizable) ? new Uint8Array(buffer, bytes.byteOffset, bytes.byteLength) : Uint8Array.from(bytes);
      return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", input)), (byte) => byte.toString(16).padStart(2, "0")).join("");
    } catch {
      return void 0;
    }
  }
  async function fingerprintRuntimeHeaders(headers) {
    const encoder3 = new TextEncoder();
    const entries = [...headers].sort(([left], [right]) => left.localeCompare(right)).map(([path, bytes]) => ({
      bytes,
      metadata: encoder3.encode(JSON.stringify([path, bytes.byteLength]) + "\n")
    }));
    const size = entries.reduce((sum, entry) => sum + entry.metadata.byteLength + entry.bytes.byteLength, 0);
    const buffer = new Uint8Array(size);
    let offset = 0;
    for (const { metadata, bytes } of entries) {
      buffer.set(metadata, offset);
      offset += metadata.byteLength;
      buffer.set(bytes, offset);
      offset += bytes.byteLength;
    }
    return fingerprintPrecompiledHeaderBytes(buffer);
  }
  function startsWithStdcppInclude(source) {
    let rest = source.replace(/^\uFEFF/, "");
    for (; ; ) {
      rest = rest.replace(/^\s+/, "");
      if (rest.startsWith("//")) {
        const end = rest.indexOf("\n");
        if (end < 0 || rest.slice(0, end).trimEnd().endsWith("\\"))
          return false;
        rest = rest.slice(end + 1);
      } else if (rest.startsWith("/*")) {
        const end = rest.indexOf("*/", 2);
        if (end < 0)
          return false;
        rest = rest.slice(end + 2);
      } else
        break;
    }
    return /^#[ \t]*include[ \t]*<bits\/stdc\+\+\.h>/.test(rest);
  }
  function precompiledHeaderArgsEligible(args) {
    return args.every((arg) => typeof arg === "string" && arg !== "-fsyntax-only" && eligibleArgumentPatterns.some((pattern) => pattern.test(arg)));
  }

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/runtime.js
  var defaultClangResourceDir = "/lib/clang/8.0.1";
  var defaultCompilerRuntimeLibDir = "lib/clang/8.0.1/lib/wasi";
  var internalBuildRoot = "__wasm_idle_build";
  var bitcodeCompilations = /* @__PURE__ */ new WeakSet();
  var printscanLongDoublePath = "lib/wasm32-wasi/libc-printscan-long-double.a";
  var hasUnknownLanguageOverride = (compileArgs) => compileArgs.some((argument) => typeof argument !== "string" || argument.startsWith("-x") || argument.startsWith("@"));
  var lldbForbiddenCompileArgs = /* @__PURE__ */ new Set([
    "-target",
    "--target",
    "-triple",
    "-target-feature",
    "-target-cpu",
    "-target-abi",
    "-mcpu",
    "-march",
    "-mattr",
    "-mthread-model",
    "-mllvm",
    "-pthread",
    "-fopenmp",
    "-msimd128",
    "-mno-simd128",
    "-matomics",
    "-mno-atomics",
    "-mmemory64",
    "-mno-memory64",
    "-mshared-memory",
    "-mno-shared-memory",
    "-mmulti-memory",
    "-mno-multi-memory"
  ]);
  var lldbForbiddenCompileArgPrefixes = [
    "-target=",
    "--target=",
    "-triple=",
    "-target-feature=",
    "-target-cpu=",
    "-target-abi=",
    "-mcpu=",
    "-march=",
    "-mattr=",
    "-mthread-model=",
    "-mllvm="
  ];
  var sourceEncoder = new TextEncoder();
  function validatedSource(text) {
    if (/\p{Surrogate}/u.test(text))
      throw new URIError("URI malformed");
    return text;
  }
  function maskDebugSyntax(line, startsInBlockComment) {
    const masked = [...line];
    let inBlockComment = startsInBlockComment;
    let quote;
    let escaped = false;
    for (let index = 0; index < line.length; index += 1) {
      const character = line[index];
      const nextCharacter = line[index + 1];
      if (inBlockComment) {
        masked[index] = " ";
        if (character === "*" && nextCharacter === "/") {
          masked[index + 1] = " ";
          index += 1;
          inBlockComment = false;
        }
        continue;
      }
      if (quote) {
        masked[index] = " ";
        if (escaped)
          escaped = false;
        else if (character === "\\")
          escaped = true;
        else if (character === quote)
          quote = void 0;
        continue;
      }
      if (character === "/" && nextCharacter === "*") {
        masked[index] = " ";
        masked[index + 1] = " ";
        index += 1;
        inBlockComment = true;
        continue;
      }
      if (character === "/" && nextCharacter === "/") {
        for (let commentIndex = index; commentIndex < line.length; commentIndex += 1) {
          masked[commentIndex] = " ";
        }
        break;
      }
      if (character === '"' || character === "'") {
        masked[index] = " ";
        quote = character;
      }
    }
    return { line: masked.join(""), inBlockComment };
  }
  var Clang = class {
    ready;
    memfs;
    stdout;
    moduleCache;
    moduleLoads;
    showTiming;
    log;
    debug = false;
    debugBreakpoints = /* @__PURE__ */ new Set();
    debugPauseOnEntry = false;
    debugBuffer;
    debugInterruptBuffer;
    debugWatchBuffer;
    debugWatchResultBuffer;
    onDebugEvent;
    debugVariableMetadata = {};
    debugGlobalMetadata = [];
    debugFunctionMetadata = {};
    lastBuildKey = "";
    /** Set by compile() when a translation unit can use a precompiled <bits/stdc++.h>. */
    precompiledHeaderPlan;
    usedPrecompiledHeader = false;
    mountedPrecompiledHeaderKey = "";
    path;
    assetUrls;
    compilerConfig;
    wasm;
    lastArtifactPath = "main.wasm";
    traceStartedAt = 0;
    progress;
    maxAssetBytes;
    signal;
    fetchImpl;
    cppSysrootReady;
    printscanLongDoubleReady;
    persistentCache;
    sysrootFingerprints = [];
    runtimeHeaders = /* @__PURE__ */ new Map();
    pchFingerprint;
    // Original file contents underneath the current artifact workspace snapshot.
    mountedWorkspace = /* @__PURE__ */ new Map();
    workspaceOverridesSystemHeaders = false;
    simdCompatibility = false;
    constructor(options) {
      const maxAssetBytes = options.maxAssetBytes ?? DEFAULT_MAX_DECOMPRESSED_ASSET_BYTES;
      if (!Number.isSafeInteger(maxAssetBytes) || maxAssetBytes <= 0) {
        throw new TypeError("Clang maxAssetBytes must be a positive safe integer");
      }
      this.maxAssetBytes = maxAssetBytes;
      this.signal = options.signal;
      this.fetchImpl = options.fetchImpl;
      this.persistentCache = options.persistentCache;
      this.moduleCache = {};
      this.moduleLoads = {};
      this.stdout = options.stdout || (() => {
      });
      this.showTiming = options.showTiming || false;
      this.log = options.log || false;
      this.path = options.runtimeBaseUrl.toString();
      this.assetUrls = resolveRuntimeAssetUrls(this.path, options.manifest);
      this.compilerConfig = options.manifest?.compiler;
      this.onDebugEvent = options.onDebugEvent;
      this.progress = createCombinedProgress((value) => options.progress?.(value));
      this.memfs = new MemFS({
        stdout: this.stdout,
        stdin: options.stdin || (() => ""),
        moduleUrl: this.assetUrls.memfs,
        progress: this.progress.memfs,
        signal: options.signal,
        fetchImpl: options.fetchImpl,
        maxAssetBytes,
        trace: (message) => this.trace(message),
        isTraceEnabled: () => this.debug && this.log
      });
      const clangReady = this.getModule(this.assetUrls.clang, this.progress.clang, options.signal);
      const initialSysrootUrl = this.assetUrls.cSysroot || this.assetUrls.sysroot;
      const sysrootReady = this.fetchImpl ? readBuffer(initialSysrootUrl, void 0, maxAssetBytes, options.signal, this.fetchImpl) : options.signal ? readBuffer(initialSysrootUrl, void 0, maxAssetBytes, options.signal) : readBuffer(initialSysrootUrl, void 0, maxAssetBytes);
      const fileSystemInputsReady = Promise.all([this.memfs.ready, sysrootReady]);
      const fileSystemReady = fileSystemInputsReady.then(async ([, buffer]) => {
        this.sysrootFingerprints.push(fingerprintPrecompiledHeaderBytes(buffer));
        await this.hostLogAsync(`Untarring ${initialSysrootUrl}`, Promise.resolve().then(() => {
          options.signal?.throwIfAborted();
          return untar(buffer, this.memfs);
        }));
        options.signal?.throwIfAborted();
        const pinnedResourceHeaders = installClangResourceHeaders({
          readFile: (path) => this.memfs.hasFile(path) ? this.memfs.getFileContents(path.replace(/^\/+/, "")) : null,
          mkdirTree: (path) => this.memfs.addDirectory(path.replace(/^\/+/, "")),
          writeFile: (path, contents) => this.installRuntimeHeader(path, contents)
        }, this.compilerConfig?.provenance, this.compilerConfig?.resourceDir);
        if (pinnedResourceHeaders) {
          installClangSimdHeaders({
            mkdirTree: (path) => this.memfs.addDirectory(path.replace(/^\/+/, "")),
            writeFile: (path, contents) => this.installRuntimeHeader(path, contents)
          });
          this.simdCompatibility = true;
        }
        if (!this.assetUrls.cppAddon)
          await this.installCppHeaders();
      });
      this.ready = Promise.all([clangReady, fileSystemReady]).then(() => void 0);
    }
    ensureCppSysroot() {
      const addonUrl = this.assetUrls.cppAddon;
      if (!addonUrl)
        return this.ready;
      if (this.cppSysrootReady)
        return this.cppSysrootReady;
      const download = this.fetchImpl ? readBuffer(addonUrl, void 0, this.maxAssetBytes, this.signal, this.fetchImpl) : this.signal ? readBuffer(addonUrl, void 0, this.maxAssetBytes, this.signal) : readBuffer(addonUrl, void 0, this.maxAssetBytes);
      const pending = Promise.all([this.ready, download]).then(async ([, buffer]) => {
        this.sysrootFingerprints.push(fingerprintPrecompiledHeaderBytes(buffer));
        await this.hostLogAsync(`Untarring ${addonUrl}`, Promise.resolve().then(() => {
          this.signal?.throwIfAborted();
          return untar(buffer, {
            addDirectory: (path) => this.memfs.addDirectory(path),
            addFile: (path, bytes) => this.installSysrootFile(path, bytes)
          });
        }));
        this.signal?.throwIfAborted();
        await this.installCppHeaders();
      });
      this.cppSysrootReady = pending;
      void download.catch(() => {
        if (this.cppSysrootReady === pending)
          this.cppSysrootReady = void 0;
      });
      return pending;
    }
    /**
     * Start downloading what a later compile and link of `language` needs, without waiting.
     *
     * A prewarmed runtime otherwise sits idle after `ready` and downloads the C++ sysroot addon,
     * the linker and the long double archive only when the first program runs. The C++ addon is
     * needed before compilation, so it starts now (it still mounts only after the base sysroot).
     * The linker and archive are needed only after compilation, so they start once the
     * compile-critical assets are ready instead of competing with them. Every step reuses the
     * memoized loader that compile() and link() await, and a failed prefetch is retried there.
     */
    prefetch(language = "CPP") {
      if (language !== "C")
        void this.ensureCppSysroot().catch(() => void 0);
      void this.ready.then(() => {
        if (this.signal?.aborted)
          return;
        void this.getModule(this.assetUrls.lld).catch(() => void 0);
        void this.prepareLongDoubleLinkArgs().catch(() => void 0);
      }, () => void 0);
    }
    async installCppHeaders() {
      installGccCompatibilityHeaders({
        addDirectory: (path) => this.memfs.addDirectory(path),
        addFile: (path, contents) => this.installRuntimeHeader(path, new TextEncoder().encode(contents))
      });
      await installClangCppHeaders({
        readFile: (path) => {
          const normalized = path.replace(/^\/+/, "");
          if (this.mountedWorkspace.has(normalized))
            return this.mountedWorkspace.get(normalized) ?? null;
          return this.memfs.hasFile(normalized) ? this.memfs.getFileContents(normalized) : null;
        },
        mkdirTree: (path) => this.memfs.addDirectory(path.replace(/^\/+/, "")),
        writeFile: (path, contents) => this.installRuntimeHeader(path, contents)
      }, this.compilerConfig?.provenance);
    }
    installSysrootFile(path, contents) {
      if (this.mountedWorkspace.size) {
        const normalized = normalizeWorkspacePath2(path);
        if (this.mountedWorkspace.has(normalized)) {
          this.mountedWorkspace.set(normalized, Uint8Array.from(contents));
          return;
        }
      }
      this.memfs.addFile(path, contents);
    }
    installRuntimeHeader(path, contents) {
      const normalized = path.replace(/^\/+/, "");
      this.installSysrootFile(normalized, contents);
      this.runtimeHeaders.set(normalized, Uint8Array.from(contents));
    }
    /** Module adapters may return a trusted content digest only after their integrity gate. */
    async getCompilerFingerprint() {
      return getCompiledModuleFingerprint(await this.getModule(this.assetUrls.clang));
    }
    async getPrecompiledHeaderFingerprint() {
      if (!this.pchFingerprint) {
        this.pchFingerprint = Promise.all([
          this.getCompilerFingerprint(),
          Promise.all(this.sysrootFingerprints),
          fingerprintRuntimeHeaders(this.runtimeHeaders)
        ]).then(([compiler, sysroot, runtimeHeaders]) => compiler && runtimeHeaders && sysroot.length && sysroot.every((hash) => !!hash) ? { compiler, sysroot, runtimeHeaders } : void 0).catch(() => void 0);
      }
      return this.pchFingerprint;
    }
    /** Prepare libc's optional long double replacement before a direct wasm-ld invocation. */
    async prepareLongDoubleLinkArgs() {
      await this.ready;
      const assetUrl = this.assetUrls.printscanLongDouble;
      if (assetUrl && !this.memfs.hasFile(printscanLongDoublePath)) {
        if (!this.printscanLongDoubleReady) {
          const pending = (this.fetchImpl ? readBuffer(assetUrl, void 0, this.maxAssetBytes, this.signal, this.fetchImpl) : this.signal ? readBuffer(assetUrl, void 0, this.maxAssetBytes, this.signal) : readBuffer(assetUrl, void 0, this.maxAssetBytes)).then((buffer) => {
            this.signal?.throwIfAborted();
            this.memfs.addFile(printscanLongDoublePath, buffer);
          });
          this.printscanLongDoubleReady = pending;
          void pending.catch(() => {
            if (this.printscanLongDoubleReady === pending)
              this.printscanLongDoubleReady = void 0;
          });
        }
        await this.printscanLongDoubleReady;
      }
      return this.memfs.hasFile(printscanLongDoublePath) ? ["-lc-printscan-long-double"] : [];
    }
    hostLog(message) {
      if (!this.log)
        return;
      const yellowArrow = `${yellow}>${normal} `;
      this.stdout(`${yellowArrow}${message}`);
    }
    beginTrace(debug2) {
      this.debug = debug2;
      this.traceStartedAt = Date.now();
    }
    trace(message) {
      if (!this.debug || !this.log)
        return;
      const elapsed = Date.now() - this.traceStartedAt;
      this.stdout(`\x1B[2m[debug +${elapsed}ms] ${message}\x1B[0m
`);
    }
    async hostLogAsync(message, promise) {
      const start = +/* @__PURE__ */ new Date();
      this.hostLog(`${message}...`);
      const result = await promise;
      const end = +/* @__PURE__ */ new Date();
      if (this.log)
        this.stdout(" done.");
      if (this.showTiming)
        this.stdout(` ${green}(${end - start}ms)${normal}
`);
      if (this.log)
        this.stdout("\n");
      return result;
    }
    async getModule(name, progress, signal = this.signal) {
      if (this.moduleCache[name])
        return this.moduleCache[name];
      const existingLoad = this.moduleLoads[name];
      if (existingLoad)
        return await existingLoad;
      const pending = this.hostLogAsync(`Fetching and compiling ${name}`, this.fetchImpl ? compile(name, progress, signal, this.maxAssetBytes, this.fetchImpl) : compile(name, progress, signal, this.maxAssetBytes)).then((module) => {
        this.moduleCache[name] = module;
        delete this.moduleLoads[name];
        return module;
      }, (error) => {
        delete this.moduleLoads[name];
        throw error;
      });
      this.moduleLoads[name] = pending;
      return await pending;
    }
    addWorkspaceDirectories(path, addedDirectories = /* @__PURE__ */ new Set()) {
      const parts = normalizeWorkspacePath2(path).split("/").slice(0, -1);
      let directory = "";
      for (const part of parts) {
        directory = directory ? `${directory}/${part}` : part;
        if (!addedDirectories.has(directory)) {
          this.memfs.addDirectory(directory);
          addedDirectories.add(directory);
        }
      }
    }
    addWorkspaceFiles(files = [], activePath = "") {
      const addedDirectories = /* @__PURE__ */ new Set();
      const normalizedActivePath = normalizeWorkspacePath2(activePath);
      for (const file of files) {
        const safePath = normalizeWorkspacePath2(file.path);
        if (!safePath || safePath === normalizedActivePath)
          continue;
        if (safePath.startsWith("include/") || safePath.startsWith("lib/clang/"))
          this.workspaceOverridesSystemHeaders = true;
        this.addWorkspaceDirectories(safePath, addedDirectories);
        this.memfs.addFile(safePath, sourceEncoder.encode(validatedSource(file.content)));
      }
    }
    async compile(options) {
      const input = normalizeWorkspacePath2(options.input || "main.cc") || "main.cc";
      let source = options.code;
      const obj = options.obj;
      const language = options.language === "C" ? "C" : options.language === "OBJC" ? "OBJC" : "CPP";
      const compileArgs = options.compileArgs ?? options.args ?? [];
      const { languageArg, standardArg } = resolveClangLanguageArgs(language, options);
      const debugMode = resolveDebugMode(options);
      const traceDebug = debugMode === "trace";
      const lldbDebug = debugMode === "lldb";
      if (lldbDebug) {
        for (const argument of compileArgs) {
          if (typeof argument !== "string") {
            throw new TypeError("LLDB compile arguments must be strings");
          }
          if (lldbForbiddenCompileArgs.has(argument) || lldbForbiddenCompileArgPrefixes.some((prefix) => argument.startsWith(prefix))) {
            throw new Error(`LLDB compile argument ${JSON.stringify(argument)} cannot change the WAMR debug target profile`);
          }
        }
      }
      const opt = debugMode === "none" ? options.opt || "2" : "0";
      if (traceDebug) {
        const lines = source.split("\n");
        let parsingBlockComment = false;
        const analysisLines = lines.map((line) => {
          const masked = maskDebugSyntax(line, parsingBlockComment);
          parsingBlockComment = masked.inBlockComment;
          return masked.line;
        });
        const expectsUnbracedBody = (normalized) => {
          if (/^(?:do|else)$/.test(normalized))
            return true;
          if (!/^(?:else\s+)?(?:if|for|while)\s*\(/.test(normalized))
            return false;
          const openIndex = normalized.indexOf("(");
          let parenDepth = 0;
          for (let index = openIndex; index < normalized.length; index += 1) {
            if (normalized[index] === "(")
              parenDepth += 1;
            if (normalized[index] === ")") {
              parenDepth -= 1;
              if (parenDepth === 0)
                return normalized.slice(index + 1).trim() === "";
            }
          }
          return false;
        };
        const unsafeStandaloneInstrumentationLines = /* @__PURE__ */ new Set();
        let nextSignificantLineIsUnbracedBody = false;
        let unbracedBodyContinues = false;
        for (let index = 0; index < analysisLines.length; index += 1) {
          const normalized = analysisLines[index].trim();
          if (!normalized)
            continue;
          const continuingUnbracedBody = unbracedBodyContinues;
          let suppressStandaloneInstrumentation = continuingUnbracedBody;
          if (continuingUnbracedBody && normalized.includes(";")) {
            unbracedBodyContinues = false;
          }
          if (nextSignificantLineIsUnbracedBody) {
            nextSignificantLineIsUnbracedBody = false;
            if (normalized !== "{") {
              suppressStandaloneInstrumentation = true;
              if (!normalized.includes(";") && !normalized.includes("{") && !expectsUnbracedBody(normalized)) {
                unbracedBodyContinues = true;
              }
            }
          }
          if (/^while\s*\(.*\)\s*;$/.test(normalized)) {
            suppressStandaloneInstrumentation = true;
          }
          if (suppressStandaloneInstrumentation) {
            unsafeStandaloneInstrumentationLines.add(index);
          }
          if (expectsUnbracedBody(normalized)) {
            nextSignificantLineIsUnbracedBody = true;
          }
        }
        let braceDepth = 0;
        let functionDepth = 0;
        let currentFunctionId = 0;
        let nextFunctionId = 1;
        let nextVariableSlot = 1;
        let currentFunctionVariables = /* @__PURE__ */ new Map();
        let globalVariables = /* @__PURE__ */ new Map();
        let currentFunctionContainers = /* @__PURE__ */ new Map();
        let pendingFunctionHeader;
        const debugStructTypes = /* @__PURE__ */ new Map();
        let structName = "";
        let structFields = [];
        let structInBlockComment = false;
        for (const rawLine of lines) {
          let structLine = rawLine;
          if (structInBlockComment) {
            const commentEnd = structLine.indexOf("*/");
            if (commentEnd === -1)
              continue;
            structLine = structLine.slice(commentEnd + 2);
            structInBlockComment = false;
          }
          const commentStart = structLine.indexOf("/*");
          if (commentStart !== -1) {
            const commentEnd = structLine.indexOf("*/", commentStart + 2);
            if (commentEnd === -1) {
              structInBlockComment = true;
              structLine = structLine.slice(0, commentStart);
            } else {
              structLine = structLine.slice(0, commentStart) + structLine.slice(commentEnd + 2);
            }
          }
          const lineComment = structLine.indexOf("//");
          if (lineComment !== -1)
            structLine = structLine.slice(0, lineComment);
          const normalizedStructLine = structLine.trim();
          if (!structName) {
            const structMatch = normalizedStructLine.match(/^struct\s+([A-Za-z_]\w*)\s*\{$/);
            if (structMatch?.[1]) {
              structName = structMatch[1];
              structFields = [];
            }
            continue;
          }
          if (normalizedStructLine === "};") {
            let structOffset = 0;
            let structAlignment = 1;
            const resolvedFields = [];
            for (const field of structFields) {
              const fieldSize = field.kind === "double" ? 8 : field.kind === "bool" || field.kind === "char" ? 1 : 4;
              if (structOffset % fieldSize !== 0) {
                structOffset += fieldSize - structOffset % fieldSize;
              }
              resolvedFields.push({
                name: field.name,
                kind: field.kind,
                offset: structOffset
              });
              structOffset += fieldSize;
              structAlignment = Math.max(structAlignment, fieldSize);
            }
            if (structOffset % structAlignment !== 0) {
              structOffset += structAlignment - structOffset % structAlignment;
            }
            debugStructTypes.set(structName, {
              fields: resolvedFields,
              size: Math.max(structOffset, 1)
            });
            structName = "";
            structFields = [];
            continue;
          }
          const structFieldMatch = normalizedStructLine.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);
          if (!structFieldMatch)
            continue;
          for (const declaration of structFieldMatch[2].split(",")) {
            const declarator = declaration.split("=")[0]?.trim() || "";
            if (!declarator || /[*&\[]/.test(declarator))
              continue;
            const name = declarator.match(/([A-Za-z_]\w*)\s*$/)?.[1];
            if (!name)
              continue;
            structFields.push({
              name,
              kind: structFieldMatch[1]
            });
          }
        }
        this.debugVariableMetadata = {};
        this.debugGlobalMetadata = [];
        this.debugFunctionMetadata = {};
        const globalInitialization = [];
        const debugLinkage = language === "CPP" ? 'extern "C" ' : "";
        const debugDeclarations = [
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_enter"))) void __wasm_idle_debug_enter(int functionId, int line);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_leave"))) void __wasm_idle_debug_leave(int functionId);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_num"))) void __wasm_idle_debug_value_num(int functionId, int slot, double value);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_bool"))) void __wasm_idle_debug_value_bool(int functionId, int slot, int value);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_addr"))) void __wasm_idle_debug_value_addr(int functionId, int slot, int value);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_value_text"))) void __wasm_idle_debug_value_text(int functionId, int slot, const char* ptr, int len);`,
          `${debugLinkage}__attribute__((import_module("env"), import_name("__wasm_idle_debug_line"))) void __wasm_idle_debug_line(int functionId, int line);`
        ];
        const instrumented = language === "CPP" ? [
          "#include <cstdio>",
          "#include <iostream>",
          "#include <map>",
          "#include <set>",
          "#include <string>",
          "#include <type_traits>",
          "#include <vector>",
          ...debugDeclarations,
          "template <typename T>",
          "static inline std::string __wasm_idle_debug_format_value(const T& value) {",
          '    if constexpr (std::is_same_v<T, bool>) return value ? "true" : "false";',
          `    else if constexpr (std::is_same_v<T, char>) return std::string("'") + value + "'";`,
          "    else if constexpr (std::is_same_v<T, signed char> || std::is_same_v<T, unsigned char>) return std::to_string((int)value);",
          "    else if constexpr (std::is_integral_v<T> || std::is_floating_point_v<T>) return std::to_string(value);",
          '    else return "?";',
          "}",
          "template <typename T>",
          "static inline void __wasm_idle_debug_emit_vector(int functionId, int slot, const std::vector<T>& values) {",
          '    std::string text = "[";',
          "    int count = 0;",
          "    for (const auto& value : values) {",
          '        if (count > 0) text += ", ";',
          '        if (count >= 8) { text += "..."; break; }',
          "        text += __wasm_idle_debug_format_value(value);",
          "        count += 1;",
          "    }",
          '    text += "]";',
          "    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());",
          "}",
          "template <typename T>",
          "static inline void __wasm_idle_debug_emit_set(int functionId, int slot, const std::set<T>& values) {",
          '    std::string text = "{";',
          "    int count = 0;",
          "    for (const auto& value : values) {",
          '        if (count > 0) text += ", ";',
          '        if (count >= 8) { text += "..."; break; }',
          "        text += __wasm_idle_debug_format_value(value);",
          "        count += 1;",
          "    }",
          '    text += "}";',
          "    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());",
          "}",
          "template <typename K, typename V>",
          "static inline void __wasm_idle_debug_emit_map(int functionId, int slot, const std::map<K, V>& values) {",
          '    std::string text = "{";',
          "    int count = 0;",
          "    for (const auto& entry : values) {",
          '        if (count > 0) text += ", ";',
          '        if (count >= 8) { text += "..."; break; }',
          "        text += __wasm_idle_debug_format_value(entry.first);",
          '        text += ": ";',
          "        text += __wasm_idle_debug_format_value(entry.second);",
          "        count += 1;",
          "    }",
          '    text += "}";',
          "    __wasm_idle_debug_value_text(functionId, slot, text.c_str(), (int)text.size());",
          "}"
        ] : ["#include <stdio.h>", ...debugDeclarations];
        for (let index = 0; index < lines.length; index += 1) {
          const line = lines[index];
          const indent = line.match(/^\s*/)?.[0] || "";
          let rewrittenLine = line;
          const analysisLine = analysisLines[index];
          const normalized = analysisLine.trim();
          const suppressStandaloneInstrumentation = unsafeStandaloneInstrumentationLines.has(index);
          const inFunctionBody = functionDepth > 0 && braceDepth >= functionDepth;
          const isTopLevelDeclarationContext = functionDepth === 0 && braceDepth === 0 && !normalized.includes("(") && !normalized.startsWith("#");
          const controlHeaderWithoutInlineBlock = /^(while|if|for)\s*\(/.test(normalized) && !normalized.includes("{");
          const leadingInstrumentation = [];
          const trailingInstrumentation = [];
          const declaredContainerNames = /* @__PURE__ */ new Set();
          const globalDeclarationMatch = isTopLevelDeclarationContext && normalized.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);
          if (globalDeclarationMatch) {
            const kind = globalDeclarationMatch[1] === "bool" ? "bool" : "number";
            const declarations = [];
            let declarationBuffer = "";
            let declarationBraceDepth = 0;
            for (const character of globalDeclarationMatch[2]) {
              if (character === "," && declarationBraceDepth === 0) {
                if (declarationBuffer.trim())
                  declarations.push(declarationBuffer.trim());
                declarationBuffer = "";
                continue;
              }
              if (character === "{")
                declarationBraceDepth += 1;
              if (character === "}")
                declarationBraceDepth = Math.max(0, declarationBraceDepth - 1);
              declarationBuffer += character;
            }
            if (declarationBuffer.trim())
              declarations.push(declarationBuffer.trim());
            for (const declaration of declarations) {
              const [left] = declaration.split("=");
              const declarator = left?.trim() || "";
              if (/[*&\[]/.test(declarator))
                continue;
              const name = declarator.match(/([A-Za-z_]\w*)\s*$/)?.[1];
              if (!name)
                continue;
              const slot = nextVariableSlot++;
              globalVariables.set(name, {
                slot,
                kind,
                fromLine: index + 1,
                toLine: Number.MAX_SAFE_INTEGER
              });
              this.debugGlobalMetadata = [
                ...this.debugGlobalMetadata,
                {
                  slot,
                  name,
                  kind,
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                }
              ];
              globalInitialization.push(`${kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(0, ${slot}, ${name});`);
            }
          }
          const globalStructArrayMatch = isTopLevelDeclarationContext && normalized.match(/^(?:const\s+)?([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\[(\d+)\]\s*(?:=.*)?;$/);
          if (globalStructArrayMatch) {
            const structType = debugStructTypes.get(globalStructArrayMatch[1]);
            if (structType) {
              const slot = nextVariableSlot++;
              this.debugGlobalMetadata = [
                ...this.debugGlobalMetadata,
                {
                  slot,
                  name: globalStructArrayMatch[2],
                  kind: "array",
                  length: Number(globalStructArrayMatch[3]),
                  dimensions: [Number(globalStructArrayMatch[3])],
                  structFields: structType.fields,
                  structSize: structType.size,
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                }
              ];
              globalInitialization.push(`__wasm_idle_debug_value_addr(0, ${slot}, (int)((unsigned long long)(${globalStructArrayMatch[2]})));`);
            }
          }
          if (inFunctionBody && !suppressStandaloneInstrumentation && normalized && !normalized.startsWith("#") && normalized !== "{" && normalized !== "}" && !normalized.startsWith("else") && !normalized.startsWith("case ") && normalized !== "case" && !normalized.startsWith("default") && !normalized.startsWith("catch") && !/^(public|private|protected)\s*:/.test(normalized) && !normalized.endsWith(":") && !normalized.includes(" else ")) {
            leadingInstrumentation.push(`${indent}__wasm_idle_debug_line(${currentFunctionId}, ${index + 1});`);
            const declarationMatch = normalized.match(/^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+(.+);$/);
            const containerDeclarationMatch = normalized.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map))\s*<(.+)>\s+([A-Za-z_]\w*)\s*(?:=.*)?;$/);
            if (containerDeclarationMatch && currentFunctionId) {
              const slot = nextVariableSlot++;
              const container = containerDeclarationMatch[1];
              const name = containerDeclarationMatch[3];
              declaredContainerNames.add(name);
              currentFunctionContainers.set(name, {
                slot,
                container,
                fromLine: index + 1,
                toLine: Number.MAX_SAFE_INTEGER
              });
              this.debugVariableMetadata[currentFunctionId] = [
                ...this.debugVariableMetadata[currentFunctionId] || [],
                {
                  slot,
                  name,
                  kind: "text",
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                }
              ];
              trailingInstrumentation.push(`${indent}__wasm_idle_debug_emit_${container}(${currentFunctionId}, ${slot}, ${name});`);
            }
            if (declarationMatch && currentFunctionId) {
              const kind = declarationMatch[1] === "bool" ? "bool" : "number";
              const declarations = [];
              let declarationBuffer = "";
              let declarationParenDepth = 0;
              let declarationBraceDepth = 0;
              for (const character of declarationMatch[2]) {
                if (character === "," && declarationParenDepth === 0 && declarationBraceDepth === 0) {
                  if (declarationBuffer.trim())
                    declarations.push(declarationBuffer.trim());
                  declarationBuffer = "";
                  continue;
                }
                if (character === "(")
                  declarationParenDepth += 1;
                if (character === ")")
                  declarationParenDepth = Math.max(0, declarationParenDepth - 1);
                if (character === "{")
                  declarationBraceDepth += 1;
                if (character === "}")
                  declarationBraceDepth = Math.max(0, declarationBraceDepth - 1);
                declarationBuffer += character;
              }
              if (declarationBuffer.trim())
                declarations.push(declarationBuffer.trim());
              for (const declaration of declarations) {
                const [left] = declaration.split("=");
                const declarator = left?.trim() || "";
                const arrayDimensions = [];
                for (const match of declarator.matchAll(/\[(\d+)\]/g)) {
                  arrayDimensions.push(Number(match[1]));
                }
                const arrayName = declarator.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);
                if (arrayDimensions.length && arrayName) {
                  const slot = nextVariableSlot++;
                  this.debugVariableMetadata[currentFunctionId] = [
                    ...this.debugVariableMetadata[currentFunctionId] || [],
                    {
                      slot,
                      name: arrayName[1],
                      kind: "array",
                      elementKind: declarationMatch[1],
                      length: arrayDimensions[0],
                      dimensions: arrayDimensions,
                      fromLine: index + 1,
                      toLine: Number.MAX_SAFE_INTEGER
                    }
                  ];
                  trailingInstrumentation.push(`${indent}__wasm_idle_debug_value_addr(${currentFunctionId}, ${slot}, (int)((unsigned long long)(${arrayName[1]})));`);
                  continue;
                }
                if (/[*&]/.test(declarator))
                  continue;
                const name = declarator.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?$/)?.[1];
                if (!name)
                  continue;
                if (!currentFunctionVariables.has(name)) {
                  const slot = nextVariableSlot++;
                  currentFunctionVariables.set(name, {
                    slot,
                    kind,
                    fromLine: index + 1,
                    toLine: Number.MAX_SAFE_INTEGER
                  });
                  this.debugVariableMetadata[currentFunctionId] = [
                    ...this.debugVariableMetadata[currentFunctionId] || [],
                    {
                      slot,
                      name,
                      kind,
                      fromLine: index + 1,
                      toLine: Number.MAX_SAFE_INTEGER
                    }
                  ];
                }
                if (declaration.includes("=")) {
                  const variable = currentFunctionVariables.get(name);
                  if (variable) {
                    trailingInstrumentation.push(`${indent}${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name});`);
                  }
                }
              }
            }
            const forDeclarationMatch = normalized.match(/^for\s*\(\s*(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(int|float|double|bool|char)\s+([A-Za-z_]\w*)\s*=/);
            if (forDeclarationMatch && currentFunctionId) {
              const kind = forDeclarationMatch[1] === "bool" ? "bool" : "number";
              const name = forDeclarationMatch[2];
              if (!currentFunctionVariables.has(name)) {
                const slot = nextVariableSlot++;
                currentFunctionVariables.set(name, {
                  slot,
                  kind,
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                });
                this.debugVariableMetadata[currentFunctionId] = [
                  ...this.debugVariableMetadata[currentFunctionId] || [],
                  {
                    slot,
                    name,
                    kind,
                    fromLine: index + 1,
                    toLine: Number.MAX_SAFE_INTEGER
                  }
                ];
              }
            }
            if (!controlHeaderWithoutInlineBlock) {
              for (const [name, container] of currentFunctionContainers) {
                if (declaredContainerNames.has(name))
                  continue;
                const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                if (!new RegExp(`\\b${escapedName}\\b`).test(normalized))
                  continue;
                trailingInstrumentation.push(`${indent}__wasm_idle_debug_emit_${container.container}(${currentFunctionId}, ${container.slot}, ${name});`);
              }
              for (const [name, variable] of currentFunctionVariables) {
                const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                if (normalized.startsWith("for") && variable.toLine === index + 1)
                  continue;
                if (new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b`).test(normalized) || new RegExp(`\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(normalized) || new RegExp(`&\\s*${escapedName}\\b`).test(normalized) || new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${escapedName}\\b`).test(normalized)) {
                  trailingInstrumentation.push(`${indent}${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name});`);
                }
              }
              for (const [name, variable] of globalVariables) {
                if (currentFunctionVariables.has(name) || currentFunctionContainers.has(name))
                  continue;
                const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                if (new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b`).test(normalized) || new RegExp(`\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(normalized) || new RegExp(`&\\s*${escapedName}\\b`).test(normalized) || new RegExp(`\\b(?:cin|std::cin)\\b[^;]*>>\\s*${escapedName}\\b`).test(normalized)) {
                  trailingInstrumentation.push(`${indent}${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(0, ${variable.slot}, ${name});`);
                }
              }
            }
            if (/^return\b/.test(normalized))
              leadingInstrumentation.push(`${indent}__wasm_idle_debug_leave(${currentFunctionId});`);
          }
          if (functionDepth > 0 && braceDepth === functionDepth && normalized === "}") {
            leadingInstrumentation.push(`${indent}__wasm_idle_debug_leave(${currentFunctionId});`);
          }
          if (inFunctionBody && currentFunctionId && (/^(while|if)\s*\(/.test(normalized) || /^for\s*\(/.test(normalized))) {
            const keywordMatch = normalized.match(/^(while|if|for)\b/);
            const keyword = keywordMatch?.[1];
            const keywordIndex = line.indexOf(keyword || "");
            const openIndex = keywordIndex >= 0 ? line.indexOf("(", keywordIndex) : -1;
            if (openIndex >= 0) {
              let closeIndex = -1;
              let parenDepth = 0;
              for (let cursor = openIndex; cursor < line.length; cursor += 1) {
                const character = line[cursor];
                if (character === "(")
                  parenDepth += 1;
                if (character === ")") {
                  parenDepth -= 1;
                  if (parenDepth === 0) {
                    closeIndex = cursor;
                    break;
                  }
                }
                for (const [name, variable] of globalVariables) {
                  if (currentFunctionVariables.has(name) || currentFunctionContainers.has(name))
                    continue;
                  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                  if (!controlHeaderWithoutInlineBlock && (new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b`).test(normalized) || new RegExp(`\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`).test(normalized) || new RegExp(`&\\s*${escapedName}\\b`).test(normalized))) {
                    trailingInstrumentation.push(`${indent}${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(0, ${variable.slot}, ${name});`);
                  }
                }
              }
              if (closeIndex > openIndex) {
                const conditionSource = line.slice(openIndex + 1, closeIndex);
                if (keyword === "for") {
                  const segments = [];
                  let segmentBuffer = "";
                  let segmentDepth = 0;
                  for (const character of conditionSource) {
                    if (character === ";" && segmentDepth === 0) {
                      segments.push(segmentBuffer);
                      segmentBuffer = "";
                      continue;
                    }
                    if (character === "(")
                      segmentDepth += 1;
                    if (character === ")")
                      segmentDepth = Math.max(0, segmentDepth - 1);
                    segmentBuffer += character;
                  }
                  segments.push(segmentBuffer);
                  if (segments.length === 3 && segments[1]?.trim()) {
                    const initSource = segments[0].trim();
                    const updateSource = segments[2].trim();
                    const initHooks = [];
                    const conditionHooks = [];
                    const updateHooks = [];
                    const initLooksLikeDeclaration = /^(?:const\s+)?(?:(?:unsigned|signed)\s+)?(?:(?:short|long long|long)\s+)?(?:int|float|double|bool|char)\b/.test(initSource);
                    for (const [name, variable] of currentFunctionVariables) {
                      const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                      const mutationPattern = new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b|\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`);
                      if (!initLooksLikeDeclaration && mutationPattern.test(initSource)) {
                        initHooks.push(`${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name})`);
                      }
                      if (initLooksLikeDeclaration && mutationPattern.test(initSource)) {
                        conditionHooks.push(`${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name})`);
                      }
                      if (mutationPattern.test(updateSource)) {
                        updateHooks.push(`${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name})`);
                      }
                    }
                    const instrumentedInit = initHooks.length && initSource ? `(${initSource}, ${initHooks.join(", ")})` : segments[0];
                    const instrumentedUpdate = updateHooks.length && updateSource ? `(${updateSource}, ${updateHooks.join(", ")})` : segments[2];
                    rewrittenLine = line.slice(0, openIndex + 1) + `${instrumentedInit}; (${conditionHooks.length ? `${conditionHooks.join(", ")}, ` : ""}__wasm_idle_debug_line(${currentFunctionId}, ${index + 1}), (${segments[1].trim()})); ${instrumentedUpdate}` + line.slice(closeIndex);
                  }
                } else {
                  const conditionMutationHooks = [];
                  if (controlHeaderWithoutInlineBlock) {
                    for (const [name, variable] of currentFunctionVariables) {
                      const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                      const mutationPattern = new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b|\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`);
                      if (mutationPattern.test(conditionSource)) {
                        conditionMutationHooks.push(`${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${variable.slot}, ${name})`);
                      }
                    }
                    for (const [name, variable] of globalVariables) {
                      if (currentFunctionVariables.has(name) || currentFunctionContainers.has(name))
                        continue;
                      const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                      const mutationPattern = new RegExp(`(?:^|[^\\w])(?:\\+\\+|--)\\s*${escapedName}\\b|\\b${escapedName}\\s*(?:(?:<<|>>|[+\\-*/%&|^])?=|\\+\\+|--)`);
                      if (mutationPattern.test(conditionSource)) {
                        conditionMutationHooks.push(`${variable.kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(0, ${variable.slot}, ${name})`);
                      }
                    }
                  }
                  const instrumentedCondition = conditionMutationHooks.length ? `((${conditionSource.trim()}) ? (${conditionMutationHooks.join(", ")}, 1) : (${conditionMutationHooks.join(", ")}, 0))` : `(${conditionSource.trim()})`;
                  rewrittenLine = line.slice(0, openIndex + 1) + `(__wasm_idle_debug_line(${currentFunctionId}, ${index + 1}), ${instrumentedCondition})` + line.slice(closeIndex);
                }
              }
            }
          }
          instrumented.push(...leadingInstrumentation);
          instrumented.push(rewrittenLine);
          instrumented.push(...trailingInstrumentation);
          const startsInlineFunctionBody = functionDepth === 0 && normalized.includes("(") && normalized.includes(")") && normalized.includes("{") && (analysisLine.match(/{/g) || []).length > (analysisLine.match(/}/g) || []).length && !/^(if|for|while|switch|catch)\b/.test(normalized) && !/^(class|struct|namespace|enum|union)\b/.test(normalized);
          const startsPendingFunctionBody = functionDepth === 0 && !!pendingFunctionHeader && normalized === "{";
          braceDepth += (analysisLine.match(/{/g) || []).length;
          braceDepth -= (analysisLine.match(/}/g) || []).length;
          if (startsInlineFunctionBody || startsPendingFunctionBody) {
            functionDepth = braceDepth;
            currentFunctionId = nextFunctionId++;
            let functionName = "anonymous";
            const objectiveCMethod = language === "OBJC" && startsInlineFunctionBody ? normalized.match(/^([-+])\s*\([^)]*\)\s*([A-Za-z_]\w*)/) : null;
            if (startsInlineFunctionBody) {
              const beforeParen = normalized.slice(0, normalized.indexOf("(")).trim();
              functionName = beforeParen.split(/\s+/).pop() || functionName;
              if (objectiveCMethod) {
                functionName = `${objectiveCMethod[1]}${objectiveCMethod[2]}`;
              }
            } else if (pendingFunctionHeader) {
              functionName = pendingFunctionHeader.functionName || functionName;
            }
            this.debugFunctionMetadata[currentFunctionId] = functionName;
            nextVariableSlot = 1;
            currentFunctionVariables = /* @__PURE__ */ new Map();
            currentFunctionContainers = /* @__PURE__ */ new Map();
            instrumented.push(`${indent}    __wasm_idle_debug_enter(${currentFunctionId}, ${index + 1});`);
            if (functionName === "main") {
              if (language === "CPP") {
                instrumented.push(`${indent}    std::cout.setf(std::ios::unitbuf);`);
                instrumented.push(`${indent}    std::cerr.setf(std::ios::unitbuf);`);
              }
              const nullPointer = language === "CPP" ? "nullptr" : "NULL";
              instrumented.push(`${indent}    setvbuf(stdout, ${nullPointer}, _IONBF, 0);`);
              instrumented.push(`${indent}    setvbuf(stderr, ${nullPointer}, _IONBF, 0);`);
            }
            const parameterSource = startsInlineFunctionBody ? objectiveCMethod ? "" : normalized.slice(normalized.indexOf("(") + 1, normalized.lastIndexOf(")")) : pendingFunctionHeader?.parameters || "";
            for (const parameter of parameterSource.split(",").map((value) => value.trim()).filter(Boolean)) {
              const cleaned = parameter.split("=")[0]?.trim() || "";
              const containerParameterMatch = cleaned.match(/^(?:const\s+)?(?:(?:std::)?(vector|set|map)\s*<.+>)\s*&?\s*([A-Za-z_]\w*)\s*$/);
              if (containerParameterMatch) {
                const slot2 = nextVariableSlot++;
                const container = containerParameterMatch[1];
                const name2 = containerParameterMatch[2];
                currentFunctionContainers.set(name2, {
                  slot: slot2,
                  container,
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                });
                this.debugVariableMetadata[currentFunctionId] = [
                  ...this.debugVariableMetadata[currentFunctionId] || [],
                  {
                    slot: slot2,
                    name: name2,
                    kind: "text",
                    fromLine: index + 1,
                    toLine: Number.MAX_SAFE_INTEGER
                  }
                ];
                instrumented.push(`${indent}    __wasm_idle_debug_emit_${container}(${currentFunctionId}, ${slot2}, ${name2});`);
                continue;
              }
              const parameterArrayDimensions = [];
              for (const match of cleaned.matchAll(/\[(\d+)\]/g)) {
                parameterArrayDimensions.push(Number(match[1]));
              }
              const parameterArrayName = cleaned.match(/([A-Za-z_]\w*)\s*(?=\[\d+\])/);
              if (parameterArrayDimensions.length && parameterArrayName && /\b(int|float|double|bool|char)\b/.test(cleaned)) {
                const slot2 = nextVariableSlot++;
                this.debugVariableMetadata[currentFunctionId] = [
                  ...this.debugVariableMetadata[currentFunctionId] || [],
                  {
                    slot: slot2,
                    name: parameterArrayName[1],
                    kind: "array",
                    elementKind: cleaned.match(/\b(int|float|double|bool|char)\b/)?.[1] || "int",
                    length: parameterArrayDimensions[0],
                    dimensions: parameterArrayDimensions,
                    fromLine: index + 1,
                    toLine: Number.MAX_SAFE_INTEGER
                  }
                ];
                instrumented.push(`${indent}    __wasm_idle_debug_value_addr(${currentFunctionId}, ${slot2}, (int)((unsigned long long)(${parameterArrayName[1]})));`);
                continue;
              }
              if (/[*&\[]/.test(cleaned))
                continue;
              const nameMatch = cleaned.match(/([A-Za-z_]\w*)\s*(?:\[[^\]]*\])?\s*$/);
              if (!nameMatch)
                continue;
              const name = nameMatch[1];
              const kind = /\bbool\b/.test(cleaned) ? "bool" : /\b(?:int|float|double|char|short|long)\b/.test(cleaned) ? "number" : "";
              if (!kind)
                continue;
              const slot = nextVariableSlot++;
              currentFunctionVariables.set(name, {
                slot,
                kind,
                fromLine: index + 1,
                toLine: Number.MAX_SAFE_INTEGER
              });
              this.debugVariableMetadata[currentFunctionId] = [
                ...this.debugVariableMetadata[currentFunctionId] || [],
                {
                  slot,
                  name,
                  kind,
                  fromLine: index + 1,
                  toLine: Number.MAX_SAFE_INTEGER
                }
              ];
              instrumented.push(`${indent}    ${kind === "bool" ? "__wasm_idle_debug_value_bool" : "__wasm_idle_debug_value_num"}(${currentFunctionId}, ${slot}, ${name});`);
            }
            pendingFunctionHeader = void 0;
          } else if (functionDepth === 0 && normalized.includes("(") && normalized.includes(")") && !normalized.includes("{") && !normalized.endsWith(";") && !/^(if|for|while|switch|catch)\b/.test(normalized) && !/^(class|struct|namespace|enum|union)\b/.test(normalized)) {
            const beforeParen = normalized.slice(0, normalized.indexOf("(")).trim();
            pendingFunctionHeader = {
              functionName: beforeParen.split(/\s+/).pop() || "anonymous",
              parameters: normalized.slice(normalized.indexOf("(") + 1, normalized.lastIndexOf(")"))
            };
          } else if (normalized && normalized !== "{") {
            pendingFunctionHeader = void 0;
          }
          if (functionDepth > 0 && braceDepth < functionDepth) {
            functionDepth = 0;
            currentFunctionId = 0;
            currentFunctionVariables = /* @__PURE__ */ new Map();
            currentFunctionContainers = /* @__PURE__ */ new Map();
          }
        }
        if (globalInitialization.length) {
          if (language === "CPP") {
            instrumented.push("struct __wasm_idle_debug_globals_init {");
            instrumented.push("    __wasm_idle_debug_globals_init() {");
            instrumented.push(...globalInitialization.map((line) => `        ${line}`));
            instrumented.push("    }");
            instrumented.push("} __wasm_idle_debug_globals_init_instance;");
          } else {
            instrumented.push("__attribute__((constructor)) static void __wasm_idle_debug_globals_init(void) {");
            instrumented.push(...globalInitialization.map((line) => `    ${line}`));
            instrumented.push("}");
          }
        }
        source = instrumented.join("\n");
      } else {
        this.debugVariableMetadata = {};
        this.debugGlobalMetadata = [];
        this.debugFunctionMetadata = {};
      }
      if (typeof options.transformSource === "function") {
        source = options.transformSource(source);
      }
      const code = validatedSource(source);
      const needsCppSysroot = language !== "C" || hasUnknownLanguageOverride(compileArgs);
      await (needsCppSysroot ? this.ensureCppSysroot() : this.ready);
      if (input.startsWith("include/") || input.startsWith("lib/clang/"))
        this.workspaceOverridesSystemHeaders = true;
      if (!options.sourceAlreadyMounted) {
        this.addWorkspaceFiles(options.workspaceFiles, input);
        this.addWorkspaceDirectories(input);
        this.memfs.addFile(input, sourceEncoder.encode(code));
      }
      this.memfs.addFile(obj, new Uint8Array(0));
      const clang = await this.getModule(this.assetUrls.clang);
      const clangResourceDir = this.compilerConfig?.resourceDir || defaultClangResourceDir;
      const includeArgs = clangSystemIncludePaths(language, "", clangResourceDir).flatMap((path) => ["-internal-isystem", path]);
      const cc1Args = (action, output, languageType, source2, includePch = []) => [
        "-cc1",
        "-triple",
        CLANG_WASI_TARGET,
        action,
        "-disable-free",
        "-isysroot",
        "/",
        "-resource-dir",
        clangResourceDir,
        // WAMR's qualified LLDB profile excludes SIMD. Normal and trace runs
        // execute through the browser's native WebAssembly SIMD implementation.
        ...this.simdCompatibility && !lldbDebug ? clangSimdFrontendArgs() : [],
        ...includeArgs,
        ...language === "OBJC" ? ["-I."] : [],
        "-ferror-limit",
        "19",
        "-fcolor-diagnostics",
        ...lldbDebug ? [] : ["-O" + opt],
        "-o",
        output,
        standardArg,
        "-x",
        languageType,
        ...language === "OBJC" ? OBJECTIVE_C_RUNTIME_FLAGS : [],
        ...includePch,
        source2,
        ...compileArgs,
        ...lldbDebug ? [
          "-O0",
          "-debug-info-kind=standalone",
          "-dwarf-version=4",
          "-debugger-tuning=gdb",
          "-fdebug-compilation-dir=/workspace"
        ] : []
      ];
      const precompiledHeaderPlan = language === "CPP" && !traceDebug && typeof options.transformSource !== "function" && startsWithStdcppInclude(source) && precompiledHeaderArgsEligible(compileArgs) && !this.workspaceOverridesSystemHeaders ? await (async () => {
        const args = cc1Args("-emit-pch", `/${PRECOMPILED_HEADER_PATH}`, "c++-header", STDCPP_HEADER_PATH);
        const fingerprint = await this.getPrecompiledHeaderFingerprint();
        if (!fingerprint)
          return void 0;
        const key = JSON.stringify({
          format: "clang-pch-v2",
          args,
          ...fingerprint
        });
        const cache = createRuntimeGeneratedAssetCacheBackend(resolveRuntimeAssetCacheOptions(this.persistentCache, options.persistentCache));
        return { key, args, cache };
      })() : void 0;
      if (precompiledHeaderPlan)
        this.precompiledHeaderPlan = precompiledHeaderPlan;
      if (options.planPrecompiledHeaderOnly)
        return null;
      let precompiledHeader = options.precompiledHeader;
      if (precompiledHeaderPlan && precompiledHeader?.key !== precompiledHeaderPlan.key) {
        const bytes = await precompiledHeaderPlan.cache.read(precompiledHeaderPlan.key, this.signal).catch(() => void 0);
        this.signal?.throwIfAborted();
        if (bytes?.byteLength)
          precompiledHeader = { key: precompiledHeaderPlan.key, bytes };
      }
      if (precompiledHeaderPlan && precompiledHeader?.key === precompiledHeaderPlan.key) {
        if (this.mountedPrecompiledHeaderKey !== precompiledHeader.key) {
          this.addWorkspaceDirectories(PRECOMPILED_HEADER_PATH);
          this.memfs.addFile(PRECOMPILED_HEADER_PATH, precompiledHeader.bytes);
          this.mountedPrecompiledHeaderKey = precompiledHeader.key;
        }
        this.trace(`compile ${input} -> ${obj} with ${PRECOMPILED_HEADER_PATH}`);
        const output = [];
        let bufferedOutputBytes = 0;
        const outputEncoder = new TextEncoder();
        const stdout = this.memfs.stdout;
        this.memfs.stdout = (chunk) => {
          if (!chunk)
            return;
          const bytes = bufferedOutputBytes + outputEncoder.encode(chunk).byteLength;
          options.onBufferedOutput?.(bytes);
          bufferedOutputBytes = bytes;
          output.push(chunk);
        };
        let rejected = false;
        try {
          const result = await this.run(clang, true, "clang", ...cc1Args("-emit-obj", obj, languageArg, input, [
            "-include-pch",
            `/${PRECOMPILED_HEADER_PATH}`
          ]));
          this.usedPrecompiledHeader = true;
          return result;
        } catch (error) {
          rejected = precompiledHeaderErrorPattern.test(output.join(""));
          if (!rejected) {
            if (Uint8Array.from(this.memfs.getFileContents(obj)).length > 0) {
              this.usedPrecompiledHeader = true;
              return null;
            }
            throw error;
          }
          await precompiledHeaderPlan.cache.remove(precompiledHeaderPlan.key, this.signal).catch(() => void 0);
          this.trace(`precompiled header rejected; compiling ${input} without it`);
          this.memfs.addFile(obj, new Uint8Array(0));
        } finally {
          this.memfs.stdout = stdout;
          if (!rejected)
            for (const chunk of output)
              stdout(chunk);
        }
      }
      const compilerArgs = cc1Args("-emit-obj", obj, languageArg, input);
      this.trace(`compile ${input} -> ${obj}`);
      try {
        return await this.run(clang, true, "clang", ...compilerArgs);
      } catch (error) {
        const artifact = Uint8Array.from(this.memfs.getFileContents(obj));
        if (artifact.length > 0) {
          this.trace(`recover ${obj} after clang output stream exit`);
          return null;
        }
        throw error;
      }
    }
    /** Lower frontend-owned LLVM bitcode and link its WASI entry point without a C CRT. */
    async compileBitcodeArtifact(bitcode, options = {}) {
      if (bitcodeCompilations.has(this)) {
        throw new Error("Concurrent LLVM bitcode compilation on one Clang runtime is unsupported");
      }
      bitcodeCompilations.add(this);
      try {
        const inputs = bitcode instanceof Uint8Array ? [bitcode] : [...bitcode];
        if (!inputs.length || inputs.some((input) => !(input instanceof Uint8Array) || !input.byteLength)) {
          throw new TypeError("At least one nonempty LLVM bitcode module is required");
        }
        const memoryLimit = resolveWasmMemoryLimit(options.maxWasmMemoryBytes);
        const stackSizeBytes = options.stackSizeBytes === void 0 ? 1024 * 1024 : options.stackSizeBytes;
        if (!Number.isSafeInteger(stackSizeBytes) || stackSizeBytes <= 0 || stackSizeBytes >= 2 ** 32 || stackSizeBytes % 16 !== 0) {
          throw new TypeError("Clang Wasm stack size must be a positive wasm32 byte count aligned to 16 bytes");
        }
        if (memoryLimit !== void 0 && stackSizeBytes > memoryLimit) {
          throw new RangeError("Clang Wasm stack size exceeds the Wasm memory limit");
        }
        await this.ready;
        const clang = await this.getModule(this.assetUrls.clang);
        const directory = `${internalBuildRoot}/bitcode`;
        this.memfs.addDirectory(internalBuildRoot);
        this.memfs.addDirectory(directory);
        const objects = [];
        for (const [index, input] of inputs.entries()) {
          const source = `${directory}/${index}.bc`;
          const object = `${directory}/${index}.o`;
          this.memfs.addFile(source, new Uint8Array(input));
          this.memfs.addFile(object, new Uint8Array());
          await this.run(clang, this.log, "clang", "-cc1", "-triple", "wasm32-unknown-wasip1", "-emit-obj", "-x", "ir", "-O0", source, "-o", object);
          if (!this.memfs.getFileContents(object).byteLength) {
            throw new Error("Clang did not emit an object from LLVM bitcode");
          }
          objects.push(object);
        }
        const output = `${directory}/output.wasm`;
        this.memfs.addFile(output, new Uint8Array());
        const lld = await this.getModule(this.assetUrls.lld);
        const runtimeLibDir = this.compilerConfig?.compilerRuntimeLibDir || defaultCompilerRuntimeLibDir;
        await this.run(lld, this.log, "wasm-ld", "--export-dynamic", "-z", `stack-size=${stackSizeBytes}`, ...objects, "-Llib/wasm32-wasi", "-lc", "-lm", `-L${runtimeLibDir}`, "-lclang_rt.builtins-wasm32", ...memoryLimit === void 0 ? [] : [`--max-memory=${memoryLimit}`], "-o", output);
        const bytes = Uint8Array.from(this.memfs.getFileContents(output));
        if (!bytes.byteLength)
          throw new Error("LLD did not emit a WASI module from LLVM bitcode");
        return bytes;
      } finally {
        bitcodeCompilations.delete(this);
      }
    }
    async link(obj, wasm, debugModeOrLegacyDebug = "none", language = "CPP") {
      const objects = typeof obj === "string" ? [obj] : [...obj];
      if (objects.length === 0 || objects.some((object) => typeof object !== "string" || object.length === 0)) {
        throw new TypeError("At least one nonempty object file is required for linking");
      }
      const debugMode = typeof debugModeOrLegacyDebug === "boolean" ? resolveDebugMode({ debug: debugModeOrLegacyDebug }) : resolveDebugMode({ debugMode: debugModeOrLegacyDebug });
      const stackSize = 1024 * 1024;
      const libdir = "lib/wasm32-wasi";
      const compilerRuntimeLibDir = this.compilerConfig?.compilerRuntimeLibDir || defaultCompilerRuntimeLibDir;
      const crt1 = `${libdir}/crt1.o`;
      await (language === "C" ? this.ready : this.ensureCppSysroot());
      const longDoubleLinkArgs = await this.prepareLongDoubleLinkArgs();
      const lld = await this.getModule(this.assetUrls.lld);
      this.trace(`link ${objects.join(", ")} -> ${wasm}`);
      return await this.run(
        lld,
        this.log,
        "wasm-ld",
        "--export-dynamic",
        ...debugMode === "trace" ? ["--allow-undefined"] : [],
        "-z",
        `stack-size=${stackSize}`,
        `-L${libdir}/noeh`,
        `-L${libdir}`,
        crt1,
        ...objects,
        ...longDoubleLinkArgs,
        "-lc",
        ...language === "C" ? [] : ["-lc++", "-lc++abi"],
        "-lm",
        `-L${compilerRuntimeLibDir}`,
        "-lclang_rt.builtins-wasm32",
        "-o",
        wasm
      );
    }
    async run(module, out, ...args) {
      return this.runWithOptions(module, out, args);
    }
    async runWithOptions(module, out, args, environ = {}, extraImports, instanceRef) {
      this.memfs.out = out;
      this.hostLog(`${args.join(" ")}
`);
      this.trace(`run ${args.join(" ")}`);
      const start = +/* @__PURE__ */ new Date();
      const app = new App(module, this.memfs, args[0], ...args.slice(1), {
        extraImports,
        instanceRef
      });
      app.environ = { ...app.environ, ...environ };
      app.trace = (message) => this.trace(message);
      app.isTraceEnabled = () => this.debug && this.log;
      app.debugSession = {
        buffer: this.debugBuffer,
        interruptBuffer: this.debugInterruptBuffer,
        watchBuffer: this.debugWatchBuffer,
        watchResultBuffer: this.debugWatchResultBuffer,
        breakpoints: new Set(this.debugBreakpoints),
        breakpointVersion: 0,
        pauseOnEntry: this.debugPauseOnEntry,
        stepArmed: this.debugPauseOnEntry,
        nextLineArmed: false,
        stepOutArmed: false,
        callDepth: 0,
        stepOutDepth: 0,
        currentFunctionId: 0,
        currentLine: 0,
        resumeSkipActive: false,
        resumeSkipFunctionId: 0,
        resumeSkipLine: 0,
        nextLineFunctionId: 0,
        nextLineLine: 0,
        variableMetadata: this.debugVariableMetadata,
        globalVariableMetadata: this.debugGlobalMetadata,
        functionMetadata: this.debugFunctionMetadata,
        frames: [],
        globalValues: /* @__PURE__ */ new Map(),
        onPause: (event) => this.onDebugEvent?.(event)
      };
      const instantiate = +/* @__PURE__ */ new Date();
      const stillRunning = await app.run();
      const end = +/* @__PURE__ */ new Date();
      if (this.log)
        this.stdout("\n");
      if (this.showTiming)
        this.stdout(`${green}(${start - instantiate}ms/${end - instantiate}ms)${normal}
`);
      return stillRunning ? app : null;
    }
    async compileLink(code, options = {}) {
      const { language = "CPP", fileName, activePath, workspaceFiles = [], args = [], compileArgs = args, debugMode: requestedDebugMode, debug: debug2, breakpoints = [], pauseOnEntry = false, cppVersion, cVersion, debugBuffer, interruptBuffer, watchBuffer, watchResultBuffer, precompiledHeader } = options;
      const debugMode = resolveDebugMode({ debugMode: requestedDebugMode, debug: debug2 });
      const normalizeRequestedPath = debugMode === "lldb" ? normalizeDwarfWorkspacePath : normalizeWorkspacePath2;
      const normalizedWorkspaceFiles = workspaceFiles.map((file) => ({
        ...file,
        path: normalizeRequestedPath(file.path)
      }));
      const requestedInput = normalizeRequestedPath(activePath || "") || normalizeRequestedPath(fileName || "") || void 0;
      const { input, obj, wasm } = resolveBuildArtifactNames(language, requestedInput);
      const workspaceByPath = /* @__PURE__ */ new Map();
      for (const file of normalizedWorkspaceFiles) {
        if (!file.path)
          continue;
        if (file.path === internalBuildRoot || file.path.startsWith(`${internalBuildRoot}/`)) {
          throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(internalBuildRoot)}`);
        }
        workspaceByPath.set(file.path, file);
      }
      if (input === internalBuildRoot || input.startsWith(`${internalBuildRoot}/`)) {
        throw new Error(`Active source path uses reserved build namespace ${JSON.stringify(internalBuildRoot)}`);
      }
      workspaceByPath.set(input, { path: input, content: code });
      const workspaceSnapshot = [...workspaceByPath.values()].sort((left, right) => left.path < right.path ? -1 : left.path > right.path ? 1 : 0);
      const { units: translationUnits, cOnly } = clangWorkspaceBuildSources(workspaceSnapshot, input, language, compileArgs);
      const linkProfile = cOnly ? ["C"] : [];
      const traceDebug = debugMode === "trace";
      if (traceDebug && translationUnits.length > 1) {
        throw new Error("Trace debug mode does not support multiple C/C++ translation units");
      }
      this.beginTrace(traceDebug);
      this.debugBreakpoints = new Set(traceDebug ? breakpoints : []);
      this.debugPauseOnEntry = traceDebug && pauseOnEntry;
      this.debugBuffer = debugBuffer;
      this.debugInterruptBuffer = interruptBuffer;
      this.debugWatchBuffer = watchBuffer;
      this.debugWatchResultBuffer = watchResultBuffer;
      this.lastArtifactPath = wasm;
      const buildKey = JSON.stringify({
        code,
        input,
        wasm,
        language,
        compileArgs,
        workspaceFiles: workspaceSnapshot,
        cppVersion,
        cVersion,
        debugMode
      });
      if (this.lastBuildKey === buildKey) {
        this.trace(`reuse ${wasm}`);
        return this.wasm;
      }
      this.precompiledHeaderPlan = void 0;
      this.usedPrecompiledHeader = false;
      void this.getModule(this.assetUrls.lld).catch(() => void 0);
      if (translationUnits.length === 1) {
        await this.compile({
          input,
          code,
          obj,
          language: translationUnits[0].language,
          compileArgs,
          workspaceFiles: normalizedWorkspaceFiles,
          cppVersion,
          cVersion,
          debugMode,
          precompiledHeader,
          persistentCache: options.persistentCache
        });
        await this.link(obj, wasm, debugMode, ...linkProfile);
      } else {
        await this.ready;
        this.addWorkspaceFiles(workspaceSnapshot);
        this.memfs.addDirectory(internalBuildRoot);
        this.memfs.addDirectory(`${internalBuildRoot}/objects`);
        const objects = [];
        for (const [index, unit] of translationUnits.entries()) {
          const unitObject = `${internalBuildRoot}/objects/${index.toString().padStart(4, "0")}.o`;
          objects.push(unitObject);
          await this.compile({
            input: unit.path,
            code: unit.content,
            obj: unitObject,
            language: unit.language,
            compileArgs,
            workspaceFiles: [],
            cppVersion,
            cVersion,
            debugMode,
            precompiledHeader,
            persistentCache: options.persistentCache,
            sourceAlreadyMounted: true
          });
        }
        await this.link(objects, wasm, debugMode, ...linkProfile);
      }
      this.lastBuildKey = buildKey;
      const wasmBytes = Uint8Array.from(this.memfs.getFileContents(wasm));
      return this.wasm = await this.hostLogAsync(`Compiling ${wasm}`, WebAssembly.compile(wasmBytes));
    }
    /**
     * Build the precompiled <bits/stdc++.h> planned by the last compile. Returns undefined when
     * that compile could not use one or Clang could not build it.
     */
    async buildPrecompiledHeader() {
      const plan = this.precompiledHeaderPlan;
      if (!plan)
        return void 0;
      await this.ensureCppSysroot();
      this.addWorkspaceDirectories(PRECOMPILED_HEADER_PATH);
      this.memfs.addFile(PRECOMPILED_HEADER_PATH, new Uint8Array(0));
      this.mountedPrecompiledHeaderKey = "";
      const clang = await this.getModule(this.assetUrls.clang);
      this.trace(`precompile ${STDCPP_HEADER_PATH} -> ${PRECOMPILED_HEADER_PATH}`);
      try {
        await this.run(clang, false, "clang", ...plan.args);
      } catch {
      }
      const bytes = Uint8Array.from(this.memfs.getFileContents(PRECOMPILED_HEADER_PATH));
      if (bytes.length === 0)
        return void 0;
      this.mountedPrecompiledHeaderKey = plan.key;
      await plan.cache?.write(plan.key, bytes, this.signal).catch(() => false);
      this.signal?.throwIfAborted();
      return { key: plan.key, bytes };
    }
    /**
     * Build the precompiled <bits/stdc++.h> that compileLink() would use for this source without
     * compiling it, for hosts that prepare the header in another runtime instance.
     */
    async buildPrecompiledHeaderFor(code, options = {}) {
      const { language = "CPP", fileName, activePath, args = [], compileArgs = args } = options;
      const debugMode = resolveDebugMode(options);
      const normalizeRequestedPath = debugMode === "lldb" ? normalizeDwarfWorkspacePath : normalizeWorkspacePath2;
      const requestedInput = normalizeRequestedPath(activePath || "") || normalizeRequestedPath(fileName || "") || void 0;
      const { input, obj } = resolveBuildArtifactNames(language, requestedInput);
      this.precompiledHeaderPlan = void 0;
      await this.compile({
        input,
        code,
        obj,
        language,
        compileArgs,
        cppVersion: options.cppVersion,
        cVersion: options.cVersion,
        debugMode,
        planPrecompiledHeaderOnly: true,
        persistentCache: options.persistentCache
      });
      return this.buildPrecompiledHeader();
    }
    async compileArtifact(code, options = {}) {
      const debugMode = resolveDebugMode(options);
      const wasm = await this.compileLink(code, options);
      const bytes = Uint8Array.from(this.memfs.getFileContents(this.lastArtifactPath));
      const language = options.language || "CPP";
      const request = {
        code,
        language,
        fileName: options.fileName,
        activePath: options.activePath,
        workspaceFiles: options.workspaceFiles,
        compileArgs: options.compileArgs,
        cppVersion: options.cppVersion,
        cVersion: options.cVersion,
        debugMode
      };
      return {
        bytes,
        wasm,
        target: "wasm32-wasi",
        format: "wasi-core-wasm",
        fileName: this.lastArtifactPath,
        language,
        ...debugMode === "trace" ? {
          debugMetadata: {
            variableMetadata: this.debugVariableMetadata,
            globalVariableMetadata: this.debugGlobalMetadata,
            functionMetadata: this.debugFunctionMetadata
          }
        } : {},
        ...debugMode === "lldb" ? {
          debug: await createDwarfDebugDescriptor(request, bytes, this.compilerConfig?.provenance)
        } : {}
      };
    }
    async compileLinkRun(code, options = {}) {
      const { language = "CPP", fileName, activePath, workspaceFiles = [], args = [], compileArgs = args, programArgs = [], debugMode: requestedDebugMode, debug: debug2, breakpoints = [], pauseOnEntry = false, cppVersion, cVersion, debugBuffer, interruptBuffer, watchBuffer, watchResultBuffer, precompiledHeader } = options;
      const debugMode = resolveDebugMode({ debugMode: requestedDebugMode, debug: debug2 });
      if (debugMode === "lldb") {
        throw new Error("compileLinkRun() cannot execute LLDB artifacts in the browser WebAssembly engine. Use compileArtifact() and @wasm-idle/llvm-core/debug instead.");
      }
      this.debug = debugMode === "trace";
      const requestedInput = normalizeWorkspacePath2(activePath || "") || normalizeWorkspacePath2(fileName || "") || void 0;
      const { wasm } = resolveBuildArtifactNames(language, requestedInput);
      return await this.run(await this.compileLink(code, {
        language,
        fileName,
        activePath,
        workspaceFiles,
        compileArgs,
        debugMode,
        breakpoints,
        pauseOnEntry,
        cppVersion,
        cVersion,
        debugBuffer,
        interruptBuffer,
        watchBuffer,
        watchResultBuffer,
        ...precompiledHeader ? { precompiledHeader } : {},
        persistentCache: options.persistentCache
      }), true, wasm, ...programArgs);
    }
  };
  var runtime_default = Clang;

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/incremental-compilation.js
  var ROOT = "__wasm_idle_build/incremental";
  var PREPROCESSED = `${ROOT}/current.ii`;
  var DEPENDENCIES = `${ROOT}/current.d`;
  var MAX_DEPFILE_BYTES = 1024 * 1024;
  var encoder2 = new TextEncoder();
  var decoder2 = new TextDecoder("utf-8", { fatal: true });
  function positiveInteger(value, fallback, label) {
    const result = value ?? fallback;
    if (!Number.isSafeInteger(result) || result <= 0) {
      throw new TypeError(`${label} must be a positive safe integer`);
    }
    return result;
  }
  async function digest(bytes) {
    const hash = await crypto.subtle.digest("SHA-256", Uint8Array.from(bytes).buffer);
    return Array.from(new Uint8Array(hash), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }
  function parseClangDependencies(text) {
    if (!text.startsWith("wasm_idle_cache:"))
      return void 0;
    const body = text.slice("wasm_idle_cache:".length);
    const paths = [];
    let token = "";
    const finish = () => {
      if (token)
        paths.push(token);
      token = "";
    };
    for (let i2 = 0; i2 < body.length; i2 += 1) {
      const character = body[i2];
      if (character === "\\") {
        const next = body[++i2];
        if (next === void 0)
          return void 0;
        if (next === "\n") {
          finish();
          continue;
        }
        if (next === "\r" && body[i2 + 1] === "\n") {
          i2 += 1;
          finish();
          continue;
        }
        if (![" ", "	", "#", "\\", ":"].includes(next))
          return void 0;
        token += next;
      } else if (character === "$") {
        if (body[++i2] !== "$")
          return void 0;
        token += "$";
      } else if (character === ":" || character === "#" || character === "\0") {
        return void 0;
      } else if (/\s/.test(character)) {
        finish();
      } else {
        token += character;
      }
    }
    finish();
    return paths.length ? [...new Set(paths)].sort() : void 0;
  }
  function incrementalArgumentsEligible(args) {
    return args.every((arg) => typeof arg === "string" && (/^-O[0-3sz]$/.test(arg) || /^-std=[a-zA-Z0-9+]+$/.test(arg) || /^-[DU][A-Za-z_][^\r\n]*$/.test(arg) || /^-I[^\r\n]+$/.test(arg) || /^-W[a-zA-Z0-9=-]+$/.test(arg) || [
      "-w",
      "-pedantic",
      "-pedantic-errors",
      "-ffreestanding",
      "-fno-builtin",
      "-fexceptions",
      "-fno-exceptions",
      "-frtti",
      "-fno-rtti",
      "-funsigned-char",
      "-fsigned-char",
      "-fwrapv",
      "-fno-strict-aliasing"
    ].includes(arg)));
  }
  var IncrementalCompilationCache = class {
    entries = /* @__PURE__ */ new Map();
    maxEntries;
    maxBytes;
    maxPreprocessedBytes;
    maxDependencyBytes;
    bytes = 0;
    active = false;
    generation = 0;
    counters = { hits: 0, misses: 0, bypasses: 0, preprocesses: 0 };
    constructor(options = {}) {
      this.maxEntries = positiveInteger(options.maxEntries, 16, "maxEntries");
      this.maxBytes = positiveInteger(options.maxBytes, 32 * 1024 * 1024, "maxBytes");
      this.maxPreprocessedBytes = positiveInteger(options.maxPreprocessedBytes, 16 * 1024 * 1024, "maxPreprocessedBytes");
      this.maxDependencyBytes = positiveInteger(options.maxDependencyBytes, 64 * 1024 * 1024, "maxDependencyBytes");
    }
    get stats() {
      return { ...this.counters, entries: this.entries.size, accountedBytes: this.bytes };
    }
    clear() {
      this.generation += 1;
      this.entries.clear();
      this.bytes = 0;
    }
    async compile(host, args, input, object, compilerIdentity) {
      if (this.active)
        throw new Error("Concurrent incremental compilations are unsupported");
      this.active = true;
      try {
        host.signal?.throwIfAborted();
        return await this.compileExclusive(host, args, input, object, compilerIdentity);
      } finally {
        try {
          host.write(PREPROCESSED, new Uint8Array());
        } catch {
        }
        try {
          host.write(DEPENDENCIES, new Uint8Array());
        } catch {
        }
        this.active = false;
      }
    }
    async compileExclusive(host, args, input, object, compilerIdentity) {
      const generation = this.generation;
      const normal2 = async () => (await host.execute([...args], true)).value;
      const actionIndex = args.indexOf("-emit-obj");
      const outputIndex = args.indexOf("-o");
      if (actionIndex < 0 || outputIndex < 0 || args[outputIndex + 1] !== object || args.includes("-include-pch") || !args.includes(input)) {
        this.counters.bypasses += 1;
        return normal2();
      }
      let key;
      try {
        const preprocess = [...args];
        preprocess[actionIndex] = "-E";
        preprocess[outputIndex + 1] = PREPROCESSED;
        preprocess.push("-C", "-dependency-file", DEPENDENCIES, "-MT", "wasm_idle_cache", "-sys-header-deps", "-Werror=date-time");
        host.write(PREPROCESSED, new Uint8Array());
        host.write(DEPENDENCIES, new Uint8Array());
        this.counters.preprocesses += 1;
        const result2 = await host.execute(preprocess, false);
        if (!result2.cacheable)
          throw new Error("Preprocessing was not a complete successful run");
        const preprocessed = host.read(PREPROCESSED);
        if (preprocessed.byteLength > this.maxPreprocessedBytes)
          throw new Error("Preprocessed input exceeds cache budget");
        const preprocessedHash = await digest(preprocessed);
        const depfile = host.read(DEPENDENCIES);
        if (depfile.byteLength > MAX_DEPFILE_BYTES)
          throw new Error("Dependency file exceeds cache budget");
        const paths = parseClangDependencies(decoder2.decode(depfile));
        if (!paths)
          throw new Error("Cannot safely parse compiler dependencies");
        let dependencyBytes = 0;
        const dependencies = [];
        for (const path of [.../* @__PURE__ */ new Set([input, ...paths])].sort()) {
          host.signal?.throwIfAborted();
          const contents = host.read(path);
          dependencyBytes += contents.byteLength;
          if (dependencyBytes > this.maxDependencyBytes)
            throw new Error("Dependencies exceed cache budget");
          const text = decoder2.decode(contents);
          if (/\b__(?:DATE|TIME|TIMESTAMP)__\b|date-time/.test(text)) {
            throw new Error("Time-dependent preprocessing is not cacheable");
          }
          dependencies.push([path, await digest(contents)]);
        }
        const normalizedArgs = [...args];
        normalizedArgs[outputIndex + 1] = "<object-output>";
        key = await digest(encoder2.encode(JSON.stringify({
          format: "clang-object-v1",
          compilerIdentity,
          args: normalizedArgs,
          input,
          preprocessedHash,
          dependencies,
          preprocessingDiagnostics: result2.diagnostics
        })));
      } catch {
        host.signal?.throwIfAborted();
        this.counters.bypasses += 1;
        return normal2();
      }
      host.signal?.throwIfAborted();
      const previous = this.entries.get(key);
      if (previous) {
        this.entries.delete(key);
        this.entries.set(key, previous);
        host.write(object, Uint8Array.from(previous.bytes));
        host.replay(previous.diagnostics);
        this.counters.hits += 1;
        return null;
      }
      this.counters.misses += 1;
      const result = await host.execute([...args], true);
      host.signal?.throwIfAborted();
      if (result.cacheable && result.value === null && generation === this.generation) {
        const bytes = host.read(object);
        const cost = bytes.byteLength + 2 * result.diagnostics.length + 2 * key.length;
        if (bytes.byteLength >= 8 && bytes[0] === 0 && bytes[1] === 97 && bytes[2] === 115 && bytes[3] === 109 && cost <= this.maxBytes) {
          while (this.entries.size >= this.maxEntries || this.bytes + cost > this.maxBytes) {
            const oldestKey = this.entries.keys().next().value;
            if (oldestKey === void 0)
              break;
            this.bytes -= this.entries.get(oldestKey).cost;
            this.entries.delete(oldestKey);
          }
          this.entries.set(key, { bytes: Uint8Array.from(bytes), diagnostics: result.diagnostics, cost });
          this.bytes += cost;
        }
      }
      return result.value;
    }
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/incremental-runtime.js
  var ExperimentalIncrementalClangRuntime = class extends runtime_default {
    /** Artifact orchestration enables this only for supported multi-file builds. */
    objectCacheEnabled = true;
    objects;
    cacheSignal;
    compilerIds = /* @__PURE__ */ new WeakMap();
    nextCompilerId = 0;
    compilation;
    constructor(options) {
      const objects = new IncrementalCompilationCache(options.objectCache);
      super(options);
      this.objects = objects;
      this.cacheSignal = options.signal;
    }
    get incrementalCompilationStats() {
      return this.objects.stats;
    }
    clearIncrementalCompilationCache() {
      this.objects.clear();
    }
    // Never let a failed rebuild make the inherited whole-build cache return an older program.
    async compileLink(code, options = {}) {
      try {
        return await super.compileLink(code, options);
      } catch (error) {
        this.lastBuildKey = "";
        this.wasm = void 0;
        throw error;
      }
    }
    async compile(options) {
      if (this.compilation)
        throw new Error("Concurrent Clang compilations are unsupported");
      const input = normalizeWorkspacePath2(options.input || "main.cc") || "main.cc";
      const args = options.compileArgs ?? options.args ?? [];
      const safePaths = [
        input,
        options.obj,
        ...(options.workspaceFiles ?? []).map((file) => normalizeWorkspacePath2(file.path))
      ].every((path) => typeof path === "string" && !path.replace(/^\/+/, "").startsWith("__wasm_idle_build/incremental"));
      const eligible = this.objectCacheEnabled && resolveDebugMode(options) === "none" && (options.language === void 0 || options.language === "C" || options.language === "CPP") && typeof options.transformSource !== "function" && !options.planPrecompiledHeaderOnly && Array.isArray(args) && incrementalArgumentsEligible(args) && safePaths;
      if (!eligible)
        return super.compile(options);
      this.compilation = { input, object: options.obj };
      try {
        return await super.compile(options);
      } finally {
        this.compilation = void 0;
      }
    }
    async run(module, out, ...args) {
      const context = this.compilation;
      if (!context || !out || args[0] !== "clang" || !args.includes("-emit-obj") || args.includes("-include-pch")) {
        return super.run(module, out, ...args);
      }
      let compilerIdentity = this.compilerIds.get(module);
      if (!compilerIdentity) {
        compilerIdentity = `runtime-module-${++this.nextCompilerId}`;
        this.compilerIds.set(module, compilerIdentity);
      }
      return this.objects.compile({
        signal: this.cacheSignal,
        read: (path) => this.memfs.getFileContents(path.replace(/^\/+/, "")),
        write: (path, bytes) => {
          this.addWorkspaceDirectories(path);
          this.memfs.setFile(path, bytes);
        },
        replay: (diagnostics) => {
          this.memfs.out = out;
          if (out && diagnostics)
            this.memfs.stdout(diagnostics);
        },
        execute: async (invocation, emit) => {
          const stdout = this.memfs.stdout;
          let diagnostics = "";
          let complete = true;
          this.memfs.stdout = (chunk) => {
            if (diagnostics.length + chunk.length <= 128 * 1024)
              diagnostics += chunk;
            else
              complete = false;
            if (emit)
              stdout(chunk);
          };
          try {
            const value = await super.run(module, true, ...invocation);
            return { value, diagnostics, cacheable: complete && value === null };
          } finally {
            this.memfs.stdout = stdout;
          }
        }
      }, args, context.input, context.object, compilerIdentity);
    }
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/artifact-runtime.js
  var buildRoot = "__wasm_idle_build";
  var ArtifactRuntime = class _ArtifactRuntime extends ExperimentalIncrementalClangRuntime {
    objectCacheEnabled = false;
    /** Auto caches C++ units in multi-file builds; C needs explicit opt-in. */
    cacheTranslationUnits = "auto";
    /** Compatibility escape hatch for callers that intentionally consume dynamic exports. */
    exportDynamic = false;
    minimalLink = false;
    memoryLimit;
    linked;
    invalidateArtifact() {
      this.linked = void 0;
      this.lastBuildKey = "";
      this.wasm = void 0;
    }
    async compile(options) {
      this.invalidateArtifact();
      return super.compile(options);
    }
    async link(obj, wasm, debugModeOrLegacyDebug = "none", language = "CPP") {
      this.invalidateArtifact();
      const mode = typeof debugModeOrLegacyDebug === "boolean" ? resolveDebugMode({ debug: debugModeOrLegacyDebug }) : resolveDebugMode({ debugMode: debugModeOrLegacyDebug });
      const previous = this.minimalLink;
      this.minimalLink = mode === "none" && !this.exportDynamic;
      try {
        return await super.link(obj, wasm, mode, language);
      } finally {
        this.minimalLink = previous;
      }
    }
    async run(module, out, ...args) {
      if (this.minimalLink && args[0] === "wasm-ld") {
        args = args.filter((argument) => argument !== "--export-dynamic");
      }
      if (this.memoryLimit !== void 0 && args[0] === "wasm-ld") {
        args = [...args, `--max-memory=${this.memoryLimit}`];
      }
      return super.run(module, out, ...args);
    }
    async buildBytes(code, options) {
      try {
        return await this.buildLinkedBytes(code, options);
      } catch (error) {
        this.invalidateArtifact();
        throw error;
      }
    }
    async buildLinkedBytes(code, options) {
      const { language = "CPP", fileName, activePath, workspaceFiles = [], args = [], compileArgs = args, cppVersion, cVersion, breakpoints = [], pauseOnEntry = false, debugBuffer, interruptBuffer, watchBuffer, watchResultBuffer, precompiledHeader } = options;
      const debugMode = resolveDebugMode(options);
      const memoryLimit = resolveWasmMemoryLimit(options.maxWasmMemoryBytes);
      const normalize = debugMode === "lldb" ? normalizeDwarfWorkspacePath : normalizeWorkspacePath2;
      const files = workspaceFiles.map((file) => ({ ...file, path: normalize(file.path) }));
      const { input, obj, wasm } = resolveBuildArtifactNames(language, normalize(activePath || "") || normalize(fileName || "") || void 0);
      const byPath = /* @__PURE__ */ new Map();
      for (const file of [...files, { path: input, content: code }]) {
        if (!file.path)
          continue;
        if (file.path === buildRoot || file.path.startsWith(`${buildRoot}/`)) {
          throw new Error(`Workspace path uses reserved build namespace ${JSON.stringify(buildRoot)}`);
        }
        byPath.set(file.path, file);
      }
      const snapshot = [...byPath.values()].sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
      const { units, cOnly } = clangWorkspaceBuildSources(snapshot, input, language, compileArgs);
      if (debugMode === "trace" && units.length > 1) {
        throw new Error("Trace debug mode does not support multiple C/C++ translation units");
      }
      this.beginTrace(debugMode === "trace");
      this.debugBreakpoints = new Set(debugMode === "trace" ? breakpoints : []);
      this.debugPauseOnEntry = debugMode === "trace" && pauseOnEntry;
      this.debugBuffer = debugBuffer;
      this.debugInterruptBuffer = interruptBuffer;
      this.debugWatchBuffer = watchBuffer;
      this.debugWatchResultBuffer = watchResultBuffer;
      const key = JSON.stringify({
        input,
        wasm,
        language,
        compileArgs,
        workspaceFiles: snapshot,
        cppVersion,
        cVersion,
        debugMode,
        memoryLimit,
        exportDynamic: this.exportDynamic
      });
      if (this.linked?.key === key) {
        this.lastArtifactPath = wasm;
        this.trace(`reuse ${wasm}`);
        return this.linked;
      }
      this.invalidateArtifact();
      this.precompiledHeaderPlan = void 0;
      this.usedPrecompiledHeader = false;
      void this.getModule(this.assetUrls.lld).catch(() => void 0);
      const common = {
        compileArgs,
        cppVersion,
        cVersion,
        debugMode,
        precompiledHeader,
        persistentCache: options.persistentCache,
        onBufferedOutput: options.onBufferedOutput
      };
      const objects = [];
      await this.ready;
      for (const [path, previous] of this.mountedWorkspace) {
        if (byPath.has(path))
          continue;
        if (previous)
          this.memfs.setFile(path, previous);
        else
          this.memfs.removeFile(path);
        this.mountedWorkspace.delete(path);
      }
      for (const { path } of snapshot) {
        if (!this.mountedWorkspace.has(path)) {
          this.mountedWorkspace.set(path, this.memfs.hasFile(path) ? Uint8Array.from(this.memfs.getFileContents(path)) : void 0);
        }
      }
      if (units.length === 1) {
        await this.compile({
          ...common,
          input,
          code,
          obj,
          language: units[0].language,
          workspaceFiles: files
        });
        objects.push(obj);
      } else {
        this.addWorkspaceFiles(snapshot);
        this.memfs.addDirectory(buildRoot);
        this.memfs.addDirectory(`${buildRoot}/objects`);
        try {
          for (const [index, unit] of units.entries()) {
            this.objectCacheEnabled = debugMode === "none" && (this.cacheTranslationUnits === true || this.cacheTranslationUnits === "auto" && unit.language === "CPP");
            const object = `${buildRoot}/objects/${index.toString().padStart(4, "0")}.o`;
            await this.compile({
              ...common,
              input: unit.path,
              code: unit.content,
              obj: object,
              language: unit.language,
              workspaceFiles: [],
              sourceAlreadyMounted: true
            });
            objects.push(object);
          }
        } finally {
          this.objectCacheEnabled = false;
        }
      }
      this.memfs.addFile(wasm, new Uint8Array(0));
      const previousLimit = this.memoryLimit;
      this.memoryLimit = memoryLimit;
      try {
        await this.link(objects, wasm, debugMode, cOnly ? "C" : "CPP");
      } finally {
        this.memoryLimit = previousLimit;
      }
      const bytes = Uint8Array.from(this.memfs.getFileContents(wasm));
      if (!bytes.length)
        throw new Error(`Linker produced an empty artifact: ${wasm}`);
      this.lastArtifactPath = wasm;
      this.lastBuildKey = key;
      return this.linked = { key, bytes };
    }
    async compileLink(code, options = {}) {
      return this.compileLinkedModule(await this.buildBytes(code, options));
    }
    async compileLinkedModule(linked) {
      try {
        if (!linked.module) {
          linked.module = await this.hostLogAsync(`Compiling ${this.lastArtifactPath}`, WebAssembly.compile(linked.bytes));
        }
        this.wasm = linked.module;
        return linked.module;
      } catch (error) {
        this.invalidateArtifact();
        throw error;
      }
    }
    async compileArtifact(code, options = {}) {
      const linked = await this.buildBytes(code, options);
      const debugMode = resolveDebugMode(options);
      let wasm;
      if (debugMode !== "lldb") {
        wasm = this.compileLink === _ArtifactRuntime.prototype.compileLink ? await this.compileLinkedModule(linked) : await this.compileLink(code, options);
      }
      const bytes = Uint8Array.from(linked.bytes);
      const language = options.language || "CPP";
      return {
        bytes,
        ...wasm ? { wasm } : {},
        target: "wasm32-wasi",
        format: "wasi-core-wasm",
        fileName: this.lastArtifactPath,
        language,
        ...debugMode === "trace" ? {
          debugMetadata: {
            variableMetadata: this.debugVariableMetadata,
            globalVariableMetadata: this.debugGlobalMetadata,
            functionMetadata: this.debugFunctionMetadata
          }
        } : {},
        ...debugMode === "lldb" ? {
          debug: await createDwarfDebugDescriptor({
            code,
            language,
            fileName: options.fileName,
            activePath: options.activePath,
            workspaceFiles: options.workspaceFiles,
            compileArgs: options.compileArgs ?? options.args,
            cppVersion: options.cppVersion,
            cVersion: options.cVersion,
            debugMode
          }, bytes, this.compilerConfig?.provenance)
        } : {}
      };
    }
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/runtime-manifest.js
  function expectObject(value, label) {
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error(`invalid ${label} in wasm-clang runtime manifest`);
    }
    return value;
  }
  function expectString(value, label) {
    if (typeof value !== "string" || value.length === 0) {
      throw new Error(`invalid ${label} in wasm-clang runtime manifest`);
    }
    return value;
  }
  function expectTarget(value, label) {
    if (value !== "wasm32-wasi") {
      throw new Error(`invalid ${label} in wasm-clang runtime manifest`);
    }
    return value;
  }
  function parseCompilerProvenance(value) {
    const provenance = expectObject(value, "root.compiler.provenance");
    if (provenance.name !== "clang") {
      throw new Error("invalid root.compiler.provenance.name in wasm-clang runtime manifest");
    }
    return {
      name: "clang",
      version: expectString(provenance.version, "root.compiler.provenance.version"),
      revision: expectString(provenance.revision, "root.compiler.provenance.revision")
    };
  }
  function parseSysrootProfiles(value) {
    const profiles = expectObject(value, "root.compiler.sysroot.profiles");
    return {
      c: {
        asset: expectString(expectObject(profiles.c, "root.compiler.sysroot.profiles.c").asset, "root.compiler.sysroot.profiles.c.asset")
      },
      cppAddon: {
        asset: expectString(expectObject(profiles.cppAddon, "root.compiler.sysroot.profiles.cppAddon").asset, "root.compiler.sysroot.profiles.cppAddon.asset")
      }
    };
  }
  function parseCompilerConfig(value) {
    const compiler = expectObject(value, "root.compiler");
    const sysroot = expectObject(compiler.sysroot, "root.compiler.sysroot");
    return {
      memfs: {
        asset: expectString(expectObject(compiler.memfs, "root.compiler.memfs").asset, "root.compiler.memfs.asset"),
        argv0: expectString(expectObject(compiler.memfs, "root.compiler.memfs").argv0, "root.compiler.memfs.argv0")
      },
      clang: {
        asset: expectString(expectObject(compiler.clang, "root.compiler.clang").asset, "root.compiler.clang.asset"),
        argv0: expectString(expectObject(compiler.clang, "root.compiler.clang").argv0, "root.compiler.clang.argv0")
      },
      lld: {
        asset: expectString(expectObject(compiler.lld, "root.compiler.lld").asset, "root.compiler.lld.asset"),
        argv0: expectString(expectObject(compiler.lld, "root.compiler.lld").argv0, "root.compiler.lld.argv0")
      },
      sysroot: {
        asset: expectString(sysroot.asset, "root.compiler.sysroot.asset"),
        ...sysroot.printscanLongDouble === void 0 ? {} : {
          printscanLongDouble: {
            asset: expectString(expectObject(sysroot.printscanLongDouble, "root.compiler.sysroot.printscanLongDouble").asset, "root.compiler.sysroot.printscanLongDouble.asset")
          }
        },
        ...typeof sysroot.runtimeRoot === "string" ? { runtimeRoot: sysroot.runtimeRoot } : {},
        ...sysroot.profiles === void 0 ? {} : { profiles: parseSysrootProfiles(sysroot.profiles) }
      },
      ...compiler.resourceDir !== void 0 ? { resourceDir: expectString(compiler.resourceDir, "root.compiler.resourceDir") } : {},
      ...compiler.compilerRuntimeLibDir !== void 0 ? {
        compilerRuntimeLibDir: expectString(compiler.compilerRuntimeLibDir, "root.compiler.compilerRuntimeLibDir")
      } : {},
      ...typeof compiler.defaultCppStandard === "string" ? { defaultCppStandard: compiler.defaultCppStandard } : {},
      ...typeof compiler.defaultCStandard === "string" ? { defaultCStandard: compiler.defaultCStandard } : {},
      ...compiler.provenance !== void 0 ? { provenance: parseCompilerProvenance(compiler.provenance) } : {}
    };
  }
  function parseClangdHeaders(value) {
    const headers = expectObject(value, "root.clangd.headers");
    const invalid = (field) => {
      throw new Error(`invalid root.clangd.headers.${field} in wasm-clang runtime manifest`);
    };
    if (headers.asset !== "clangd/clangd.headers.json.gz")
      invalid("asset");
    if (headers.format !== "clangd-headers-v1")
      invalid("format");
    for (const field of ["sha256", "uncompressedSha256", "version"]) {
      if (typeof headers[field] !== "string" || !/^[a-f0-9]{64}$/.test(headers[field]))
        invalid(field);
    }
    if (headers.version !== headers.uncompressedSha256)
      invalid("version");
    for (const field of ["bytes", "uncompressedBytes"]) {
      if (!Number.isSafeInteger(headers[field]) || headers[field] <= 0 || headers[field] > 128 * 1024 * 1024)
        invalid(field);
    }
    const resourceDir = expectString(headers.resourceDir, "root.clangd.headers.resourceDir");
    if (!/^\/lib\/clang\/[a-zA-Z0-9_.-]+$/.test(resourceDir) || [".", ".."].includes(resourceDir.split("/").at(-1)))
      invalid("resourceDir");
    return {
      asset: "clangd/clangd.headers.json.gz",
      format: "clangd-headers-v1",
      version: headers.version,
      targetTriple: expectTarget(headers.targetTriple, "root.clangd.headers.targetTriple"),
      resourceDir,
      bytes: headers.bytes,
      sha256: headers.sha256,
      uncompressedBytes: headers.uncompressedBytes,
      uncompressedSha256: headers.uncompressedSha256
    };
  }
  function parseClangdConfig(value) {
    const clangd = expectObject(value, "root.clangd");
    return {
      js: expectString(clangd.js, "root.clangd.js"),
      wasm: expectString(clangd.wasm, "root.clangd.wasm"),
      ...clangd.headers === void 0 ? {} : { headers: parseClangdHeaders(clangd.headers) }
    };
  }
  function parseTargetConfig(value, label) {
    const target = expectObject(value, label);
    const execution = expectObject(target.execution, `${label}.execution`);
    if (execution.kind !== "wasi-preview1") {
      throw new Error(`invalid ${label}.execution.kind in wasm-clang runtime manifest`);
    }
    if (target.artifactFormat !== "wasi-core-wasm") {
      throw new Error(`invalid ${label}.artifactFormat in wasm-clang runtime manifest`);
    }
    return {
      artifactFormat: "wasi-core-wasm",
      execution: {
        kind: "wasi-preview1"
      }
    };
  }
  function parseTargets(value) {
    const targetsObject = expectObject(value, "root.targets");
    return {
      "wasm32-wasi": parseTargetConfig(targetsObject["wasm32-wasi"], "root.targets.wasm32-wasi")
    };
  }
  function parseRuntimeManifest(value) {
    const root = expectObject(value, "root");
    if (root.manifestVersion !== 1) {
      throw new Error("invalid root.manifestVersion in wasm-clang runtime manifest");
    }
    const compiler = parseCompilerConfig(root.compiler);
    const clangd = parseClangdConfig(root.clangd);
    if (clangd.headers && compiler.resourceDir && clangd.headers.resourceDir !== compiler.resourceDir) {
      throw new Error("root.clangd.headers.resourceDir does not match the compiler in wasm-clang runtime manifest");
    }
    return {
      manifestVersion: 1,
      version: expectString(root.version, "root.version"),
      defaultTarget: expectTarget(root.defaultTarget, "root.defaultTarget"),
      compiler,
      clangd,
      targets: parseTargets(root.targets)
    };
  }
  async function loadRuntimeManifest(manifestUrl, fetchImpl = fetch, signal, maxBytes = DEFAULT_MAX_RUNTIME_JSON_BYTES) {
    const resolvedUrl = resolveHostedRuntimeUrl(manifestUrl, "wasm-clang runtime manifest URL");
    return parseRuntimeManifest(await fetchRuntimeJson(resolvedUrl, {
      fetchImpl,
      label: "wasm-clang runtime manifest",
      maxBytes: Math.min(maxBytes, DEFAULT_MAX_RUNTIME_JSON_BYTES),
      signal
    }));
  }
  function resolveRuntimeManifestUrl(baseUrl) {
    return runtimeManifestUrl(baseUrl);
  }

  // node_modules/@bjorn3/browser_wasi_shim/dist/wasi_defs.js
  var wasi_defs_exports = {};
  __export(wasi_defs_exports, {
    ADVICE_DONTNEED: () => ADVICE_DONTNEED,
    ADVICE_NOREUSE: () => ADVICE_NOREUSE,
    ADVICE_NORMAL: () => ADVICE_NORMAL,
    ADVICE_RANDOM: () => ADVICE_RANDOM,
    ADVICE_SEQUENTIAL: () => ADVICE_SEQUENTIAL,
    ADVICE_WILLNEED: () => ADVICE_WILLNEED,
    CLOCKID_MONOTONIC: () => CLOCKID_MONOTONIC,
    CLOCKID_PROCESS_CPUTIME_ID: () => CLOCKID_PROCESS_CPUTIME_ID,
    CLOCKID_REALTIME: () => CLOCKID_REALTIME,
    CLOCKID_THREAD_CPUTIME_ID: () => CLOCKID_THREAD_CPUTIME_ID,
    Ciovec: () => Ciovec,
    Dirent: () => Dirent,
    ERRNO_2BIG: () => ERRNO_2BIG,
    ERRNO_ACCES: () => ERRNO_ACCES,
    ERRNO_ADDRINUSE: () => ERRNO_ADDRINUSE,
    ERRNO_ADDRNOTAVAIL: () => ERRNO_ADDRNOTAVAIL,
    ERRNO_AFNOSUPPORT: () => ERRNO_AFNOSUPPORT,
    ERRNO_AGAIN: () => ERRNO_AGAIN,
    ERRNO_ALREADY: () => ERRNO_ALREADY,
    ERRNO_BADF: () => ERRNO_BADF,
    ERRNO_BADMSG: () => ERRNO_BADMSG,
    ERRNO_BUSY: () => ERRNO_BUSY,
    ERRNO_CANCELED: () => ERRNO_CANCELED,
    ERRNO_CHILD: () => ERRNO_CHILD,
    ERRNO_CONNABORTED: () => ERRNO_CONNABORTED,
    ERRNO_CONNREFUSED: () => ERRNO_CONNREFUSED,
    ERRNO_CONNRESET: () => ERRNO_CONNRESET,
    ERRNO_DEADLK: () => ERRNO_DEADLK,
    ERRNO_DESTADDRREQ: () => ERRNO_DESTADDRREQ,
    ERRNO_DOM: () => ERRNO_DOM,
    ERRNO_DQUOT: () => ERRNO_DQUOT,
    ERRNO_EXIST: () => ERRNO_EXIST,
    ERRNO_FAULT: () => ERRNO_FAULT,
    ERRNO_FBIG: () => ERRNO_FBIG,
    ERRNO_HOSTUNREACH: () => ERRNO_HOSTUNREACH,
    ERRNO_IDRM: () => ERRNO_IDRM,
    ERRNO_ILSEQ: () => ERRNO_ILSEQ,
    ERRNO_INPROGRESS: () => ERRNO_INPROGRESS,
    ERRNO_INTR: () => ERRNO_INTR,
    ERRNO_INVAL: () => ERRNO_INVAL,
    ERRNO_IO: () => ERRNO_IO,
    ERRNO_ISCONN: () => ERRNO_ISCONN,
    ERRNO_ISDIR: () => ERRNO_ISDIR,
    ERRNO_LOOP: () => ERRNO_LOOP,
    ERRNO_MFILE: () => ERRNO_MFILE,
    ERRNO_MLINK: () => ERRNO_MLINK,
    ERRNO_MSGSIZE: () => ERRNO_MSGSIZE,
    ERRNO_MULTIHOP: () => ERRNO_MULTIHOP,
    ERRNO_NAMETOOLONG: () => ERRNO_NAMETOOLONG,
    ERRNO_NETDOWN: () => ERRNO_NETDOWN,
    ERRNO_NETRESET: () => ERRNO_NETRESET,
    ERRNO_NETUNREACH: () => ERRNO_NETUNREACH,
    ERRNO_NFILE: () => ERRNO_NFILE,
    ERRNO_NOBUFS: () => ERRNO_NOBUFS,
    ERRNO_NODEV: () => ERRNO_NODEV,
    ERRNO_NOENT: () => ERRNO_NOENT,
    ERRNO_NOEXEC: () => ERRNO_NOEXEC,
    ERRNO_NOLCK: () => ERRNO_NOLCK,
    ERRNO_NOLINK: () => ERRNO_NOLINK,
    ERRNO_NOMEM: () => ERRNO_NOMEM,
    ERRNO_NOMSG: () => ERRNO_NOMSG,
    ERRNO_NOPROTOOPT: () => ERRNO_NOPROTOOPT,
    ERRNO_NOSPC: () => ERRNO_NOSPC,
    ERRNO_NOSYS: () => ERRNO_NOSYS,
    ERRNO_NOTCAPABLE: () => ERRNO_NOTCAPABLE,
    ERRNO_NOTCONN: () => ERRNO_NOTCONN,
    ERRNO_NOTDIR: () => ERRNO_NOTDIR,
    ERRNO_NOTEMPTY: () => ERRNO_NOTEMPTY,
    ERRNO_NOTRECOVERABLE: () => ERRNO_NOTRECOVERABLE,
    ERRNO_NOTSOCK: () => ERRNO_NOTSOCK,
    ERRNO_NOTSUP: () => ERRNO_NOTSUP,
    ERRNO_NOTTY: () => ERRNO_NOTTY,
    ERRNO_NXIO: () => ERRNO_NXIO,
    ERRNO_OVERFLOW: () => ERRNO_OVERFLOW,
    ERRNO_OWNERDEAD: () => ERRNO_OWNERDEAD,
    ERRNO_PERM: () => ERRNO_PERM,
    ERRNO_PIPE: () => ERRNO_PIPE,
    ERRNO_PROTO: () => ERRNO_PROTO,
    ERRNO_PROTONOSUPPORT: () => ERRNO_PROTONOSUPPORT,
    ERRNO_PROTOTYPE: () => ERRNO_PROTOTYPE,
    ERRNO_RANGE: () => ERRNO_RANGE,
    ERRNO_ROFS: () => ERRNO_ROFS,
    ERRNO_SPIPE: () => ERRNO_SPIPE,
    ERRNO_SRCH: () => ERRNO_SRCH,
    ERRNO_STALE: () => ERRNO_STALE,
    ERRNO_SUCCESS: () => ERRNO_SUCCESS,
    ERRNO_TIMEDOUT: () => ERRNO_TIMEDOUT,
    ERRNO_TXTBSY: () => ERRNO_TXTBSY,
    ERRNO_XDEV: () => ERRNO_XDEV,
    EVENTRWFLAGS_FD_READWRITE_HANGUP: () => EVENTRWFLAGS_FD_READWRITE_HANGUP,
    EVENTTYPE_CLOCK: () => EVENTTYPE_CLOCK,
    EVENTTYPE_FD_READ: () => EVENTTYPE_FD_READ,
    EVENTTYPE_FD_WRITE: () => EVENTTYPE_FD_WRITE,
    Event: () => Event,
    FDFLAGS_APPEND: () => FDFLAGS_APPEND,
    FDFLAGS_DSYNC: () => FDFLAGS_DSYNC,
    FDFLAGS_NONBLOCK: () => FDFLAGS_NONBLOCK,
    FDFLAGS_RSYNC: () => FDFLAGS_RSYNC,
    FDFLAGS_SYNC: () => FDFLAGS_SYNC,
    FD_STDERR: () => FD_STDERR,
    FD_STDIN: () => FD_STDIN,
    FD_STDOUT: () => FD_STDOUT,
    FILETYPE_BLOCK_DEVICE: () => FILETYPE_BLOCK_DEVICE,
    FILETYPE_CHARACTER_DEVICE: () => FILETYPE_CHARACTER_DEVICE,
    FILETYPE_DIRECTORY: () => FILETYPE_DIRECTORY,
    FILETYPE_REGULAR_FILE: () => FILETYPE_REGULAR_FILE,
    FILETYPE_SOCKET_DGRAM: () => FILETYPE_SOCKET_DGRAM,
    FILETYPE_SOCKET_STREAM: () => FILETYPE_SOCKET_STREAM,
    FILETYPE_SYMBOLIC_LINK: () => FILETYPE_SYMBOLIC_LINK,
    FILETYPE_UNKNOWN: () => FILETYPE_UNKNOWN,
    FSTFLAGS_ATIM: () => FSTFLAGS_ATIM,
    FSTFLAGS_ATIM_NOW: () => FSTFLAGS_ATIM_NOW,
    FSTFLAGS_MTIM: () => FSTFLAGS_MTIM,
    FSTFLAGS_MTIM_NOW: () => FSTFLAGS_MTIM_NOW,
    Fdstat: () => Fdstat,
    Filestat: () => Filestat,
    Iovec: () => Iovec,
    OFLAGS_CREAT: () => OFLAGS_CREAT,
    OFLAGS_DIRECTORY: () => OFLAGS_DIRECTORY,
    OFLAGS_EXCL: () => OFLAGS_EXCL,
    OFLAGS_TRUNC: () => OFLAGS_TRUNC,
    PREOPENTYPE_DIR: () => PREOPENTYPE_DIR,
    Prestat: () => Prestat,
    PrestatDir: () => PrestatDir,
    RIFLAGS_RECV_PEEK: () => RIFLAGS_RECV_PEEK,
    RIFLAGS_RECV_WAITALL: () => RIFLAGS_RECV_WAITALL,
    RIGHTS_FD_ADVISE: () => RIGHTS_FD_ADVISE,
    RIGHTS_FD_ALLOCATE: () => RIGHTS_FD_ALLOCATE,
    RIGHTS_FD_DATASYNC: () => RIGHTS_FD_DATASYNC,
    RIGHTS_FD_FDSTAT_SET_FLAGS: () => RIGHTS_FD_FDSTAT_SET_FLAGS,
    RIGHTS_FD_FILESTAT_GET: () => RIGHTS_FD_FILESTAT_GET,
    RIGHTS_FD_FILESTAT_SET_SIZE: () => RIGHTS_FD_FILESTAT_SET_SIZE,
    RIGHTS_FD_FILESTAT_SET_TIMES: () => RIGHTS_FD_FILESTAT_SET_TIMES,
    RIGHTS_FD_READ: () => RIGHTS_FD_READ,
    RIGHTS_FD_READDIR: () => RIGHTS_FD_READDIR,
    RIGHTS_FD_SEEK: () => RIGHTS_FD_SEEK,
    RIGHTS_FD_SYNC: () => RIGHTS_FD_SYNC,
    RIGHTS_FD_TELL: () => RIGHTS_FD_TELL,
    RIGHTS_FD_WRITE: () => RIGHTS_FD_WRITE,
    RIGHTS_PATH_CREATE_DIRECTORY: () => RIGHTS_PATH_CREATE_DIRECTORY,
    RIGHTS_PATH_CREATE_FILE: () => RIGHTS_PATH_CREATE_FILE,
    RIGHTS_PATH_FILESTAT_GET: () => RIGHTS_PATH_FILESTAT_GET,
    RIGHTS_PATH_FILESTAT_SET_SIZE: () => RIGHTS_PATH_FILESTAT_SET_SIZE,
    RIGHTS_PATH_FILESTAT_SET_TIMES: () => RIGHTS_PATH_FILESTAT_SET_TIMES,
    RIGHTS_PATH_LINK_SOURCE: () => RIGHTS_PATH_LINK_SOURCE,
    RIGHTS_PATH_LINK_TARGET: () => RIGHTS_PATH_LINK_TARGET,
    RIGHTS_PATH_OPEN: () => RIGHTS_PATH_OPEN,
    RIGHTS_PATH_READLINK: () => RIGHTS_PATH_READLINK,
    RIGHTS_PATH_REMOVE_DIRECTORY: () => RIGHTS_PATH_REMOVE_DIRECTORY,
    RIGHTS_PATH_RENAME_SOURCE: () => RIGHTS_PATH_RENAME_SOURCE,
    RIGHTS_PATH_RENAME_TARGET: () => RIGHTS_PATH_RENAME_TARGET,
    RIGHTS_PATH_SYMLINK: () => RIGHTS_PATH_SYMLINK,
    RIGHTS_PATH_UNLINK_FILE: () => RIGHTS_PATH_UNLINK_FILE,
    RIGHTS_POLL_FD_READWRITE: () => RIGHTS_POLL_FD_READWRITE,
    RIGHTS_SOCK_SHUTDOWN: () => RIGHTS_SOCK_SHUTDOWN,
    ROFLAGS_RECV_DATA_TRUNCATED: () => ROFLAGS_RECV_DATA_TRUNCATED,
    SDFLAGS_RD: () => SDFLAGS_RD,
    SDFLAGS_WR: () => SDFLAGS_WR,
    SIGNAL_ABRT: () => SIGNAL_ABRT,
    SIGNAL_ALRM: () => SIGNAL_ALRM,
    SIGNAL_BUS: () => SIGNAL_BUS,
    SIGNAL_CHLD: () => SIGNAL_CHLD,
    SIGNAL_CONT: () => SIGNAL_CONT,
    SIGNAL_FPE: () => SIGNAL_FPE,
    SIGNAL_HUP: () => SIGNAL_HUP,
    SIGNAL_ILL: () => SIGNAL_ILL,
    SIGNAL_INT: () => SIGNAL_INT,
    SIGNAL_KILL: () => SIGNAL_KILL,
    SIGNAL_NONE: () => SIGNAL_NONE,
    SIGNAL_PIPE: () => SIGNAL_PIPE,
    SIGNAL_POLL: () => SIGNAL_POLL,
    SIGNAL_PROF: () => SIGNAL_PROF,
    SIGNAL_PWR: () => SIGNAL_PWR,
    SIGNAL_QUIT: () => SIGNAL_QUIT,
    SIGNAL_SEGV: () => SIGNAL_SEGV,
    SIGNAL_STOP: () => SIGNAL_STOP,
    SIGNAL_SYS: () => SIGNAL_SYS,
    SIGNAL_TERM: () => SIGNAL_TERM,
    SIGNAL_TRAP: () => SIGNAL_TRAP,
    SIGNAL_TSTP: () => SIGNAL_TSTP,
    SIGNAL_TTIN: () => SIGNAL_TTIN,
    SIGNAL_TTOU: () => SIGNAL_TTOU,
    SIGNAL_URG: () => SIGNAL_URG,
    SIGNAL_USR1: () => SIGNAL_USR1,
    SIGNAL_USR2: () => SIGNAL_USR2,
    SIGNAL_VTALRM: () => SIGNAL_VTALRM,
    SIGNAL_WINCH: () => SIGNAL_WINCH,
    SIGNAL_XCPU: () => SIGNAL_XCPU,
    SIGNAL_XFSZ: () => SIGNAL_XFSZ,
    SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME: () => SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME,
    Subscription: () => Subscription,
    WHENCE_CUR: () => WHENCE_CUR,
    WHENCE_END: () => WHENCE_END,
    WHENCE_SET: () => WHENCE_SET
  });
  var FD_STDIN = 0;
  var FD_STDOUT = 1;
  var FD_STDERR = 2;
  var CLOCKID_REALTIME = 0;
  var CLOCKID_MONOTONIC = 1;
  var CLOCKID_PROCESS_CPUTIME_ID = 2;
  var CLOCKID_THREAD_CPUTIME_ID = 3;
  var ERRNO_SUCCESS = 0;
  var ERRNO_2BIG = 1;
  var ERRNO_ACCES = 2;
  var ERRNO_ADDRINUSE = 3;
  var ERRNO_ADDRNOTAVAIL = 4;
  var ERRNO_AFNOSUPPORT = 5;
  var ERRNO_AGAIN = 6;
  var ERRNO_ALREADY = 7;
  var ERRNO_BADF = 8;
  var ERRNO_BADMSG = 9;
  var ERRNO_BUSY = 10;
  var ERRNO_CANCELED = 11;
  var ERRNO_CHILD = 12;
  var ERRNO_CONNABORTED = 13;
  var ERRNO_CONNREFUSED = 14;
  var ERRNO_CONNRESET = 15;
  var ERRNO_DEADLK = 16;
  var ERRNO_DESTADDRREQ = 17;
  var ERRNO_DOM = 18;
  var ERRNO_DQUOT = 19;
  var ERRNO_EXIST = 20;
  var ERRNO_FAULT = 21;
  var ERRNO_FBIG = 22;
  var ERRNO_HOSTUNREACH = 23;
  var ERRNO_IDRM = 24;
  var ERRNO_ILSEQ = 25;
  var ERRNO_INPROGRESS = 26;
  var ERRNO_INTR = 27;
  var ERRNO_INVAL = 28;
  var ERRNO_IO = 29;
  var ERRNO_ISCONN = 30;
  var ERRNO_ISDIR = 31;
  var ERRNO_LOOP = 32;
  var ERRNO_MFILE = 33;
  var ERRNO_MLINK = 34;
  var ERRNO_MSGSIZE = 35;
  var ERRNO_MULTIHOP = 36;
  var ERRNO_NAMETOOLONG = 37;
  var ERRNO_NETDOWN = 38;
  var ERRNO_NETRESET = 39;
  var ERRNO_NETUNREACH = 40;
  var ERRNO_NFILE = 41;
  var ERRNO_NOBUFS = 42;
  var ERRNO_NODEV = 43;
  var ERRNO_NOENT = 44;
  var ERRNO_NOEXEC = 45;
  var ERRNO_NOLCK = 46;
  var ERRNO_NOLINK = 47;
  var ERRNO_NOMEM = 48;
  var ERRNO_NOMSG = 49;
  var ERRNO_NOPROTOOPT = 50;
  var ERRNO_NOSPC = 51;
  var ERRNO_NOSYS = 52;
  var ERRNO_NOTCONN = 53;
  var ERRNO_NOTDIR = 54;
  var ERRNO_NOTEMPTY = 55;
  var ERRNO_NOTRECOVERABLE = 56;
  var ERRNO_NOTSOCK = 57;
  var ERRNO_NOTSUP = 58;
  var ERRNO_NOTTY = 59;
  var ERRNO_NXIO = 60;
  var ERRNO_OVERFLOW = 61;
  var ERRNO_OWNERDEAD = 62;
  var ERRNO_PERM = 63;
  var ERRNO_PIPE = 64;
  var ERRNO_PROTO = 65;
  var ERRNO_PROTONOSUPPORT = 66;
  var ERRNO_PROTOTYPE = 67;
  var ERRNO_RANGE = 68;
  var ERRNO_ROFS = 69;
  var ERRNO_SPIPE = 70;
  var ERRNO_SRCH = 71;
  var ERRNO_STALE = 72;
  var ERRNO_TIMEDOUT = 73;
  var ERRNO_TXTBSY = 74;
  var ERRNO_XDEV = 75;
  var ERRNO_NOTCAPABLE = 76;
  var RIGHTS_FD_DATASYNC = 1 << 0;
  var RIGHTS_FD_READ = 1 << 1;
  var RIGHTS_FD_SEEK = 1 << 2;
  var RIGHTS_FD_FDSTAT_SET_FLAGS = 1 << 3;
  var RIGHTS_FD_SYNC = 1 << 4;
  var RIGHTS_FD_TELL = 1 << 5;
  var RIGHTS_FD_WRITE = 1 << 6;
  var RIGHTS_FD_ADVISE = 1 << 7;
  var RIGHTS_FD_ALLOCATE = 1 << 8;
  var RIGHTS_PATH_CREATE_DIRECTORY = 1 << 9;
  var RIGHTS_PATH_CREATE_FILE = 1 << 10;
  var RIGHTS_PATH_LINK_SOURCE = 1 << 11;
  var RIGHTS_PATH_LINK_TARGET = 1 << 12;
  var RIGHTS_PATH_OPEN = 1 << 13;
  var RIGHTS_FD_READDIR = 1 << 14;
  var RIGHTS_PATH_READLINK = 1 << 15;
  var RIGHTS_PATH_RENAME_SOURCE = 1 << 16;
  var RIGHTS_PATH_RENAME_TARGET = 1 << 17;
  var RIGHTS_PATH_FILESTAT_GET = 1 << 18;
  var RIGHTS_PATH_FILESTAT_SET_SIZE = 1 << 19;
  var RIGHTS_PATH_FILESTAT_SET_TIMES = 1 << 20;
  var RIGHTS_FD_FILESTAT_GET = 1 << 21;
  var RIGHTS_FD_FILESTAT_SET_SIZE = 1 << 22;
  var RIGHTS_FD_FILESTAT_SET_TIMES = 1 << 23;
  var RIGHTS_PATH_SYMLINK = 1 << 24;
  var RIGHTS_PATH_REMOVE_DIRECTORY = 1 << 25;
  var RIGHTS_PATH_UNLINK_FILE = 1 << 26;
  var RIGHTS_POLL_FD_READWRITE = 1 << 27;
  var RIGHTS_SOCK_SHUTDOWN = 1 << 28;
  var Iovec = class _Iovec {
    static read_bytes(view, ptr) {
      const iovec = new _Iovec();
      iovec.buf = view.getUint32(ptr, true);
      iovec.buf_len = view.getUint32(ptr + 4, true);
      return iovec;
    }
    static read_bytes_array(view, ptr, len) {
      const iovecs = [];
      for (let i2 = 0; i2 < len; i2++) {
        iovecs.push(_Iovec.read_bytes(view, ptr + 8 * i2));
      }
      return iovecs;
    }
  };
  var Ciovec = class _Ciovec {
    static read_bytes(view, ptr) {
      const iovec = new _Ciovec();
      iovec.buf = view.getUint32(ptr, true);
      iovec.buf_len = view.getUint32(ptr + 4, true);
      return iovec;
    }
    static read_bytes_array(view, ptr, len) {
      const iovecs = [];
      for (let i2 = 0; i2 < len; i2++) {
        iovecs.push(_Ciovec.read_bytes(view, ptr + 8 * i2));
      }
      return iovecs;
    }
  };
  var WHENCE_SET = 0;
  var WHENCE_CUR = 1;
  var WHENCE_END = 2;
  var FILETYPE_UNKNOWN = 0;
  var FILETYPE_BLOCK_DEVICE = 1;
  var FILETYPE_CHARACTER_DEVICE = 2;
  var FILETYPE_DIRECTORY = 3;
  var FILETYPE_REGULAR_FILE = 4;
  var FILETYPE_SOCKET_DGRAM = 5;
  var FILETYPE_SOCKET_STREAM = 6;
  var FILETYPE_SYMBOLIC_LINK = 7;
  var Dirent = class {
    head_length() {
      return 24;
    }
    name_length() {
      return this.dir_name.byteLength;
    }
    write_head_bytes(view, ptr) {
      view.setBigUint64(ptr, this.d_next, true);
      view.setBigUint64(ptr + 8, this.d_ino, true);
      view.setUint32(ptr + 16, this.dir_name.length, true);
      view.setUint8(ptr + 20, this.d_type);
    }
    write_name_bytes(view8, ptr, buf_len) {
      view8.set(this.dir_name.slice(0, Math.min(this.dir_name.byteLength, buf_len)), ptr);
    }
    constructor(next_cookie, d_ino, name, type) {
      const encoded_name = new TextEncoder().encode(name);
      this.d_next = next_cookie;
      this.d_ino = d_ino;
      this.d_namlen = encoded_name.byteLength;
      this.d_type = type;
      this.dir_name = encoded_name;
    }
  };
  var ADVICE_NORMAL = 0;
  var ADVICE_SEQUENTIAL = 1;
  var ADVICE_RANDOM = 2;
  var ADVICE_WILLNEED = 3;
  var ADVICE_DONTNEED = 4;
  var ADVICE_NOREUSE = 5;
  var FDFLAGS_APPEND = 1 << 0;
  var FDFLAGS_DSYNC = 1 << 1;
  var FDFLAGS_NONBLOCK = 1 << 2;
  var FDFLAGS_RSYNC = 1 << 3;
  var FDFLAGS_SYNC = 1 << 4;
  var Fdstat = class {
    write_bytes(view, ptr) {
      view.setUint8(ptr, this.fs_filetype);
      view.setUint16(ptr + 2, this.fs_flags, true);
      view.setBigUint64(ptr + 8, this.fs_rights_base, true);
      view.setBigUint64(ptr + 16, this.fs_rights_inherited, true);
    }
    constructor(filetype, flags) {
      this.fs_rights_base = 0n;
      this.fs_rights_inherited = 0n;
      this.fs_filetype = filetype;
      this.fs_flags = flags;
    }
  };
  var FSTFLAGS_ATIM = 1 << 0;
  var FSTFLAGS_ATIM_NOW = 1 << 1;
  var FSTFLAGS_MTIM = 1 << 2;
  var FSTFLAGS_MTIM_NOW = 1 << 3;
  var OFLAGS_CREAT = 1 << 0;
  var OFLAGS_DIRECTORY = 1 << 1;
  var OFLAGS_EXCL = 1 << 2;
  var OFLAGS_TRUNC = 1 << 3;
  var Filestat = class {
    write_bytes(view, ptr) {
      view.setBigUint64(ptr, this.dev, true);
      view.setBigUint64(ptr + 8, this.ino, true);
      view.setUint8(ptr + 16, this.filetype);
      view.setBigUint64(ptr + 24, this.nlink, true);
      view.setBigUint64(ptr + 32, this.size, true);
      view.setBigUint64(ptr + 38, this.atim, true);
      view.setBigUint64(ptr + 46, this.mtim, true);
      view.setBigUint64(ptr + 52, this.ctim, true);
    }
    constructor(ino, filetype, size) {
      this.dev = 0n;
      this.nlink = 0n;
      this.atim = 0n;
      this.mtim = 0n;
      this.ctim = 0n;
      this.ino = ino;
      this.filetype = filetype;
      this.size = size;
    }
  };
  var EVENTTYPE_CLOCK = 0;
  var EVENTTYPE_FD_READ = 1;
  var EVENTTYPE_FD_WRITE = 2;
  var EVENTRWFLAGS_FD_READWRITE_HANGUP = 1 << 0;
  var SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME = 1 << 0;
  var Subscription = class _Subscription {
    static read_bytes(view, ptr) {
      return new _Subscription(view.getBigUint64(ptr, true), view.getUint8(ptr + 8), view.getUint32(ptr + 16, true), view.getBigUint64(ptr + 24, true), view.getUint16(ptr + 36, true));
    }
    constructor(userdata, eventtype, clockid, timeout, flags) {
      this.userdata = userdata;
      this.eventtype = eventtype;
      this.clockid = clockid;
      this.timeout = timeout;
      this.flags = flags;
    }
  };
  var Event = class {
    write_bytes(view, ptr) {
      view.setBigUint64(ptr, this.userdata, true);
      view.setUint16(ptr + 8, this.error, true);
      view.setUint8(ptr + 10, this.eventtype);
    }
    constructor(userdata, error, eventtype) {
      this.userdata = userdata;
      this.error = error;
      this.eventtype = eventtype;
    }
  };
  var SIGNAL_NONE = 0;
  var SIGNAL_HUP = 1;
  var SIGNAL_INT = 2;
  var SIGNAL_QUIT = 3;
  var SIGNAL_ILL = 4;
  var SIGNAL_TRAP = 5;
  var SIGNAL_ABRT = 6;
  var SIGNAL_BUS = 7;
  var SIGNAL_FPE = 8;
  var SIGNAL_KILL = 9;
  var SIGNAL_USR1 = 10;
  var SIGNAL_SEGV = 11;
  var SIGNAL_USR2 = 12;
  var SIGNAL_PIPE = 13;
  var SIGNAL_ALRM = 14;
  var SIGNAL_TERM = 15;
  var SIGNAL_CHLD = 16;
  var SIGNAL_CONT = 17;
  var SIGNAL_STOP = 18;
  var SIGNAL_TSTP = 19;
  var SIGNAL_TTIN = 20;
  var SIGNAL_TTOU = 21;
  var SIGNAL_URG = 22;
  var SIGNAL_XCPU = 23;
  var SIGNAL_XFSZ = 24;
  var SIGNAL_VTALRM = 25;
  var SIGNAL_PROF = 26;
  var SIGNAL_WINCH = 27;
  var SIGNAL_POLL = 28;
  var SIGNAL_PWR = 29;
  var SIGNAL_SYS = 30;
  var RIFLAGS_RECV_PEEK = 1 << 0;
  var RIFLAGS_RECV_WAITALL = 1 << 1;
  var ROFLAGS_RECV_DATA_TRUNCATED = 1 << 0;
  var SDFLAGS_RD = 1 << 0;
  var SDFLAGS_WR = 1 << 1;
  var PREOPENTYPE_DIR = 0;
  var PrestatDir = class {
    write_bytes(view, ptr) {
      view.setUint32(ptr, this.pr_name.byteLength, true);
    }
    constructor(name) {
      this.pr_name = new TextEncoder().encode(name);
    }
  };
  var Prestat = class _Prestat {
    static dir(name) {
      const prestat = new _Prestat();
      prestat.tag = PREOPENTYPE_DIR;
      prestat.inner = new PrestatDir(name);
      return prestat;
    }
    write_bytes(view, ptr) {
      view.setUint32(ptr, this.tag, true);
      this.inner.write_bytes(view, ptr + 4);
    }
  };

  // node_modules/@bjorn3/browser_wasi_shim/dist/debug.js
  var Debug = class Debug2 {
    enable(enabled) {
      this.log = createLogger(enabled === void 0 ? true : enabled, this.prefix);
    }
    get enabled() {
      return this.isEnabled;
    }
    constructor(isEnabled) {
      this.isEnabled = isEnabled;
      this.prefix = "wasi:";
      this.enable(isEnabled);
    }
  };
  function createLogger(enabled, prefix) {
    if (enabled) {
      const a = console.log.bind(console, "%c%s", "color: #265BA0", prefix);
      return a;
    } else {
      return () => {
      };
    }
  }
  var debug = new Debug(false);

  // node_modules/@bjorn3/browser_wasi_shim/dist/wasi.js
  var WASIProcExit = class extends Error {
    constructor(code) {
      super("exit with exit code " + code);
      this.code = code;
    }
  };
  var WASI = class WASI2 {
    start(instance) {
      this.inst = instance;
      try {
        instance.exports._start();
        return 0;
      } catch (e) {
        if (e instanceof WASIProcExit) {
          return e.code;
        } else {
          throw e;
        }
      }
    }
    initialize(instance) {
      this.inst = instance;
      if (instance.exports._initialize) {
        instance.exports._initialize();
      }
    }
    constructor(args, env, fds, options = {}) {
      this.args = [];
      this.env = [];
      this.fds = [];
      debug.enable(options.debug);
      this.args = args;
      this.env = env;
      this.fds = fds;
      const self = this;
      this.wasiImport = { args_sizes_get(argc, argv_buf_size) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        buffer.setUint32(argc, self.args.length, true);
        let buf_size = 0;
        for (const arg of self.args) {
          buf_size += arg.length + 1;
        }
        buffer.setUint32(argv_buf_size, buf_size, true);
        debug.log(buffer.getUint32(argc, true), buffer.getUint32(argv_buf_size, true));
        return 0;
      }, args_get(argv, argv_buf) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        const orig_argv_buf = argv_buf;
        for (let i2 = 0; i2 < self.args.length; i2++) {
          buffer.setUint32(argv, argv_buf, true);
          argv += 4;
          const arg = new TextEncoder().encode(self.args[i2]);
          buffer8.set(arg, argv_buf);
          buffer.setUint8(argv_buf + arg.length, 0);
          argv_buf += arg.length + 1;
        }
        if (debug.enabled) {
          debug.log(new TextDecoder("utf-8").decode(buffer8.slice(orig_argv_buf, argv_buf)));
        }
        return 0;
      }, environ_sizes_get(environ_count, environ_size) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        buffer.setUint32(environ_count, self.env.length, true);
        let buf_size = 0;
        for (const environ of self.env) {
          buf_size += new TextEncoder().encode(environ).length + 1;
        }
        buffer.setUint32(environ_size, buf_size, true);
        debug.log(buffer.getUint32(environ_count, true), buffer.getUint32(environ_size, true));
        return 0;
      }, environ_get(environ, environ_buf) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        const orig_environ_buf = environ_buf;
        for (let i2 = 0; i2 < self.env.length; i2++) {
          buffer.setUint32(environ, environ_buf, true);
          environ += 4;
          const e = new TextEncoder().encode(self.env[i2]);
          buffer8.set(e, environ_buf);
          buffer.setUint8(environ_buf + e.length, 0);
          environ_buf += e.length + 1;
        }
        if (debug.enabled) {
          debug.log(new TextDecoder("utf-8").decode(buffer8.slice(orig_environ_buf, environ_buf)));
        }
        return 0;
      }, clock_res_get(id, res_ptr) {
        let resolutionValue;
        switch (id) {
          case CLOCKID_MONOTONIC: {
            resolutionValue = 5000n;
            break;
          }
          case CLOCKID_REALTIME: {
            resolutionValue = 1000000n;
            break;
          }
          default:
            return ERRNO_NOSYS;
        }
        const view = new DataView(self.inst.exports.memory.buffer);
        view.setBigUint64(res_ptr, resolutionValue, true);
        return ERRNO_SUCCESS;
      }, clock_time_get(id, precision, time) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        if (id === CLOCKID_REALTIME) {
          buffer.setBigUint64(time, BigInt((/* @__PURE__ */ new Date()).getTime()) * 1000000n, true);
        } else if (id == CLOCKID_MONOTONIC) {
          let monotonic_time;
          try {
            monotonic_time = BigInt(Math.round(performance.now() * 1e6));
          } catch (e) {
            monotonic_time = 0n;
          }
          buffer.setBigUint64(time, monotonic_time, true);
        } else {
          buffer.setBigUint64(time, 0n, true);
        }
        return 0;
      }, fd_advise(fd2, offset, len, advice) {
        if (self.fds[fd2] != void 0) {
          return ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, fd_allocate(fd2, offset, len) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_allocate(offset, len);
        } else {
          return ERRNO_BADF;
        }
      }, fd_close(fd2) {
        if (self.fds[fd2] != void 0) {
          const ret = self.fds[fd2].fd_close();
          self.fds[fd2] = void 0;
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_datasync(fd2) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_sync();
        } else {
          return ERRNO_BADF;
        }
      }, fd_fdstat_get(fd2, fdstat_ptr) {
        if (self.fds[fd2] != void 0) {
          const { ret, fdstat } = self.fds[fd2].fd_fdstat_get();
          if (fdstat != null) {
            fdstat.write_bytes(new DataView(self.inst.exports.memory.buffer), fdstat_ptr);
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_fdstat_set_flags(fd2, flags) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_fdstat_set_flags(flags);
        } else {
          return ERRNO_BADF;
        }
      }, fd_fdstat_set_rights(fd2, fs_rights_base, fs_rights_inheriting) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_fdstat_set_rights(fs_rights_base, fs_rights_inheriting);
        } else {
          return ERRNO_BADF;
        }
      }, fd_filestat_get(fd2, filestat_ptr) {
        if (self.fds[fd2] != void 0) {
          const { ret, filestat } = self.fds[fd2].fd_filestat_get();
          if (filestat != null) {
            filestat.write_bytes(new DataView(self.inst.exports.memory.buffer), filestat_ptr);
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_filestat_set_size(fd2, size) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_filestat_set_size(size);
        } else {
          return ERRNO_BADF;
        }
      }, fd_filestat_set_times(fd2, atim, mtim, fst_flags) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_filestat_set_times(atim, mtim, fst_flags);
        } else {
          return ERRNO_BADF;
        }
      }, fd_pread(fd2, iovs_ptr, iovs_len, offset, nread_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const iovecs = Iovec.read_bytes_array(buffer, iovs_ptr, iovs_len);
          let nread = 0;
          for (const iovec of iovecs) {
            const { ret, data } = self.fds[fd2].fd_pread(iovec.buf_len, offset);
            if (ret != ERRNO_SUCCESS) {
              buffer.setUint32(nread_ptr, nread, true);
              return ret;
            }
            buffer8.set(data, iovec.buf);
            nread += data.length;
            offset += BigInt(data.length);
            if (data.length != iovec.buf_len) {
              break;
            }
          }
          buffer.setUint32(nread_ptr, nread, true);
          return ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, fd_prestat_get(fd2, buf_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const { ret, prestat } = self.fds[fd2].fd_prestat_get();
          if (prestat != null) {
            prestat.write_bytes(buffer, buf_ptr);
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_prestat_dir_name(fd2, path_ptr, path_len) {
        if (self.fds[fd2] != void 0) {
          const { ret, prestat } = self.fds[fd2].fd_prestat_get();
          if (prestat == null) {
            return ret;
          }
          const prestat_dir_name = prestat.inner.pr_name;
          const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
          buffer8.set(prestat_dir_name.slice(0, path_len), path_ptr);
          return prestat_dir_name.byteLength > path_len ? ERRNO_NAMETOOLONG : ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, fd_pwrite(fd2, iovs_ptr, iovs_len, offset, nwritten_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const iovecs = Ciovec.read_bytes_array(buffer, iovs_ptr, iovs_len);
          let nwritten = 0;
          for (const iovec of iovecs) {
            const data = buffer8.slice(iovec.buf, iovec.buf + iovec.buf_len);
            const { ret, nwritten: nwritten_part } = self.fds[fd2].fd_pwrite(data, offset);
            if (ret != ERRNO_SUCCESS) {
              buffer.setUint32(nwritten_ptr, nwritten, true);
              return ret;
            }
            nwritten += nwritten_part;
            offset += BigInt(nwritten_part);
            if (nwritten_part != data.byteLength) {
              break;
            }
          }
          buffer.setUint32(nwritten_ptr, nwritten, true);
          return ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, fd_read(fd2, iovs_ptr, iovs_len, nread_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const iovecs = Iovec.read_bytes_array(buffer, iovs_ptr, iovs_len);
          let nread = 0;
          for (const iovec of iovecs) {
            const { ret, data } = self.fds[fd2].fd_read(iovec.buf_len);
            if (ret != ERRNO_SUCCESS) {
              buffer.setUint32(nread_ptr, nread, true);
              return ret;
            }
            buffer8.set(data, iovec.buf);
            nread += data.length;
            if (data.length != iovec.buf_len) {
              break;
            }
          }
          buffer.setUint32(nread_ptr, nread, true);
          return ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, fd_readdir(fd2, buf, buf_len, cookie, bufused_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          let bufused = 0;
          while (true) {
            const { ret, dirent } = self.fds[fd2].fd_readdir_single(cookie);
            if (ret != 0) {
              buffer.setUint32(bufused_ptr, bufused, true);
              return ret;
            }
            if (dirent == null) {
              break;
            }
            if (buf_len - bufused < dirent.head_length()) {
              bufused = buf_len;
              break;
            }
            const head_bytes = new ArrayBuffer(dirent.head_length());
            dirent.write_head_bytes(new DataView(head_bytes), 0);
            buffer8.set(new Uint8Array(head_bytes).slice(0, Math.min(head_bytes.byteLength, buf_len - bufused)), buf);
            buf += dirent.head_length();
            bufused += dirent.head_length();
            if (buf_len - bufused < dirent.name_length()) {
              bufused = buf_len;
              break;
            }
            dirent.write_name_bytes(buffer8, buf, buf_len - bufused);
            buf += dirent.name_length();
            bufused += dirent.name_length();
            cookie = dirent.d_next;
          }
          buffer.setUint32(bufused_ptr, bufused, true);
          return 0;
        } else {
          return ERRNO_BADF;
        }
      }, fd_renumber(fd2, to) {
        if (self.fds[fd2] != void 0 && self.fds[to] != void 0) {
          const ret = self.fds[to].fd_close();
          if (ret != 0) {
            return ret;
          }
          self.fds[to] = self.fds[fd2];
          self.fds[fd2] = void 0;
          return 0;
        } else {
          return ERRNO_BADF;
        }
      }, fd_seek(fd2, offset, whence, offset_out_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const { ret, offset: offset_out } = self.fds[fd2].fd_seek(offset, whence);
          buffer.setBigInt64(offset_out_ptr, offset_out, true);
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_sync(fd2) {
        if (self.fds[fd2] != void 0) {
          return self.fds[fd2].fd_sync();
        } else {
          return ERRNO_BADF;
        }
      }, fd_tell(fd2, offset_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const { ret, offset } = self.fds[fd2].fd_tell();
          buffer.setBigUint64(offset_ptr, offset, true);
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, fd_write(fd2, iovs_ptr, iovs_len, nwritten_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const iovecs = Ciovec.read_bytes_array(buffer, iovs_ptr, iovs_len);
          let nwritten = 0;
          for (const iovec of iovecs) {
            const data = buffer8.slice(iovec.buf, iovec.buf + iovec.buf_len);
            const { ret, nwritten: nwritten_part } = self.fds[fd2].fd_write(data);
            if (ret != ERRNO_SUCCESS) {
              buffer.setUint32(nwritten_ptr, nwritten, true);
              return ret;
            }
            nwritten += nwritten_part;
            if (nwritten_part != data.byteLength) {
              break;
            }
          }
          buffer.setUint32(nwritten_ptr, nwritten, true);
          return ERRNO_SUCCESS;
        } else {
          return ERRNO_BADF;
        }
      }, path_create_directory(fd2, path_ptr, path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          return self.fds[fd2].path_create_directory(path);
        } else {
          return ERRNO_BADF;
        }
      }, path_filestat_get(fd2, flags, path_ptr, path_len, filestat_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          const { ret, filestat } = self.fds[fd2].path_filestat_get(flags, path);
          if (filestat != null) {
            filestat.write_bytes(buffer, filestat_ptr);
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, path_filestat_set_times(fd2, flags, path_ptr, path_len, atim, mtim, fst_flags) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          return self.fds[fd2].path_filestat_set_times(flags, path, atim, mtim, fst_flags);
        } else {
          return ERRNO_BADF;
        }
      }, path_link(old_fd, old_flags, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[old_fd] != void 0 && self.fds[new_fd] != void 0) {
          const old_path = new TextDecoder("utf-8").decode(buffer8.slice(old_path_ptr, old_path_ptr + old_path_len));
          const new_path = new TextDecoder("utf-8").decode(buffer8.slice(new_path_ptr, new_path_ptr + new_path_len));
          const { ret, inode_obj } = self.fds[old_fd].path_lookup(old_path, old_flags);
          if (inode_obj == null) {
            return ret;
          }
          return self.fds[new_fd].path_link(new_path, inode_obj, false);
        } else {
          return ERRNO_BADF;
        }
      }, path_open(fd2, dirflags, path_ptr, path_len, oflags, fs_rights_base, fs_rights_inheriting, fd_flags, opened_fd_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          debug.log(path);
          const { ret, fd_obj } = self.fds[fd2].path_open(dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fd_flags);
          if (ret != 0) {
            return ret;
          }
          self.fds.push(fd_obj);
          const opened_fd = self.fds.length - 1;
          buffer.setUint32(opened_fd_ptr, opened_fd, true);
          return 0;
        } else {
          return ERRNO_BADF;
        }
      }, path_readlink(fd2, path_ptr, path_len, buf_ptr, buf_len, nread_ptr) {
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          debug.log(path);
          const { ret, data } = self.fds[fd2].path_readlink(path);
          if (data != null) {
            const data_buf = new TextEncoder().encode(data);
            if (data_buf.length > buf_len) {
              buffer.setUint32(nread_ptr, 0, true);
              return ERRNO_BADF;
            }
            buffer8.set(data_buf, buf_ptr);
            buffer.setUint32(nread_ptr, data_buf.length, true);
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, path_remove_directory(fd2, path_ptr, path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          return self.fds[fd2].path_remove_directory(path);
        } else {
          return ERRNO_BADF;
        }
      }, path_rename(fd2, old_path_ptr, old_path_len, new_fd, new_path_ptr, new_path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0 && self.fds[new_fd] != void 0) {
          const old_path = new TextDecoder("utf-8").decode(buffer8.slice(old_path_ptr, old_path_ptr + old_path_len));
          const new_path = new TextDecoder("utf-8").decode(buffer8.slice(new_path_ptr, new_path_ptr + new_path_len));
          let { ret, inode_obj } = self.fds[fd2].path_unlink(old_path);
          if (inode_obj == null) {
            return ret;
          }
          ret = self.fds[new_fd].path_link(new_path, inode_obj, true);
          if (ret != ERRNO_SUCCESS) {
            if (self.fds[fd2].path_link(old_path, inode_obj, true) != ERRNO_SUCCESS) {
              throw "path_link should always return success when relinking an inode back to the original place";
            }
          }
          return ret;
        } else {
          return ERRNO_BADF;
        }
      }, path_symlink(old_path_ptr, old_path_len, fd2, new_path_ptr, new_path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const old_path = new TextDecoder("utf-8").decode(buffer8.slice(old_path_ptr, old_path_ptr + old_path_len));
          const new_path = new TextDecoder("utf-8").decode(buffer8.slice(new_path_ptr, new_path_ptr + new_path_len));
          return ERRNO_NOTSUP;
        } else {
          return ERRNO_BADF;
        }
      }, path_unlink_file(fd2, path_ptr, path_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer);
        if (self.fds[fd2] != void 0) {
          const path = new TextDecoder("utf-8").decode(buffer8.slice(path_ptr, path_ptr + path_len));
          return self.fds[fd2].path_unlink_file(path);
        } else {
          return ERRNO_BADF;
        }
      }, poll_oneoff(in_ptr, out_ptr, nsubscriptions) {
        if (nsubscriptions === 0) {
          return ERRNO_INVAL;
        }
        if (nsubscriptions > 1) {
          debug.log("poll_oneoff: only a single subscription is supported");
          return ERRNO_NOTSUP;
        }
        const buffer = new DataView(self.inst.exports.memory.buffer);
        const s = Subscription.read_bytes(buffer, in_ptr);
        const eventtype = s.eventtype;
        const clockid = s.clockid;
        const timeout = s.timeout;
        if (eventtype !== EVENTTYPE_CLOCK) {
          debug.log("poll_oneoff: only clock subscriptions are supported");
          return ERRNO_NOTSUP;
        }
        let getNow = void 0;
        if (clockid === CLOCKID_MONOTONIC) {
          getNow = () => BigInt(Math.round(performance.now() * 1e6));
        } else if (clockid === CLOCKID_REALTIME) {
          getNow = () => BigInt((/* @__PURE__ */ new Date()).getTime()) * 1000000n;
        } else {
          return ERRNO_INVAL;
        }
        const endTime = (s.flags & SUBCLOCKFLAGS_SUBSCRIPTION_CLOCK_ABSTIME) !== 0 ? timeout : getNow() + timeout;
        while (endTime > getNow()) {
        }
        const event = new Event(s.userdata, ERRNO_SUCCESS, eventtype);
        event.write_bytes(buffer, out_ptr);
        return ERRNO_SUCCESS;
      }, proc_exit(exit_code) {
        throw new WASIProcExit(exit_code);
      }, proc_raise(sig) {
        throw "raised signal " + sig;
      }, sched_yield() {
      }, random_get(buf, buf_len) {
        const buffer8 = new Uint8Array(self.inst.exports.memory.buffer).subarray(buf, buf + buf_len);
        if ("crypto" in globalThis && (typeof SharedArrayBuffer === "undefined" || !(self.inst.exports.memory.buffer instanceof SharedArrayBuffer))) {
          for (let i2 = 0; i2 < buf_len; i2 += 65536) {
            crypto.getRandomValues(buffer8.subarray(i2, i2 + 65536));
          }
        } else {
          for (let i2 = 0; i2 < buf_len; i2++) {
            buffer8[i2] = Math.random() * 256 | 0;
          }
        }
      }, sock_recv(fd2, ri_data, ri_flags) {
        throw "sockets not supported";
      }, sock_send(fd2, si_data, si_flags) {
        throw "sockets not supported";
      }, sock_shutdown(fd2, how) {
        throw "sockets not supported";
      }, sock_accept(fd2, flags) {
        throw "sockets not supported";
      } };
    }
  };

  // node_modules/@bjorn3/browser_wasi_shim/dist/fd.js
  var Fd = class {
    fd_allocate(offset, len) {
      return ERRNO_NOTSUP;
    }
    fd_close() {
      return 0;
    }
    fd_fdstat_get() {
      return { ret: ERRNO_NOTSUP, fdstat: null };
    }
    fd_fdstat_set_flags(flags) {
      return ERRNO_NOTSUP;
    }
    fd_fdstat_set_rights(fs_rights_base, fs_rights_inheriting) {
      return ERRNO_NOTSUP;
    }
    fd_filestat_get() {
      return { ret: ERRNO_NOTSUP, filestat: null };
    }
    fd_filestat_set_size(size) {
      return ERRNO_NOTSUP;
    }
    fd_filestat_set_times(atim, mtim, fst_flags) {
      return ERRNO_NOTSUP;
    }
    fd_pread(size, offset) {
      return { ret: ERRNO_NOTSUP, data: new Uint8Array() };
    }
    fd_prestat_get() {
      return { ret: ERRNO_NOTSUP, prestat: null };
    }
    fd_pwrite(data, offset) {
      return { ret: ERRNO_NOTSUP, nwritten: 0 };
    }
    fd_read(size) {
      return { ret: ERRNO_NOTSUP, data: new Uint8Array() };
    }
    fd_readdir_single(cookie) {
      return { ret: ERRNO_NOTSUP, dirent: null };
    }
    fd_seek(offset, whence) {
      return { ret: ERRNO_NOTSUP, offset: 0n };
    }
    fd_sync() {
      return 0;
    }
    fd_tell() {
      return { ret: ERRNO_NOTSUP, offset: 0n };
    }
    fd_write(data) {
      return { ret: ERRNO_NOTSUP, nwritten: 0 };
    }
    path_create_directory(path) {
      return ERRNO_NOTSUP;
    }
    path_filestat_get(flags, path) {
      return { ret: ERRNO_NOTSUP, filestat: null };
    }
    path_filestat_set_times(flags, path, atim, mtim, fst_flags) {
      return ERRNO_NOTSUP;
    }
    path_link(path, inode, allow_dir) {
      return ERRNO_NOTSUP;
    }
    path_unlink(path) {
      return { ret: ERRNO_NOTSUP, inode_obj: null };
    }
    path_lookup(path, dirflags) {
      return { ret: ERRNO_NOTSUP, inode_obj: null };
    }
    path_open(dirflags, path, oflags, fs_rights_base, fs_rights_inheriting, fd_flags) {
      return { ret: ERRNO_NOTDIR, fd_obj: null };
    }
    path_readlink(path) {
      return { ret: ERRNO_NOTSUP, data: null };
    }
    path_remove_directory(path) {
      return ERRNO_NOTSUP;
    }
    path_rename(old_path, new_fd, new_path) {
      return ERRNO_NOTSUP;
    }
    path_unlink_file(path) {
      return ERRNO_NOTSUP;
    }
  };
  var Inode = class _Inode {
    static issue_ino() {
      return _Inode.next_ino++;
    }
    static root_ino() {
      return 0n;
    }
    constructor() {
      this.ino = _Inode.issue_ino();
    }
  };
  Inode.next_ino = 1n;

  // node_modules/@bjorn3/browser_wasi_shim/dist/fs_mem.js
  var OpenFile = class extends Fd {
    fd_allocate(offset, len) {
      if (this.file.size > offset + len) {
      } else {
        const new_data = new Uint8Array(Number(offset + len));
        new_data.set(this.file.data, 0);
        this.file.data = new_data;
      }
      return ERRNO_SUCCESS;
    }
    fd_fdstat_get() {
      return { ret: 0, fdstat: new Fdstat(FILETYPE_REGULAR_FILE, 0) };
    }
    fd_filestat_set_size(size) {
      if (this.file.size > size) {
        this.file.data = new Uint8Array(this.file.data.buffer.slice(0, Number(size)));
      } else {
        const new_data = new Uint8Array(Number(size));
        new_data.set(this.file.data, 0);
        this.file.data = new_data;
      }
      return ERRNO_SUCCESS;
    }
    fd_read(size) {
      const slice = this.file.data.slice(Number(this.file_pos), Number(this.file_pos + BigInt(size)));
      this.file_pos += BigInt(slice.length);
      return { ret: 0, data: slice };
    }
    fd_pread(size, offset) {
      const slice = this.file.data.slice(Number(offset), Number(offset + BigInt(size)));
      return { ret: 0, data: slice };
    }
    fd_seek(offset, whence) {
      let calculated_offset;
      switch (whence) {
        case WHENCE_SET:
          calculated_offset = offset;
          break;
        case WHENCE_CUR:
          calculated_offset = this.file_pos + offset;
          break;
        case WHENCE_END:
          calculated_offset = BigInt(this.file.data.byteLength) + offset;
          break;
        default:
          return { ret: ERRNO_INVAL, offset: 0n };
      }
      if (calculated_offset < 0) {
        return { ret: ERRNO_INVAL, offset: 0n };
      }
      this.file_pos = calculated_offset;
      return { ret: 0, offset: this.file_pos };
    }
    fd_tell() {
      return { ret: 0, offset: this.file_pos };
    }
    fd_write(data) {
      if (this.file.readonly) return { ret: ERRNO_BADF, nwritten: 0 };
      if (this.file_pos + BigInt(data.byteLength) > this.file.size) {
        const old = this.file.data;
        this.file.data = new Uint8Array(Number(this.file_pos + BigInt(data.byteLength)));
        this.file.data.set(old);
      }
      this.file.data.set(data, Number(this.file_pos));
      this.file_pos += BigInt(data.byteLength);
      return { ret: 0, nwritten: data.byteLength };
    }
    fd_pwrite(data, offset) {
      if (this.file.readonly) return { ret: ERRNO_BADF, nwritten: 0 };
      if (offset + BigInt(data.byteLength) > this.file.size) {
        const old = this.file.data;
        this.file.data = new Uint8Array(Number(offset + BigInt(data.byteLength)));
        this.file.data.set(old);
      }
      this.file.data.set(data, Number(offset));
      return { ret: 0, nwritten: data.byteLength };
    }
    fd_filestat_get() {
      return { ret: 0, filestat: this.file.stat() };
    }
    constructor(file) {
      super();
      this.file_pos = 0n;
      this.file = file;
    }
  };
  var OpenDirectory = class extends Fd {
    fd_seek(offset, whence) {
      return { ret: ERRNO_BADF, offset: 0n };
    }
    fd_tell() {
      return { ret: ERRNO_BADF, offset: 0n };
    }
    fd_allocate(offset, len) {
      return ERRNO_BADF;
    }
    fd_fdstat_get() {
      return { ret: 0, fdstat: new Fdstat(FILETYPE_DIRECTORY, 0) };
    }
    fd_readdir_single(cookie) {
      if (debug.enabled) {
        debug.log("readdir_single", cookie);
        debug.log(cookie, this.dir.contents.keys());
      }
      if (cookie == 0n) {
        return { ret: ERRNO_SUCCESS, dirent: new Dirent(1n, this.dir.ino, ".", FILETYPE_DIRECTORY) };
      } else if (cookie == 1n) {
        return { ret: ERRNO_SUCCESS, dirent: new Dirent(2n, this.dir.parent_ino(), "..", FILETYPE_DIRECTORY) };
      }
      if (cookie >= BigInt(this.dir.contents.size) + 2n) {
        return { ret: 0, dirent: null };
      }
      const [name, entry] = Array.from(this.dir.contents.entries())[Number(cookie - 2n)];
      return { ret: 0, dirent: new Dirent(cookie + 1n, entry.ino, name, entry.stat().filetype) };
    }
    path_filestat_get(flags, path_str) {
      const { ret: path_err, path } = Path.from(path_str);
      if (path == null) {
        return { ret: path_err, filestat: null };
      }
      const { ret, entry } = this.dir.get_entry_for_path(path);
      if (entry == null) {
        return { ret, filestat: null };
      }
      return { ret: 0, filestat: entry.stat() };
    }
    path_lookup(path_str, dirflags) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return { ret: path_ret, inode_obj: null };
      }
      const { ret, entry } = this.dir.get_entry_for_path(path);
      if (entry == null) {
        return { ret, inode_obj: null };
      }
      return { ret: ERRNO_SUCCESS, inode_obj: entry };
    }
    path_open(dirflags, path_str, oflags, fs_rights_base, fs_rights_inheriting, fd_flags) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return { ret: path_ret, fd_obj: null };
      }
      let { ret, entry } = this.dir.get_entry_for_path(path);
      if (entry == null) {
        if (ret != ERRNO_NOENT) {
          return { ret, fd_obj: null };
        }
        if ((oflags & OFLAGS_CREAT) == OFLAGS_CREAT) {
          const { ret: ret2, entry: new_entry } = this.dir.create_entry_for_path(path_str, (oflags & OFLAGS_DIRECTORY) == OFLAGS_DIRECTORY);
          if (new_entry == null) {
            return { ret: ret2, fd_obj: null };
          }
          entry = new_entry;
        } else {
          return { ret: ERRNO_NOENT, fd_obj: null };
        }
      } else if ((oflags & OFLAGS_EXCL) == OFLAGS_EXCL) {
        return { ret: ERRNO_EXIST, fd_obj: null };
      }
      if ((oflags & OFLAGS_DIRECTORY) == OFLAGS_DIRECTORY && entry.stat().filetype !== FILETYPE_DIRECTORY) {
        return { ret: ERRNO_NOTDIR, fd_obj: null };
      }
      return entry.path_open(oflags, fs_rights_base, fd_flags);
    }
    path_create_directory(path) {
      return this.path_open(0, path, OFLAGS_CREAT | OFLAGS_DIRECTORY, 0n, 0n, 0).ret;
    }
    path_link(path_str, inode, allow_dir) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return path_ret;
      }
      if (path.is_dir) {
        return ERRNO_NOENT;
      }
      const { ret: parent_ret, parent_entry, filename, entry } = this.dir.get_parent_dir_and_entry_for_path(path, true);
      if (parent_entry == null || filename == null) {
        return parent_ret;
      }
      if (entry != null) {
        const source_is_dir = inode.stat().filetype == FILETYPE_DIRECTORY;
        const target_is_dir = entry.stat().filetype == FILETYPE_DIRECTORY;
        if (source_is_dir && target_is_dir) {
          if (allow_dir && entry instanceof Directory) {
            if (entry.contents.size == 0) {
            } else {
              return ERRNO_NOTEMPTY;
            }
          } else {
            return ERRNO_EXIST;
          }
        } else if (source_is_dir && !target_is_dir) {
          return ERRNO_NOTDIR;
        } else if (!source_is_dir && target_is_dir) {
          return ERRNO_ISDIR;
        } else if (inode.stat().filetype == FILETYPE_REGULAR_FILE && entry.stat().filetype == FILETYPE_REGULAR_FILE) {
        } else {
          return ERRNO_EXIST;
        }
      }
      if (!allow_dir && inode.stat().filetype == FILETYPE_DIRECTORY) {
        return ERRNO_PERM;
      }
      parent_entry.contents.set(filename, inode);
      return ERRNO_SUCCESS;
    }
    path_unlink(path_str) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return { ret: path_ret, inode_obj: null };
      }
      const { ret: parent_ret, parent_entry, filename, entry } = this.dir.get_parent_dir_and_entry_for_path(path, true);
      if (parent_entry == null || filename == null) {
        return { ret: parent_ret, inode_obj: null };
      }
      if (entry == null) {
        return { ret: ERRNO_NOENT, inode_obj: null };
      }
      parent_entry.contents.delete(filename);
      return { ret: ERRNO_SUCCESS, inode_obj: entry };
    }
    path_unlink_file(path_str) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return path_ret;
      }
      const { ret: parent_ret, parent_entry, filename, entry } = this.dir.get_parent_dir_and_entry_for_path(path, false);
      if (parent_entry == null || filename == null || entry == null) {
        return parent_ret;
      }
      if (entry.stat().filetype === FILETYPE_DIRECTORY) {
        return ERRNO_ISDIR;
      }
      parent_entry.contents.delete(filename);
      return ERRNO_SUCCESS;
    }
    path_remove_directory(path_str) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return path_ret;
      }
      const { ret: parent_ret, parent_entry, filename, entry } = this.dir.get_parent_dir_and_entry_for_path(path, false);
      if (parent_entry == null || filename == null || entry == null) {
        return parent_ret;
      }
      if (!(entry instanceof Directory) || entry.stat().filetype !== FILETYPE_DIRECTORY) {
        return ERRNO_NOTDIR;
      }
      if (entry.contents.size !== 0) {
        return ERRNO_NOTEMPTY;
      }
      if (!parent_entry.contents.delete(filename)) {
        return ERRNO_NOENT;
      }
      return ERRNO_SUCCESS;
    }
    fd_filestat_get() {
      return { ret: 0, filestat: this.dir.stat() };
    }
    fd_filestat_set_size(size) {
      return ERRNO_BADF;
    }
    fd_read(size) {
      return { ret: ERRNO_BADF, data: new Uint8Array() };
    }
    fd_pread(size, offset) {
      return { ret: ERRNO_BADF, data: new Uint8Array() };
    }
    fd_write(data) {
      return { ret: ERRNO_BADF, nwritten: 0 };
    }
    fd_pwrite(data, offset) {
      return { ret: ERRNO_BADF, nwritten: 0 };
    }
    constructor(dir) {
      super();
      this.dir = dir;
    }
  };
  var PreopenDirectory = class extends OpenDirectory {
    fd_prestat_get() {
      return { ret: 0, prestat: Prestat.dir(this.prestat_name) };
    }
    constructor(name, contents) {
      super(new Directory(contents));
      this.prestat_name = name;
    }
  };
  var File = class extends Inode {
    path_open(oflags, fs_rights_base, fd_flags) {
      if (this.readonly && (fs_rights_base & BigInt(RIGHTS_FD_WRITE)) == BigInt(RIGHTS_FD_WRITE)) {
        return { ret: ERRNO_PERM, fd_obj: null };
      }
      if ((oflags & OFLAGS_TRUNC) == OFLAGS_TRUNC) {
        if (this.readonly) return { ret: ERRNO_PERM, fd_obj: null };
        this.data = new Uint8Array([]);
      }
      const file = new OpenFile(this);
      if (fd_flags & FDFLAGS_APPEND) file.fd_seek(0n, WHENCE_END);
      return { ret: ERRNO_SUCCESS, fd_obj: file };
    }
    get size() {
      return BigInt(this.data.byteLength);
    }
    stat() {
      return new Filestat(this.ino, FILETYPE_REGULAR_FILE, this.size);
    }
    constructor(data, options) {
      super();
      this.data = new Uint8Array(data);
      this.readonly = !!options?.readonly;
    }
  };
  var Path = class Path2 {
    static from(path) {
      const self = new Path2();
      self.is_dir = path.endsWith("/");
      if (path.startsWith("/")) {
        return { ret: ERRNO_NOTCAPABLE, path: null };
      }
      if (path.includes("\0")) {
        return { ret: ERRNO_INVAL, path: null };
      }
      for (const component of path.split("/")) {
        if (component === "" || component === ".") {
          continue;
        }
        if (component === "..") {
          if (self.parts.pop() == void 0) {
            return { ret: ERRNO_NOTCAPABLE, path: null };
          }
          continue;
        }
        self.parts.push(component);
      }
      return { ret: ERRNO_SUCCESS, path: self };
    }
    to_path_string() {
      let s = this.parts.join("/");
      if (this.is_dir) {
        s += "/";
      }
      return s;
    }
    constructor() {
      this.parts = [];
      this.is_dir = false;
    }
  };
  var Directory = class _Directory extends Inode {
    parent_ino() {
      if (this.parent == null) {
        return Inode.root_ino();
      }
      return this.parent.ino;
    }
    path_open(oflags, fs_rights_base, fd_flags) {
      return { ret: ERRNO_SUCCESS, fd_obj: new OpenDirectory(this) };
    }
    stat() {
      return new Filestat(this.ino, FILETYPE_DIRECTORY, 0n);
    }
    get_entry_for_path(path) {
      let entry = this;
      for (const component of path.parts) {
        if (!(entry instanceof _Directory)) {
          return { ret: ERRNO_NOTDIR, entry: null };
        }
        const child = entry.contents.get(component);
        if (child !== void 0) {
          entry = child;
        } else {
          debug.log(component);
          return { ret: ERRNO_NOENT, entry: null };
        }
      }
      if (path.is_dir) {
        if (entry.stat().filetype != FILETYPE_DIRECTORY) {
          return { ret: ERRNO_NOTDIR, entry: null };
        }
      }
      return { ret: ERRNO_SUCCESS, entry };
    }
    get_parent_dir_and_entry_for_path(path, allow_undefined) {
      const filename = path.parts.pop();
      if (filename === void 0) {
        return { ret: ERRNO_INVAL, parent_entry: null, filename: null, entry: null };
      }
      const { ret: entry_ret, entry: parent_entry } = this.get_entry_for_path(path);
      if (parent_entry == null) {
        return { ret: entry_ret, parent_entry: null, filename: null, entry: null };
      }
      if (!(parent_entry instanceof _Directory)) {
        return { ret: ERRNO_NOTDIR, parent_entry: null, filename: null, entry: null };
      }
      const entry = parent_entry.contents.get(filename);
      if (entry === void 0) {
        if (!allow_undefined) {
          return { ret: ERRNO_NOENT, parent_entry: null, filename: null, entry: null };
        } else {
          return { ret: ERRNO_SUCCESS, parent_entry, filename, entry: null };
        }
      }
      if (path.is_dir) {
        if (entry.stat().filetype != FILETYPE_DIRECTORY) {
          return { ret: ERRNO_NOTDIR, parent_entry: null, filename: null, entry: null };
        }
      }
      return { ret: ERRNO_SUCCESS, parent_entry, filename, entry };
    }
    create_entry_for_path(path_str, is_dir) {
      const { ret: path_ret, path } = Path.from(path_str);
      if (path == null) {
        return { ret: path_ret, entry: null };
      }
      let { ret: parent_ret, parent_entry, filename, entry } = this.get_parent_dir_and_entry_for_path(path, true);
      if (parent_entry == null || filename == null) {
        return { ret: parent_ret, entry: null };
      }
      if (entry != null) {
        return { ret: ERRNO_EXIST, entry: null };
      }
      debug.log("create", path);
      let new_child;
      if (!is_dir) {
        new_child = new File(new ArrayBuffer(0));
      } else {
        new_child = new _Directory(/* @__PURE__ */ new Map());
      }
      parent_entry.contents.set(filename, new_child);
      entry = new_child;
      return { ret: ERRNO_SUCCESS, entry };
    }
    constructor(contents) {
      super();
      this.parent = null;
      if (contents instanceof Array) {
        this.contents = new Map(contents);
      } else {
        this.contents = contents;
      }
      for (const entry of this.contents.values()) {
        if (entry instanceof _Directory) {
          entry.parent = this;
        }
      }
    }
  };

  // node_modules/@wasm-idle/llvm-core/dist/clang/src/browser-execution.js
  function normalizeGuestPath(value) {
    const normalized = value.replace(/\\/g, "/");
    const absolute = normalized.startsWith("/") ? normalized : `/${normalized}`;
    const segments = [];
    for (const segment of absolute.split("/")) {
      if (!segment || segment === ".")
        continue;
      if (segment === "..") {
        throw new Error(`wasm-clang does not allow guest path traversal: ${value}`);
      }
      segments.push(segment);
    }
    return `/${segments.join("/")}`;
  }
  function toStandaloneBytes(value) {
    if (typeof value === "string") {
      return new TextEncoder().encode(value);
    }
    return value instanceof Uint8Array ? new Uint8Array(value) : new Uint8Array(value);
  }
  var CaptureFd = class extends Fd {
    ino = Inode.issue_ino();
    decoder = new TextDecoder("utf-8", { ignoreBOM: true });
    chunks = [];
    output;
    constructor(output) {
      super();
      this.output = output;
    }
    fd_filestat_get() {
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        filestat: new wasi_defs_exports.Filestat(this.ino, wasi_defs_exports.FILETYPE_CHARACTER_DEVICE, 0n)
      };
    }
    fd_fdstat_get() {
      const fdstat = new wasi_defs_exports.Fdstat(wasi_defs_exports.FILETYPE_CHARACTER_DEVICE, 0);
      fdstat.fs_rights_base = BigInt(wasi_defs_exports.RIGHTS_FD_WRITE);
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        fdstat
      };
    }
    fd_write(data) {
      const chunk = this.decoder.decode(data, { stream: true });
      this.chunks.push(chunk);
      this.output?.(chunk);
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        nwritten: data.byteLength
      };
    }
    getText() {
      const trailing = this.decoder.decode();
      if (trailing) {
        this.chunks.push(trailing);
        this.output?.(trailing);
      }
      return this.chunks.join("");
    }
  };
  var BufferedExecutionInput = class {
    currentChunk = new Uint8Array(0);
    currentOffset = 0;
    readInput;
    constructor(readInput) {
      this.readInput = readInput;
    }
    read(size) {
      if (size === 0)
        return new Uint8Array(0);
      while (this.currentOffset >= this.currentChunk.length) {
        const nextChunk = this.readInput?.();
        if (nextChunk == null) {
          return new Uint8Array(0);
        }
        this.currentChunk = toStandaloneBytes(nextChunk);
        this.currentOffset = 0;
        if (this.currentChunk.byteLength === 0)
          continue;
      }
      const data = this.currentChunk.slice(this.currentOffset, this.currentOffset + size);
      this.currentOffset += data.byteLength;
      return data;
    }
  };
  var StdinFd = class extends Fd {
    ino = Inode.issue_ino();
    source;
    constructor(source) {
      super();
      this.source = source;
    }
    fd_filestat_get() {
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        filestat: new wasi_defs_exports.Filestat(this.ino, wasi_defs_exports.FILETYPE_CHARACTER_DEVICE, 0n)
      };
    }
    fd_fdstat_get() {
      const fdstat = new wasi_defs_exports.Fdstat(wasi_defs_exports.FILETYPE_CHARACTER_DEVICE, 0);
      fdstat.fs_rights_base = BigInt(wasi_defs_exports.RIGHTS_FD_READ);
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        fdstat
      };
    }
    fd_read(size) {
      return {
        ret: wasi_defs_exports.ERRNO_SUCCESS,
        data: this.source.read(size)
      };
    }
  };
  var WasiDirectoryContents = class _WasiDirectoryContents extends Map {
    owner;
    constructor(owner) {
      super();
      this.owner = owner;
    }
    set(name, entry) {
      if (entry instanceof Directory) {
        entry.parent_ino = () => this.owner.ino;
        if (!(entry.contents instanceof _WasiDirectoryContents)) {
          const contents = new _WasiDirectoryContents(entry);
          for (const [key, child] of entry.contents)
            contents.set(key, child);
          entry.contents = contents;
        }
      }
      return super.set(name, entry);
    }
  };
  function createBrowserWasiHost(options = {}) {
    const files = (options.files || []).map((file) => ({
      ...file,
      path: normalizeGuestPath(file.path)
    }));
    const paths = /* @__PURE__ */ new Set();
    for (const file of files) {
      if (file.path === "/") {
        throw new WorkspaceValidationError("invalid-path", "A guest file cannot replace the root directory");
      }
      if (file.path === "/tmp") {
        throw new WorkspaceValidationError("path-prefix-collision", "Guest file /tmp conflicts with the preopened temporary directory", { path: file.path });
      }
      if (paths.has(file.path)) {
        throw new WorkspaceValidationError("duplicate-path", `Duplicate guest file path: ${file.path}`, { path: file.path });
      }
      paths.add(file.path);
    }
    for (const file of files) {
      const segments = file.path.slice(1).split("/");
      for (let depth = 1; depth < segments.length; depth++) {
        const prefix = `/${segments.slice(0, depth).join("/")}`;
        if (paths.has(prefix)) {
          throw new WorkspaceValidationError("path-prefix-collision", `Guest file ${prefix} conflicts with descendant ${file.path}`, { path: file.path });
        }
      }
    }
    const rootPreopen = new PreopenDirectory("/", /* @__PURE__ */ new Map());
    const rootDirectory = rootPreopen.dir;
    rootDirectory.contents = new WasiDirectoryContents(rootDirectory);
    const tmpPreopen = new PreopenDirectory("/tmp", /* @__PURE__ */ new Map());
    rootDirectory.contents.set("tmp", tmpPreopen.dir);
    for (const file of files) {
      const segments = file.path.slice(1).split("/");
      let directory = rootDirectory;
      for (const segment of segments.slice(0, -1)) {
        const existing = directory.contents.get(segment);
        if (existing instanceof Directory) {
          directory = existing;
          continue;
        }
        const nextDirectory = new Directory(/* @__PURE__ */ new Map());
        directory.contents.set(segment, nextDirectory);
        directory = nextDirectory;
      }
      directory.contents.set(segments.at(-1), new File(toStandaloneBytes(file.contents)));
    }
    const stdin = new BufferedExecutionInput(options.stdin);
    const stdout = new CaptureFd(options.stdout);
    const stderr = new CaptureFd(options.stderr);
    const env = /* @__PURE__ */ new Map([["PWD", "/"]]);
    for (const [key, value] of Object.entries(options.env || {})) {
      env.set(key, value);
    }
    return {
      args: [options.programName || "main.wasm", ...options.args || []],
      envEntries: Array.from(env.entries()).map(([key, value]) => `${key}=${value}`),
      rootDirectory,
      stdout,
      stderr,
      fds: [new StdinFd(stdin), stdout, stderr, tmpPreopen, rootPreopen]
    };
  }
  async function executeBrowserClangArtifact(artifact, options = {}) {
    if (artifact.target !== "wasm32-wasi" || artifact.format !== "wasi-core-wasm") {
      throw new Error("wasm-clang currently executes only wasm32-wasi preview1 core wasm artifacts.");
    }
    const host = createBrowserWasiHost({
      ...options,
      programName: options.programName || artifact.fileName
    });
    const wasiInstance = new WASI(host.args, host.envEntries, host.fds, { debug: false });
    const encoder3 = new TextEncoder();
    wasiInstance.wasiImport.args_sizes_get = (argc, size) => {
      const view = new DataView(wasiInstance.inst.exports.memory.buffer);
      view.setUint32(argc, host.args.length, true);
      view.setUint32(size, host.args.reduce((sum, arg) => sum + encoder3.encode(arg).length + 1, 0), true);
      return wasi_defs_exports.ERRNO_SUCCESS;
    };
    const bytes = artifact.bytes instanceof Uint8Array ? new Uint8Array(artifact.bytes) : new Uint8Array(artifact.bytes);
    const memoryLimit = resolveWasmMemoryLimit(options.maxWasmMemoryBytes);
    if (memoryLimit !== void 0)
      assertWasmMemoryLimit(bytes, memoryLimit);
    const module = memoryLimit === void 0 && artifact.wasm ? artifact.wasm : await WebAssembly.compile(bytes);
    if (memoryLimit !== void 0 && WebAssembly.Module.imports(module).some((item) => item.kind === "memory")) {
      throw new RuntimeConfigurationError("Clang memory limits do not support imported memory");
    }
    const instanceRef = { current: null };
    const extraImports = typeof options.extraImports === "function" ? await options.extraImports({ host, module, instance: instanceRef }) : options.extraImports || {};
    const instance = await WebAssembly.instantiate(module, {
      ...extraImports,
      wasi_unstable: wasiInstance.wasiImport,
      wasi_snapshot_preview1: wasiInstance.wasiImport
    });
    instanceRef.current = instance;
    const exitCode = wasiInstance.start(instance);
    return {
      exitCode,
      stdout: host.stdout.getText(),
      stderr: host.stderr.getText()
    };
  }

  // node_modules/@live-codes/clang-wasm/src/asset-receipts.js
  var ASSET_RECEIPTS = Object.freeze({
    "runtime-manifest.v1.json": Object.freeze({
      bytes: 876,
      sha256: "1420808d0391ff2d8a2fdf2a9f6bbce8f728e06b1ed1651029ed80b226101444"
    }),
    "bin/memfs.wasm.gz": Object.freeze({
      bytes: 38702,
      sha256: "cbca9e27ceafbca840603a39fc71e4f83bfb085237c8eab84fd0401ac76806c7"
    }),
    "bin/clang.wasm.gz": Object.freeze({
      bytes: 15721977,
      sha256: "b1174438d9a67b7ff11e623541b9a0572c024a9e798084b9b021dd9da2da0874"
    }),
    "bin/lld.wasm.gz": Object.freeze({
      bytes: 7837837,
      sha256: "f842a9b5df3c6d326f0260bfd313c11c2e22bc8b8ae0387deede9a4af55779cd"
    }),
    "bin/sysroot.tar.gz": Object.freeze({
      bytes: 5401380,
      sha256: "195e8083bace1baf86014f134a210db354cd77825988eaac7d262161cf496c4f"
    }),
    "objective-c/libobjc.a": Object.freeze({
      bytes: 190272,
      sha256: "1dde20d4ce78eed271ab725062ef25f1923b20d51384943c9b8f7177eb1fc2d9"
    }),
    "objective-c/headers.json": Object.freeze({
      bytes: 83231,
      sha256: "64bf5a09feffa612e6f82cfc52f3d6a9c5e4fc3064c3824c24aeea59cb544d8e"
    })
  });

  // node_modules/@live-codes/clang-wasm/src/assets.js
  var PACKAGED_ORIGIN = "https://clang-wasm-assets.invalid/";
  function resolveAssetSource(options, packaged) {
    if (options.baseUrl != null && options.baseUrl !== "") {
      return createHostedSource(options);
    }
    if (!packaged) {
      throw new Error(
        "baseUrl is required here. The assets that ship in this package can only be read where there is a filesystem, and a browser cannot reach a file inside an npm package - copy them somewhere your page can fetch with `npx --package @live-codes/clang-wasm clang-wasm-copy-assets <dir>` and pass that directory as baseUrl."
      );
    }
    return createPackagedSource(packaged);
  }
  function createHostedSource(options) {
    let baseUrl;
    try {
      baseUrl = resolveRuntimeBaseUrl(options.baseUrl);
    } catch (error) {
      throw new Error(
        `baseUrl must be an absolute http(s) URL, or relative to the page in a browser: ${error.message}`,
        { cause: error }
      );
    }
    const objectiveCBaseUrl = options.objectiveCBaseUrl ? resolveRuntimeBaseUrl(options.objectiveCBaseUrl) : new URL("objective-c/", baseUrl).href;
    return {
      kind: "hosted",
      key: `${baseUrl}\0${objectiveCBaseUrl}`,
      baseUrl,
      objectiveCBaseUrl,
      description: baseUrl,
      async loadManifest() {
        return loadRuntimeManifest(resolveRuntimeManifestUrl(baseUrl));
      },
      readAsset: (relativePath) => readHostedAsset(new URL(relativePath, baseUrl), relativePath),
      // The runtime fetches its own assets, so there is nothing to intercept.
      installFetch() {
      }
    };
  }
  function createPackagedSource(packaged) {
    const source = {
      kind: "packaged",
      key: `packaged\0${packaged.root.href}`,
      baseUrl: PACKAGED_ORIGIN,
      objectiveCBaseUrl: new URL("objective-c/", PACKAGED_ORIGIN).href,
      description: `the assets packaged with this library (${packaged.root.href})`,
      readAsset: (relativePath) => readPackagedAsset(packaged, relativePath),
      async loadManifest() {
        const bytes = await source.readAsset("runtime-manifest.v1.json");
        return parseRuntimeManifest(JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes)));
      },
      installFetch: () => installPackagedFetch(source)
    };
    return source;
  }
  var fetchingSource = null;
  function installPackagedFetch(source) {
    if (fetchingSource === source) return;
    const original = globalThis.fetch;
    globalThis.fetch = (input, init) => {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input?.url ?? "";
      if (url.startsWith(PACKAGED_ORIGIN)) {
        return source.readAsset(url.slice(PACKAGED_ORIGIN.length)).then((bytes) => new Response(bytes));
      }
      return original.call(globalThis, input, init);
    };
    fetchingSource = source;
  }
  async function readHostedAsset(url, name) {
    let response = await fetch(url);
    if (!response.ok) {
      const gzipped = await fetch(`${url}.gz`);
      if (!gzipped.ok) {
        throw new Error(`Failed to load the runtime asset ${url}: ${response.status}`);
      }
      response = gzipped;
    }
    const bytes = new Uint8Array(await response.arrayBuffer());
    return verifyReceipt(name, isGzip2(bytes) ? await inflateGzip(bytes, name) : bytes);
  }
  async function readPackagedAsset(packaged, relativePath) {
    let bytes;
    try {
      bytes = await packaged.readFile(relativePath);
    } catch (error) {
      throw new Error(
        `Failed to read the packaged asset ${relativePath} from ${packaged.root.href}: ${error.message}`,
        { cause: error }
      );
    }
    return verifyReceipt(relativePath, bytes);
  }
  async function verifyReceipt(name, bytes) {
    const receipt = ASSET_RECEIPTS[name];
    if (!receipt) throw new Error(`No pinned receipt for the runtime asset ${name}`);
    if (bytes.byteLength !== receipt.bytes) {
      throw new Error(`The runtime asset ${name} is ${bytes.byteLength} bytes, expected ${receipt.bytes}`);
    }
    const digest2 = await sha256Hex2(bytes);
    if (digest2 !== receipt.sha256) {
      throw new Error(
        `The runtime asset ${name} failed SHA-256 verification: expected ${receipt.sha256}, got ${digest2}`
      );
    }
    return bytes;
  }
  var isGzip2 = (bytes) => bytes.byteLength > 2 && bytes[0] === 31 && bytes[1] === 139;
  async function inflateGzip(bytes, label) {
    if (typeof DecompressionStream !== "function") {
      throw new Error(`Inflating the runtime asset ${label} needs DecompressionStream`);
    }
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
  }
  async function sha256Hex2(bytes) {
    const subtle = globalThis.crypto?.subtle;
    if (!subtle) {
      throw new Error(
        "Verifying the runtime assets needs crypto.subtle: a secure context in the browser, or Node 20 and later."
      );
    }
    const digest2 = await subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest2)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  // node_modules/@live-codes/clang-wasm/src/clang-flags.js
  var CLANG_DRIVER_DEFAULT_ARGS = Object.freeze(["-fgnuc-version=4.2.1"]);

  // node_modules/@live-codes/clang-wasm/src/output.js
  var ANSI = /\u001b\[[0-9;]*[A-Za-z]/g;
  var stripAnsi = (text) => String(text ?? "").replace(ANSI, "");
  var RUNTIME_LINE = /^\s*>|^\s*done\.?\s*$/;
  var compilerDiagnostics = (raw) => stripAnsi(raw).split(/\r?\n/).map((line) => line.replace(/\s+$/, "")).filter((line) => line && !RUNTIME_LINE.test(line));
  var cleanProgramOutput = (text) => stripAnsi(text);
  var makeStdin = (input) => {
    if (input == null || input.length === 0) return () => null;
    let sent = false;
    return () => {
      if (sent) return null;
      sent = true;
      return input;
    };
  };

  // node_modules/@live-codes/clang-wasm/src/runtime.js
  var DEFAULT_MAX_ASSET_BYTES = 128 * 1024 * 1024;
  var runtimes = /* @__PURE__ */ new Map();
  async function acquireRuntime(source, options = {}) {
    let pending = runtimes.get(source.key);
    if (!pending) {
      pending = createRecord(source, options).catch((error) => {
        runtimes.delete(source.key);
        throw error;
      });
      runtimes.set(source.key, pending);
    }
    const record = await pending;
    record.references += 1;
    if (options.onProgress) record.progressSinks.add(options.onProgress);
    return record;
  }
  function releaseRuntime(record, progressSink) {
    if (progressSink) record.progressSinks.delete(progressSink);
    record.references -= 1;
    if (record.references <= 0) runtimes.delete(record.key);
  }
  async function withRuntimeLock(record, work) {
    const previous = record.queue;
    let release;
    record.queue = new Promise((resolve) => {
      release = resolve;
    });
    await previous;
    try {
      return await work();
    } finally {
      release();
    }
  }
  async function captureCompilerOutput(record, work) {
    const { runtime } = record;
    const previousLog = runtime.log;
    const previousOutput = record.compilerOutput;
    const chunks = [];
    runtime.log = true;
    record.compilerOutput = (chunk) => chunks.push(chunk);
    let result;
    let error = null;
    try {
      result = await work();
    } catch (caught) {
      error = caught;
    } finally {
      record.compilerOutput = previousOutput;
      runtime.log = previousLog;
    }
    return { result, raw: chunks.join(""), error };
  }
  function ensureSharedArrayBufferStub() {
    if (typeof globalThis.SharedArrayBuffer === "undefined") {
      globalThis.SharedArrayBuffer = class SharedArrayBuffer {
      };
    }
  }
  async function createRecord(source, options) {
    ensureSharedArrayBufferStub();
    const record = {
      key: source.key,
      source,
      references: 0,
      queue: Promise.resolve(),
      progressSinks: /* @__PURE__ */ new Set(),
      runtime: null,
      objectiveCRuntime: { pending: null, builds: 0 },
      // Where the compiler's diagnostics go. The runtime is built with a stable callback that reads
      // this field, rather than one bound to a per-run collector, because the memfs keeps the
      // function it was constructed with - reassigning `runtime.stdout` later never reaches it.
      compilerOutput: () => {
      }
    };
    let manifest;
    try {
      manifest = await source.loadManifest();
    } catch (error) {
      throw new Error(`Failed to load the runtime manifest from ${source.description}: ${error.message}`, {
        cause: error
      });
    }
    source.installFetch();
    const runtime = new ArtifactRuntime({
      runtimeBaseUrl: source.baseUrl,
      manifest,
      // The compiler's own stdin is never read; the program gets its input at execution time.
      stdin: () => "",
      stdout: (chunk) => record.compilerOutput(chunk),
      progress: (value) => {
        for (const sink of record.progressSinks) sink(value);
      },
      maxAssetBytes: options.maxAssetBytes ?? DEFAULT_MAX_ASSET_BYTES
    });
    await runtime.ready;
    record.runtime = runtime;
    return record;
  }
  async function ensureObjectiveCRuntime(record) {
    if (!record.objectiveCRuntime.pending) {
      record.objectiveCRuntime.pending = installObjectiveCRuntime(record).catch((error) => {
        record.objectiveCRuntime.pending = null;
        throw error;
      });
    }
    return record.objectiveCRuntime.pending;
  }
  async function installObjectiveCRuntime(record) {
    const [archive, headersBytes] = await Promise.all([
      record.source.readAsset("objective-c/libobjc.a"),
      record.source.readAsset("objective-c/headers.json")
    ]);
    for (const [path, contents] of parseHeaders(headersBytes)) {
      addFileWithDirectories(record.runtime, path, contents);
    }
    record.runtime.memfs.addFile("libobjc.a", archive);
  }
  function parseHeaders(bytes) {
    let parsed;
    try {
      parsed = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    } catch (error) {
      throw new Error("The Objective-C headers asset is not valid UTF-8 JSON", { cause: error });
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("The Objective-C headers asset is not an object");
    }
    const entries = [];
    for (const [path, contents] of Object.entries(parsed)) {
      if (typeof contents !== "string") {
        throw new Error(`The Objective-C headers asset has a non-string source for ${path}`);
      }
      if (!isSafeHeaderPath(path)) {
        throw new Error(`The Objective-C headers asset has an unsafe path: ${path}`);
      }
      entries.push([path, contents]);
    }
    return entries;
  }
  var isSafeHeaderPath = (path) => path.length > 0 && !path.startsWith("/") && !path.includes("\\") && !/^[A-Za-z]:/.test(path) && path.split("/").every((part) => part && part !== "." && part !== "..");
  var addFileWithDirectories = (runtime, path, contents) => {
    const parts = path.split("/").slice(0, -1);
    let directory = "";
    for (const part of parts) {
      directory = directory ? `${directory}/${part}` : part;
      try {
        runtime.memfs.addDirectory(directory);
      } catch {
      }
    }
    runtime.memfs.addFile(path, contents);
  };

  // node_modules/@live-codes/clang-wasm/src/compile.js
  var OBJECTIVE_C_CONSTRUCTOR_SOURCE = `extern void __wasm_idle_objc_load(void) __asm__(".objcv2_load_function") __attribute__((weak));

__attribute__((constructor))
static void __wasm_idle_objc_ctor(void)
{
    if (__wasm_idle_objc_load) __wasm_idle_objc_load();
}
`;
  var DECLARES_OBJECTIVE_C_CLASS = /@\s*(?:interface|implementation|protocol)\b/;
  async function runClangFamily(record, params) {
    const { runtime } = record;
    const { code, fileName, compileArgs, args, input, language } = params;
    const compileStarted = performance.now();
    const compiled = await captureCompilerOutput(
      record,
      () => runtime.compileArtifact(code, {
        language: language.compilerLanguage,
        fileName,
        compileArgs: [...CLANG_DRIVER_DEFAULT_ARGS, ...compileArgs]
      })
    );
    const compileMs = Math.round(performance.now() - compileStarted);
    if (compiled.error) {
      return failed(compiled.raw, compiled.error, compileMs);
    }
    return { errors: [], test: (input2) => execute(compiled.result, { args: [], input: input2 }) };
    const running = {};
    return {
      ...running,
      errors: [],
      compileMs
    };
  }
  async function runObjectiveC(record, params) {
    const { runtime } = record;
    const { code, fileName, compileArgs, std, language } = params;
    await ensureObjectiveCRuntime(record);
    const build = `objc_${++record.objectiveCRuntime.builds}`;
    const sourcePath = `${build}/${fileName}`;
    addFileWithDirectories(runtime, sourcePath, code);
    const objects = [];
    if (DECLARES_OBJECTIVE_C_CLASS.test(code)) {
      const constructorPath = `${build}/objc_ctor.c`;
      addFileWithDirectories(runtime, constructorPath, OBJECTIVE_C_CONSTRUCTOR_SOURCE);
      objects.push(`${build}/objc_ctor.o`);
    }
    const objectPath = `${build}/main.o`;
    const wasmPath = `${build}/main.wasm`;
    const compileStarted = performance.now();
    const built = await captureCompilerOutput(record, async () => {
      if (objects.length) {
        await compileObjectiveCTranslationUnit(runtime, {
          language: "c",
          input: `${build}/objc_ctor.c`,
          objectPath: objects[0],
          std: null,
          compileArgs: []
        });
      }
      await compileObjectiveCTranslationUnit(runtime, {
        language: language.compilerLanguage,
        input: sourcePath,
        objectPath,
        std,
        compileArgs
      });
      await linkObjectiveC(runtime, { objects: [...objects, objectPath], wasmPath });
    });
    const compileMs = Math.round(performance.now() - compileStarted);
    if (built.error) {
      return failed(built.raw, built.error, compileMs);
    }
    const bytes = Uint8Array.from(runtime.memfs.getFileContents(wasmPath));
    const running = await execute(
      { bytes, target: "wasm32-wasi", format: "wasi-core-wasm", fileName: wasmPath },
      params
    );
    return {
      ...running,
      errors: [],
      compileMs
    };
  }
  async function execute(artifact, { args, input }) {
    let bytes = 0;
    const order = [];
    const stdout = [];
    const stderr = [];
    const runStarted = performance.now();
    const result = await executeBrowserClangArtifact(artifact, {
      args,
      stdin: makeStdin(input),
      stdout: (chunk) => {
        if ((bytes += chunk.length) > 1e6 || order.length > 2e5) throw Error("OLE");
        order.push(chunk);
        stdout.push(chunk);
      },
      stderr: (chunk) => {
        if ((bytes += chunk.length) > 1e6 || order.length > 2e5) throw Error("OLE");
        order.push(chunk);
        stderr.push(chunk);
      }
    });
    const runMs = Math.round(performance.now() - runStarted);
    return {
      stdout: cleanProgramOutput(stdout.join("")),
      stderr: cleanProgramOutput(stderr.join("")),
      output: cleanProgramOutput(order.join("")),
      exitCode: result.exitCode,
      runMs
    };
  }
  function failed(raw, error, compileMs) {
    const errors = compilerDiagnostics(raw);
    if (!errors.length) errors.push(String(error?.message ?? error));
    return { stdout: "", stderr: "", output: "", errors, exitCode: null, compileMs, runMs: null };
  }
  async function compileObjectiveCTranslationUnit(runtime, { language, input, objectPath, std, compileArgs }) {
    const resourceDir = runtime.compilerConfig?.resourceDir || "/lib/clang/8.0.1";
    const includePaths = clangSystemIncludePaths(
      language === "objective-c++" ? "OBJCXX" : language === "c" ? "C" : "OBJC",
      "",
      resourceDir
    );
    const clang = await runtime.getModule(runtime.assetUrls.clang);
    await runtime.run(
      clang,
      true,
      "clang",
      "-cc1",
      "-triple",
      "wasm32-wasi",
      "-emit-obj",
      "-disable-free",
      ...CLANG_DRIVER_DEFAULT_ARGS,
      "-isysroot",
      "/",
      "-resource-dir",
      resourceDir,
      ...includePaths.flatMap((path) => ["-internal-isystem", path]),
      // The Objective-C runtime headers are mounted at the memfs root.
      "-I.",
      "-ferror-limit",
      "20",
      "-O2",
      "-o",
      objectPath,
      ...std ? [`-std=${std}`] : [],
      "-x",
      language,
      ...language === "c" ? [] : OBJECTIVE_C_RUNTIME_FLAGS,
      input,
      ...compileArgs
    );
  }
  async function linkObjectiveC(runtime, { objects, wasmPath }) {
    const libdir = "lib/wasm32-wasi";
    const compilerRuntimeLibDir = runtime.compilerConfig?.compilerRuntimeLibDir || "lib/clang/8.0.1/lib/wasi";
    const lld = await runtime.getModule(runtime.assetUrls.lld);
    await runtime.run(
      lld,
      runtime.log,
      "wasm-ld",
      "--export-dynamic",
      "--gc-sections",
      "-z",
      "stack-size=1048576",
      `-L${libdir}/noeh`,
      `-L${libdir}`,
      `${libdir}/crt1.o`,
      ...objects,
      "libobjc.a",
      "-lwasi-emulated-mman",
      "-lc",
      "-lc++",
      "-lc++abi",
      "-lm",
      `-L${compilerRuntimeLibDir}`,
      "-lclang_rt.builtins-wasm32",
      "-o",
      wasmPath
    );
  }

  // node_modules/@live-codes/clang-wasm/src/languages.js
  var C_STANDARDS = Object.freeze(["gnu11", "gnu17", "gnu23"]);
  var CPP_STANDARDS = Object.freeze(["gnu++11", "gnu++14", "gnu++17", "gnu++20", "gnu++23"]);
  var LANGUAGES = {
    c: {
      fileName: "main.c",
      compilerLanguage: "C",
      objectiveC: false,
      standards: C_STANDARDS,
      defaultStandard: "gnu23"
    },
    cpp: {
      fileName: "main.cpp",
      compilerLanguage: "CPP",
      objectiveC: false,
      standards: CPP_STANDARDS,
      defaultStandard: "gnu++23"
    },
    objc: {
      fileName: "main.m",
      compilerLanguage: "objective-c",
      objectiveC: true,
      standards: C_STANDARDS,
      defaultStandard: "gnu23"
    },
    objcpp: {
      fileName: "main.mm",
      compilerLanguage: "objective-c++",
      objectiveC: true,
      standards: CPP_STANDARDS,
      defaultStandard: "gnu++23"
    }
  };
  var ALIASES = /* @__PURE__ */ new Map([
    ["c", "c"],
    ["cpp", "cpp"],
    ["c++", "cpp"],
    ["cc", "cpp"],
    ["cxx", "cpp"],
    ["objc", "objc"],
    ["objective-c", "objc"],
    ["objectivec", "objc"],
    ["objcpp", "objcpp"],
    ["objc++", "objcpp"],
    ["objective-c++", "objcpp"],
    ["objectivec++", "objcpp"]
  ]);
  var LANGUAGE_IDS = Object.freeze(Object.keys(LANGUAGES));
  function resolveLanguage(value) {
    const id = ALIASES.get(String(value ?? "").trim().toLowerCase());
    if (!id) {
      throw new Error(
        `Unknown language ${JSON.stringify(value)}. Expected one of: ${LANGUAGE_IDS.join(", ")}.`
      );
    }
    return Object.freeze({ id, ...LANGUAGES[id] });
  }
  var standardsFor = (language) => [...resolveLanguage(language).standards];
  function resolveStd(language, std) {
    if (std == null) return null;
    if (!language.standards.includes(std)) {
      throw new Error(
        `std must be null or one of ${language.standards.join(", ")} for ${language.id} (got ${JSON.stringify(std)}). Pass a different -std= through compileArgs if you need one.`
      );
    }
    return std;
  }

  // node_modules/@live-codes/clang-wasm/src/api.js
  function createApi({ packaged }) {
    async function createCompiler2(language, options = {}) {
      const resolved = resolveLanguage(language);
      const std = resolveStd(resolved, "std" in options ? options.std : resolved.defaultStandard);
      const source = resolveAssetSource(options, packaged);
      const record = await acquireRuntime(source, options);
      const defaults = {
        compileArgs: options.compileArgs ?? [],
        args: options.args ?? [],
        fileName: options.fileName ?? resolved.fileName
      };
      let disposed = false;
      return {
        /** The resolved language id, e.g. `cpp`. */
        language: resolved.id,
        /** The standard this compiler compiles at, or null for the compiler's own default. */
        std,
        /** Every `std` value this language accepts, for building a picker. */
        standards: [...resolved.standards],
        /**
         * Compile and run a program.
         *
         * @param {string} code - the program source.
         * @param {string|Uint8Array} [input] - stdin, handed to the program once and then closed.
         * @param {object} [runOptions] - per-run overrides: `std`, `args`, `compileArgs`, `fileName`.
         * @returns {Promise<{stdout: string, stderr: string, output: string, errors: string[],
         *   exitCode: number|null, compileMs: number, runMs: number|null}>}
         *   `output` is stdout and stderr in the order the program wrote them. `errors` holds the
         *   compiler's diagnostics and is empty when it compiled; `exitCode` is null when the
         *   program never ran.
         */
        async run(code, input, runOptions = {}) {
          if (disposed) throw new Error("This compiler has been disposed.");
          if (typeof code !== "string") {
            throw new Error("run() needs the program source as its first argument.");
          }
          const runStd = resolveStd(resolved, "std" in runOptions ? runOptions.std : std);
          const params = {
            code,
            input: input ?? "",
            language: resolved,
            fileName: runOptions.fileName ?? defaults.fileName,
            args: runOptions.args ?? defaults.args,
            std: runStd,
            compileArgs: [
              ...runStd ? [`-std=${runStd}`] : [],
              ...defaults.compileArgs,
              ...runOptions.compileArgs ?? []
            ]
          };
          return withRuntimeLock(
            record,
            () => resolved.objectiveC ? runObjectiveC(record, params) : runClangFamily(record, params)
          );
        },
        /** Release this compiler's hold on the shared runtime. Further runs throw. */
        dispose() {
          if (disposed) return;
          disposed = true;
          releaseRuntime(record, options.onProgress);
        }
      };
    }
    return { createCompiler: createCompiler2, LANGUAGE_IDS, standardsFor };
  }

  // node_modules/@live-codes/clang-wasm/src/index.js
  var api = createApi({ packaged: null });
  var createCompiler = api.createCompiler;
  var { LANGUAGE_IDS: LANGUAGE_IDS2, standardsFor: standardsFor2 } = api;
  return __toCommonJS(index_exports);
})();

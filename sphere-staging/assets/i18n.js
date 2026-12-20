/* Sphere shared language engine — one engine, every page.
   Build-time static translation: the manifest lists the languages that exist
   as files; the loader loads only the chosen file, checks each line against
   the English master (placeholders intact, right script, sensible length)
   and falls back to English per line. No runtime backend, no user data sent.
   Detection first (?lang= wins over a stored choice, which wins over the
   browser's languages); the Languages menu is built from the manifest. */
(function(){
  "use strict";
  var MAN = window.SPHERE_LANGS || [];
  var SCRIPTS = {
    ar:/[\u0600-\u06FF]/, fa:/[\u0600-\u06FF]/, ur:/[\u0600-\u06FF]/, ps:/[\u0600-\u06FF]/,
    he:/[\u0590-\u05FF]/, yi:/[\u0590-\u05FF]/,
    hi:/[\u0900-\u097F]/, mr:/[\u0900-\u097F]/, ne:/[\u0900-\u097F]/,
    th:/[\u0E00-\u0E7F]/, lo:/[\u0E80-\u0EFF]/, km:/[\u1780-\u17FF]/, my:/[\u1000-\u109F]/,
    ka:/[\u10A0-\u10FF]/, hy:/[\u0530-\u058F]/, el:/[\u0370-\u03FF]/,
    ru:/[\u0400-\u04FF]/, uk:/[\u0400-\u04FF]/, bg:/[\u0400-\u04FF]/, sr:/[\u0400-\u04FF]/, mk:/[\u0400-\u04FF]/,
    ko:/[\uAC00-\uD7AF]/, ja:/[\u3040-\u30FF\u4E00-\u9FFF]/, zh:/[\u4E00-\u9FFF]/
  };
  var BASE = (function(){
    var s = document.currentScript;
    if (s && s.src) return s.src.replace(/i18n\.js.*$/, "");
    var tags = document.getElementsByTagName("script");
    for (var i = tags.length - 1; i >= 0; i--){
      if (tags[i].src && /i18n\.js/.test(tags[i].src)) return tags[i].src.replace(/i18n\.js.*$/, "");
    }
    return "./";
  })();
  var cur = "en", chosen = "en", hooks = [];

  function entry(code){
    for (var i = 0; i < MAN.length; i++) if (MAN[i].code === code) return MAN[i];
    return null;
  }
  function nameOf(code){ var e = entry(code); return e ? e.name : "English"; }
  function dirOf(code){ var e = entry(code); return (e && e.dir === "rtl") ? "rtl" : "ltr"; }
  function en(){ return (window.SPHERE_STRINGS && window.SPHERE_STRINGS.en) || {}; }
  function strings(){
    var all = window.SPHERE_STRINGS || {};
    return (cur !== "en" && all[cur] && typeof all[cur] === "object") ? all[cur] : en();
  }
  function t(key){
    var v = strings()[key];
    if (v === undefined || v === null) v = en()[key];
    return v === undefined ? undefined : v;
  }
  /* per-line checks: placeholders intact, right script, sensible length */
  function lineOk(enVal, tr, code){
    if (typeof tr !== "string" || !tr.trim()) return false;
    var ph = String(enVal).match(/\{[A-Za-z0-9_]+\}/g) || [];
    for (var i = 0; i < ph.length; i++){ if (tr.indexOf(ph[i]) < 0) return false; }
    if (tr === enVal) return true; /* brands and never-translate lines stay identical */
    var want = SCRIPTS[code];
    if (want && !want.test(tr)){
      var words = String(enVal).replace(/\{[^}]+\}/g, " ").match(/[A-Za-z]{4,}/g) || [];
      if (words.length) return false; /* a line that should be translated is still Latin */
    }
    var L = String(enVal).length;
    if (L >= 12 && (tr.length > L * 3 + 20 || tr.length < L * 0.3)) return false;
    return true;
  }
  function sanitize(code){
    var E = en(), src = (window.SPHERE_STRINGS || {})[code], out = {};
    if (!src || typeof src !== "object") return out;
    for (var k in E){
      var e = E[k], v = src[k];
      if (typeof e === "string"){
        if (lineOk(e, v, code)) out[k] = v;
      } else if (typeof e === "number" || typeof e === "boolean"){
        if (typeof v === typeof e) out[k] = v;
      } else if (e && e.constructor === Array){
        if (v && v.constructor === Array && v.length === e.length){
          var ok = true;
          for (var i = 0; i < e.length; i++){ if (typeof e[i] !== "string" || !lineOk(e[i], v[i], code)){ ok = false; break; } }
          if (ok) out[k] = v;
        }
      }
    }
    return out;
  }
  function loadLang(code, cb){
    var s = document.createElement("script");
    s.src = BASE + "lang/" + code + ".js";
    s.onload = function(){ cb(true); };
    s.onerror = function(){ cb(false); };
    document.head.appendChild(s);
  }
  function apply(){
    document.documentElement.lang = cur;
    document.documentElement.dir = dirOf(cur);
    var list = document.querySelectorAll("[data-i18n]"), i, v;
    for (i = 0; i < list.length; i++){
      v = t(list[i].getAttribute("data-i18n"));
      if (typeof v === "string") list[i].textContent = v;
    }
    list = document.querySelectorAll("[data-i18n-ph]");
    for (i = 0; i < list.length; i++){
      v = t(list[i].getAttribute("data-i18n-ph"));
      if (typeof v === "string") list[i].setAttribute("placeholder", v);
    }
    list = document.querySelectorAll("[data-menu-lang]");
    for (i = 0; i < list.length; i++){
      list[i].classList.toggle("selected", list[i].getAttribute("data-menu-lang") === chosen);
    }
    var slv = document.getElementById("setLangValue");
    if (slv) slv.textContent = nameOf(chosen);
    list = document.querySelectorAll(".lang-menu-btn");
    for (i = 0; i < list.length; i++){
      v = t("langMenuLabel");
      if (typeof v === "string") list[i].setAttribute("aria-label", v);
    }
    for (i = 0; i < hooks.length; i++){
      try { hooks[i](); } catch (e) {}
    }
  }
  function setMenus(btn, open){
    var wraps = document.querySelectorAll(".lang-menu-wrap"), i;
    for (i = 0; i < wraps.length; i++){
      var b = wraps[i].querySelector(".lang-menu-btn"), m = wraps[i].querySelector(".lang-menu");
      if (!b || !m) continue;
      var on = open && b === btn;
      m.hidden = !on;
      b.setAttribute("aria-expanded", on ? "true" : "false");
    }
  }
  function buildMenus(){
    var menus = document.querySelectorAll(".lang-menu"), i, j;
    for (i = 0; i < menus.length; i++){
      var m = menus[i], keep = [], kids = m.children;
      for (j = 0; j < kids.length; j++){
        if (kids[j].getAttribute && kids[j].getAttribute("data-i18n") === "langMenuHead") keep.push(kids[j]);
      }
      m.innerHTML = "";
      for (j = 0; j < keep.length; j++) m.appendChild(keep[j]);
      for (j = 0; j < MAN.length; j++){
        var b = document.createElement("button");
        b.type = "button";
        b.className = "lang-item";
        b.setAttribute("data-menu-lang", MAN[j].code);
        b.setAttribute("data-lang-name", MAN[j].name);
        b.innerHTML = '<span class="tick" aria-hidden="true">\u2713</span>' + MAN[j].name;
        m.appendChild(b);
      }
    }
    var bs = document.querySelectorAll("[data-menu-lang]");
    for (i = 0; i < bs.length; i++){
      (function(b){
        b.addEventListener("click", function(){ choose(b.getAttribute("data-menu-lang")); });
      })(bs[i]);
    }
  }
  function choose(code, remember){
    if (!entry(code)) return;
    chosen = code;
    if (remember !== false){
      try { window.localStorage.setItem("sphere-lang", code); } catch (e) {}
    }
    setMenus(null, false);
    if (code === "en"){ cur = "en"; apply(); return; }
    loadLang(code, function(ok){
      if (ok){ cur = code; window.SPHERE_STRINGS[code] = sanitize(code); }
      else { cur = "en"; }
      apply();
    });
  }
  function pickInitial(){
    var q = null;
    try { q = new URLSearchParams(window.location.search).get("lang"); } catch (e) {}
    if (q && entry(String(q).toLowerCase())) return String(q).toLowerCase();
    var st = null;
    try { st = window.localStorage.getItem("sphere-lang"); } catch (e) {}
    if (st && entry(st)) return st;
    var prefs = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language || "en"];
    for (var i = 0; i < prefs.length; i++){
      var c = String(prefs[i] || "").toLowerCase().split("-")[0];
      if (entry(c)) return c;
    }
    return "en";
  }
  window.SPHERE_I18N = {
    t: t,
    current: function(){ return cur; },
    chosen: function(){ return chosen; },
    manifest: function(){ return MAN; },
    nameOf: nameOf,
    dirOf: dirOf,
    menu: setMenus,
    onApply: function(fn){ if (typeof fn === "function") hooks.push(fn); },
    choose: choose
  };
  buildMenus();
  document.addEventListener("click", function(e){
    if (!e.target.closest || !e.target.closest(".lang-menu-wrap")) setMenus(null, false);
  });
  document.addEventListener("keydown", function(e){
    if (e && e.key === "Escape"){
      var openBtn = document.querySelector('.lang-menu-btn[aria-expanded="true"]');
      if (openBtn){ setMenus(null, false); openBtn.focus(); }
    }
  });
  chosen = pickInitial();
  function start(){
    if (chosen !== "en"){
      loadLang(chosen, function(ok){
        if (ok){ cur = chosen; window.SPHERE_STRINGS[chosen] = sanitize(chosen); }
        apply();
      });
    } else {
      apply();
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();

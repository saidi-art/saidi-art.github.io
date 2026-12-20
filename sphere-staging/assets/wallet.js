/* Sphere Wallet page — behaviour (one template). Language is the shared
   engine (assets/i18n.js): one manifest, one English master, per-line
   fallback. Card artwork: assets/cards.js (verbatim from the boards); card
   words translate with the site. Friend / gift-page logic lives on /g/<code>. */

var walletOpen = false;
var walletSlots = [];
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function t(key){ return window.SPHERE_I18N.t(key); }
function $(s){ return document.querySelector(s); }
function $$(s){ return Array.prototype.slice.call(document.querySelectorAll(s)); }

function renderCaptureStatus(){
  var box = $("#capStatus"), txt = $("#capStatusText");
  box.classList.toggle("recording", capMode === "rec" && capPhase === "recording");
  if (capMode === "tap") txt.textContent = t("statusTap");
  else txt.textContent = capPhase === "recording" ? t("statusRec") : t("statusSaved");
}
function setCaptureMode(mode){
  capMode = mode;
  $$(".mode").forEach(function(b){ b.setAttribute("aria-pressed", b.dataset.mode === mode ? "true" : "false"); });
  clearTimeout(capTimer);
  var video = $("#rescueVideo");
  if (mode === "tap"){
    capPhase = "done";
    if (video){ video.dataset.userPaused = "1"; video.pause(); }
  } else {
    capPhase = "recording";
    if (video){ delete video.dataset.userPaused; playClip(video); }
    capTimer = setTimeout(function(){ capPhase = "done"; renderCaptureStatus(); }, 4000);
  }
  renderCaptureStatus();
}

function renderFraming(){
  $$(".framing-card").forEach(function(card){
    var ta = card.querySelector(".frame-text");
    ta.value = t("frameMsgs")[frameLen];
    ta.setAttribute("aria-label", t("msgLabel"));
    card.querySelector(".len-name").textContent = t("lenNames")[frameLen];
    card.querySelector(".pips").setAttribute("aria-label", t("lenNames")[frameLen]);
    card.querySelector(".shorter-btn").disabled = frameLen === 0;
    card.querySelector(".longer-btn").disabled = frameLen === 3;
    card.querySelector(".shorter-btn").setAttribute("aria-label", t("shorter"));
    card.querySelector(".longer-btn").setAttribute("aria-label", t("longer"));
    card.querySelector(".read-btn").setAttribute("aria-label", t("readAgain"));
    Array.prototype.forEach.call(card.querySelectorAll(".pips i"), function(d, i){
      d.className = i === frameLen ? "current" : (i < frameLen ? "done" : "");
    });
  });
}
var MINI_STATUS = {
  image:["statusImageLabel","statusImage"],
  text:["resultLabel","resultText"],
  open:["statusOpenLabel","statusOpen"],
  share:["statusShareLabel","statusShare"]
};
var MENU_STATUS = {
  settings:["menuSettingsLabel","menuSettingsText"],
  rec:["menuRecLabel","menuRecText"],
  scroll:["menuScrollLabel","menuScrollText"],
  close:["menuCloseLabel","menuCloseText"]
};
function renderHeroStatus(){
  var k;
  if (heroState === "menu") k = menuStatus ? MENU_STATUS[menuStatus] : ["menuStatusLabel","menuStatusText"];
  else if (heroState === "rescue") k = ["rescueStatusLabel","rescueStatusText"];
  else if (heroState === "idle" || heroState === "framing") k = ["menuCloseLabel","menuCloseText"];
  else k = MINI_STATUS[heroMini];
  $("#heroStatusLabel").textContent = t(k[0]);
  $("#heroStatusText").textContent = t(k[1]);
  var aria = {settings:"ariaSettings",capture:"ariaCapture",rec:"ariaRec",close:"ariaClose",scroll:"ariaScroll"};
  $$("[data-menu]").forEach(function(b){ b.setAttribute("aria-label", t(aria[b.dataset.menu])); });
  $$("[data-mini]").forEach(function(b){
    b.setAttribute("aria-pressed", b.dataset.mini === heroMini ? "true" : "false");
  });
}

function renderSorting(){
  $("#sortStatus").textContent = sortConfirmed ? t("confirmed") : "";
  $("#confirmBtn").disabled = sortConfirmed;
  $("#autoSwitch").setAttribute("aria-checked", autoOn ? "true" : "false");
  if (autoOn && !sortConfirmed) $("#sortStatus").textContent = t("autoOn");
}


var GIFT_CFG = { prefix:"SPHR", alphabet:"ABCDEFGHJKMNPQRSTUVWXYZ23456789" };
function normalizeGiftCode(raw){
  if (!raw) return null;
  var s = String(raw).toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (s.indexOf(GIFT_CFG.prefix) !== 0) s = GIFT_CFG.prefix + s;
  var re = new RegExp("^" + GIFT_CFG.prefix + "([" + GIFT_CFG.alphabet + "]{3})([" + GIFT_CFG.alphabet + "]{3})$");
  var m = s.match(re);
  return m ? GIFT_CFG.prefix + "-" + m[1] + "-" + m[2] : null;
}

var WDESIGNS = ["Emerald","Brass","Dawn","Lagoon","Dusk"];

var WALLET_CODES = ["SPHR-7K2-Q9M","SPHR-M4T-D8R","SPHR-H9W-X3C","SPHR-3BN-E7K","SPHR-Q8V-A5P"];

var WICONS = {
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 14.5h2"/><path d="M6 6l9-2.5 2 2.5"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  person:'<circle cx="12" cy="8" r="4"/><path d="M4 20.5c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
  gift:'<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5"/><path d="M12 9c-1.5-3.5-6-4-6-1.5S9 9 12 9zM12 9c1.5-3.5 6-4 6-1.5S15 9 12 9z"/>',
  once:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v5l3 2"/>',
  self:'<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  plus:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
  cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  stack:'<rect x="6" y="3" width="12" height="9" rx="2"/><rect x="4" y="7" width="16" height="9" rx="2"/><rect x="2.5" y="11" width="19" height="10" rx="2.5"/>',
  shield:'<path d="M12 3l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V6z"/>',
  eye:'<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  open:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  info:'<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5"/><circle cx="12" cy="8" r=".6" fill="currentColor"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
function wIcon(n){
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + WICONS[n] + "</svg>";
}

function makeWalletCard(design, opts){
  opts = opts || {};
  var d = document.createElement("div");
  d.innerHTML = window.SPHERE_CARDS[design];
  var c = d.firstElementChild;
  c.classList.add("card");
  var n = WDESIGNS.indexOf(design) + 1;
  c.setAttribute("role", "img");
  c.setAttribute("aria-label", t("card_alt").replace("{n}", n).replace("{design}", t("design_" + design)));
  /* card words translate with the page */
  Array.prototype.forEach.call(c.querySelectorAll("[data-s]"), function(el){
    var v = t(el.dataset.s);
    if (typeof v === "string") el.textContent = v.replace("{n}", el.dataset.n || n);
  });
  if (opts.code){ var k = c.querySelector(".wc-code"); if (k) k.textContent = opts.code; }
  if (opts.plain){
    var nn = c.querySelector('[data-s="card_n"]');
    if (nn && nn.parentElement) nn.parentElement.remove();
  }
  if (opts.given){
    var gk = c.querySelector(".wc-code");
    if (gk) gk.classList.add("given");
    var seal = document.createElement("div");
    seal.className = "seal";
    seal.textContent = t("card_given").replace("{date}", opts.given);
    var m = gk ? (gk.getAttribute("style") || "").match(/inset 0 0 0 1px (#[0-9A-Fa-f]{6})/) : null;
    seal.style.color = m ? m[1] : "";
    c.appendChild(seal);
  }
  return c;
}

function layoutWallet(){
  walletSlots.forEach(function(s, i){
    /* closed: each pocket shows a 48px strip, last card ~54% visible
       above the holder front; open: cards lift clear of the pockets */
    var y = walletOpen ? -176 + i * 46 : i * 48;
    var r = walletOpen ? (i - 2) * 1.6 : 0;
    s.style.transitionDelay = (walletOpen && !reducedMotion) ? ((4 - i) * 40) + "ms" : "0ms";
    s.style.transform = "translateY(" + y + "px) rotate(" + r + "deg)";
    s.tabIndex = walletOpen ? 0 : -1;
  });
  var stage = $("#wstage");
  stage.parentElement.classList.toggle("open", walletOpen);
  stage.setAttribute("aria-expanded", walletOpen ? "true" : "false");
  stage.setAttribute("aria-label", t("w_wallet_label"));
  $("#whint").textContent = t(walletOpen ? "w_tap_card" : "w_tap_open");
}

function setWalletOpen(v){
  var stage = $("#wstage");
  if (reducedMotion){
    stage.style.transition = "opacity .15s"; stage.style.opacity = "0";
    setTimeout(function(){ walletOpen = v; layoutWallet(); stage.style.opacity = "1"; }, 150);
  } else { walletOpen = v; layoutWallet(); }
}

function buildWalletCards(){
  var stage = $("#wstage"), wcase = stage.querySelector(".wholder-front");
  walletSlots.forEach(function(s){ s.remove(); });
  walletSlots = WDESIGNS.map(function(design, i){
    var b = document.createElement("button");
    b.className = "slot"; b.type = "button"; b.tabIndex = -1;
    b.setAttribute("aria-label", t("card_alt").replace("{n}", i + 1).replace("{design}", t("design_" + design)));
    b.appendChild(makeWalletCard(design, {code: WALLET_CODES[i]}));
    b.style.zIndex = i * 2 + 1; /* pocket lips sit between the cards */
    stage.insertBefore(b, wcase);
    return b;
  });
  layoutWallet();
  var set = $("#wset"); set.innerHTML = "";
  WDESIGNS.forEach(function(design, i){
    var f = document.createElement("figure");
    var mini = document.createElement("div"); mini.className = "mini-card";
    mini.appendChild(makeWalletCard(design, {code: WALLET_CODES[i]}));
    var cap = document.createElement("figcaption");
    cap.textContent = t("design_" + design);
    f.appendChild(mini); f.appendChild(cap); set.appendChild(f);
  });
  var art2 = $("#wart2"); art2.innerHTML = "";
  var lift = document.createElement("div");
  lift.style.cssText = "transform:scale(.42) rotate(-4deg);transform-origin:50% 50%;position:absolute;top:-40px";
  lift.appendChild(makeWalletCard("Dawn", {code: WALLET_CODES[2]}));
  art2.appendChild(lift);
  var given = $("#givenCard"); given.innerHTML = "";
  given.appendChild(makeWalletCard("Lagoon", {code: WALLET_CODES[3], given: t("given_date")}));
  $("#walletCodeErr").textContent = "";
  $("#walletCodeIn").setAttribute("aria-label", t("have_label"));
}

function pickWalletCard(i){
  var ovCard = $("#ovCard");
  ovCard.innerHTML = "";
  ovCard.appendChild(makeWalletCard(WDESIGNS[i], {code: WALLET_CODES[i]}));
  var ov = $("#cardOv");
  ov.hidden = false;
  requestAnimationFrame(function(){ ov.classList.add("on"); $("#ovClose").focus(); });
}
function closeCardOv(){
  var ov = $("#cardOv");
  ov.classList.remove("on");
  ov.hidden = true;
  $("#wstage").focus();
}

/* the shared engine applies strings; the wallet rebuilds its cards */
window.SPHERE_I18N.onApply(function(){
  document.title = t("w_title_page");
  $$("[data-fallback-close]").forEach(function(b){ b.setAttribute("aria-label", t("closeLabel")); });
  buildWalletCards();
});
$$("[data-fallback-close]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
  });
});


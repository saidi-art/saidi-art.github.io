/* Sphere home page — behaviour. Language is the shared engine
   (assets/i18n.js): one manifest, one English master, per-line fallback. */
var capMode = "tap";       /* tap | rec */
var capPhase = "done";     /* recording | done */
var capTimer = null;
var frameLen = 1;          /* 0 brief, 1 standard, 2 detailed, 3 comprehensive */
var heroMini = "text";
var heroState = "minis";   /* minis | menu | framing | idle */
var heroTheme = "day";
var menuStatus = null;     /* settings | rec | scroll | close | null */
var sortConfirmed = false;
var autoOn = false;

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

/* the shared engine applies strings; this page re-renders its own parts */
window.SPHERE_I18N.onApply(function(){
  document.title = "Sphere — " + t("h1a") + " " + t("h1b");
  $$("[data-set-toggle]").forEach(function(b){ b.setAttribute("aria-label", t(b.dataset.setToggle)); });
  $$("[data-fallback-close]").forEach(function(b){ b.setAttribute("aria-label", t("closeLabel")); });
  $("#autoSwitch").setAttribute("aria-label", t("autoLabel"));
  $$("[data-clip-toggle]").forEach(function(b){ b.setAttribute("aria-label", t("playPause")); });
  $("#copiedMsg").classList.remove("show");
  $("#copiedText").textContent = "";
  $$("[data-join-msg]").forEach(function(m){ m.textContent = ""; m.className = "join-msg"; });
  renderCaptureStatus();
  renderFraming();
  renderSorting();
  renderHeroStatus();
});
$$("[data-fallback-close]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-fallback-note]").forEach(function(n){ n.classList.remove("show"); });
  });
});
$$(".mode").forEach(function(b){
  b.addEventListener("click", function(){ setCaptureMode(b.dataset.mode); });
});
$$(".shorter-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen > 0){ frameLen--; renderFraming(); } }); });
$$(".longer-btn").forEach(function(b){ b.addEventListener("click", function(){ if (frameLen < 3){ frameLen++; renderFraming(); } }); });
$$(".read-btn").forEach(function(btn){
  btn.addEventListener("click", function(){
    btn.disabled = true; btn.classList.add("spin");
    setTimeout(function(){ btn.disabled = false; btn.classList.remove("spin"); renderFraming(); }, 900);
  });
});
/* hero: 4 minis popup, sphere drop-down menu, framing card */
function setHeroState(state){
  heroState = state;
  if (state !== "menu") menuStatus = null;
  $("#fan").dataset.state = state;
  $("#heroSphere").setAttribute("aria-expanded", state === "menu" ? "true" : "false");
  document.querySelector(".hero-frame").classList.toggle("shown", state === "framing");
  document.querySelector(".hero-phone .screen").classList.toggle("framing-open", state === "framing");
  $("#captureBar").classList.toggle("shown", state === "rescue");
  document.querySelector(".hero-phone .screen").classList.toggle("rescue-open", state === "rescue");
  $("#heroChat").classList.toggle("fast", state === "rescue" && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches));
  renderHeroStatus();
}
$("#heroSphere").addEventListener("click", function(){
  setHeroState(heroState === "menu" ? "idle" : "menu");
});
$$("[data-mini]").forEach(function(b){
  b.addEventListener("click", function(){ heroMini = b.dataset.mini; renderHeroStatus(); });
});
$$("[data-menu]").forEach(function(b){
  b.addEventListener("click", function(){
    var act = b.dataset.menu;
    if (act === "capture"){ heroMini = "text"; setHeroState("minis"); return; }
    if (act === "close"){ setHeroState("idle"); return; }
    if (act === "settings"){
      menuStatus = act; renderHeroStatus();
      document.getElementById("settingsPhone").scrollIntoView({behavior:"smooth",block:"center"});
      return;
    }
    menuStatus = act;
    $("#menuRec").classList.toggle("recording", act === "rec");
    if (act === "scroll"){ setHeroState("rescue"); return; }
    renderHeroStatus();
  });
});
$$(".accept-copy").forEach(function(btn){
  btn.addEventListener("click", function(){
    var card = btn.closest(".framing-card");
    var text = card.querySelector(".frame-text").value;
    function show(){
      $("#copiedText").textContent = t("copied");
      $("#copiedMsg").classList.add("show");
      var label = btn.querySelector("span");
      label.textContent = t("copiedShort");
      setTimeout(function(){ label.textContent = t("acceptCopy"); }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(show, show);
    } else { show(); }
  });
});
$("#confirmBtn").addEventListener("click", function(){
  sortConfirmed = true; renderSorting();
});
$("#autoSwitch").addEventListener("click", function(){
  autoOn = !autoOn; renderSorting();
});
$$("[data-join]").forEach(function(form){
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var input = form.querySelector("input[type=email]");
    var msg = form.parentElement.querySelector("[data-join-msg]") ||
              form.nextElementSibling;
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    msg.textContent = ok ? t("joinDone") : t("joinErr");
    msg.className = "join-msg " + (ok ? "ok" : "err");
    if (ok) input.value = "";
  });
});

/* actual Settings page */
$$("[data-set-theme]").forEach(function(b){
  b.addEventListener("click", function(){
    $$("[data-set-theme]").forEach(function(x){
      x.setAttribute("aria-pressed", x === b ? "true" : "false");
    });
    $("#settingsPhone").classList.toggle("night", b.dataset.setTheme === "night");
  });
});
$$("[data-set-toggle]").forEach(function(b){
  b.addEventListener("click", function(){
    b.setAttribute("aria-checked", b.getAttribute("aria-checked") === "true" ? "false" : "true");
  });
});
$("#setLanguages").addEventListener("click", function(){
  var band = document.getElementById("langBand");
  band.scrollIntoView({behavior:"smooth",block:"center"});
  setTimeout(function(){ window.SPHERE_I18N.menu(band.querySelector(".lang-menu-btn"), true); }, 450);
});
$$("[data-join-scroll]").forEach(function(b){
  b.addEventListener("click", function(){
    document.getElementById("joinPanel").scrollIntoView({behavior:"smooth",block:"center"});
  });
});
$("#setWallet").addEventListener("click", function(){ window.location.href = "wallet/"; });
$("#setOrganise").addEventListener("click", function(){
  document.getElementById("projects").scrollIntoView({behavior:"smooth"});
});
$("#setManage").addEventListener("click", function(){
  document.getElementById("cloud").scrollIntoView({behavior:"smooth"});
});

/* actual recordings: autoplay in view, tap to pause/play */
var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function playClip(video){
  if (!video || reducedMotion || video.dataset.userPaused) return;
  var pr = video.play();
  if (pr && pr.catch) pr.catch(function(){});
}
$$("[data-clip]").forEach(function(wrap){
  var video = wrap.querySelector("video");
  var toggle = wrap.querySelector("[data-clip-toggle]");
  if (!video) return;
  if (reducedMotion) video.controls = true;
  video.addEventListener("play", function(){ wrap.classList.remove("paused"); });
  video.addEventListener("pause", function(){ wrap.classList.add("paused"); });
  if (toggle) toggle.addEventListener("click", function(){
    if (video.paused){ delete video.dataset.userPaused; var pr = video.play(); if (pr && pr.catch) pr.catch(function(){}); }
    else { video.dataset.userPaused = "1"; video.pause(); }
  });
});
if ("IntersectionObserver" in window && !reducedMotion){
  var clipObserver = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      var video = en.target.querySelector("video");
      if (!video) return;
      if (en.isIntersecting) playClip(video);
      else video.pause();
    });
  }, {threshold: 0.35});
  $$("[data-clip]").forEach(function(wrap){ clipObserver.observe(wrap); });
}
$$("[data-bar]").forEach(function(b){
  b.addEventListener("click", function(){
    heroMini = "text";
    setHeroState("minis");
  });
});


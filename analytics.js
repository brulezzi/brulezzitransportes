(function () {
  "use strict";
  var key = "brulezzi-analytics-choice";
  var enabled = false;
  var loaded = false;
  var returnFocus = false;
  function readChoice() {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  // Preserve only recognized attribution identifiers; discard personal or arbitrary query values.
  function safeLocation() {
    var url = new URL(location.origin + location.pathname);
    var query = new URLSearchParams(location.search || "");
    ["gclid", "gbraid", "wbraid"].forEach(function (key) {
      var value = query.get(key);
      if (value && /^[A-Za-z0-9_-]{10,512}$/.test(value)) url.searchParams.set(key, value);
    });
    return url.toString();
  }
  function safeReferrer() {
    try { return document.referrer ? new URL(document.referrer).origin + "/" : ""; }
    catch (_) { return ""; }
  }
  function enable() {
    // Local reviews must not pollute the production acquisition reports.
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    enabled = true;
    window["ga-disable-G-CENYXB4MYP"] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    var campaign = null;
    if (!campaign && typeof URLSearchParams !== "undefined") {
      var query = new URLSearchParams(location.search);
      var allowed = ["brz_campinas","brz_indaiatuba","brz_santos","brz_valinhos","brz_vinhedo","brz_hortolandia","brz_sumare","brz_paulinia","brz_jundiai","brz_saopaulo"];
      if (query.get("utm_source") === "google" && query.get("utm_medium") === "cpc" && allowed.includes(query.get("utm_campaign"))) {
        campaign = { name: query.get("utm_campaign") };
      }
    }
    if (campaign) {
      window.gtag("set", "campaign_source", "google");
      window.gtag("set", "campaign_medium", "cpc");
      window.gtag("set", "campaign_name", campaign.name);
      if (new URLSearchParams(location.search).get("utm_content") === "regional_empresas") window.gtag("set", "campaign_content", "regional_empresas");
    }
    window.gtag("config", "G-CENYXB4MYP", {
      send_page_view: false,
      page_location: safeLocation(),
      page_referrer: safeReferrer(),
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    // Only allowlisted ad identifiers and the referrer origin enter analytics.
    window.gtag("event", "page_view", {
      page_location: safeLocation(),
      page_referrer: safeReferrer()
    });
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=G-CENYXB4MYP";
    document.head.appendChild(script);
  }
  var tracked = false;
  // Deskcomm origin tracking (Google Ads sale conversion). Loaded only after the visitor accepts.
  function loadOriginTracking() {
    if (tracked) return;
    tracked = true;
    var tag = document.createElement("script");
    tag.src = "https://whatsia.estudiodadebbypiercing.com.br/rastreio/v1.js";
    tag.async = true;
    tag.setAttribute("data-org", "brulezzi-transportes");
    tag.setAttribute("data-google-whatsapp", "5519992445953");
    tag.setAttribute("referrerpolicy", "no-referrer");
    tag.referrerPolicy = "no-referrer";
    document.head.appendChild(tag);
  }
  window.trackContact = function (name, origin, place, buttonId) {
    if (!enabled || typeof window.gtag !== "function") return;
    var params = {
      origem_contato: origin,
      page_path: location.pathname,
      page_location: safeLocation(),
      page_referrer: safeReferrer()
    };
    if (place) params.local_contato = place;
    // Stable editorial IDs only; never derive analytics values from form input or URLs.
    if (typeof buttonId === "string" && /^[a-z][a-z0-9_]{0,63}$/.test(buttonId)) params.botao_id = buttonId;
    window.gtag("event", name, params);
  };
  function choose(value) {
    try { localStorage.setItem(key, value); } catch (_) { /* Current visit only. */ }
    if (value === "accepted") { enable(); loadOriginTracking(); }
    else {
      enabled = false;
      window["ga-disable-G-CENYXB4MYP"] = true;
      document.cookie.split(";").forEach(function (cookie) {
        var name = cookie.split("=")[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) return;
        ["", location.hostname, "." + location.hostname].forEach(function (domain) {
          document.cookie = name + "=; Max-Age=0; path=/" + (domain ? "; domain=" + domain : "");
        });
      });
    }
    document.getElementById("privacyChoice").hidden = true;
    var button = document.getElementById("privacySettings");
    if (button && returnFocus) button.focus();
    returnFocus = false;
  }
  document.addEventListener("DOMContentLoaded", function () {
    var panel = document.createElement("section");
    panel.id = "privacyChoice";
    panel.className = "privacy-choice";
    panel.setAttribute("aria-label", "Preferências de privacidade");
    var text = document.createElement("p");
    text.textContent = "Usamos o Google Analytics para entender as visitas e os cliques de contato. Ao aceitar em Entendi, também identificamos qual anúncio levou ao seu contato. Você pode mudar isso a qualquer momento.";
    panel.appendChild(text);
    [["Entendi", "accepted"], ["Recusar", "rejected"]].forEach(function (item) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "btn btn-ghost btn-sm";
      button.textContent = item[0];
      button.addEventListener("click", function () { choose(item[1]); });
      panel.appendChild(button);
    });
    var link = document.createElement("a");
    link.href = "/privacidade/";
    link.textContent = "Como usamos os dados";
    panel.appendChild(link);
    document.body.appendChild(panel);
    var settings = document.getElementById("privacySettings");
    if (settings) settings.addEventListener("click", function () {
      returnFocus = true;
      panel.hidden = false;
      panel.querySelector("button").focus();
    });
    var choice = readChoice();
    panel.hidden = choice === "accepted" || choice === "rejected";
    // Track by default (opt-out model) — only stop if the visitor explicitly declines.
    if (choice !== "rejected") enable();
    // The origin tracking script (Deskcomm) is stricter: only after an explicit acceptance.
    if (choice === "accepted") loadOriginTracking();
  });
})();

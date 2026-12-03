document.addEventListener("DOMContentLoaded", function () {
  // Only approved campaign labels are included; never forward arbitrary query data.
  var campaignLabels = {
    brz_campinas: "BRZ-CAMPINAS",
    brz_indaiatuba: "BRZ-INDAIATUBA",
    brz_santos: "BRZ-SANTOS",
    brz_valinhos: "BRZ-VALINHOS", brz_vinhedo: "BRZ-VINHEDO",
    brz_hortolandia: "BRZ-HORTOLANDIA", brz_sumare: "BRZ-SUMARE", brz_paulinia: "BRZ-PAULINIA",
    brz_jundiai: "BRZ-JUNDIAI", brz_saopaulo: "BRZ-SAOPAULO"
  };
  var params = window.location ? new URLSearchParams(window.location.search) : { get: function () { return null; } };
  var campaignLabel = params.get("utm_source") === "google" && params.get("utm_medium") === "cpc"
    ? campaignLabels[params.get("utm_campaign")] : null;
  function labelMessage(message, skipPage) {
    var page = !skipPage && window.location && window.location.pathname ? "\nPágina: " + window.location.pathname : "";
    return message + page + (campaignLabel ? "\nReferência: " + campaignLabel + (params.get("utm_content") === "regional_empresas" ? " / regional_empresas" : "") : "");
  }
  if (campaignLabel) window.brulezziCampaign = { name: params.get("utm_campaign") };
  if (campaignLabel) {
    // Preserve only the approved campaign on same-site navigation, without identifiers.
    document.querySelectorAll('a[href]').forEach(function (link) {
      var target = new URL(link.href, window.location.href);
      if (target.origin !== window.location.origin || target.pathname === window.location.pathname) return;
      target.searchParams.set('utm_source','google');target.searchParams.set('utm_medium','cpc');
      target.searchParams.set('utm_campaign',params.get('utm_campaign'));
      if(params.get('utm_content')==='regional_empresas')target.searchParams.set('utm_content','regional_empresas');
      link.href=target.toString();
    });
    document.querySelectorAll('a[href^="https://wa.me/5519992445953"]').forEach(function (link) {
      var contactUrl = new URL(link.href);
      if (contactUrl.pathname !== "/5519992445953") return;
      contactUrl.searchParams.set("text", labelMessage(contactUrl.searchParams.get("text") || "Olá, gostaria de cotar um transporte."));
      link.href = contactUrl.toString();
    });
  }
  // The fixed WhatsApp bar appears once the opening screen (which has its own button) scrolls away.
  var bar = document.getElementById("mobileBar");
  if (bar) {
    var toggleBar = function () { bar.classList.toggle("is-visible", window.scrollY > Math.max(window.innerHeight * 0.9, 480)); };
    window.addEventListener("scroll", toggleBar, { passive: true });
    toggleBar();
  }
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  }
  if (header) {
    function updateHeader() { header.classList.toggle("scrolled", window.scrollY > 20); }
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
    });
  }
  function track(name, origin, place, buttonId) {
    if (typeof window.trackContact !== "function") return;
    if (buttonId) window.trackContact(name, origin, place, buttonId);
    else if (place) window.trackContact(name, origin, place);
    else window.trackContact(name, origin);
  }
  // Where on the page a contact click happened (added to GA4 as local_contato; origem_contato stays "link").
  var places = [[".site-header", "cabecalho"], [".whatsapp-float", "botao_flutuante"], [".mobile-bar", "barra_celular"], [".site-footer", "rodape"], [".contact-section", "secao_contato"], [".quick-quote", "cartao_cotacao"], [".article-cta", "chamada_final"], [".final", "chamada_final"], [".page-hero", "topo"], [".dispatch-hero", "topo"], [".city-hero", "topo"], [".hero", "topo"]];
  function placeOf(link) {
    for (var i = 0; i < places.length; i++) if (link.closest(places[i][0])) return places[i][1];
    return "conteudo";
  }
  document.addEventListener("click", function (event) {
    var link = event.target.closest("a");
    if (!link) return;
    var buttonId = link.getAttribute ? link.getAttribute("data-track-id") : null;
    var isWhatsapp = link.href.startsWith("https://wa.me/") || /_whatsapp$/.test(buttonId || "") || link.href.indexOf("https://whatsia.estudiodadebbypiercing.com.br/api/v1/anuncios/") === 0;
    if (isWhatsapp) track("contato_whatsapp", "link", placeOf(link), buttonId);
    if (link.href.startsWith("tel:")) track("contato_telefone", "link", placeOf(link), buttonId);
  });
});

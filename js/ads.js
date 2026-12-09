/* Paste your AdSense publisher id below, including the ca-pub- prefix.
   Leave it empty until Google approves the site. Empty slots are not real ads,
   and visits from AI crawlers are never paid. */
var PLAIN_CIRCUIT_ADSENSE = "";

(function () {
  var slots = document.querySelectorAll("[data-ad-slot]");
  if (!slots.length) return;

  if (!PLAIN_CIRCUIT_ADSENSE) {
    slots.forEach(function (slot) {
      slot.innerHTML = "<p class=\"label\">Ad space</p><p>This box stays empty until you paste your own AdSense publisher ID into js/ads.js. A visit from ChatGPT, Google’s crawler, or any other AI does not pay.</p>";
    });
    return;
  }

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(PLAIN_CIRCUIT_ADSENSE);
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);

  slots.forEach(function (slot) {
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", PLAIN_CIRCUIT_ADSENSE);
    ins.setAttribute("data-ad-slot", slot.getAttribute("data-ad-slot"));
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    slot.innerHTML = "";
    slot.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (err) {}
  });
})();

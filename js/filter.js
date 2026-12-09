(function () {
  var input = document.querySelector("[data-filter]");
  if (!input) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll("[data-card]"));
  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    cards.forEach(function (card) {
      var hay = (card.getAttribute("data-card") || "").toLowerCase();
      card.hidden = q.length > 0 && hay.indexOf(q) === -1;
    });
  });
})();

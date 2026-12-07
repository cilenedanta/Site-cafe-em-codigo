// Café em Código · Portfólio
// Lê data/news.json (o mesmo arquivo do painel) e imprime a "comanda" com uma manchete por seção.
(function () {
  "use strict";

  var body = document.getElementById("ticket-body");
  var ticket = document.getElementById("ticket");
  var stats = document.getElementById("painel-stats");
  if (!body || !ticket) return;

  var TZ = "America/Sao_Paulo";

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function pickItem(items) {
    if (!items || !items.length) return null;
    for (var i = 0; i < items.length; i++) if (items[i].lang === "pt") return items[i];
    return items[0];
  }

  function formatWhen(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    var day = new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "2-digit", timeZone: TZ }).format(d);
    var hour = new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: TZ }).format(d);
    return day + ", às " + hour;
  }

  function render(data) {
    var cats = (data.categories || []).filter(function (c) { return pickItem(c.items); });
    if (!cats.length) throw new Error("sem notícias");

    body.textContent = "";
    cats.forEach(function (c) {
      var item = pickItem(c.items);
      var row = el("div", "ticket__item");
      row.appendChild(el("span", "ticket__cat", c.label));
      var link = el("a", "ticket__news", item.title);
      link.href = item.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      row.appendChild(link);
      row.appendChild(el("span", "ticket__src", "fonte: " + item.source));
      body.appendChild(row);
    });

    var sources = (data.sources || []).filter(function (s) { return s.ok; }).length;
    var total = el("p", "ticket__total");
    total.appendChild(el("span", null, "TOTAL"));
    total.appendChild(el("span", null, cats.length + " seções, " + sources + " fontes"));
    body.appendChild(total);
    var when = formatWhen(data.generated_at);
    if (when) body.appendChild(el("p", "ticket__upd", "Coletado em " + when));
    body.appendChild(el("p", "ticket__upd", "Bom café e boa leitura."));

    if (stats && sources) {
      stats.textContent = cats.length + " seções e " + sources + " fontes monitoradas.";
    }

    // A impressão só roda uma vez e respeita "reduzir movimento" (ver style.css).
    ticket.classList.add("is-printing");
  }

  fetch("../data/news.json", { cache: "no-cache" })
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(render)
    .catch(function () {
      body.textContent = "";
      body.appendChild(el("p", "ticket__msg", "Não consegui carregar as manchetes agora. O painel completo continua disponível no link abaixo."));
    });
})();

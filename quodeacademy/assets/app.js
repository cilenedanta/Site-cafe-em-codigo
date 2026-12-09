// Quode Academy: menu mobile, filtro de cursos, formulário e animações.
(() => {
  // EDITAR: e-mail que recebe as mensagens do formulário
  const EMAIL_CONTATO = "contato@quodeacademy.com.br";

  document.getElementById("ano").textContent = new Date().getFullYear();

  // menu mobile
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  // filtro de cursos
  const chips = document.querySelectorAll(".chip");
  const cards = document.querySelectorAll("#cards .card");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      cards.forEach((card) => {
        card.hidden = f !== "todos" && !card.dataset.tags.split(" ").includes(f);
      });
    });
  });

  // "Quero saber mais" já seleciona o curso no formulário
  const select = document.getElementById("curso");
  document.querySelectorAll("[data-curso]").forEach((a) => {
    a.addEventListener("click", () => { select.value = a.dataset.curso; });
  });

  // formulário: valida e abre o e-mail já preenchido
  const form = document.getElementById("form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((el) => {
      const valid = el.checkValidity() && el.value.trim() !== "";
      el.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });
    if (!ok) {
      status.textContent = "Preencha nome e um e-mail válido.";
      status.classList.add("is-error");
      return;
    }
    const d = new FormData(form);
    const assunto = `Interesse: ${d.get("curso")}`;
    const corpo = `Nome: ${d.get("nome")}\nE-mail: ${d.get("email")}\nInteresse: ${d.get("curso")}\n\n${d.get("mensagem") || ""}`;
    window.location.href = `mailto:${EMAIL_CONTATO}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
    status.classList.remove("is-error");
    status.textContent = "Abrimos o seu e-mail com a mensagem pronta. É só enviar!";
  });

  // animação de entrada
  const els = document.querySelectorAll(".section__head, .card, .format, .pipeline li, .split > *");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
  }
})();

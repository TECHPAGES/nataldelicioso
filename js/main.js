(function () {
  "use strict";

  var form = document.getElementById("pedido");
  if (!form) return;

  var nomeEl = document.getElementById("nome");
  var emailEl = document.getElementById("email");
  var statusEl = document.getElementById("aviso");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var nome = (nomeEl.value || "").trim();
    var email = (emailEl.value || "").trim();

    statusEl.classList.remove("is-error");

    if (!nome || email.indexOf("@") < 1 || email.indexOf(".") < 3) {
      statusEl.classList.add("is-error");
      statusEl.textContent =
        "Preencha nome e um e-mail válido. O pagamento entra neste espaço depois.";
      return;
    }

    statusEl.textContent =
      nome +
      ", seu interesse foi registrado neste navegador. O botão de pagamento será ligado aqui — ainda não há cobrança.";

    try {
      localStorage.setItem(
        "natal-interesse",
        JSON.stringify({
          nome: nome,
          email: email,
          em: Date.now(),
        })
      );
    } catch (err) {
      /* storage pode estar bloqueado */
    }
  });
})();

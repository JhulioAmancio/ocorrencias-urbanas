// Tela de "Erro de conexão com o servidor".
// Quando o servidor cai ele nao consegue mandar pagina nenhuma, entao essa tela
// e montada aqui no navegador: antes de enviar um formulario ou abrir um link,
// o script testa o /ping. Se nao houver resposta, mostra a tela de erro.
(function () {
    "use strict";

    var TEMPO_LIMITE = 5000;

    function servidorOnline() {
        if (!navigator.onLine) {
            return Promise.resolve(false);
        }
        var controle = new AbortController();
        var timer = setTimeout(function () { controle.abort(); }, TEMPO_LIMITE);
        return fetch("/ping", { cache: "no-store", signal: controle.signal })
            .then(function (resposta) { return resposta.ok; })
            .catch(function () { return false; })
            .finally(function () { clearTimeout(timer); });
    }

    function mostrarErroConexao() {
        if (document.getElementById("erro-conexao")) {
            return;
        }
        var tela = document.createElement("div");
        tela.id = "erro-conexao";
        tela.className = "erro-overlay";
        tela.setAttribute("role", "alertdialog");
        tela.innerHTML =
            '<div class="erro-pagina">' +
            '  <div class="erro-icone">' +
            '    <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            '      <line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.5a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/>' +
            '      <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><line x1="12" y1="20" x2="12.01" y2="20"/>' +
            '    </svg>' +
            '  </div>' +
            '  <h1>Erro de conexão com o servidor.</h1>' +
            '  <p>Não conseguimos falar com o servidor. Verifique sua internet ou tente novamente em alguns instantes.</p>' +
            '  <div class="erro-acoes">' +
            '    <button type="button" class="botao" id="erro-conexao-tentar">Tentar novamente</button>' +
            '  </div>' +
            '  <p class="erro-status" id="erro-conexao-status"></p>' +
            '</div>';
        document.body.appendChild(tela);

        document.getElementById("erro-conexao-tentar").addEventListener("click", function () {
            var botao = this;
            var status = document.getElementById("erro-conexao-status");
            botao.disabled = true;
            status.textContent = "Testando conexão...";
            servidorOnline().then(function (ok) {
                botao.disabled = false;
                if (ok) {
                    tela.remove();
                } else {
                    status.textContent = "Ainda sem resposta do servidor.";
                }
            });
        });
    }

    function liberarBotoes(form) {
        form.querySelectorAll("[type=submit]").forEach(function (b) {
            b.disabled = false;
            b.classList.remove("carregando");
        });
    }

    // formularios: testa o servidor antes de enviar
    document.addEventListener("submit", function (e) {
        var form = e.target;
        e.preventDefault();
        form.querySelectorAll("[type=submit]").forEach(function (b) {
            b.disabled = true;
            b.classList.add("carregando");
        });
        servidorOnline().then(function (ok) {
            if (ok) {
                form.submit();
            } else {
                liberarBotoes(form);
                mostrarErroConexao();
            }
        });
    });

    // links internos: testa o servidor antes de trocar de pagina
    document.addEventListener("click", function (e) {
        var link = e.target.closest("a");
        if (!link || !link.href || link.target === "_blank" || link.origin !== location.origin
            || link.getAttribute("href").charAt(0) === "#" || link.href.indexOf("javascript:") === 0
            || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) {
            return;
        }
        e.preventDefault();
        servidorOnline().then(function (ok) {
            if (ok) {
                location.href = link.href;
            } else {
                mostrarErroConexao();
            }
        });
    });

    window.addEventListener("offline", mostrarErroConexao);

    // ao voltar pelo botao do navegador, reativa os botoes de envio
    window.addEventListener("pageshow", function () {
        document.querySelectorAll("form").forEach(liberarBotoes);
    });

    // marca no menu a pagina atual
    document.addEventListener("DOMContentLoaded", function () {
        document.querySelectorAll(".menu a").forEach(function (a) {
            if (a.pathname === location.pathname) {
                a.classList.add("ativo");
            }
        });
    });
})();

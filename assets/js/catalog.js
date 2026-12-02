
(function () {
  "use strict";

  document.addEventListener("click", function (evento) {
    var link = evento.target.closest('a[href="#"]');
    if (link) {
      evento.preventDefault();
    }
  });

  
  document.querySelectorAll("[data-inativo]").forEach(function (area) {

    area.addEventListener("click", function (evento) {
      evento.preventDefault();
    });


    area.addEventListener("mousedown", function (evento) {
      if (evento.target.closest("select")) {
        evento.preventDefault();
      }
    });


    area.addEventListener("keydown", function (evento) {
      if (evento.target.closest("select") && evento.key !== "Tab") {
        evento.preventDefault();
      }
    });
  });

  var botaoTeclados = document.getElementById("botao-teclados");
  var submenuTeclados = document.getElementById("submenu-teclados");

  function abrirSubmenu() {
    submenuTeclados.hidden = false;
    botaoTeclados.setAttribute("aria-expanded", "true");
  }

  function fecharSubmenu() {
    submenuTeclados.hidden = true;
    botaoTeclados.setAttribute("aria-expanded", "false");
  }

  if (botaoTeclados && submenuTeclados) {
    botaoTeclados.addEventListener("click", function () {
      if (submenuTeclados.hidden) {
        abrirSubmenu();
      } else {
        fecharSubmenu();
      }
    });


    document.addEventListener("click", function (evento) {
      if (!submenuTeclados.hidden && !evento.target.closest(".menu-item--dropdown")) {
        fecharSubmenu();
      }
    });

    submenuTeclados.addEventListener("click", function (evento) {
      if (evento.target.closest("a")) {
        fecharSubmenu();
      }
    });

    document.addEventListener("keydown", function (evento) {
      if (evento.key === "Escape" && !submenuTeclados.hidden) {
        fecharSubmenu();
        botaoTeclados.focus();
      }
    });
  }

  var CHAVE_FAVORITOS = "keyvault:favoritos";

  function lerFavoritos() {
    try {
      return JSON.parse(localStorage.getItem(CHAVE_FAVORITOS)) || [];
    } catch (erro) {
      return [];
    }
  }

  function salvarFavoritos(lista) {
    try {
      localStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(lista));
    } catch (erro) {

    }
  }

  var favoritos = lerFavoritos();

  document.querySelectorAll(".favorito").forEach(function (botao) {
    var id = botao.dataset.produto;

    if (favoritos.indexOf(id) !== -1) {
      botao.setAttribute("aria-pressed", "true");
    }

    botao.addEventListener("click", function () {
      var ativo = botao.getAttribute("aria-pressed") === "true";
      botao.setAttribute("aria-pressed", String(!ativo));

      if (ativo) {
        favoritos = favoritos.filter(function (item) {
          return item !== id;
        });
      } else if (favoritos.indexOf(id) === -1) {
        favoritos.push(id);
      }
      salvarFavoritos(favoritos);
    });
  });

  
  document.querySelectorAll(".card-imagem img").forEach(function (img) {
    function marcarAusente() {
      var caixa = img.closest(".card-imagem");
      caixa.classList.add("sem-imagem");
      caixa.dataset.arquivo = img.getAttribute("src");
    }

    img.addEventListener("error", marcarAusente);

    if (img.complete && img.naturalWidth === 0) {
      marcarAusente();
    }
  });

  
  var seletorOrdenar = document.getElementById("ordenar");
  var gradeProdutos = document.querySelector(".grade-produtos");
  var cardsProdutos = Array.prototype.slice.call(gradeProdutos.querySelectorAll(".card"));
  var comparadorTexto = new Intl.Collator("pt-BR", { sensitivity: "base", numeric: true });

  function porRelevancia(a, b) {
    return Number(a.dataset.relevancia) - Number(b.dataset.relevancia);
  }

  var criteriosOrdem = {
    "relevancia": porRelevancia,
    "preco-asc": function (a, b) { return Number(a.dataset.preco) - Number(b.dataset.preco); },
    "preco-desc": function (a, b) { return Number(b.dataset.preco) - Number(a.dataset.preco); },
    "nome-asc": function (a, b) { return comparadorTexto.compare(a.dataset.nome, b.dataset.nome); },
    "nome-desc": function (a, b) { return comparadorTexto.compare(b.dataset.nome, a.dataset.nome); }
  };

  function ordenarProdutos() {
    var criterio = criteriosOrdem[seletorOrdenar.value] || porRelevancia;
    cardsProdutos
      .slice()
      .sort(function (a, b) { return criterio(a, b) || porRelevancia(a, b); })
      .forEach(function (card) { gradeProdutos.appendChild(card); });
  }

  if (seletorOrdenar && gradeProdutos) {
    seletorOrdenar.addEventListener("change", ordenarProdutos);
  }



  document.querySelectorAll(".filtro-toggle").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var corpo = document.getElementById(botao.getAttribute("aria-controls"));
      var aberto = botao.getAttribute("aria-expanded") === "true";
      botao.setAttribute("aria-expanded", String(!aberto));
      corpo.hidden = aberto;
    });
  });


  function marcarChip(chip, ativo) {
    chip.classList.toggle("chip--ativo", ativo);
    chip.setAttribute("aria-pressed", String(ativo));
  }

  var grupoTipo = document.querySelector(".subfiltros-tipo");
  var grupoFormato = document.querySelector(".subfiltros-formato");

  if (grupoTipo) {
    grupoTipo.addEventListener("click", function (evento) {
      var chip = evento.target.closest(".chip");
      if (!chip) return;
      grupoTipo.querySelectorAll(".chip").forEach(function (outro) {
        marcarChip(outro, outro === chip);
      });
    });
  }

  if (grupoFormato) {
    grupoFormato.addEventListener("click", function (evento) {
      var chip = evento.target.closest(".chip");
      if (!chip) return;
      var jaAtivo = chip.classList.contains("chip--ativo");
      grupoFormato.querySelectorAll(".chip").forEach(function (outro) {
        marcarChip(outro, outro === chip && !jaAtivo);
      });
    });
  }

 
  var faixaPreco = document.querySelector(".faixa-preco");
  var barraMin = document.getElementById("preco-min");
  var barraMax = document.getElementById("preco-max");
  var textoMin = document.getElementById("preco-min-texto");
  var textoMax = document.getElementById("preco-max-texto");
  var PASSO_PRECO = 50;

  function formatarPreco(valor) {
    return "R$ " + Number(valor).toLocaleString("pt-BR");
  }

  function atualizarFaixa() {
    var limite = Number(barraMin.max);
    faixaPreco.style.setProperty("--min", Number(barraMin.value) / limite);
    faixaPreco.style.setProperty("--max", Number(barraMax.value) / limite);
    textoMin.value = formatarPreco(barraMin.value);
    textoMax.value = formatarPreco(barraMax.value);

  
    barraMin.style.zIndex = Number(barraMin.value) > limite / 2 ? 3 : 2;
    barraMax.style.zIndex = 2;
  }

  function definirPreco(qual, valor) {
    var minimo = Number(barraMin.value);
    var maximo = Number(barraMax.value);
    var limite = Number(barraMin.max);

    if (qual === "min") {
      minimo = Math.max(0, Math.min(valor, maximo - PASSO_PRECO));
    } else {
      maximo = Math.min(limite, Math.max(valor, minimo + PASSO_PRECO));
    }
    barraMin.value = minimo;
    barraMax.value = maximo;
    atualizarFaixa();
  }

  if (faixaPreco && barraMin && barraMax && textoMin && textoMax) {
    barraMin.addEventListener("input", function () { definirPreco("min", Number(barraMin.value)); });
    barraMax.addEventListener("input", function () { definirPreco("max", Number(barraMax.value)); });

    [["min", textoMin], ["max", textoMax]].forEach(function (par) {
      var qual = par[0];
      var campo = par[1];

      campo.addEventListener("focus", function () { campo.select(); });

      campo.addEventListener("change", function () {
        var digitos = campo.value.replace(/\D/g, "");
        if (digitos === "") {
          atualizarFaixa(); // volta ao valor anterior
          return;
        }
        definirPreco(qual, Number(digitos));
      });
    });

    atualizarFaixa();
  }


  var TOTAL_PRODUTOS = 127;
  var POR_PAGINA = 8;
  var TOTAL_PAGINAS = 12; // igual ao layout original; com produtos reais use Math.ceil(TOTAL_PRODUTOS / POR_PAGINA)
  var paginaAtual = 1;

  var navPaginacao = document.getElementById("paginacao");
  var textoInicio = document.getElementById("pag-inicio");
  var textoFim = document.getElementById("pag-fim");
  var textoTotal = document.getElementById("pag-total");
  var textoTotalTopo = document.getElementById("total-produtos");
  var topoCatalogo = document.getElementById("topo-catalogo");

  function paginasVisiveis(atual, total) {
    var conjunto = {};
    [1, total, atual - 1, atual, atual + 1].forEach(function (n) {
      if (n >= 1 && n <= total) conjunto[n] = true;
    });
    if (atual <= 2) { conjunto[2] = true; conjunto[3] = true; }
    if (atual >= total - 1) { conjunto[total - 2] = true; conjunto[total - 1] = true; }

    var numeros = Object.keys(conjunto).map(Number).sort(function (a, b) { return a - b; });

    // Se faltar só um número entre dois, mostra o número em vez de "..."
    var lista = [];
    numeros.forEach(function (n, i) {
      if (i > 0) {
        var anterior = numeros[i - 1];
        if (n - anterior === 2) {
          lista.push(anterior + 1);
        } else if (n - anterior > 2) {
          lista.push("...");
        }
      }
      lista.push(n);
    });
    return lista;
  }

  function criarBotao(texto, classes, atributos) {
    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = classes;
    botao.textContent = texto;
    Object.keys(atributos || {}).forEach(function (nome) {
      botao.setAttribute(nome, atributos[nome]);
    });
    return botao;
  }

  function desenharPaginacao() {
    navPaginacao.textContent = "";

    var anterior = criarBotao("‹", "pag-btn pag-seta", {
      "data-acao": "anterior",
      "aria-label": "Página anterior"
    });
    anterior.disabled = paginaAtual === 1;
    navPaginacao.appendChild(anterior);

    paginasVisiveis(paginaAtual, TOTAL_PAGINAS).forEach(function (item) {
      if (item === "...") {
        var reticencias = document.createElement("span");
        reticencias.className = "pag-reticencias";
        reticencias.setAttribute("aria-hidden", "true");
        reticencias.textContent = "...";
        navPaginacao.appendChild(reticencias);
        return;
      }

      var ativa = item === paginaAtual;
      var botao = criarBotao(item, "pag-btn" + (ativa ? " pag-btn--ativo" : ""), {
        "data-pagina": item,
        "aria-label": "Página " + item
      });
      if (ativa) botao.setAttribute("aria-current", "page");
      navPaginacao.appendChild(botao);
    });

    var proxima = criarBotao("→", "pag-btn pag-seta", {
      "data-acao": "proxima",
      "aria-label": "Próxima página"
    });
    proxima.disabled = paginaAtual === TOTAL_PAGINAS;
    navPaginacao.appendChild(proxima);

    var inicio = (paginaAtual - 1) * POR_PAGINA + 1;
    var fim = Math.min(paginaAtual * POR_PAGINA, TOTAL_PRODUTOS);
    textoInicio.textContent = inicio;
    textoFim.textContent = fim;
  }

  function irParaPagina(numero) {
    if (numero < 1 || numero > TOTAL_PAGINAS || numero === paginaAtual) return;
    paginaAtual = numero;
    desenharPaginacao();

    var atual = navPaginacao.querySelector('[aria-current="page"]');
    if (atual) atual.focus({ preventScroll: true });

    var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    topoCatalogo.scrollIntoView({ behavior: reduzirMovimento ? "auto" : "smooth", block: "start" });
  }

  if (navPaginacao) {
    textoTotal.textContent = TOTAL_PRODUTOS;
    textoTotalTopo.textContent = TOTAL_PRODUTOS;
    desenharPaginacao();

    navPaginacao.addEventListener("click", function (evento) {
      var botao = evento.target.closest("button");
      if (!botao || botao.disabled) return;

      if (botao.dataset.pagina) {
        irParaPagina(Number(botao.dataset.pagina));
      } else if (botao.dataset.acao === "anterior") {
        irParaPagina(paginaAtual - 1);
      } else if (botao.dataset.acao === "proxima") {
        irParaPagina(paginaAtual + 1);
      }
    });
  }
})();

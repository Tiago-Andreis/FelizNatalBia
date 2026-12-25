// =======================================================
// EDITE APENAS ESTE BLOCO PARA PERSONALIZAR O SITE
// =======================================================
const CONFIG = {
  badgeHero: "Edição limitada de Natal 🎄",
  tituloHero: "Feliz Natal, Bia! 🎀",
  subtituloHero:
    "Nada exagerado, prometo, eu acho. Só um presente diferente de dizer que eu gosto muito de você, de conversar e passar tempo contigo.",
  textoBotaoHero: "Abrir o presente",

  // Formato ISO com fuso horário de Brasília (-03:00)
  dataInicio: "2026-09-26T22:30:00-03:00",
  tituloContador: "Desde que a nossa conversa virou parte boa do meu dia",

  // 4 a 6 cartões clicáveis
  cartoes: [
    {
      titulo: "Cartão 01",
      frente: "Toca aqui",
      verso: "Você deixa bobo de feliz dia só de mandar uma mensagem.",
    },
    {
      titulo: "Cartão 02",
      frente: "Toca aqui",
      verso: "Fico feliz com as conversas aleatórias, reclamações, vendo você fazendo as unhas, comendo ou até em vídeos onde você não fala nada apenas lota de informação sem palavra nenhuma no vídeo.",
    },
    {
      titulo: "Cartão 03",
      frente: "Toca aqui",
      verso: "Adoro o jeito fácil como eu acabo perdendo a noção do tempo quando a gente se vê.",
    },
    {
      titulo: "Cartão 04",
      frente: "Toca aqui",
      verso: "Spoiler: essa página também serve como desculpa oficial para se encontrar de novo depois de hoje.",
    },
  ],

  // Mini quiz (deixe [] se quiser esconder)
  quiz: [
    {
      pergunta: "Qual é a chance de eu ter ficado sorrindo enquanto montava isso aqui?",
      opcoes: ["Zero, eu sou uma muralha de ferro sem emoções", "Uns 67,35%", "Provavelmente estou sorrindo até agora na verdade KKKKK"],
      correta: 2,
      feedbackAcerto: "Acertou. E eu ainda conferi se ficou bom no celular.",
      feedbackErro: "Subestimou demais, era bem alta mesmo.",
    },
    {
      pergunta: "Quando a gente sai, qual é a melhor parte?",
      opcoes: ["Os lugares", "A Beatriz Martins Melchioretto ", "Ir embora cedo KKKKK", "Suas unhas", "A comida"],
      correta: 1,
      feedbackAcerto: "Resposta correta. Suas unhas já fazem parte do 'você'.",
      feedbackErro: "Quase, mas você é o que mais importa.",
    },
    {
      pergunta: "O que acontece se você disser sim pro próximo convite ali embaixo?",
      opcoes: [
        "Ganha um saida aleatória pra fazer algo",
        "Da uma risada provavelmente",
        "Talvez Ganhe uns vermelhos, com todo respeito",
        "Vamos ficar conversando no carro depois",
        "Receba todo o meu carinho e atenção possível",
        "Umas cócegas que te incômodam em baixo do braço, desculpa é mais forte do que eu, mas vou parar um dia",
        "Todas as opções",
      ],
      correta: 6,
      feedbackAcerto: "É era tudo mesmo, você esta completamente certa.",
      feedbackErro: "Passou perto, eu espero que seja tudo.",
    },
  ],

  // Fotos (caminhos relativos). Deixe [] para ocultar a galeria inteira.
  // Se quiser usar, crie a pasta "img" na raiz e suba os arquivos lá.
  fotos: [],
  // Exemplo quando subir fotos:
  // fotos: [
  //   { src: "./img/foto1.jpg", legenda: "Um dia bom desses" },
  //   { src: "./img/foto2.jpg", legenda: "A gente precisando repetir" },
  // ],

  // Música do Spotify (opcional). Deixe "" para ocultar a seção.
  // No Spotify: Compartilhar -> Incorporar faixa -> copie só a URL dentro de src="..."
  spotifyEmbedUrl: "https://open.spotify.com/embed/track/6t7WriKgVszATnrdBKSUAf?utm_source=generator&si=074ffb725eeb4202",
  spotifyTitulo: "Uma faixa que combina com a vibe daqui (ta em coreano não tenho certeza):",

  // Opções do vale-rolê no final
  roles: [
    {
      id: "cafe",
      label: "Café e conversa sem pressa",
      descricao: "Leve, tranquilo e sem hora pra acabar. Você não gosta de café, eu pego um cappucino ou um milkshake pra você",
    },
    {
      id: "jantar",
      label: "Pizza, hambúrguer OU MACARRÃO!",
      descricao: "Clássico que nunca falha e se quiser eu cozinho.",
    },
    { id: "filminho",
      label: "Qualquer um que você queira",
      descricao: "Cinema, em casa, no celular onde for e se quiser você pode fazer crochê e ter o Orlando Bloom",
    },
    { id: "Passeio no parque",
      label: "Esse acho díficil ser escolhido",
      descricao: "MAAAAAs pode ser parque aqueles que tem plantas ou aqueles que tem brinquedos.... Evolution....",
    },
    {
      id: "surpresa",
      label: "Você escolhe na hora",
      descricao: "Modo 'o roteiro se cria na hora' ativado.",
    },
  ],

  // Opcional: somente números com DDI + DDD + número (ex: "5541999999999").
  // Se deixar "", o botão do WhatsApp fica oculto e sobra só "Copiar mensagem".
  whatsappNumero: "",

  assinatura: "Feito por Eu",
};

// =======================================================
// LÓGICA DA PÁGINA
// =======================================================

function initHero() {
  document.getElementById("hero-badge").textContent = CONFIG.badgeHero;
  document.getElementById("hero-titulo").textContent = CONFIG.tituloHero;
  document.getElementById("hero-subtitulo").textContent = CONFIG.subtituloHero;
  document.getElementById("hero-cta").textContent = CONFIG.textoBotaoHero;
  document.getElementById("footer-assinatura").textContent = CONFIG.assinatura;
}

function initContador() {
  document.getElementById("contador-titulo").textContent = CONFIG.tituloContador;

  const diasEl = document.getElementById("dias");
  const horasEl = document.getElementById("horas");
  const minEl = document.getElementById("minutos");
  const segEl = document.getElementById("segundos");
  const inicioMs = Date.parse(CONFIG.dataInicio);

  function atualizar() {
    if (Number.isNaN(inicioMs)) return;

    const diff = Math.max(0, Date.now() - inicioMs);
    const totalSeg = Math.floor(diff / 1000);
    const dias = Math.floor(totalSeg / 86400);
    const horas = Math.floor((totalSeg % 86400) / 3600);
    const minutos = Math.floor((totalSeg % 3600) / 60);
    const segundos = totalSeg % 60;

    diasEl.textContent = String(dias);
    horasEl.textContent = String(horas).padStart(2, "0");
    minEl.textContent = String(minutos).padStart(2, "0");
    segEl.textContent = String(segundos).padStart(2, "0");
  }

  atualizar();
  setInterval(atualizar, 1000);
}

function initCartoes() {
  const grid = document.getElementById("cartoes-grid");

  CONFIG.cartoes.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "motivo-btn";
    btn.setAttribute("aria-expanded", "false");

    const titulo = document.createElement("span");
    titulo.className = "motivo-titulo";
    titulo.textContent = item.titulo;

    const texto = document.createElement("span");
    texto.className = "motivo-texto";
    texto.textContent = item.frente;

    btn.append(titulo, texto);

    btn.addEventListener("click", () => {
      const aberto = btn.classList.toggle("aberto");
      btn.setAttribute("aria-expanded", String(aberto));
      texto.textContent = aberto ? item.verso : item.frente;
    });

    grid.appendChild(btn);
  });
}

function initQuiz() {
  const section = document.getElementById("quiz");
  if (!CONFIG.quiz.length) {
    section.hidden = true;
    return;
  }

  const progressoEl = document.getElementById("quiz-progresso");
  const perguntaEl = document.getElementById("quiz-pergunta");
  const opcoesEl = document.getElementById("quiz-opcoes");
  const feedbackEl = document.getElementById("quiz-feedback");
  const proximoBtn = document.getElementById("quiz-proximo");
  const cardEl = document.getElementById("quiz-card");
  const resultadoEl = document.getElementById("quiz-resultado");
  const placarEl = document.getElementById("quiz-placar");
  const msgFinalEl = document.getElementById("quiz-mensagem-final");
  const reiniciarBtn = document.getElementById("quiz-reiniciar");

  let indice = 0;
  let acertos = 0;

  function renderPergunta() {
    const atual = CONFIG.quiz[indice];
    progressoEl.textContent = `${indice + 1} / ${CONFIG.quiz.length}`;
    perguntaEl.textContent = atual.pergunta;
    opcoesEl.replaceChildren();
    feedbackEl.hidden = true;
    proximoBtn.hidden = true;
    cardEl.hidden = false;
    resultadoEl.hidden = true;

    atual.opcoes.forEach((opcao, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opcao";
      btn.textContent = opcao;

      btn.addEventListener("click", () => responder(i));
      opcoesEl.appendChild(btn);
    });
  }

  function responder(escolha) {
    const atual = CONFIG.quiz[indice];
    const botoes = opcoesEl.querySelectorAll(".quiz-opcao");

    botoes.forEach((btn, i) => {
      btn.disabled = true;
      if (i === atual.correta) {
        btn.classList.add("correta");
      } else if (i === escolha) {
        btn.classList.add("errada");
      }
    });

    if (escolha === atual.correta) {
      acertos += 1;
      feedbackEl.textContent = atual.feedbackAcerto;
    } else {
      feedbackEl.textContent = atual.feedbackErro;
    }

    feedbackEl.hidden = false;
    proximoBtn.textContent =
      indice === CONFIG.quiz.length - 1 ? "Ver resultado" : "Próxima pergunta";
    proximoBtn.hidden = false;
  }

  function mostrarResultado() {
    cardEl.hidden = true;
    resultadoEl.hidden = false;
    placarEl.textContent = `${acertos} de ${CONFIG.quiz.length}`;

    if (acertos === CONFIG.quiz.length) {
      msgFinalEl.textContent = "Gabaritou. Já pode escolher o próximo rolê ali embaixo.";
      soltarConfetes();
    } else if (acertos >= Math.ceil(CONFIG.quiz.length / 2)) {
      msgFinalEl.textContent = "Foi muito bem. Já garantiu moral pra escolher o próximo rolê.";
    } else {
      msgFinalEl.textContent = "Vale pela diversão — o convite aqui embaixo continua valendo igual.";
    }
  }

  proximoBtn.addEventListener("click", () => {
    if (indice < CONFIG.quiz.length - 1) {
      indice += 1;
      renderPergunta();
    } else {
      mostrarResultado();
    }
  });

  reiniciarBtn.addEventListener("click", () => {
    indice = 0;
    acertos = 0;
    renderPergunta();
  });

  renderPergunta();
}

function initGaleria() {
  if (!CONFIG.fotos.length) return;

  const section = document.getElementById("galeria");
  const grid = document.getElementById("galeria-grid");

  CONFIG.fotos.forEach((foto) => {
    const figure = document.createElement("figure");
    figure.className = "foto-card";

    const img = document.createElement("img");
    img.src = foto.src;
    img.alt = foto.legenda || "Foto";
    img.loading = "lazy";

    img.addEventListener("error", () => {
      const placeholder = document.createElement("div");
      placeholder.className = "foto-placeholder";
      placeholder.textContent = `Adicione o arquivo em ${foto.src}`;
      img.replaceWith(placeholder);
    });

    const caption = document.createElement("figcaption");
    caption.textContent = foto.legenda || "";

    figure.append(img, caption);
    grid.appendChild(figure);
  });

  section.hidden = false;
}

function initMusica() {
  const url = CONFIG.spotifyEmbedUrl.trim();
  if (!url.startsWith("https://open.spotify.com/embed/")) return;

  const section = document.getElementById("musica");
  const titulo = document.getElementById("musica-titulo");
  const btn = document.getElementById("musica-btn");
  const container = document.getElementById("musica-container");

  titulo.textContent = CONFIG.spotifyTitulo;
  section.hidden = false;

  btn.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    iframe.src = url;
    iframe.height = "152";
    iframe.allow =
      "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    iframe.loading = "lazy";
    iframe.title = "Player do Spotify";

    container.replaceChildren(iframe);
    container.hidden = false;
    btn.hidden = true;
  });
}

function initConvite() {
  const grid = document.getElementById("roles-grid");
  const confirmarBtn = document.getElementById("btn-confirmar");
  const avisoEl = document.getElementById("convite-aviso");
  const respostaBox = document.getElementById("convite-resposta");
  const respostaTexto = document.getElementById("convite-texto");
  const copiarBtn = document.getElementById("btn-copiar");
  const whatsappLink = document.getElementById("btn-whatsapp");
  const copiarStatus = document.getElementById("copiar-status");

  let selecionado = null;
  let mensagemFinal = "";

  CONFIG.roles.forEach((role) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "role-btn";
    btn.setAttribute("aria-pressed", "false");

    const strong = document.createElement("strong");
    strong.textContent = role.label;

    const span = document.createElement("span");
    span.textContent = role.descricao;

    btn.append(strong, span);

    btn.addEventListener("click", () => {
      selecionado = role;
      avisoEl.hidden = true;
      grid.querySelectorAll(".role-btn").forEach((el) => {
        el.classList.remove("selecionado");
        el.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("selecionado");
      btn.setAttribute("aria-pressed", "true");
    });

    grid.appendChild(btn);
  });

  confirmarBtn.addEventListener("click", () => {
    if (!selecionado) {
      avisoEl.textContent = "Escolhe uma opção ali em cima primeiro.";
      avisoEl.hidden = false;
      return;
    }

    mensagemFinal = `Abri o site e escolhi: ${selecionado.label}. Quando vamos?`;
    respostaTexto.textContent = `Perfeito — "${selecionado.label}" anotado. Agora é só me mandar essa resposta:`;
    respostaBox.hidden = false;
    copiarStatus.textContent = "";

    const numeroLimpo = CONFIG.whatsappNumero.replace(/\D/g, "");
    if (numeroLimpo) {
      whatsappLink.href = `https://wa.me/${numeroLimpo}?text=${encodeURIComponent(mensagemFinal)}`;
      whatsappLink.hidden = false;
    }

    soltarConfetes();
  });

  copiarBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(mensagemFinal);
      copiarStatus.textContent = "Mensagem copiada — só colar na conversa.";
    } catch {
      const area = document.createElement("textarea");
      area.value = mensagemFinal;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
      copiarStatus.textContent = "Mensagem copiada.";
    }
  });
}

function soltarConfetes() {
  const layer = document.getElementById("confete-layer");
  const cores = ["#c92a70", "#f06595", "#faa2c1", "#ffd4e8", "#f5c26b"];

  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confete";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = cores[i % cores.length];
    piece.style.setProperty("--desvio", `${(Math.random() - 0.5) * 140}px`);
    piece.style.setProperty("--rot", `${360 + Math.random() * 540}deg`);
    piece.style.setProperty("--dur", `${1.8 + Math.random() * 1.1}s`);
    piece.style.setProperty("--delay", `${Math.random() * 0.25}s`);

    piece.addEventListener("animationend", () => piece.remove());
    layer.appendChild(piece);
  }
}
function initNeve() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const layer = document.createElement("div");
  layer.id = "neve-layer";
  layer.setAttribute("aria-hidden", "true");
  document.body.prepend(layer);

  const simbolos = ["❄\uFE0E", "✦", "✧", "•"];
  const cores = ["#e87aa8", "#f09bc0", "#d9a441", "#c92a70"];

  for (let i = 0; i < 20; i++) {
    const floco = document.createElement("span");
    floco.className = "floco";
    floco.textContent = simbolos[i % simbolos.length];
    floco.style.left = `${Math.random() * 100}%`;
    floco.style.fontSize = `${10 + Math.random() * 10}px`;
    floco.style.color = cores[i % cores.length];
    floco.style.setProperty("--dur", `${7 + Math.random() * 6}s`);
    floco.style.setProperty("--delay", `-${Math.random() * 10}s`);
    floco.style.setProperty("--desvio", `${(Math.random() - 0.5) * 80}px`);
    layer.appendChild(floco);
  }
}

initNeve();
initHero();
initContador();
initCartoes();
initQuiz();
initGaleria();
initMusica();
initConvite();

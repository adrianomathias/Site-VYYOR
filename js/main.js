const raiz = document.documentElement;
const topo = document.querySelector(".topo");
const menu = document.getElementById("menu");
const hamburguer = document.getElementById("hamburguer");
const tema = document.getElementById("tema");
const metaTema = document.querySelector('meta[name="theme-color"]');
const video = document.querySelector(".hero video");
const ano = document.getElementById("ano");
const menuMobile = window.matchMedia("(max-width: 960px)");
const movimentoReduzido = window.matchMedia("(prefers-reduced-motion: reduce)");
const topoFixo = Boolean(topo && topo.classList.contains("fixo"));

const menuAberto = () => Boolean(menu && menu.classList.contains("aberto"));

const atualizarTopo = () => {
  if (!topo) return;
  topo.classList.toggle("solido", topoFixo || window.scrollY > 40 || menuAberto());
};

const alternarMenu = (abrir, devolverFoco = false) => {
  if (!menu || !hamburguer) return;
  menu.classList.toggle("aberto", abrir);
  hamburguer.setAttribute("aria-expanded", String(abrir));
  hamburguer.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
  atualizarTopo();
  if (!abrir && devolverFoco) hamburguer.focus();
};

const aplicarTema = () => {
  const escuro = raiz.dataset.theme === "dark";
  if (metaTema) metaTema.setAttribute("content", escuro ? "#000000" : "#ffffff");
  if (!tema) return;
  tema.setAttribute("aria-pressed", String(escuro));
  tema.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
};

if (hamburguer && menu) {
  hamburguer.addEventListener("click", () => alternarMenu(!menuAberto()));

  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) alternarMenu(false);
  });

  document.addEventListener("click", (e) => {
    if (!menuAberto()) return;
    if (topo && !topo.contains(e.target)) alternarMenu(false);
  });

  if (topo) {
    topo.addEventListener("focusout", (e) => {
      if (!menuAberto() || !menuMobile.matches) return;
      if (e.relatedTarget && !topo.contains(e.relatedTarget)) alternarMenu(false);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuAberto()) alternarMenu(false, true);
  });

  const aoMudarTela = () => {
    if (!menuMobile.matches) alternarMenu(false);
  };

  if (menuMobile.addEventListener) menuMobile.addEventListener("change", aoMudarTela);
  else if (menuMobile.addListener) menuMobile.addListener(aoMudarTela);
}

if (topo) {
  atualizarTopo();
  window.addEventListener("scroll", atualizarTopo, { passive: true });
}

if (tema) {
  tema.addEventListener("click", () => {
    raiz.dataset.theme = raiz.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", raiz.dataset.theme);
    } catch (e) {}
    aplicarTema();
  });
}

aplicarTema();

const surgir = document.querySelectorAll(".surge");

if (surgir.length) {
  if ("IntersectionObserver" in window && !movimentoReduzido.matches) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      });
    }, { threshold: 0.15 });

    surgir.forEach((el) => observador.observe(el));
  } else {
    surgir.forEach((el) => el.classList.add("visivel"));
  }
}

if (video) {
  const fonte = video.querySelector("source");
  const conexao = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const economizar = Boolean(conexao && (conexao.saveData || /^(slow-)?2g$/.test(conexao.effectiveType || "")));
  let visivel = true;
  let ativo = !movimentoReduzido.matches && !economizar;

  const ocultarVideo = () => {
    video.hidden = true;
  };

  const tocar = () => {
    if (!ativo || !visivel || document.hidden || video.hidden) return;
    const reproducao = video.play();
    if (reproducao && typeof reproducao.catch === "function") reproducao.catch(() => {});
  };

  const atualizarReproducao = () => {
    if (ativo && visivel && !document.hidden) {
      tocar();
      return;
    }
    if (!video.paused) video.pause();
  };

  video.addEventListener("error", ocultarVideo);
  if (fonte) fonte.addEventListener("error", ocultarVideo);

  video.muted = true;

  if (!ativo) {
    video.autoplay = false;
    video.removeAttribute("autoplay");
    if (!video.paused) video.pause();
  }

  if ("IntersectionObserver" in window) {
    const observadorVideo = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        visivel = entrada.isIntersecting;
        atualizarReproducao();
      });
    }, { threshold: 0.05 });

    observadorVideo.observe(video);
  }

  document.addEventListener("visibilitychange", atualizarReproducao);

  const aoMudarMovimento = () => {
    ativo = !movimentoReduzido.matches && !economizar;
    if (!ativo) {
      video.autoplay = false;
      video.removeAttribute("autoplay");
    }
    atualizarReproducao();
  };

  if (movimentoReduzido.addEventListener) movimentoReduzido.addEventListener("change", aoMudarMovimento);
  else if (movimentoReduzido.addListener) movimentoReduzido.addListener(aoMudarMovimento);

  tocar();
}

const cursor = document.querySelector(".cursor");
const ponteiroFino = window.matchMedia("(hover: hover) and (pointer: fine)");

if (cursor && ponteiroFino.matches && !movimentoReduzido.matches) {
  let alvoX = -100;
  let alvoY = -100;
  let posX = -100;
  let posY = -100;
  let visivel = false;
  let quadro = 0;

  const animar = () => {
    posX += (alvoX - posX) * 0.18;
    posY += (alvoY - posY) * 0.18;
    cursor.style.transform = "translate3d(" + posX + "px, " + posY + "px, 0)";
    if (visivel && (Math.abs(alvoX - posX) > 0.1 || Math.abs(alvoY - posY) > 0.1)) {
      quadro = requestAnimationFrame(animar);
      return;
    }
    quadro = 0;
  };

  const seguir = () => {
    if (!quadro) quadro = requestAnimationFrame(animar);
  };

  const esconder = () => {
    visivel = false;
    cursor.classList.remove("ativo");
    cursor.classList.remove("sobre");
  };

  document.addEventListener("pointermove", (e) => {
    alvoX = e.clientX;
    alvoY = e.clientY;
    if (!visivel) {
      visivel = true;
      posX = alvoX;
      posY = alvoY;
      cursor.classList.add("ativo");
    }
    seguir();
  }, { passive: true });

  document.documentElement.addEventListener("mouseleave", esconder);
  window.addEventListener("blur", esconder);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) esconder();
  });

  document.addEventListener("pointerover", (e) => {
    cursor.classList.toggle("sobre", Boolean(e.target.closest("a, button")));
  }, { passive: true });
}

if (ano) ano.textContent = String(new Date().getFullYear());

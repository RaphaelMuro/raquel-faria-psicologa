{
  const flutuante = document.querySelector(".flutuante");
  const visiveis = new Set();

  const observadorBotao = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (isIntersecting) visiveis.add(target);
      else visiveis.delete(target);
    }
    flutuante.classList.toggle("escondido", visiveis.size > 0);
  });

  for (const botoes of document.querySelectorAll(".botoes")) {
    observadorBotao.observe(botoes);
  }

  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observadorFotos = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          if (!isIntersecting) continue;
          target.classList.remove("espera");
          observadorFotos.unobserve(target);
        }
      },
      { threshold: 0.2 },
    );

    for (const foto of document.querySelectorAll(".revelar")) {
      foto.classList.add("espera");
      observadorFotos.observe(foto);
    }
  }
}

let slideAtual = 0;

function mudarSlide(direcao) {
  const trilho = document.querySelector(".carrossel-trilho");
  const totalSlides = document.querySelectorAll(".banner-img").length;

  slideAtual += direcao;

  if (slideAtual >= totalSlides) {
    slideAtual = 0;
  } else if (slideAtual < 0) {
    slideAtual = totalSlides - 1;
  }

  trilho.style.transform = `translateX(-${slideAtual * 100}%)`;
}

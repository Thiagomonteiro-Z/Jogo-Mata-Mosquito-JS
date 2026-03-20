class Mosquito {
  constructor(gameController) {
    this.gameController = gameController;
    this.largura = window.innerWidth;
    this.altura = window.innerHeight;
    this.intervalo = null;
  }

  gerarMosquito = () => {
    this.removerMosquito();

    const posX = Math.floor(Math.random() * (this.largura - 90));
    const posY = Math.floor(Math.random() * (this.altura - 90));

    const mosquito = document.createElement("img");
    mosquito.src = "imagens/mosquito.png";
    mosquito.className = `${this.definirTamanho()} ${this.definirLado()}`;
    mosquito.style.left = `${posX}px`;
    mosquito.style.top = `${posY}px`;
    mosquito.style.position = "absolute";
    mosquito.id = "mosquito";

    mosquito.addEventListener("click", () => mosquito.remove());

    document.body.appendChild(mosquito);
  };

  removerMosquito = () => {
    const anterior = document.querySelector("#mosquito");
    if (anterior) {
      anterior.remove();
      this.gameController.perderVida();
    }
  };

  definirTamanho = () => {
    const tamanho = Math.floor(Math.random() * 3);
    return `mosquito${tamanho + 1}`;
  };

  definirLado = () => {
    const lado = Math.floor(Math.random() * 2);
    return lado === 0 ? "ladoA" : "ladoB";
  };

  iniciar = () => {
    this.gerarMosquito();
    this.intervalo = setInterval(this.gerarMosquito, this.gameController.intervaloMosquitos);
  };
}

window.addEventListener("load", () => {
  const dificuldade = localStorage.getItem("nivelSelecionado") || "normal";
  const intervalo = Number(localStorage.getItem("intervaloMosquitos")) || 1500;

  const controller = new GameController();
  controller.intervaloMosquitos = intervalo;
  controller.iniciarCronometro();

  const mosquito = new Mosquito(controller);
  mosquito.iniciar();

  window.addEventListener("resize", () => {
    mosquito.largura = window.innerWidth;
    mosquito.altura = window.innerHeight;
  });
});

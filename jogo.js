const TEMPO_INICIAL = 15;

class GameController {
  constructor() {
    this.vidas = 3;
    this.tempoRestante = TEMPO_INICIAL;
    this.intervaloCronometro = null;
    this.intervaloMosquitos = 1500;
  }

  iniciarJogo(dificuldade) {
    switch (dificuldade) {
      case "dificil":
        this.intervaloMosquitos = 1000;
        break;
      case "chucknorris":
        this.intervaloMosquitos = 750;
        break;
      default:
        this.intervaloMosquitos = 1500;
    }

    localStorage.setItem("nivelSelecionado", dificuldade);
    localStorage.setItem("intervaloMosquitos", this.intervaloMosquitos);

    window.location.href = "app.html";
  }

  iniciarCronometro() {
    const tempoDiv = document.querySelector("#cronometro");
    this.intervaloCronometro = setInterval(() => {
      this.tempoRestante--;
      tempoDiv.textContent = `Tempo Restante: ${this.tempoRestante}s`;

      if (this.tempoRestante <= 0) {
        clearInterval(this.intervaloCronometro);
        this.encerrarJogo("vitoria");
      }
    }, 1000);
  }

  perderVida() {
    const coracao = document.querySelector(`#vida${this.vidas}`);
    if (coracao) coracao.src = "imagens/coracao_vazio.png";
    this.vidas--;

    if (this.vidas <= 0) {
      this.encerrarJogo("derrota");
    }
  }

  encerrarJogo(tipo) {
    clearInterval(this.intervaloCronometro);
    location.href = tipo === "vitoria" ? "vitoria.html" : "fim_de_jogo.html";
  }
}

window.addEventListener("load", () => {
  const controller = new GameController();
  const btn = document.querySelector("#btnIniciar");

  btn.addEventListener("click", () => {
    const nivelSelecionado = document.querySelector("#nivel").value;
    if (!nivelSelecionado) {
      alert("Escolha uma dificuldade antes de iniciar!");
      return;
    }

    controller.iniciarJogo(nivelSelecionado);
  });
});

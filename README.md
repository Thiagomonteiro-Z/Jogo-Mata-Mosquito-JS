🦟 Mata Mosquito — Versão SOLID + ECMAScript 2025

Um mini jogo divertido e interativo construído 100% com JavaScript, HTML e CSS,
totalmente refatorado com boas práticas, princípios SOLID, e recursos modernos do ECMAScript 2025.

🎯 Objetivo

O jogador deve clicar nos mosquitos que aparecem aleatoriamente na tela antes que desapareçam.
Cada mosquito não clicado faz o jogador perder uma vida.
O jogo termina quando o tempo acaba (vitória) ou quando o jogador perde todas as vidas (derrota).

🧠 Tecnologias e conceitos aplicados
Conceito	Descrição
🧱 HTML5 + CSS3	Estrutura e design responsivo com Bootstrap
⚙️ JavaScript Puro (Vanilla JS)	Nenhuma biblioteca externa
🎯 SOLID (SRP, OCP, DIP)	Código modular, classes com responsabilidade única
🚀 ECMAScript 2025	Uso de arrow functions, const/let, desestruturação e template strings
💾 LocalStorage	Armazena o nível de dificuldade escolhido
🕹️ setInterval / setTimeout	Controle do tempo e geração dinâmica de inimigos
🧩 Orientação a Objetos (POO)	Classes GameController e Mosquito com injeção de dependência
💡 BOM / DOM	Manipulação do navegador e elementos da página
🕹️ Como jogar

Acesse o arquivo index.html.

Escolha uma dificuldade:

🟢 Normal → mosquitos aparecem a cada 1.5s

🟠 Difícil → mosquitos aparecem a cada 1s

🔴 Chuck Norris → mosquitos aparecem a cada 0.75s

Clique em Iniciar Jogo.

Tente clicar nos mosquitos antes que desapareçam!

O jogo termina quando:

O tempo chega a 0 → 🏆 Vitória!

As vidas acabam → 💀 Game Over!

🧩 Estrutura de diretórios
📦 mata-mosquito-solid
├── index.html               → Tela inicial (seleção de dificuldade)
├── app.html                 → Tela principal do jogo
├── vitoria.html             → Tela de vitória
├── fim_de_jogo.html         → Tela de derrota
├── style.css                → Estilo geral + layout responsivo
├── jogo.js                  → Controla tempo, vidas e nível
├── app.js                   → Gera e controla mosquitos
└── imagens/
    ├── coracao_cheio.png
    ├── coracao_vazio.png
    ├── mosquito.png
    ├── game.png
    └── bg.jpg

🧩 Estrutura de classes
🧠 GameController

Responsável pelo estado do jogo:

Controla tempo, vidas e dificuldade.

Gerencia o início, vitória e fim de jogo.

Aplica princípios SRP e OCP (aberto a extensão, fechado à modificação).

class GameController {
  iniciarJogo(dificuldade) {...}
  iniciarCronometro() {...}
  perderVida() {...}
  encerrarJogo(tipo) {...}
}

🦟 Mosquito

Responsável pela criação e comportamento dos mosquitos:

Gera posições e tamanhos aleatórios.

Remove o mosquito anterior e aciona perderVida().

Usa arrow functions e injeção de dependência (DIP).

class Mosquito {
  constructor(gameController) {...}
  gerarMosquito = () => {...}
  removerMosquito = () => {...}
  iniciar = () => {...}
}

📸 Demonstração visual
Tela inicial	Tela de jogo	Fim de jogo

	
	

(Você pode gerar suas próprias capturas e colocar na pasta imagens/)

🧩 Princípios SOLID aplicados
Princípio	Aplicação
SRP (Responsabilidade Única)	Cada classe (GameController, Mosquito) tem uma função clara
OCP (Aberto/Fechado)	É possível adicionar sons, pontuação ou novos modos sem alterar código base
DIP (Inversão de Dependência)	Mosquito não conhece GameController diretamente; ele recebe via construtor
💡 Recursos ECMAScript 2025 utilizados

✔️ const e let no lugar de var
✔️ Arrow Functions (() => {})
✔️ Template Strings (${variável})
✔️ Desestruturação de objetos
✔️ Classes + modularização

🧰 Como rodar o projeto

Baixe o projeto ou clone o repositório:

git clone 

Abra o arquivo index.html no navegador.

Divirta-se clicando nos mosquitos 🦟💥

🚀 Possíveis melhorias futuras

Adicionar sistema de pontuação.

Adicionar sons (classe SoundManager).

Criar modo “infinito”.

Implementar leaderboard com localStorage.
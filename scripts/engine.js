// Array de emojis para o jogo
const emojis = [
  "🐶",
  "🐱",
  "🐭",
  "🐹",
  "🐰",
  "🦊",
  "🐻",
  "🐼",
  "🐨",
  "🐯",
  "🦁",
  "🐮",
  "🐷",
  "🐸",
  "🐵",
  "🐔",
  "🐧",
  "🐦",
  "🐤",
  "🦆",
  "🦅",
  "🦉",
  "🦇",
  "🐺",
  "🐗",
  "🐴",
  "🦄",
  "🐝",
  "🐛",
  "🦋",
  "🐌",
  "🐞",
]

let openCards = []
let shuffleEmojis = []
let moves = 0
let matchedPairs = 0
let timerInterval
let seconds = 0

// Função para embaralhar e selecionar emojis aleatórios
function getRandomEmojis() {
  // Embaralha os emojis e pega os primeiros 8
  const shuffled = emojis.sort(() => Math.random() - 0.5)
  const selectedEmojis = shuffled.slice(0, 8)

  // Duplica os emojis para criar os pares
  const gameEmojis = [...selectedEmojis, ...selectedEmojis]

  // Embaralha novamente para distribuir aleatoriamente
  return gameEmojis.sort(() => Math.random() - 0.5)
}

// Inicializa o jogo
function initGame() {
  shuffleEmojis = getRandomEmojis()
  const gameBoard = document.getElementById("gameBoard")
  gameBoard.innerHTML = ""

  shuffleEmojis.forEach((emoji, index) => {
    const box = document.createElement("div")
    box.className = "item"
    box.innerHTML = emoji
    box.onclick = () => handleClick(index)
    gameBoard.appendChild(box)
  })

  // Reseta contadores
  moves = 0
  matchedPairs = 0
  seconds = 0
  updateMoves()

  // Inicia o timer
  startTimer()
}

// Função para começar o jogo do menu
function startGame() {
  document.getElementById("menuScreen").style.display = "none"
  document.getElementById("gameScreen").style.display = "flex"
  initGame()
}

// Função para lidar com cliques nas cartas
function handleClick(index) {
  const cards = document.querySelectorAll(".item")
  const clickedCard = cards[index]

  // Não permite clicar em cartas já abertas ou já pareadas
  if (
    clickedCard.classList.contains("boxOpen") ||
    clickedCard.classList.contains("boxMatch") ||
    openCards.length >= 2
  ) {
    return
  }

  clickedCard.classList.add("boxOpen")
  openCards.push(index)

  if (openCards.length === 2) {
    moves++
    updateMoves()

    setTimeout(() => {
      checkMatch()
    }, 500)
  }
}

// Verifica se as cartas são iguais
function checkMatch() {
  const cards = document.querySelectorAll(".item")
  const [firstIndex, secondIndex] = openCards

  if (shuffleEmojis[firstIndex] === shuffleEmojis[secondIndex]) {
    // Cartas iguais - marca como pareadas
    cards[firstIndex].classList.add("boxMatch")
    cards[secondIndex].classList.add("boxMatch")
    matchedPairs++

    // Verifica se o jogo acabou
    if (matchedPairs === shuffleEmojis.length / 2) {
      setTimeout(() => {
        endGame()
      }, 500)
    }
  } else {
    // Cartas diferentes - vira de volta
    cards[firstIndex].classList.remove("boxOpen")
    cards[secondIndex].classList.remove("boxOpen")
  }

  openCards = []
}

// Atualiza o contador de jogadas
function updateMoves() {
  document.getElementById("moves").textContent = `Jogadas: ${moves}`
}

// Inicia o timer
function startTimer() {
  clearInterval(timerInterval)
  timerInterval = setInterval(() => {
    seconds++
    document.getElementById("timer").textContent = `Tempo: ${seconds}s`
  }, 1000)
}

// Para o timer
function stopTimer() {
  clearInterval(timerInterval)
}

// Finaliza o jogo
function endGame() {
  stopTimer()

  // Atualiza as estatísticas finais
  document.getElementById("finalTime").textContent = `${seconds}s`
  document.getElementById("finalMoves").textContent = moves

  // Mostra a tela de vitória
  document.getElementById("gameScreen").style.display = "none"
  document.getElementById("victoryScreen").style.display = "flex"
}

// Jogar novamente
function playAgain() {
  document.getElementById("victoryScreen").style.display = "none"
  document.getElementById("gameScreen").style.display = "flex"
  initGame()
}

// Volta ao menu
function backToMenu() {
  document.getElementById("victoryScreen").style.display = "none"
  document.getElementById("menuScreen").style.display = "flex"
  stopTimer()
}

// Reinicia o jogo
function resetGame() {
  stopTimer()
  initGame()
}

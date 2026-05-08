let currentMoleCell
let currentPlantCell
let score = 0
let gameOver = false
let moleIntervalId
let plantIntervalId

window.onload = function() {
    setGame()
}

function setGame() {
    const board = document.getElementById("board")
    board.innerHTML = ""

    // Build the 3x3 board once at game start/reset.
    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("div")
        cell.id = i.toString()
        cell.addEventListener("click", selectCell)
        board.appendChild(cell)
    }

    if (moleIntervalId) {
        clearInterval(moleIntervalId)
    }
    if (plantIntervalId) {
        clearInterval(plantIntervalId)
    }

    document.getElementById("restart-button").addEventListener("click", restartGame)
    restartGame()
}

function restartGame() {
    score = 0
    gameOver = false
    currentMoleCell = null
    currentPlantCell = null

    const boardCells = document.querySelectorAll("#board div")
    boardCells.forEach((cell) => {
        cell.innerHTML = ""
    })

    document.getElementById("score").innerText = score.toString()
    document.getElementById("status").innerText = "Game in progress"

    moleIntervalId = setInterval(setMole, 1000)
    plantIntervalId = setInterval(setPlant, 2000)
}

function getRandomCell() {
    const num = Math.floor(Math.random() * 9)
    return num.toString()
}

function setMole() {
    if (gameOver) {
        return
    }

    if (currentMoleCell) {
        currentMoleCell.innerHTML = ""
    }

    const mole = document.createElement("img")
    mole.src = "assets/monty-mole.png"

    const num = getRandomCell()
    if (currentPlantCell && currentPlantCell.id === num) {
        return
    }

    currentMoleCell = document.getElementById(num)
    currentMoleCell.appendChild(mole)
}

function setPlant() {
    if (gameOver) {
        return
    }

    if (currentPlantCell) {
        currentPlantCell.innerHTML = ""
    }

    const plant = document.createElement("img")
    plant.src = "assets/piranha-plant.png"

    const num = getRandomCell()
    if (currentMoleCell && currentMoleCell.id === num) {
        return
    }

    currentPlantCell = document.getElementById(num)
    currentPlantCell.appendChild(plant)
}

function selectCell() {
    if (gameOver) {
        return
    }

    if (this === currentMoleCell) {
        score += 10
        document.getElementById("score").innerText = score.toString()
    } else if (this === currentPlantCell) {
        gameOver = true
        document.getElementById("status").innerText = "Game over! Final score: " + score.toString()
        if (moleIntervalId) {
            clearInterval(moleIntervalId)
        }
        if (plantIntervalId) {
            clearInterval(plantIntervalId)
        }
    }
}
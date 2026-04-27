let currentMoleCell
let currentPlantCell
let score = 0
let gameOver = false

window.onload = function() {
    setGame()
}

function setGame() {
    // set up the grid for the game board in html
    for (let i = 0; i < 9; i++) { // i goes from 0 to 8, stops at 9
        // create a div tag with id = 0-8
        let cell = document.createElement("div")
        cell.id = i.toString() 
        cell.addEventListener("click", selectCell)
        document.getElementById("board").appendChild(cell)
    }

    setInterval(setMole, 1000) // 1 second
    setInterval(setPlant, 2000) // 2 seconds
}

function getRandomCell() {
    // math.random returns a number between 0-1 (* 8, it generates a number between 0-8)
    let num = Math.floor(Math.random() * 9)
    return num.toString()
}

function setMole() {

    if (gameOver) {
        return
    }

    if (currentMoleCell) {
        currentMoleCell.innerHTML = "" // remove the mole from the current cell
    }

    let mole = document.createElement("img")
    mole.src = "../assets/monty-mole.png"

    let num = getRandomCell();
    if (currentPlantCell && currentPlantCell.id === num) {
        return;
    }
    currentMoleCell = document.getElementById(num)
    currentMoleCell.appendChild(mole)

}

function setPlant() {

    if (gameOver) {
        return
    }

    if (currentPlantCell) {
        currentPlantCell.innerHTML = "" // remove the plant from the current cell
    }

    let plant = document.createElement("img")
    plant.src = "../assets/piranha-plant.png"

    let num = getRandomCell();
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

    if (this == currentMoleCell) {
        score += 10
        document.getElementById("score").innerText = score.toString() // update score
    } else if (this == currentPlantCell) {
        document.getElementById("score").innerText = "Game Over! Final Score: " + score.toString()
        gameOver = true
    }
}
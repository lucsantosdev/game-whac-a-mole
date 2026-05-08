# Whac-a-Mole Game 🎯
>A fun browser mini-game inspired by the arcade classic. Hit the mole, avoid the piranha plant, and try to beat your best score. 🕹️

![Game Preview Image](assets/game-preview.png)

## Features ✨

- 3x3 interactive game board
- Real-time score and status
- Restart button to start a new round instantly
- Extra content on page: how to play + game history + social footer

## How To Play 🧠

1. Wait for the mole to appear from a pipe.
2. Click the mole to earn `+10` points.
3. Do **not** click the piranha plant.
4. Clicking the piranha ends the game immediately.
5. Use **Restart** to reset and play again.

## 🔗 Live Demo

**Link:** [Click here to play the game](https://lucsantosdev.github.io/game-whac-a-mole/)

## How The Game Works (Logic) ⚙️

The game logic is written in JavaScript and runs in the browser:

- `setGame()`
	- Builds the 3x3 board dynamically (`9` clickable cells).
	- Sets click listeners for each cell.
	- Clears old intervals if needed.
	- Starts a fresh game with `restartGame()`.

- `restartGame()`
	- Resets score and game state.
	- Clears all board cells.
	- Resets status text.
	- Starts timed loops for mole and plant:
		- `setMole()` every `1000ms`
		- `setPlant()` every `2000ms`

- `setMole()` and `setPlant()`
	- Pick random cells.
	- Ensure mole and plant do not appear in the same cell.
	- Remove previous sprite before placing a new one.

- `selectCell()`
	- If player clicks the mole: score increases by `10`.
	- If player clicks the piranha: game over, timers stop.

## Project Structure 📁

```text
game-whac-a-mole/
├── index.html        # Page structure (game + info sections + footer)
├── css/
│   └── style.css     # Layout, responsive design, board and sprite styling
├── js/
│   └── script.js     # Game state, timers, random placement, click handling
└── assets/           # Images (background, soil, pipes, mole, piranha)
```

## Technologies Used 💻

- HTML5
- CSS3
- Vanilla JavaScript (no frameworks)

## Run The Project Locally 🚀

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in your browser.

Optional (recommended): run with a local server in VS Code (for a smoother dev workflow).

## Customization Ideas ✨

- Add high score persistence with `localStorage`.
- Add difficulty modes (easy/normal/hard).
- Add sound effects and hit animations.
- Add a countdown timer game mode.

## 📄 License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).

## 👨‍💻 Connect with Me
Follow my journey and other projects on:

[![LinkedIn](https://img.shields.io/badge/LinkedIn-lucsantosdev-blue?logo=linkedin)](https://www.linkedin.com/in/lucsantosdev)
[![GitHub](https://img.shields.io/badge/GitHub-lucsantosdev-181717?logo=github)](https://github.com/lucsantosdev)
[![Email](https://img.shields.io/badge/Gmail-lucsantosdev@gmail.com-181717?logo=gmail)](mailto:lucsantosdev@gmail.com)
[![Ko-fi](https://img.shields.io/badge/Ko--fi-Support-ff5e5b?logo=ko-fi)](https://ko-fi.com/lucsantosdev)

---
🧠 Je 9:23-24

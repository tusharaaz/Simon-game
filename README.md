# Simon Game 🎮

A browser-based recreation of the classic **Simon** memory game, built with vanilla **HTML, CSS, and JavaScript** — no frameworks, no dependencies.

## 🕹️ About

Simon flashes a sequence of colored buttons with sound. Your job is to repeat the sequence back correctly. Each round adds one more step — how long can you keep up?

## ✨ Features

- Randomly generated, ever-growing pattern sequence
- Click-to-play interface with visual button flash feedback
- Keyboard-free, mouse/touch-friendly gameplay
- Game-over detection with restart on wrong input
- Pure HTML/CSS/JS — runs entirely in the browser, no build step required

## 📁 Project Structure

```
Simon-game/
├── simon.html   # Game markup
├── simon.css    # Styling for the game board and buttons
└── simon.js     # Game logic (sequence generation, input handling, scoring)
```

## 🚀 Getting Started

No installation or build tools required.

1. Clone the repository
   ```bash
   git clone https://github.com/tusharaaz/Simon-game.git
   cd Simon-game
   ```

2. Open `simon.html` directly in your browser
   ```bash
   open simon.html      # macOS
   start simon.html      # Windows
   xdg-open simon.html   # Linux
   ```

   Or use a lightweight local server (recommended so sounds/assets load reliably):
   ```bash
   npx serve .
   ```

## 🎯 How to Play

1. Load the page — the game will flash a color to start the sequence.
2. Click the buttons in the same order they lit up.
3. Get it right, and the sequence grows by one more step.
4. Get it wrong, and the game resets — try to beat your best streak!

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Ideas for improvement: difficulty levels, a high-score tracker (e.g. via `localStorage`), mobile touch optimizations, or an animated victory state.

## 📄 License

This project is currently unlicensed. Consider adding a [LICENSE](https://choosealicense.com/) file (e.g. MIT) to clarify how others may use your code.

## 👤 Author

**Tushar** — [@tusharaaz](https://github.com/tusharaaz)

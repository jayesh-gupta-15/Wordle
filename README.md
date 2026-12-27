# Wordle Clone 

A browser-based **Wordle-inspired word guessing game** built using HTML, CSS, and Vanilla JavaScript.

The objective is to guess a randomly selected five-letter word within six attempts. After each guess, the game provides color-coded feedback to help you figure out the correct word.

## Features

<img width="436" height="523" alt="image" src="https://github.com/user-attachments/assets/5ccb2df7-0840-485b-9cf4-61f91ecf9a32" />


- **Random Word Generation:** A random five-letter word is selected from a predefined word list (`words.txt`) whenever the game starts.
- **Six Attempts:** Players get six chances to guess the correct word.
- **Interactive Game Grid:** A 6 × 5 grid displays the letters entered by the player.
- **Keyboard Input:** Supports typing letters directly using the physical keyboard.
- **Backspace Support:** Allows players to remove previously entered letters.
- **Color-Coded Feedback:**
  - 🟩 **Green:** Correct letter in the correct position.
  - 🟨 **Yellow:** Correct letter but in the wrong position.
  - ⬜ **Grey:** Letter does not appear in the target word.
- **On-Screen Keyboard:** Displays the keyboard with colors corresponding to the guesses.
- **Game Completion:** Reveals the correct word when the player wins or runs out of attempts.

## Technologies Used

- HTML – Structure of the game.
- CSS – Styling and layout.
- JavaScript  – Game logic, keyboard interactions, and word validation.

## Project Structure

```text
Wordle-Clone/
│
├── index.html      # Main HTML structure
├── style.css       # Game styling
├── code.js         # Game logic and interactions
└── words.txt       # Collection of five-letter words
```

##  Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd Wordle-Clone
```

### 3. Run the project

Since the game fetches `words.txt` using the Fetch API, it should be run through a local development server rather than opening `index.html` directly.

For example, using the VS Code **Live Server** extension:

1. Open the project folder in VS Code.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

##  How to Play

1. A random five-letter word is selected when the game starts.
2. Enter a five-letter guess using your physical keyboard.
3. Press **Enter** to submit your guess.
4. Use the color feedback to understand how close your guess is.
5. Continue guessing until you find the correct word or exhaust all six attempts.

## Learning Outcomes

This project helped explore and implement:

- DOM manipulation using JavaScript.
- Event handling and keyboard event listeners.
- Asynchronous JavaScript using `async/await` and Fetch API.
- Dynamic HTML element creation.
- Working with arrays, objects, and string manipulation.
- Implementing game logic and conditional checks.
- CSS Flexbox and CSS Grid layouts.

---

**Built with  using HTML, CSS, and JavaScript.**

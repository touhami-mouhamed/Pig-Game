# Rolling Dice - Pig Dice Game

<img width="1920" height="947" alt="image" src="https://github.com/user-attachments/assets/22682178-8b56-495d-8fce-15c0c31cc0ef" />


A two-player turn-based dice game built with HTML, CSS, and JavaScript.

## How to Play

- Two players take turns rolling a single die.
- On your turn, roll the die as many times as you like to build up points.
- If you roll a **1**, your turn ends and you lose all unbanked points for that round.
- Click **Save** to bank your current points and pass the turn to the other player.
- The first player to reach **100 points** wins the round and earns a match point.
- Use the **Reset** button to start a new game.

## Rules

- Dice values 2-6 add to your score so you can save it.
- Rolling a 1 resets your saved score to 0 and ends your turn.
- Saving a score transfers/added it to your permanent round total .
- reaching 100 points will consider as a winner in that round.
- Match score tracks how many rounds each player has won.

## Files

- `index.html` - Game layout and structure
- `style.css` - Visual styling
- `script.js` - Game logic and interactivity

## Tech Stack

- **Vanilla JavaScript** -- no frameworks, raw DOM manipulation
- **HTML5** + **CSS3** (CSS Grid layout, keyframe animations, gradients)
- **Remixicon** -- button icons (roll, save, reset)
- **Phosphor Icons** -- dice face icons (ph-dice-one through ph-dice-six)
- **Google Fonts (Lexend)** -- custom typography

## Technical Highlights

- **Dice rendered via icon classes** -- Dice faces use Phosphor Icons class names mapped from a random number (1-6) instead of images or CSS-drawn dots.
- **CSS animation reset hack** -- The dice spin animation is retriggered on each roll by setting `animation: none`, forcing `offsetHeight` reflow, then re-applying the keyframe animation.
- **Animated gradient background** -- A `@keyframes gradientMove` animation shifts the background-position across 800% background-size, creating a slow-moving 3-color gradient over 15 seconds.
- **Turn indication via CSS classes** -- Player sections toggle `.off`/`.on` classes to dim the inactive player with smooth opacity and text color transitions.
- **Two-stage winner fade-out** -- When a player reaches 100 points, a winner message appears and fades out using a chain of `setTimeout` calls -- adding a `.fade` class after 1.2s, then clearing the text after another 800ms.
- **Match scoreboard** -- Persistent win counts across rounds, reset only by clicking the Reset button, enabling best-of style gameplay.
- **Single closure-scoped state** -- All game state and logic lives inside one `DOMContentLoaded` callback, keeping the global scope clean.

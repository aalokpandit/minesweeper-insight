# Timer and end-of-game usability

## 1. Minutes-and-seconds timer
- Display elapsed time as `MM:SS`: `00:00`, `01:05`, `16:39`.
- Remove the current 999-second cap so longer games continue counting correctly; minutes can grow beyond two digits.
- Keep the clock-based timing, freeze the final elapsed time on win/loss, and reset to `00:00` for a new game.
- Keep the mine counter unchanged and ensure the wider timer fits on small screens.

## 2. End-of-game message over the grid
- Show a clear, non-flashing overlay inside the grid on both loss and completion, replacing the end-of-game message at the bottom or in the landscape sidebar.
- Show the result, elapsed time, and a **Play again** button.
- Include a **View board** control that dismisses the overlay without starting a new game, allowing inspection of mines and flags. The existing smiley reset remains available.
- Keep the overlay within the grid on desktop, upright phones, and landscape phones; announce the result accessibly.

## 3. Preserve correct flags after a loss
- The current loss handler reveals every mine, and the tile display prioritizes revealed mines over flags. Adjust the end-of-game presentation so correctly flagged mines still show a flag.
- Show unflagged mines as mines, retain the distinct appearance of the mine that caused the loss, and keep incorrect flags marked with a cross.
- Show the number of correctly flagged mines in the loss overlay so the player can see how many they identified correctly.
- Preserve the existing completion behavior that flags all mines.

## Technical details
- Limit changes to timer and end-of-game state/presentation in `src/routes/index.tsx`, with small browser-safe helpers where needed for testable formatting and end-state rules.
- Use the existing button components and neutral theme. Do not change mine placement, probability calculations, explanations, Auto-Clear decisions, or the smooth Learn Mode updates.
- Clear any open explanation when the game ends so it cannot obscure the result.

## Verification
- Add focused tests for timer formatting at 0, 59, 60, 65, and 1,000 seconds; final-time freezing/reset; and preservation of correct flags, exposure of unflagged mines, and distinction of incorrect flags after loss.
- Run relevant existing tests and the new tests.
- Exercise wins and losses in the browser, including a loss with both correct and incorrect flags; verify **View board**, **Play again**, and the smiley reset.
- Check the timer and overlay fit on desktop and small phones in both orientations, without changing board sizing or introducing flashing.

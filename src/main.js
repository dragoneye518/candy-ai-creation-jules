// src/main.js
import Game from './Game.js';

const canvas = document.getElementById('gameCanvas');
const game = new Game(canvas);

// Input handling
const keys = {};
window.addEventListener('keydown', (e) => {
    if (game.gameState === 'upgrade') {
        const key = parseInt(e.key);
        if (!isNaN(key) && key >= 1 && key <= 3) {
            game.selectUpgrade(key - 1);
        }
        return;
    }

    keys[e.key] = true;
    if (e.key === ' ') {
        game.player.attack(game.enemies);
    }
});
window.addEventListener('keyup', (e) => keys[e.key] = false);

function gameLoop() {
    game.update(keys);
    game.draw();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
requestAnimationFrame(gameLoop);

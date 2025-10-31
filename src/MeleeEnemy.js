// src/MeleeEnemy.js
import Enemy from './Enemy.js';

export default class MeleeEnemy extends Enemy {
    constructor(x, y, width, height, color, health, speed) {
        super(x, y, width, height, color, health);
        this.speed = speed;
    }

    update(player) {
        // Move towards player
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }
    }
}

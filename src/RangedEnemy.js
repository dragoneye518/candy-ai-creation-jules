// src/RangedEnemy.js
import Enemy from './Enemy.js';
import Projectile from './Projectile.js';

export default class RangedEnemy extends Enemy {
    constructor(x, y, width, height, color, health, speed, fireRate) {
        super(x, y, width, height, color, health);
        this.speed = speed;
        this.fireRate = fireRate; // milliseconds
        this.lastFiredTime = 0;
        this.projectiles = [];
    }

    update(player, ctx) {
        // Move away from player if too close
        const dx = player.x - this.x;
        const dy = player.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 200) {
            this.x -= (dx / distance) * this.speed;
            this.y -= (dy / distance) * this.speed;
        }

        // Fire at player
        const now = Date.now();
        if (now - this.lastFiredTime > this.fireRate) {
            this.lastFiredTime = now;
            const projectile = new Projectile(this.x, this.y, player.x, player.y, 5, 'orange');
            this.projectiles.push(projectile);
        }

        // Update and draw projectiles
        this.projectiles.forEach(p => {
            p.update();
            p.draw(ctx);
        });
    }
}

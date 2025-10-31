// src/Player.js
import Weapon from './Weapon.js';

export default class Player {
    constructor(x, y, width, height, color, speed) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.speed = speed;
        this.health = 100;
        this.weapon = new Weapon(this, 10, 75); // 10 damage, 75 range
    }

    update(keys) {
        // Player movement
        if (keys['w'] || keys['ArrowUp']) this.y -= this.speed;
        if (keys['s'] || keys['ArrowDown']) this.y += this.speed;
        if (keys['a'] || keys['ArrowLeft']) this.x -= this.speed;
        if (keys['d'] || keys['ArrowRight']) this.x += this.speed;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    attack(enemies) {
        this.weapon.attack(enemies);
    }

    takeDamage(amount) {
        this.health -= amount;
        console.log(`Player took ${amount} damage. Health is now ${this.health}`);
    }
}

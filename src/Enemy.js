// src/Enemy.js

export default class Enemy {
    constructor(x, y, width, height, color, health) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.health = health;
    }

    draw(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    takeDamage(amount) {
        this.health -= amount;
        console.log(`Enemy took ${amount} damage. Health is now ${this.health}`);
    }
}

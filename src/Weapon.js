// src/Weapon.js

export default class Weapon {
    constructor(owner, damage, range) {
        this.owner = owner;
        this.damage = damage;
        this.range = range;
        this.cooldown = 500; // milliseconds
        this.lastAttackTime = 0;
    }

    attack(enemies) {
        const now = Date.now();
        if (now - this.lastAttackTime < this.cooldown) {
            return;
        }
        this.lastAttackTime = now;

        console.log("Player attacks!");

        enemies.forEach(enemy => {
            const distance = Math.sqrt(
                Math.pow(this.owner.x - enemy.x, 2) + Math.pow(this.owner.y - enemy.y, 2)
            );

            if (distance < this.range) {
                enemy.takeDamage(this.damage);
            }
        });
    }
}

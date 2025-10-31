// src/Game.js
import Player from './Player.js';
import MeleeEnemy from './MeleeEnemy.js';
import RangedEnemy from './RangedEnemy.js';
import Boss from './Boss.js';
import { upgrades } from './upgrades.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.player = new Player(canvas.width / 2, canvas.height / 2, 50, 50, 'blue', 5);
        this.enemies = [];
        this.wave = 1;
        this.gameOver = false;
        this.gameWon = false;
        this.gameState = 'playing'; // 'playing', 'upgrade'
        this.upgradeOptions = [];
        this.spawnWave();
    }

    spawnWave() {
        this.enemies = []; // Clear previous wave
        if (this.wave === 1) {
            this.enemies.push(new MeleeEnemy(100, 100, 40, 40, 'red', 30, 2));
            this.enemies.push(new MeleeEnemy(700, 500, 40, 40, 'red', 30, 2));
        } else if (this.wave === 2) {
            this.enemies.push(new MeleeEnemy(100, 100, 40, 40, 'red', 30, 2));
            this.enemies.push(new RangedEnemy(700, 100, 40, 40, 'green', 20, 1, 2000));
        } else if (this.wave === 3) {
            this.enemies.push(new Boss(300, 400, 80, 80, 'purple', 200, 1.5));
        }
    }

    offerUpgrades() {
        this.gameState = 'upgrade';
        const availableUpgrades = [...upgrades];
        this.upgradeOptions = [];
        for (let i = 0; i < 3; i++) {
            if (availableUpgrades.length === 0) break;
            const randomIndex = Math.floor(Math.random() * availableUpgrades.length);
            this.upgradeOptions.push(availableUpgrades.splice(randomIndex, 1)[0]);
        }
    }

    selectUpgrade(index) {
        if (this.gameState !== 'upgrade' || !this.upgradeOptions[index]) return;
        this.upgradeOptions[index].applyEffect(this.player);
        this.gameState = 'playing';
        this.wave++;
        if (this.wave <= 3) {
            this.spawnWave();
        } else {
            this.gameWon = true;
        }
    }

    update(keys) {
        if (this.gameOver || this.gameWon || this.gameState === 'upgrade') return;

        this.player.update(keys);
        this.enemies.forEach(enemy => {
            if (enemy.update) enemy.update(this.player, this.ctx);
        });
        this.checkCollisions();

        // Remove dead enemies
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            if (this.enemies[i].health <= 0) {
                this.enemies.splice(i, 1);
            }
        }

        // Check for wave clear
        if (this.enemies.length === 0) {
            if (this.wave < 3) {
                this.offerUpgrades();
            } else {
                this.gameWon = true;
            }
        }

        // Check for game over
        if (this.player.health <= 0) {
            this.gameOver = true;
        }
    }

    draw() {
        // Clear canvas
        this.ctx.fillStyle = 'black';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw player and enemies
        this.player.draw(this.ctx);
        this.enemies.forEach(enemy => enemy.draw(this.ctx));

        // Draw UI
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Health: ${this.player.health.toFixed(0)}`, 10, 30);
        this.ctx.fillText(`Wave: ${this.wave}`, this.canvas.width - 100, 30);

        if (this.gameState === 'upgrade') {
            this.drawUpgradeScreen();
        }

        if (this.gameOver) {
            this.ctx.fillStyle = 'red';
            this.ctx.font = '50px Arial';
            this.ctx.fillText('Game Over', this.canvas.width / 2 - 150, this.canvas.height / 2);
        }
        if (this.gameWon) {
            this.ctx.fillStyle = 'green';
            this.ctx.font = '50px Arial';
            this.ctx.fillText('You Win!', this.canvas.width / 2 - 100, this.canvas.height / 2);
        }
    }

    drawUpgradeScreen() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = 'white';
        this.ctx.font = '30px Arial';
        this.ctx.fillText('Choose an Upgrade', this.canvas.width / 2 - 150, 100);

        this.upgradeOptions.forEach((upgrade, index) => {
            const y = 200 + index * 100;
            this.ctx.font = '24px Arial';
            this.ctx.fillText(`${index + 1}: ${upgrade.name}`, 150, y);
            this.ctx.font = '18px Arial';
            this.ctx.fillText(upgrade.description, 150, y + 30);
        });
    }

    checkCollisions() {
        this.enemies.forEach(enemy => {
            // Ranged enemy projectile collision with player
            if (enemy instanceof RangedEnemy) {
                for (let i = enemy.projectiles.length - 1; i >= 0; i--) {
                    const projectile = enemy.projectiles[i];
                    const dx = this.player.x + this.player.width / 2 - projectile.x;
                    const dy = this.player.y + this.player.height / 2 - projectile.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < this.player.width / 2 + projectile.radius) {
                        this.player.takeDamage(10); // Projectile damage
                        enemy.projectiles.splice(i, 1);
                    }
                }
            }

            // Melee/Boss collision with player
            if (enemy instanceof MeleeEnemy || enemy instanceof Boss) {
                const dx = this.player.x + this.player.width / 2 - (enemy.x + enemy.width / 2);
                const dy = this.player.y + this.player.height / 2 - (enemy.y + enemy.height / 2);
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < this.player.width / 2 + enemy.width / 2) {
                    this.player.takeDamage(0.2); // Collision damage
                }
            }
        });
    }
}

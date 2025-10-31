// src/upgrades.js
import Upgrade from './Upgrade.js';

export const upgrades = [
    new Upgrade('Attack Up', 'Increases attack damage by 5', (player) => {
        player.weapon.damage += 5;
    }),
    new Upgrade('Health Up', 'Increases max health by 20', (player) => {
        player.health += 20;
    }),
    new Upgrade('Speed Up', 'Increases movement speed by 1', (player) => {
        player.speed += 1;
    }),
    new Upgrade('Attack Speed Up', 'Reduces attack cooldown by 100ms', (player) => {
        player.weapon.cooldown -= 100;
    }),
    new Upgrade('Range Up', 'Increases attack range by 25', (player) => {
        player.weapon.range += 25;
    })
];

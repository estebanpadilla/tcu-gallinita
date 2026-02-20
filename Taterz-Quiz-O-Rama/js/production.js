/**
 * @name main.js
 * @file Add a small description for this file.
 * @author Esteban Padilla, ep@estebanpadilla.com
 * @version 1.0.0
 */

'use strict';
import { GameManager } from './game/gameManager.js';
window.onload = () => {
    console.log('RUNNING-ON-PRODUCTION');
    let gameManager = new GameManager(false);
}
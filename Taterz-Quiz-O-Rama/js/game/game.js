import { MenuScene } from './scenes/menuScene.js';
import { PlayScene } from './scenes/playScene.js';
import { EndScene } from './scenes/endScene.js';
import { LoaderScene } from './scenes/loaderScene.js';
import { SettingsScene } from './scenes/settingsScene.js';
import { LOADER_SCENE, MENU_SCENE, PLAY_SCENE, END_SCENE, SETTINGS_SCENE } from '../gameEngine/constants.js';

export class Game extends Phaser.Game {
    constructor(settings) {
        var config = {
            type: Phaser.AUTO,
            transparent: settings.transparent,
            backgroundColor: '#E62A07',
            scale: {
                mode: Phaser.Scale.FIT,
                parent: 'gameManager_gameContainer',
                autoCenter: Phaser.Scale.CENTER_BOTH,
                width: settings.width,
                height: settings.height
            },
            version: settings.version,
            autoFocus: true,
            disableContextMenu: true,
            banner: false
        };

        super(config);
        this.scene.add(LOADER_SCENE, LoaderScene);
        this.scene.add(MENU_SCENE, MenuScene);
        this.scene.add(PLAY_SCENE, PlayScene);
        this.scene.add(END_SCENE, EndScene);
        this.scene.add(SETTINGS_SCENE, SettingsScene);
        this.scene.start(LOADER_SCENE);
    }
}
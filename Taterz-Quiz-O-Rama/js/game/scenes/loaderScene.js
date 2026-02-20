import { LoaderHelper } from '../../gameEngine/helpers/loaderHelper.js';
import { MENU_STATE } from '../../gameEngine/constants.js';
import { GameManager } from '../gameManager.js';

export class LoaderScene extends Phaser.Scene {
    constructor() {
        super('LoaderScene');
        this.loaderHelper = new LoaderHelper(this);
    }

    preload() {
        this.loaderHelper.createUI();
        this.loaderHelper.menuSceneLoad();
        this.loaderHelper.playSceneLoad();
        this.loaderHelper.endSceneLoad();

        this.load.bitmapFont('Bangers128', 'assets/shared/fonts/bitmap/Bangers128.png', 'assets/shared/fonts/bitmap/Bangers128.xml');

        //MenuScene
        this.load.audio('music', ['assets/sound/music.mp3']);
        this.load.multiatlas('taterz', 'assets/animations/taterz.json', 'assets/animations');
        this.load.image('gameLogo', 'assets/images/gameLogo.png');

        //PlayScene
        this.load.audio('crash', [
            'assets/sound/crash.ogg',
            'assets/sound/crash.mp3'
        ]);

        this.load.audio('correct', [
            'assets/sound/correct.ogg',
            'assets/sound/correct.mp3'
        ]);

        this.load.image('balloonBottomLeft', 'assets/images/balloonBottomLeft.png');
        this.load.image('balloonBottomRight', 'assets/images/balloonBottomRight.png');
        this.load.image('balloonTopLeft', 'assets/images/balloonTopLeft.png');
        this.load.image('balloonTopRight', 'assets/images/balloonTopRight.png');
        this.load.image('questionTextBG', 'assets/images/questionTextBG.png');
        this.load.image('room', 'assets/images/room.png');

        //EndScene
        this.load.image('endScreenBG', 'assets/images/endScreenBG.jpeg')
    }

    create() {
        GameManager.instance.changeStateTo(MENU_STATE);
        GameManager.instance.changeSceneForCurrentState(this.scene);
    }
}
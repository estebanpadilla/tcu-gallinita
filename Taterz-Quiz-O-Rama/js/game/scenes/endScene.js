import { GameManager } from '../gameManager.js';
import { CurtainsHelper } from '../../gameEngine/helpers/curtainsHelper.js';
import { LoaderHelper } from '../../gameEngine/helpers/loaderHelper.js';
import { MENU_STATE, PLAY_STATE } from '../../gameEngine/constants.js';

export class EndScene extends Phaser.Scene {
    constructor() {
        super('EndScene');
        this.curtainsHelper = new CurtainsHelper(this);
        this.loaderHelper = new LoaderHelper(this);
    }

    create() {
        let screenWidth = GameManager.instance.gameInfo.WIDTH;

        this.add.sprite(0, 0, 'endScreenBG').setOrigin(0);

        this.restart = this.add.bitmapText((screenWidth / 2) - 90, 430, 'Bangers128', 'REINICIAR', 50);
        this.restart.setOrigin(0.5);
        this.restart.setDepth(3);
        this.restart.setTint(0xf0f000);

        this.restartBtn = this.add.sprite((screenWidth / 2) - 90, 530, 'restartButton');
        this.restartBtn.setInteractive({ useHandCursor: true });
        this.restartBtn.on('pointerdown', () => {
            this.playClickSFX();
            GameManager.instance.restart();
            GameManager.instance.changeStateTo(PLAY_STATE);
            this.closeCurtains();
            gsap.to(this.restartBtn, GameManager.instance.getButtonAnimationConfig());
        });

        this.menu = this.add.bitmapText((screenWidth / 2) + 90, 430, 'Bangers128', 'MENU', 50);
        this.menu.setOrigin(0.5);
        this.menu.setDepth(3);
        this.menu.setTint(0xf0f000);

        this.menuBtn = this.add.sprite((screenWidth / 2) + 90, 530, 'menuButton');
        this.menuBtn.setInteractive({ useHandCursor: true });
        this.menuBtn.on('pointerdown', () => {
            this.playClickSFX();
            GameManager.instance.changeStateTo(MENU_STATE);
            this.closeCurtains();
            gsap.to(this.menuBtn, GameManager.instance.getButtonAnimationConfig());
        });

        this.curtainA = this.add.sprite(0, 0, 'curtainA');
        this.curtainA.setOrigin(0);
        this.curtainA.setDepth(11);
        this.curtainA.x = 0;

        this.curtainB = this.add.sprite(0, 320, 'curtainB');
        this.curtainB.setOrigin(0);
        this.curtainB.setDepth(10);
        this.openCurtains();
    }

    playClickSFX() {
        GameManager.instance.soundManager.playSFX('click');
    }

    //Curtains Methods
    openCurtains() {
        this.curtainsHelper.openCurtains(this.openCurtainsComplete, -470)
    }

    closeCurtains() {
        this.curtainsHelper.closeCurtains(this.closeCurtainsComplete)
    }

    openCurtainsComplete() { }

    closeCurtainsComplete() {
        GameManager.instance.changeSceneForCurrentState(this.scene);
    }
}
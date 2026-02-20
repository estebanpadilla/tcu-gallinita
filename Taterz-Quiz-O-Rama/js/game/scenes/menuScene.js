import { GameManager } from '../gameManager.js';
import { Taterz } from '../objects/taterz.js';
import { CurtainsHelper } from '../../gameEngine/helpers/curtainsHelper.js';
import { LoaderHelper } from '../../gameEngine/helpers/loaderHelper.js';
import { PLAY_STATE, SETTINGS_STATE } from '../../gameEngine/constants.js';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
        this.clickSFX = null;
        this.settingsButton = null;
        this.curtainsHelper = new CurtainsHelper(this);
        this.loaderHelper = new LoaderHelper(this);
    }

    create() {
        let screenWidth = GameManager.instance.gameInfo.WIDTH;
        let screenHeight = GameManager.instance.gameInfo.HEIGHT;

        this.taterz = new Taterz('taterz', this, { x: 650, y: 360 }, 1);
        this.add.sprite(screenWidth / 2, 165, 'gameLogo');

        this.settingsButton = this.add.sprite(78, screenHeight - 78, 'settingsButton');
        this.settingsButton.setInteractive({ useHandCursor: true });
        this.settingsButton.on('pointerdown', () => {
            GameManager.instance.changeStateTo(SETTINGS_STATE);
            this.closeCurtains();
            this.playClickSFX();
            gsap.to(this.settingsButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.taterz.image.setInteractive({ useHandCursor: true });
        this.taterz.image.on('pointerdown', () => {
            GameManager.instance.changeStateTo(PLAY_STATE);
            this.closeCurtains();
            this.playClickSFX();
        });

        this.taterz.playWelcomeWave();

        var instructions = this.add.bitmapText((screenWidth / 2), 600, 'Bangers128', 'DALE A LA GALLINA PARA EMPEZAR', 50);
        instructions.setLetterSpacing(1);
        instructions.setOrigin(0.5);
        instructions.setDepth(1);
        instructions.setTint(0xf0f000);

        var version = this.add.text((screenWidth - 105), (screenHeight - 20), GameManager.instance.gameInfo.VERSION, {
            fontSize: '15px',
            fontFamily: 'Arial',
            color: '#000000',
            fixedWidth: 100,
            align: 'right'
        });

        GameManager.instance.soundManager.addSFX('click', this.sound.add('click', {
            mute: false,
            volume: (GameManager.instance.soundManager.getSFXVolumen() / 100),
            rate: 1,
            detune: 0,
            seek: 0,
            loop: false,
            delay: 0
        }));

        GameManager.instance.soundManager.addSFX('crash', this.sound.add('crash', {
            mute: false,
            volume: (GameManager.instance.soundManager.getSFXVolumen() / 100),
            rate: 4,
            detune: 10,
            seek: 0,
            loop: false,
            delay: 0
        }));

        GameManager.instance.soundManager.addSFX('correct', this.sound.add('correct', {
            mute: false,
            volume: (GameManager.instance.soundManager.getSFXVolumen() / 100),
            rate: 3,
            detune: 10,
            seek: 0,
            loop: false,
            delay: 0
        }));

        if (!GameManager.instance.soundManager.isMusicSet()) {
            GameManager.instance.soundManager.setMusic(this.sound.add('music', {
                mute: false,
                volume: (GameManager.instance.soundManager.getMusicVolumen() / 100),
                rate: 1,
                detune: 0,
                seek: 0,
                loop: true,
                delay: 0
            }));
        }

        GameManager.instance.soundManager.updateMusicState();
        // GameManager.instance.soundManager.updateMusicState();

        this.curtainA = this.add.sprite(0, 0, 'curtainA');
        this.curtainA.setOrigin(0);
        this.curtainA.setDepth(3);
        this.curtainA.x = 0;

        this.curtainB = this.add.sprite(0, 320, 'curtainB');
        this.curtainB.setOrigin(0);
        this.curtainB.setDepth(2);
        this.openCurtains();
    }

    playClickSFX() {
        GameManager.instance.soundManager.playSFX('click');
    }

    //Curtains Methods
    openCurtains() {
        this.curtainsHelper.openCurtains(this.openCurtainsComplete, -470);
    }

    closeCurtains() {
        this.curtainsHelper.closeCurtains(this.closeCurtainsComplete)
    }

    openCurtainsComplete() { }

    closeCurtainsComplete() {
        GameManager.instance.changeSceneForCurrentState(this.scene);
        this.taterz.image.removeInteractive();
    }
}
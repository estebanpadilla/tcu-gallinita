import { GameManager } from '../gameManager.js';
import { CurtainsHelper } from '../../gameEngine/helpers/curtainsHelper.js';
import { LoaderHelper } from '../../gameEngine/helpers/loaderHelper.js';
import { MENU_STATE } from '../../gameEngine/constants.js';

export class SettingsScene extends Phaser.Scene {
    constructor() {
        super('SettingsScene');
        this.clickSFX = null;
        // this.menuMusicSFX = null;
        this.increaseMusicVolumeButton = null;
        this.decreaseMusicVolumeButton = null;
        this.increaseSoundVolumeButton = null;
        this.decreaseSoundVolumeButton = null;

        this.musicVolumeUI = null;
        this.soundVolumeUI = null;

        this.soundButton = null;
        this.musicButton = null;
        this.backButton = null;
        this.curtainsHelper = new CurtainsHelper(this);
        this.loaderHelper = new LoaderHelper(this);
    }

    create() {
        let screenWidth = GameManager.instance.gameInfo.WIDTH;
        let screenHeight = GameManager.instance.gameInfo.HEIGHT;

        let ypos = ((screenHeight / 2) + 20);
        let center = (screenWidth / 2) + 80;

        var instructions = this.add.bitmapText((screenWidth / 2), ypos - 130, 'Bangers128', 'MUSIC AND SOUND SETTINGS', 75);
        instructions.setLetterSpacing(1);
        instructions.setOrigin(0.5);
        instructions.setDepth(1);
        instructions.setTint(0xf0f000);

        this.backButton = this.add.sprite(78, 78, 'backButton');

        this.musicButton = this.add.sprite(center - 395, ypos, 'musicOn');
        this.decreaseMusicVolumeButton = this.add.sprite(center - 260, ypos, 'decreaseButton');
        this.musicVolumeUI = this.add.sprite(center, ypos, 'volume100');
        this.increaseMusicVolumeButton = this.add.sprite(center + 260, ypos, 'increaseButton');

        ypos += 148
        this.soundButton = this.add.sprite(center - 395, ypos, 'soundOn');
        this.decreaseSoundVolumeButton = this.add.sprite(center - 260, ypos, 'decreaseButton');
        this.soundVolumeUI = this.add.sprite(center, ypos, 'volume50');
        this.increaseSoundVolumeButton = this.add.sprite(center + 260, ypos, 'increaseButton');

        this.musicVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getMusicVolumen()}`);
        this.soundVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getSFXVolumen()}`);

        this.soundButton.setInteractive({ useHandCursor: true });
        this.musicButton.setInteractive({ useHandCursor: true });
        this.backButton.setInteractive({ useHandCursor: true });

        this.increaseMusicVolumeButton.setInteractive({ useHandCursor: true });
        this.decreaseMusicVolumeButton.setInteractive({ useHandCursor: true });
        this.increaseSoundVolumeButton.setInteractive({ useHandCursor: true });
        this.decreaseSoundVolumeButton.setInteractive({ useHandCursor: true });

        this.soundButton.on('pointerdown', () => {
            GameManager.instance.soundManager.toogleSound();
            this.soundVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getSFXVolumen()}`);
            this.updateSoundButton();
            this.playClickSFX();
            gsap.to(this.soundButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.musicButton.on('pointerdown', () => {
            GameManager.instance.soundManager.toogleMusic();
            this.musicVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getMusicVolumen()}`);
            this.updateMusicButton();
            this.playClickSFX();
            gsap.to(this.musicButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.backButton.on('pointerdown', () => {
            this.closeCurtains();
            this.playClickSFX();
            gsap.to(this.backButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.increaseMusicVolumeButton.on('pointerdown', () => {
            GameManager.instance.soundManager.increaseMusicVolume();
            this.musicVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getMusicVolumen()}`);
            this.playClickSFX();
            this.updateMusicButton();
            gsap.to(this.increaseMusicVolumeButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.decreaseMusicVolumeButton.on('pointerdown', () => {
            GameManager.instance.soundManager.decreaseMusicVolume();
            this.musicVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getMusicVolumen()}`);
            this.playClickSFX();
            this.updateMusicButton();
            gsap.to(this.decreaseMusicVolumeButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.increaseSoundVolumeButton.on('pointerdown', () => {
            GameManager.instance.soundManager.increaseSFXVolume();
            this.soundVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getSFXVolumen()}`);
            this.playClickSFX();
            this.updateSoundButton();
            gsap.to(this.increaseSoundVolumeButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.decreaseSoundVolumeButton.on('pointerdown', () => {
            GameManager.instance.soundManager.decreaseSFXVolume();
            this.soundVolumeUI.setTexture(`volume${GameManager.instance.soundManager.getSFXVolumen()}`);
            this.playClickSFX();
            this.updateSoundButton();
            gsap.to(this.decreaseSoundVolumeButton, GameManager.instance.getButtonAnimationConfig());
        });

        this.updateSoundButton();
        this.updateMusicButton();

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

    updateSoundButton() {
        if (GameManager.instance.soundManager.isSoundOn) {
            this.soundButton.setTexture('soundOn');
        } else {
            this.soundButton.setTexture('soundOff');
        }

        GameManager.instance.soundManager.updateSFXsVolume();
    }

    updateMusicButton() {
        if (GameManager.instance.soundManager.isMusicOn) {
            this.musicButton.setTexture('musicOn');
        } else {
            this.musicButton.setTexture('musicOff');
        }

        GameManager.instance.soundManager.updateMusicState();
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
        GameManager.instance.changeStateTo(MENU_STATE);
        GameManager.instance.changeSceneForCurrentState(this.scene);
    }
}
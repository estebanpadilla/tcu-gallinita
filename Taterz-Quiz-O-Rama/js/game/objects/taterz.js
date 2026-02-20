import { GameManager } from "../gameManager.js";

export class Taterz {
    constructor(name, scene, position, scale) {
        this.name = name;
        this.scene = scene;
        this.scale = scale;
        this.welcomeWave = 'welcomeWave';
        this.idle = 'idle';
        this.correct = 'correct';
        this.incorrect = 'incorrect';

        this.image = this.scene.add.sprite(position.x, position.y, this.name);
        this.frameRate = 30;
        var frameName = '';
        var welcomeWaveAnimation = {
            key: this.welcomeWave,
            frames: [],
            frameRate: this.frameRate,
            repeat: 0
        };

        var idleAnimation = {
            key: this.idle,
            frames: [],
            frameRate: this.frameRate,
            repeat: -1
        };

        var correctAnimation = {
            key: this.correct,
            frames: [],
            frameRate: this.frameRate,
            repeat: 0
        };

        var incorrectAnimation = {
            key: this.incorrect,
            frames: [],
            frameRate: this.frameRate,
            repeat: 0
        };

        for (let i = 1; i <= 61; i++) {

            if (i <= 9) {
                frameName = `${this.name}000${i}.png`;
            } else {
                frameName = `${this.name}00${i}.png`;
            }

            var frame = {
                key: this.name,
                frame: frameName
            }

            welcomeWaveAnimation.frames.push(frame);
        }

        for (let i = 62; i <= 98; i++) {
            frameName = `${this.name}00${i}.png`;
            var frame = {
                key: this.name,
                frame: frameName
            }
            idleAnimation.frames.push(frame);
        }

        for (let i = 99; i <= 126; i++) {

            if (i > 99) {
                frameName = `${this.name}0${i}.png`;
            } else {
                frameName = `${this.name}00${i}.png`;
            }

            var frame = {
                key: this.name,
                frame: frameName
            }
            correctAnimation.frames.push(frame);
        }

        for (let i = 127; i <= 161; i++) {
            frameName = `${this.name}0${i}.png`
            var frame = {
                key: this.name,
                frame: frameName
            }
            incorrectAnimation.frames.push(frame);
        }

        this.scene.anims.create(welcomeWaveAnimation);
        this.scene.anims.create(idleAnimation);
        this.scene.anims.create(correctAnimation);
        this.scene.anims.create(incorrectAnimation);

        this.image.play(this.idle);
        this.image.scale = scale;

        this.image.on('animationcomplete', this.onAnimationComplete.bind(this));
    }

    playWelcomeWave() {
        this.image.play(this.welcomeWave);
    }

    playIncorrect() {
        this.image.play(this.incorrect);
    }

    playCorrect() {
        this.image.play(this.correct);
    }

    onAnimationComplete(anim, frame) {

        if (anim.key === this.welcomeWave) {
            this.image.play(this.idle);
        } else if (anim.key === this.idle) {

        } else if (anim.key === this.correct) {
            GameManager.instance.continueToNextQuestion();
            this.image.play(this.idle);
        } else if (anim.key === this.incorrect) {
            this.image.play(this.idle);
        }
    }
}
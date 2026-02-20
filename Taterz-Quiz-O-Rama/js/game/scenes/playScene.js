import { GameManager } from '../gameManager.js';
import { Balloon } from '../objects/balloon.js';
import { Taterz } from '../objects/taterz.js';
import { randomBetween } from '../../gameEngine/libs/utils.js';
import { CurtainsHelper } from '../../gameEngine/helpers/curtainsHelper.js';
import { LoaderHelper } from '../../gameEngine/helpers/loaderHelper.js';
import { END_STATE, QUESTION_PART_TYPE_IMAGE, QUESTION_PART_TYPE_TEXT } from '../../gameEngine/constants.js';

export class PlayScene extends Phaser.Scene {
    constructor() {
        super('PlayScene');

        this.question = null;
        this.uiTextParts = [];
        this.questionText = null;
        this.questionTextWidth = 720;//Size of the box for question text
        this.questionTextHeight = 120;
        this.questionTextBG = null;//UI text element

        this.eggYPositions = [{ y: 1, isTaken: false }, { y: 4, isTaken: false }, { y: 6.75, isTaken: false }];

        this.isGameOver = false;
        this.curtainsHelper = new CurtainsHelper(this);
        this.loaderHelper = new LoaderHelper(this);
    }

    create() {
        this.isGameOver = false;

        var screenWidth = GameManager.instance.gameInfo.WIDTH;
        var screenHeight = GameManager.instance.gameInfo.HEIGHT;

        this.add.sprite(screenWidth / 2, 320, 'room');

        this.taterz = new Taterz('taterz', this, { x: 650, y: 350 }, 1);
        this.taterz.playWelcomeWave();

        this.balloon1 = new Balloon('balloonTopLeft', this, 1, { x: 150, y: 250 }, { x: 1, y: 1 }, 0, -15, -100);
        this.balloon2 = new Balloon('balloonBottomLeft', this, 1, { x: 150, y: 500 }, { x: 1, y: 1 }, 1, -15, -35);
        this.balloon3 = new Balloon('balloonTopRight', this, 1, { x: 800, y: 250 }, { x: 1, y: 1 }, 2, 15, -5);
        this.balloon4 = new Balloon('balloonBottomRight', this, 1, { x: 800, y: 500 }, { x: 1, y: 1 }, 3, 15, -5);

        this.questionTextBG = this.add.sprite(screenWidth / 2, 60, 'questionTextBG');
        this.questionTextBG.visible = false;
        this.questionTextBG.setDepth(6);

        this.questionText = this.add.bitmapText(screenWidth / 2, 55, 'ComicNeueSimple', '', 45);
        this.questionText.visible = false;
        this.questionText.setDepth(7);
        this.questionText.setOrigin(0.5);

        this.gameOverText = this.add.bitmapText(screenWidth / 2, screenHeight / 2, 'Bangers128', '¡Excelente!', 200);
        this.gameOverText.setDepth(10);
        this.gameOverText.setOrigin(0.5);
        this.gameOverText.setTint(0xf0f000);
        this.gameOverText.scaleX = 0.25;
        this.gameOverText.scaleY = 0.25;
        this.gameOverText.visible = false;

        var xpos = (screenWidth / 2);
        var ypos = (screenHeight / 2);

        this.one = this.add.bitmapText(xpos, ypos, 'Bangers128', '1', 250);
        this.one.setOrigin(0.5);
        this.one.setDepth(6);
        this.one.scaleX = 0.25;
        this.one.scaleY = 0.25;
        this.one.visible = false;
        this.one.setTint(0xf0f000);

        this.two = this.add.bitmapText(xpos, ypos, 'Bangers128', '2', 250);
        this.two.setOrigin(0.5);
        this.two.setDepth(6);
        this.two.scaleX = 0.25;
        this.two.scaleY = 0.25;
        this.two.visible = false;
        this.two.setTint(0xf0f000);

        this.three = this.add.bitmapText(xpos, ypos, 'Bangers128', '3', 250);
        this.three.setOrigin(0.5);
        this.three.setDepth(6);
        this.three.scaleX = 0.25;
        this.three.scaleY = 0.25;
        this.three.visible = false;
        this.three.setTint(0xf0f000);

        this.go = this.add.bitmapText(xpos, ypos, 'Bangers128', 'YA!', 250);
        this.go.setOrigin(0.5);
        this.go.setDepth(6);
        this.go.scaleX = 0.25;
        this.go.scaleY = 0.25;
        this.go.visible = false;
        this.go.setTint(0xf0f000);

        this.curtainA = this.add.sprite(0, 0, 'curtainA');
        this.curtainA.setOrigin(0);
        this.curtainA.setDepth(12);
        this.curtainA.x = 0;

        this.curtainB = this.add.sprite(0, 320, 'curtainB');
        this.curtainB.setOrigin(0);
        this.curtainB.setDepth(11);
        this.openCurtains();
    }

    findEggRandomYPosition() {
        var index = randomBetween(0, this.eggYPositions.length - 1);
        if (!this.eggYPositions[index].isTaken) {
            this.eggYPositions[index].isTaken = true;
            return index
        } else {
            return this.findEggRandomYPosition();
        }
    }

    addQuestionParts(question, fontSize) {
        let imageScale = 0.35;
        var textWidth = 0;
        var xpos = this.questionTextBG.x - (this.questionTextWidth / 2);
        var offsetY = -10;

        this.uiTextParts.forEach(uiTextPart => {
            uiTextPart.destroy();
        })

        this.uiTextParts = [];

        if (question.textParts.length > 0) {
            question.textParts.forEach((textPart, index) => {
                if (textPart.type === QUESTION_PART_TYPE_TEXT) {
                    var questionText = this.add.bitmapText(xpos, 25, 'ComicNeueSimple', '', fontSize);
                    questionText.setDepth(11);
                    questionText.setText(textPart.value);
                    textWidth += questionText.width;
                    xpos += questionText.width;
                    this.uiTextParts.push(questionText);
                } else if (textPart.type === QUESTION_PART_TYPE_IMAGE) {
                    var image = this.add.sprite(xpos, (offsetY + 15), textPart.value);
                    image.setScale(imageScale);
                    image.setOrigin(0);
                    image.setDepth(10);
                    this.uiTextParts.push(image);
                    var imageWidth = Math.floor(image.width * imageScale);
                    textWidth += imageWidth;
                    xpos += imageWidth;
                }
            });
        }

        var offset = Math.floor((this.questionTextWidth - textWidth) / 2);

        this.uiTextParts.forEach(part => {
            if (part.type === 'BitmapText') {
                part.y = Math.floor(((this.questionTextHeight - part.height) / 2) + offsetY);
            }

            part.x = part.x += offset;
        });

        return textWidth;
    }

    continueToNextQuestion() {

        if (this.isGameOver) return;

        this.question = GameManager.instance.getCurrentQuestion();
        this.questionText.visible = false;

        if (this.question !== null) {

            let fontSize = 60;
            let parts = this.question.textParts;

            this.balloon1.updateText(this.question.type, this.question.answers[0]);
            this.balloon2.updateText(this.question.type, this.question.answers[1]);
            this.balloon3.updateText(this.question.type, this.question.answers[2]);
            this.balloon4.updateText(this.question.type, this.question.answers[3]);

            this.balloon1.image.visible = true;
            this.balloon2.image.visible = true;
            this.balloon3.image.visible = true;
            this.balloon4.image.visible = true;

            this.questionTextBG.visible = true;

            if (typeof parts === 'undefined') {
                this.questionText.setFontSize(fontSize)
                this.questionText.setText(this.question.text);

                while (this.questionText.width > this.questionTextWidth) {
                    fontSize = Math.floor(fontSize * .9)
                    this.questionText.setFontSize(fontSize)
                }

                this.questionText.visible = true;
            } else {
                var totalWidth = this.addQuestionParts(this.question, fontSize);

                while (totalWidth > this.questionTextWidth) {
                    fontSize = Math.floor(fontSize * .9);
                    totalWidth = this.addQuestionParts(this.question, fontSize);
                }
            }
        } else {
            this.isGameOver = true;
            this.showGameOver();
        }
    }

    continueAfterAsnweringQuestion(answerId) {

        GameManager.instance.soundManager.playSFX('correct');

        this.taterz.playCorrect();
        this.balloon1.toogle(false);
        this.balloon2.toogle(false);
        this.balloon3.toogle(false);
        this.balloon4.toogle(false);

        switch (answerId) {
            case 0:
                this.balloon2.playExplotion();
                this.balloon3.playExplotion();
                this.balloon4.playExplotion();
                break;
            case 1:
                this.balloon1.playExplotion();
                this.balloon3.playExplotion();
                this.balloon4.playExplotion();
                break;
            case 2:
                this.balloon1.playExplotion();
                this.balloon2.playExplotion();
                this.balloon4.playExplotion();
                break;
            case 3:
                this.balloon1.playExplotion();
                this.balloon2.playExplotion();
                this.balloon3.playExplotion();
                break;
        }
    }

    clickOnWrongAnswer() {
        GameManager.instance.soundManager.playSFX('crash');
        this.taterz.playIncorrect();
    }

    startGame() {
        if (!this.isGameOver) {
            GameManager.instance.restart();
            this.continueToNextQuestion();
        }
    }

    onCompleteOne() {
        this.one.visible = false;
        this.go.visible = true;
        this.tweens.add({
            targets: this.go,
            scaleX: 1,
            scaleY: 1,
            ease: 'Power1',
            duration: 1000,
            onComplete: this.onCompleteGo.bind(this)
        });
    }

    onCompleteTwo() {
        this.two.visible = false;
        this.one.visible = true;
        this.tweens.add({
            targets: this.one,
            scaleX: 1,
            scaleY: 1,
            ease: 'Power1',
            duration: 1000,
            onComplete: this.onCompleteOne.bind(this)
        });
    }

    onCompleteTree() {
        this.three.visible = false;
        this.two.visible = true;

        this.tweens.add({
            targets: this.two,
            scaleX: 1,
            scaleY: 1,
            ease: 'Power1',
            duration: 1000,
            onComplete: this.onCompleteTwo.bind(this)
        });
    }

    onCompleteGo() {
        this.go.visible = false;
        this.startGame();
    }

    showGameOver() {
        this.gameOverText.visible = true;
        this.tweens.add({
            targets: this.gameOverText,
            scaleX: 1,
            scaleY: 1,
            ease: 'Power1',
            duration: 1000,
            onComplete: this.completeGameCallback.bind(this)
        });
    }

    completeGameCallback() {
        this.closeCurtains();
    }

    //Curtains Methods
    openCurtains() {
        this.curtainsHelper.openCurtains(this.openCurtainsComplete, -470);
    }

    closeCurtains() {
        this.curtainsHelper.closeCurtains(this.closeCurtainsComplete);
    }

    openCurtainsComplete() {
        this.three.visible = true;
        this.tweens.add({
            targets: this.three,
            scaleX: 1,
            scaleY: 1,
            ease: 'Power1',
            duration: 1000,
            onComplete: this.onCompleteTree.bind(this)
        });
    }

    closeCurtainsComplete() {
        GameManager.instance.changeStateTo(END_STATE);
        GameManager.instance.changeSceneForCurrentState(this.scene);
        this.taterz.image.removeInteractive();
    }
}
import { GameManager } from "../gameManager.js";
import { ImagePositionHelper } from '../../gameEngine/helpers/imagePositionHelper.js';
import { QUESTION_TYPE_IMAGES, QUESTION_TYPE_TEXT } from '../../gameEngine/constants.js';

export class Balloon {
    constructor(name, scene, type, position, startPosition, answerId, textMargin, imageMargin) {
        this.name = name;
        this.scene = scene;
        this.startPosition = startPosition;
        this.answerId = answerId;
        this.endPosition = null;
        this.tileCounter = this.startPosition.x;
        this.isStarted = false;
        this.isWaitingToAnswer = false;
        this.complete = false;
        this.textMargin = textMargin;
        this.imageMargin = imageMargin;
        this.imagePositionHelper = new ImagePositionHelper(this);

        this.image = this.scene.add.sprite(position.x, position.y, this.name);
        this.image.scale = 0.7;

        this.toogle(false);

        this.image.on('pointerdown', () => {
            GameManager.instance.clickOnAnswer(this.answerId);
        })

        this.text = this.scene.add.bitmapText(this.image.x, this.image.y, 'ComicNeueSimple', '', 70);
        this.text.setTint(0xff0000);
        this.text.setDepth(2);
        this.text.setOrigin(0.5);

        this.images = [];
    }

    updateText(type, value) {
        this.cleanImages();
        this.toogle(true);
        switch (type) {
            case QUESTION_TYPE_TEXT:
                this.text.visible = true;
                this.text.setText(value.text);
                break;
            case QUESTION_TYPE_IMAGES:
                this.text.visible = false;
                this.addImages(value.image, value.quantity);
                break;
            default:
                break;
        }
    }

    playExplotion() {
        this.text.visible = false;
        this.cleanImages();
    }

    addImages(imageName, quantity) {
        this.imagePositionHelper.addImages(imageName, quantity);
    }

    cleanImages() {
        this.images.forEach(img => {
            img.destroy();
        })
        this.images = [];
    }

    toogle(isEnabled) {
        if (isEnabled) {
            this.image.setInteractive({ useHandCursor: true });
        } else {
            this.image.removeInteractive();
        }
    }
}
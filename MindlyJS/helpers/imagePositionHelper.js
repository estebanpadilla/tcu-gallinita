export class ImagePositionHelper {

    constructor(questionContainer) {
        this.questionContainer = questionContainer;
    }

    addImages(imageName, quantity) {
        if (quantity === 1) {
            this.addSingleImage(imageName, this.getSingleImagePosition(), this.getScaleForImage(1));
        } else if (quantity > 1 && quantity < 6) {
            this.addR1Images(imageName, quantity);
        } else if (quantity > 5 && quantity < 11) {
            this.addR1R2Images(imageName, 5, quantity - 5)
        } else if (quantity > 10 && quantity < 16) {
            this.addR1R2R3Images(imageName, 5, 5, quantity - 10);
        } else {
            this.addR1R2R3R4Images(imageName, 5, 5, 5, quantity - 15);
        }
    }

    addSingleImage(imageName, position, scale) {
        var img = this.questionContainer.scene.add.sprite(position.x, position.y, imageName);
        img.setOrigin(0.5);
        img.setDepth(4);
        img.scaleX = scale.scaleX;
        img.scaleY = scale.scaleY;
        img.visible = true;
        this.questionContainer.images.push(img);
    }

    addR1Images(imageName, quantity) {
        var position = { x: this.getXposStartPosition(quantity), y: this.getYposForRowPosition(1) };
        for (let i = 0; i < quantity; i++) {
            this.addSingleImage(imageName, position, this.getScaleForImage(quantity));
            position.x += this.getXposSeparation(quantity);
        }
    }

    addR1R2Images(imageName, quantity1, quantity2) {
        var ypos = this.getYposForRowPosition(2);
        var position = { x: this.getXposStartPosition(quantity1), y: ypos.y1 };
        var scale = this.getScaleForImage(quantity1);

        for (let i = 0; i < quantity1; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity2), y: ypos.y2 };
        for (let i = 0; i < quantity2; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }
    }

    addR1R2R3Images(imageName, quantity1, quantity2, quantity3) {
        var ypos = this.getYposForRowPosition(3);
        var position = { x: this.getXposStartPosition(quantity1), y: ypos.y1 };
        var scale = this.getScaleForImage(quantity1);

        for (let i = 0; i < quantity1; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity2), y: ypos.y2 };
        for (let i = 0; i < quantity2; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity3), y: ypos.y3 };
        for (let i = 0; i < quantity3; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }
    }

    addR1R2R3R4Images(imageName, quantity1, quantity2, quantity3, quantity4) {
        var ypos = this.getYposForRowPosition(4);
        var position = { x: this.getXposStartPosition(quantity1), y: ypos.y1 };
        var scale = this.getScaleForImage(quantity1);

        for (let i = 0; i < quantity1; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity2), y: ypos.y2 };
        for (let i = 0; i < quantity2; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity3), y: ypos.y3 };
        for (let i = 0; i < quantity3; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }

        position = { x: this.getXposStartPosition(quantity4), y: ypos.y4 };
        for (let i = 0; i < quantity4; i++) {
            this.addSingleImage(imageName, position, scale);
            position.x += this.getXposSeparation();
        }
    }

    getXposStartPosition(quantity) {
        return Math.floor(this.questionContainer.image.x - 58);
        /*
        switch (quantity) {
            case 1:
                return Math.floor(this.questionContainer.image.x);
            case 2:
                return Math.floor(this.questionContainer.image.x - 30);
            case 3:
                return Math.floor(this.questionContainer.image.x - 55);
            case 4:
                return Math.floor(this.questionContainer.image.x - 75);
            case 5:
                return Math.floor(this.questionContainer.image.x - 90);
        }
        */
    }

    getYposForRowPosition(row) {
        switch (row) {
            case 1:
                return Math.floor(this.questionContainer.image.y - 50);
            case 2:
                return {
                    y1: Math.floor(this.questionContainer.image.y - 50),
                    y2: Math.floor(this.questionContainer.image.y - 20)
                };
            case 3:
                return {
                    y1: Math.floor(this.questionContainer.image.y - 50),
                    y2: Math.floor(this.questionContainer.image.y - 20),
                    y3: Math.floor(this.questionContainer.image.y + 10)
                };
            case 4:
                return {
                    y1: Math.floor(this.questionContainer.image.y - 50),
                    y2: Math.floor(this.questionContainer.image.y - 20),
                    y3: Math.floor(this.questionContainer.image.y + 10),
                    y4: Math.floor(this.questionContainer.image.y + 40)
                };
        }
    }

    getSingleImagePosition() {
        return { x: this.questionContainer.image.x, y: this.questionContainer.image.y }
    }

    getScaleForImage(quantity) {
        switch (quantity) {
            case 1:
                return { scaleX: 0.6, scaleY: 0.6 };
            case 2:
            case 3:
            case 4:
            case 5:
                return { scaleX: 0.15, scaleY: 0.15 };
        }
    }

    getXposSeparation(quantity) {
        return 30;
    }
}
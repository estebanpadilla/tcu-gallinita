export class LoaderHelper {
    constructor(scene, isLightTheme = true) {
        this.scene = scene;
        this.isLightTheme = isLightTheme;
        this.shapes = ['circle', 'cone', 'cube', 'cylinder', 'ellipse', 'hexagon', 'octagon', 'parallelogram', 'pentagon', 'prism', 'pyramid', 'rectangle', 'rectangularPrism', 'rhombus', 'rightTriangle', 'sphere', 'square', 'trapezoid', 'triangle'];
    }

    createUI() {
        this.scene.load.bitmapFont('MouseMemoirs128', 'assets/shared/fonts/bitmap/MouseMemoirs128.png', 'assets/shared/fonts/bitmap/MouseMemoirs128.xml');
        this.scene.load.bitmapFont('MouseMemoirs256', 'assets/shared/fonts/bitmap/MouseMemoirs256.png', 'assets/shared/fonts/bitmap/MouseMemoirs256.xml');
        this.scene.load.bitmapFont('ComicNeue', 'assets/shared/fonts/bitmap/ComicNeue.png', 'assets/shared/fonts/bitmap/ComicNeue.xml');
        this.scene.load.bitmapFont('ComicNeueSimple', 'assets/shared/fonts/bitmap/ComicNeueSimple.png', 'assets/shared/fonts/bitmap/ComicNeueSimple.xml');

        var width = this.scene.cameras.main.width;
        var height = this.scene.cameras.main.height;
        var progressBar = this.scene.add.graphics();
        var progressBox = this.scene.add.graphics();
        var progressBoxWidth = 320;

        progressBox.fillStyle(this.isLightTheme ? 0xffffff : 0x000000, 0.45);
        progressBox.fillRect(((width - progressBoxWidth) / 2), ((height - 50) / 2), progressBoxWidth, 50);

        var loadingText = this.scene.make.text({
            x: width / 2,
            y: height / 2 - 50,
            text: 'Loading...',
            style: {
                fontSize: '40px',
                fontFamily: 'Arial',
                fill: this.isLightTheme ? '#ffffff' : '#000000'
            }
        });
        loadingText.setOrigin(0.5);

        var percentText = this.scene.make.text({
            x: width / 2,
            y: ((height / 2)),
            text: '0%',
            style: {
                fontSize: '25px',
                fontFamily: 'Arial',
                fill: this.isLightTheme ? '#ffffff' : '#ffffff',
            }
        });
        percentText.setOrigin(0.5);

        var assetText = this.scene.make.text({
            x: width / 2,
            y: height / 2 + 50,
            text: '',
            style: {
                fontSize: '20px',
                fontFamily: 'Arial',
                fill: this.isLightTheme ? '#ffffff' : '#000000',
                align: 'center',
            }
        });
        assetText.setOrigin(0.5, 0.5);

        this.scene.load.on('progress', function (value) {
            percentText.setText(parseInt(value * 100) + '%');
            progressBar.clear();
            progressBar.fillStyle(this.isLightTheme ? 0xffffff : 0x000000, 1);
            progressBar.fillRect(((width - (progressBoxWidth - 20)) / 2), ((height - 30) / 2), 300 * value, 30);
        });

        this.scene.load.on('fileprogress', function (file) {
            assetText.setText('Loading asset: ' + file.key + ' ');
        });

        this.scene.load.on('complete', function () {
            progressBar.destroy();
            progressBox.destroy();
            loadingText.destroy();
            percentText.destroy();
            assetText.destroy();
        });
    }

    menuSceneLoad() {
        this.scene.load.audio('click', [
            'assets/sound/click.mp3'
        ]);

        this.scene.load.image('musicOn', 'assets/images/musicOn.png');
        this.scene.load.image('musicOff', 'assets/images/musicOff.png');

        this.scene.load.image('soundOn', 'assets/images/soundOn.png');
        this.scene.load.image('soundOff', 'assets/images/soundOff.png');

        this.scene.load.image('decreaseButton', 'assets/images/decreaseButton.png');
        this.scene.load.image('increaseButton', 'assets/images/increaseButton.png');
        this.scene.load.image('settingsButton', 'assets/images/settingsButton.png');
        this.scene.load.image('backButton', 'assets/images/backButton.png');

        this.scene.load.image('menuButton', 'assets/images/menuButton.png');
        this.scene.load.image('restartButton', 'assets/images/restartButton.png');

        this.scene.load.image('volume0', 'assets/images/volume0.png');
        this.scene.load.image('volume25', 'assets/images/volume25.png');
        this.scene.load.image('volume50', 'assets/images/volume50.png');
        this.scene.load.image('volume75', 'assets/images/volume75.png');
        this.scene.load.image('volume100', 'assets/images/volume100.png');

        this.loadCurtains();
    }

    playSceneLoad() {
        this.shapes.forEach(shape => {
            this.scene.load.image(shape, `assets/shared/images/shapes/${shape}.png`);
        });

        this.loadCurtains();
    }

    endSceneLoad() {
        this.loadCurtains();
    }

    loadCurtains() {
        this.scene.load.image('curtainA', 'assets/images/curtainA.png');
        this.scene.load.image('curtainB', 'assets/images/curtainB.png');
    }

    loadFont(name, url) {
        var newFont = new FontFace(name, `url(${url})`);
        newFont.load().then(function (loaded) {
            document.fonts.add(loaded);
        }).catch(function (error) {
            return error;
        });
    }
}
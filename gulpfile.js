const { src, dest, watch, series } = require('gulp');
const browsersync = require('browser-sync').create();
const { rollup } = require('rollup');
const { terser } = require('rollup-plugin-terser');
const clean = require('gulp-clean');
const cleanCSS = require('clean-css');
const concat = require('gulp-concat');
// var exec = require('child_process').exec;
var fs = require('fs');
var path = require('path');
const globals = require('./globals.json');
var isDevelopment = true;

console.log('GAME:', globals.SRC_FOLDER);

const copyGameEngine = function () {
    return src(['MindlyJS*/**/*'], { base: 'MindlyJS/' })
        .pipe(dest(`${globals.SRC_FOLDER}/js/gameEngine`));
};

const copySharedAssets = function () {
    return src(['SharedAssets/shared/**'], { base: 'SharedAssets/shared/' })
        .pipe(dest(`${globals.SRC_FOLDER}/assets/shared`));
};

function browsersyncServe(cb) {
    browsersync.init({
        server: {
            baseDir: `${globals.SRC_FOLDER}/.`
        }
    });
    cb();
}

function browsersyncReload(cb) {
    bundleCSS();
    bundleJS();
    browsersync.reload();
    cb();
}

const changeToDevelopment = async function () {
    isDevelopment = true;
}

const changeToProduction = async function () {
    isDevelopment = false;
}

function bundleCSS() {

    const options = {
        compatibility: '*',
        inline: ['all'],
        level: 2
    };

    return src(`${globals.SRC_FOLDER}/css/**/*.css`)
        .pipe(concat(`${globals.SRC_FOLDER}/dist/bundle.css`))
        .on('data', function (file) {
            const bufferFile = new cleanCSS(options).minify(file.contents)
            return file.contents = Buffer.from(bufferFile.styles)
        })
        .pipe(dest('./'));
};


// Rollup's promise API works great in an `async` task
const bundleJS = async function () {

    var input = '';
    if (isDevelopment) {
        console.log('-> BUNDLE FOR DEVELOPMENT');
        input = `${globals.SRC_FOLDER}/js/development.js`;
    } else {
        console.log('-> BUNDLE FOR PRODUCTION');
        input = `${globals.SRC_FOLDER}/js/production.js`;
    }

    const bundle = await rollup({
        input: input
    });

    return bundle.write({
        file: `${globals.SRC_FOLDER}/dist/bundle.js`,
        format: 'es',
        sourcemap: isDevelopment ? 'inline' : false,
        plugins: [
            terser({
                ecma: 2020,
                mangle: { toplevel: true, eval: true, safari10: true },
                compress: {
                    module: true,
                    toplevel: true,
                    unsafe_arrows: true,
                    drop_console: !isDevelopment,
                    drop_debugger: !isDevelopment,
                    passes: 2
                },
                output: { quote_style: 1 }
            })
        ]
    });
}

function watchTask() {
    watch(`${globals.SRC_FOLDER}/*.html`, browsersyncReload);
    watch(`${globals.SRC_FOLDER}/js/`, { events: 'all' }, browsersyncReload);
    watch(`${globals.SRC_FOLDER}/css/`, browsersyncReload);
}

function cleanDistFolder() {
    return src(`${globals.SRC_FOLDER}/dist`, { read: false })
        .pipe(clean());
};

function cleanGameEngineFolder() {
    return src(`${globals.SRC_FOLDER}/js/gameEngine`, { read: false })
        .pipe(clean());
};

function cleanSharedAssetsFolder() {
    return src(`${globals.SRC_FOLDER}/assets/shared`, { read: false })
        .pipe(clean());
};

//COPY FILES TO WEBSITE
const copyAssetsFolderToWebsite = function () {
    return src([`${globals.SRC_FOLDER}/assets*/**/*`], { base: `${globals.SRC_FOLDER}/assets` })
        .pipe(dest(`./public/assets`));
}

const copyCSSFolderToWebsite = function () {
    return src([`${globals.SRC_FOLDER}/css*/**/*`], { base: `${globals.SRC_FOLDER}/css` })
        .pipe(dest(`./public/css`));
}

const copyDistFolderToWebsite = function () {
    return src([`${globals.SRC_FOLDER}/dist*/**/*`], { base: `${globals.SRC_FOLDER}/dist` })
        .pipe(dest(`./public/dist`));
}

const copyJSFolderToWebsite = function () {
    return src([`${globals.SRC_FOLDER}/js/gameEngine/libs/*`], {
        base: `${globals.SRC_FOLDER}/js/gameEngine/libs`
    })
        .pipe(dest(`./public/js/gameEngine/libs`));
}

const copyIndexToWebsite = function () {
    return src([`${globals.SRC_FOLDER}/index.html`], {
        base: `${globals.SRC_FOLDER}/index.html`
    })
        .pipe(dest(`./public/index.html`));
}

//To run game on dev mode: gulp run
exports.run = series(
    changeToDevelopment,
    copyGameEngine,
    copySharedAssets,
    bundleCSS,
    bundleJS,
    browsersyncServe,
    watchTask
);

exports.deploy = series(
    changeToProduction,
    copyGameEngine,
    copySharedAssets,
    bundleCSS,
    bundleJS,
    copyAssetsFolderToWebsite,
    copyCSSFolderToWebsite,
    copyDistFolderToWebsite,
    copyJSFolderToWebsite,
    copyIndexToWebsite
);

//To deploy game to firebase run: gulp deploy
exports.clean = series(
    cleanDistFolder,
    cleanGameEngineFolder,
    cleanSharedAssetsFolder
);

function saveGlobals() {
    try {
        var buffer = Buffer.from(JSON.stringify(globals), 'utf8');
        fs.writeFileSync(path.resolve(__dirname, './globals.json'), buffer);
        var msj = `-> globals saved!`;
        console.log(msj);
    } catch (error) {
        var msj = '-> There was an error saving globals, sorry.\n' + error;
        console.log(msj);
    }
}

function changeToBanner(cb) {
    globals.SRC_FOLDER = 'Banner';
    globals.WEBSITE_FOLDER_NAME = 'banner';
    saveGlobals();
    cb();
}

exports.setBanner = series(
    changeToBanner
);

function changeToBoofusQuizORama(cb) {
    globals.SRC_FOLDER = 'Boofus Quiz-O-Rama';
    globals.WEBSITE_FOLDER_NAME = 'boofus-quiz';
    saveGlobals();
    cb();
}

exports.setBoofusQuizORama = series(
    changeToBoofusQuizORama
);

function changeToColorByNumbersWithTaterz(cb) {
    globals.SRC_FOLDER = 'Color by Numbers with Taterz';
    globals.WEBSITE_FOLDER_NAME = 'color-by-numbers-with-taterz';
    saveGlobals();
    cb();
}

exports.setColorByNumbersWithTaterz = series(
    changeToColorByNumbersWithTaterz
);

function changeToDinoSoar(cb) {
    globals.SRC_FOLDER = 'DinoSoar';
    globals.WEBSITE_FOLDER_NAME = 'dinosoar';
    saveGlobals();
    cb();
}

exports.setDinoSoar = series(
    changeToDinoSoar
);

function changeToEggscellent(cb) {
    globals.SRC_FOLDER = 'Eggscellent';
    globals.WEBSITE_FOLDER_NAME = 'eggscellent';
    saveGlobals();
    cb();
}

exports.setEggscellent = series(
    changeToEggscellent
);

function changeToFastFood(cb) {
    globals.SRC_FOLDER = 'FastFood';
    globals.WEBSITE_FOLDER_NAME = 'fast-food';
    saveGlobals();
    cb();
}

exports.setFastFood = series(
    changeToFastFood
);

function changeToFractionsGame(cb) {
    globals.SRC_FOLDER = 'Fractions Game';
    globals.WEBSITE_FOLDER_NAME = 'fractions-game';
    saveGlobals();
    cb();
}

exports.setFractionsGame = series(
    changeToFractionsGame,
    copyGameEngine
);

function changeToBabyBeardsMapMatch(cb) {
    globals.SRC_FOLDER = 'BabyBeardsMapMatch';
    globals.WEBSITE_FOLDER_NAME = 'baby-beards-map-match';
    saveGlobals();
    cb();
}

exports.setBabyBeardsMapMatch = series(
    changeToBabyBeardsMapMatch,
    copyGameEngine
);

function changeToMissMathTimeMachine(cb) {
    globals.SRC_FOLDER = 'Miss Math TimeMachine';
    globals.WEBSITE_FOLDER_NAME = 'miss-math-time-machine';
    saveGlobals();
    cb();
}

exports.setMissMathTimeMachine = series(
    changeToMissMathTimeMachine,
    copyGameEngine
);

function changeToNumbermansPizzaVan(cb) {
    globals.SRC_FOLDER = 'Numberman’s Pizza Van';
    globals.WEBSITE_FOLDER_NAME = 'numbermans-pizza-van';
    saveGlobals();
    cb();
}

exports.setNumbermansPizzaVan = series(
    changeToNumbermansPizzaVan,
    copyGameEngine
);

function changeToRainbowMachine(cb) {
    globals.SRC_FOLDER = 'RainbowMachine';
    globals.WEBSITE_FOLDER_NAME = 'rainbow-machine';
    saveGlobals();
    cb();
}

exports.setRainbowMachine = series(
    changeToRainbowMachine,
    copyGameEngine
);

function changeToSpaceRace(cb) {
    globals.SRC_FOLDER = 'SpaceRace';
    globals.WEBSITE_FOLDER_NAME = 'space-race';
    saveGlobals();
    cb();
}

exports.setSpaceRace = series(
    changeToSpaceRace,
    copyGameEngine
);

function changeToTaterzQuizORama(cb) {
    globals.SRC_FOLDER = 'Taterz-Quiz-O-Rama';
    globals.WEBSITE_FOLDER_NAME = 'taterz-quiz';
    saveGlobals();
    cb();
}

exports.setTaterzQuizORama = series(
    changeToTaterzQuizORama,
    copyGameEngine
);

function changeToVendingMachine(cb) {
    globals.SRC_FOLDER = 'Vending Machine';
    globals.WEBSITE_FOLDER_NAME = 'vending-machine';
    saveGlobals();
    cb();
}

exports.setVendingMachine = series(
    changeToVendingMachine,
    copyGameEngine
);

function changeToWafflesIceCreamBonanza(cb) {
    globals.SRC_FOLDER = 'Waffles Ice Cream Bonanza';
    globals.WEBSITE_FOLDER_NAME = 'waffles-ice-cream-bonanza';
    saveGlobals();
    cb();
}

exports.setWafflesIceCreamBonanza = series(
    changeToWafflesIceCreamBonanza,
    copyGameEngine
);
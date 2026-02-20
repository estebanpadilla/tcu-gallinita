import { DataManager } from '../gameEngine/managers/dataManager.js';
import { NetManager } from '../gameEngine/managers/netManager.js';
import { AnalyticsManager, EVENT_QUESTION_ANSWERED_CORRECT, EVENT_QUESTION_ANSWERED_INCORRECT } from "../gameEngine/managers/analyticsManager.js";
import { SoundManager } from '../gameEngine/managers/soundManager.js';
import { GameStateManager } from '../gameEngine/managers/gameStateManager.js'
import { Stats } from '../gameEngine/libs/stats.js';
import { Game } from './game.js';
import { DomainHelper } from '../gameEngine/helpers/domainHelper.js';
import { GameInfo } from './gameInfo.js';
import { QuestionHelper } from '../gameEngine/helpers/questionHelper.js';

export class GameManager {
    constructor(isDevelopment) {
        if (GameManager.instance) {
            return GameManager.instance;
            // throw new Error("Singleton classes can't be instantiated more than once.")
        } else {
            GameManager.instance = this;
        }

        this.IS_DEBUG_BUILD = isDevelopment;
        this.gameInfo = new GameInfo();
        this.dataManager = new DataManager(this);
        this.netManager = new NetManager(this, this.dataManager);
        this.gameStateManager = new GameStateManager(this);
        this.analyticsManager = null;
        this.soundManager = new SoundManager(this);
        this.domainHelper = new DomainHelper(this);
        this.questionHelper = new QuestionHelper(this);

        this.playerSpeed = 50;
        this.selectedPlayer = '';
        this.questionnaireKey = '';
        this.game = null;

        if (this.IS_DEBUG_BUILD) {
            if (this.domainHelper.check(this.IS_DEBUG_BUILD, this.gameInfo.URL)) {
                this.questionnaireKey = '-NFeUUZk8H_VQX39c4d9';
            } else {
                return;
            }
        } else {
            if (this.domainHelper.check(this.IS_DEBUG_BUILD, this.gameInfo.URL)) {
                const queryString = window.location.search;
                const urlParams = new URLSearchParams(queryString);
                this.questionnaireKey = urlParams.get('questionnaireKey');
            } else {
                return;
            }
        }

        this.netManager.downloadQuestionnaireByKey(this.questionnaireKey, this.dataManager.receivedQuestionnaireData.bind(this.dataManager));
        this.analyticsManager = new AnalyticsManager(this, this.questionnaireKey, this.gameInfo);

        console.info(
            `%c%c${this.gameInfo.BRAND}%c %c${this.gameInfo.NAME}%c %cv${this.gameInfo.VERSION}`,
            'background-repeat: no-repeat;', 'background: red; border-radius:0.2em; padding:0.2em 0.5em 0.2em 0.5em; color: white;',
            '', 'background: green; border-radius:0.2em; padding:0.2em 0.5em 0.2em 0.5em; color: white;',
            '', 'background: blue; border-radius:0.2em; padding:0.2em 0.5em 0.2em 0.5em; color: white;'
        );
    }

    createGame() {
        this.game = new Game({ width: this.gameInfo.WIDTH, height: this.gameInfo.HEIGHT, transparent: true, version: this.gameInfo.VERSION });

        if (this.IS_DEBUG_BUILD) {
            this.stats = new Stats();
            this.stats.showPanel(0); // 0: fps, 1: ms, 2: mb, 3+: custom
            document.body.appendChild(this.stats.dom);
            this.game.events.on('step', (time, delta) => {
                this.stats.begin();
            });

            this.game.events.on('poststep', (time, delta) => {
                this.stats.end();
            });
        }
    }

    clickOnAnswer(answerId) {
        if (this.dataManager.checkAnswer(answerId)) {
            this.game.scene.scenes[2].continueAfterAsnweringQuestion(answerId);
            this.dataManager.playerAnsweredCorrectly();
            this.analyticsManager.addEvent({ event: EVENT_QUESTION_ANSWERED_CORRECT, info: { answerId: answerId, questionId: this.questionHelper.question.id } });
        } else {
            this.game.scene.scenes[2].clickOnWrongAnswer();
            this.analyticsManager.addEvent({ event: EVENT_QUESTION_ANSWERED_INCORRECT, info: { answerId: answerId, questionId: this.questionHelper.question.id } });
        }
    }

    continueToNextQuestion() {
        this.game.scene.scenes[2].continueToNextQuestion();
    }

    getCurrentQuestion() {
        let question = this.dataManager.getCurrentQuestion();
        if (typeof (question) === 'undefined') { return null; }

        if (!this.questionHelper.isQuestionSupported(question, this.gameInfo.SUPPORTED_QUESTION_TYPES)) {
            this.dataManager.playerAnsweredCorrectly();
            return this.getCurrentQuestion();
        }

        return question;
    }

    restart() {
        this.dataManager.restart();
    }

    changeStateTo(state) {
        this.gameStateManager.changeStateTo(state);
    }

    changeSceneForCurrentState(scene) {
        this.gameStateManager.changeSceneForCurrentState(scene)
    }

    getButtonAnimationConfig() {
        return this.gameInfo.BUTTON_ANIMATION_CONFIG;
    }
}

import { randomBetween, shuffle } from "../libs/utils.js";
import { DomainHelper } from '../helpers/domainHelper.js';

export class DataManager {
    constructor(gm) {
        this.gm = gm;
        this.map = null;
        this.pool = null;
        this.questionnaire = null;
        this.currentQuestion = 0;
    }

    receivedQuestionnaireData(questionnaire) {
        if (questionnaire !== null) {
            this.questionnaire = questionnaire;

            if (questionnaire.isUsingPool) {
                this.gm.netManager.loadPoolData(this.receivedPoolData.bind(this), this.questionnaire.poolId);
            } else {
                shuffle(this.questionnaire.questions);
                this.gm.netManager.loadMapData(this.receivedMapData.bind(this), this.questionnaire.map);
            }
        } else {
            let msg = 'Questionnaire key is not correct!';
            console.warn(msg);
            new DomainHelper().showError(msg);
        }
    }

    receivedPoolData(pool) {
        this.pool = pool;
        shuffle(this.pool.questions);
        this.gm.netManager.loadMapData(this.receivedMapData.bind(this), this.questionnaire.map);
    }

    receivedMapData(map) {
        this.map = map;
        if (this.questionnaire.isUsingPool) {
            this.questionnaire.questions = [];
            let questions = [];
            let numberOfQuestionsInMap = this.getNumberOfQuestionsInMap();
            this.questionnaire.questions = this.getQuestionsFromPool(numberOfQuestionsInMap, questions);
        }

        this.addQuestionnaireIDs();
        this.gm.createGame();
    }

    getLevelByName(name) {
        for (let i = 0; i < this.levels.length; i++) {
            const level = this.levels[i];
            if (level.name === name) {
                return level;
            }
        }
        return null;
    }

    getCorrectAnswerIndex(answers) {
        for (let i = 0; i < answers.length; i++) {
            const answer = answers[i];
            if (answer.isCorrect) {
                return i
            }
        }
        return -1;
    }

    getCurrentQuestion() {
        var question = this.questionnaire.questions[this.currentQuestion];

        if (typeof (question) !== 'undefined' && this.gm.gameInfo.ANSWER_SUPPORT === 3) {
            if (question.answers.length > 3) {
                let correctAnswer = question.answers.splice(this.getCorrectAnswerIndex(question.answers), 1)[0];
                question.answers.splice(randomBetween(0, (question.answers.length - 1)), 1);

                let newCorrectPosition = randomBetween(0, 2);
                question.answers.splice(newCorrectPosition, 0, correctAnswer);
            }
        }

        if (typeof (question) !== 'undefined') {
            shuffle(question.answers);
        }
        return question;
    }

    playerAnsweredCorrectly() {
        this.currentQuestion++;
    }

    checkAnswer(answerId) {
        if (this.questionnaire.questions[this.currentQuestion].answers[answerId].isCorrect) {
            return true;
        }
        return false;
    }

    getAnswerById(answerId) {
        if (this.questionnaire.questions[this.currentQuestion].answers[answerId] !== null) {
            return this.questionnaire.questions[this.currentQuestion].answers[answerId];
        }
        return null;
    }

    restart() {
        shuffle(this.questionnaire.questions);
        this.currentQuestion = 0;
    }

    getNumberOfQuestionsInMap() {
        var firstRow = this.map.grid[0];
        var numberOfQuestionsInMap = 0;

        for (let i = 0; i < firstRow.length; i++) {
            if (firstRow[i] === 2) {
                numberOfQuestionsInMap += 1;
            }
        }
        return numberOfQuestionsInMap;
    }

    getQuestionsFromPool(numberOfQuestionsInMap, questions) {
        if (numberOfQuestionsInMap === questions.length) {
            return questions;
        }
        let question = this.pool.questions[randomBetween(0, (this.pool.questions.length - 1))];

        if (question.isSelected) {
            return this.getQuestionsFromPool(numberOfQuestionsInMap, questions);
        }

        question.isSelected = true;
        questions.push(question);

        return this.getQuestionsFromPool(numberOfQuestionsInMap, questions);;
    }

    addQuestionnaireIDs() {
        if (this.questionnaire !== null) {
            this.questionnaire.questions.forEach((question, i) => {
                question.id = `${this.questionnaire.id}-q${i + 1}`;
                question.answers.forEach((answer, j) => {
                    answer.id = `${question.id}-a${j + 1}`;
                });
            });
        }
    }
}
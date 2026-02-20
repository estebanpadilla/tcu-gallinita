export class QuestionHelper {
    constructor(gm = null) {
        this.gm = gm;
        this.question = null;
    }

    isQuestionSupported(question, supportedQuestionTypes) {
        for (let i = 0; i < supportedQuestionTypes.length; i++) {
            if (supportedQuestionTypes[i] === question.type) {
                this.question = question;
                return true;
            }
        }
        this.question = null;
        return false;
    }
}
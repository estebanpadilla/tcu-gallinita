import { QUESTION_TYPE_IMAGES, QUESTION_TYPE_TEXT } from "../gameEngine/constants.js";

export class GameInfo {
    constructor() {
        this.BRAND = 'Mindly Games';
        this.NAME = 'Taterz-Quiz-O-Rama';
        this.FOLDER_NAME = 'taterz-quiz';
        this.VERSION = '1.0.4';
        this.URL = 'mindlytaterzquizorama.web.app';
        this.WIDTH = 960;
        this.HEIGHT = 640;
        this.BUTTON_TINT = 0xf0f0f0;
        this.SUPPORTED_QUESTION_TYPES = [QUESTION_TYPE_TEXT, QUESTION_TYPE_IMAGES];
        this.ANSWER_SUPPORT = 4;
        this.BUTTON_ANIMATION_CONFIG = { scale: 1.2, duration: 0.15, ease: "expo.in", yoyo: true, repeat: 1 };
    }
}
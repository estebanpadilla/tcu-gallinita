import { END_STATE, LOADER_STATE, MENU_STATE, PLAY_STATE, SETTINGS_STATE, LOADER_SCENE, MENU_SCENE, PLAY_SCENE, END_SCENE, SETTINGS_SCENE, PALLETE_SELECTION_STATE, PALLETE_SELECTION_SCENE, DRAWING_SELECTION_STATE, DRAWING_SELECTION_SCENE, DIFFICULTY_STATE, DIFFICULTY_SCENE } from '../constants.js';
import { EVENT_GAME_STARTED, EVENT_GAME_ENDED } from "./analyticsManager.js";

export class GameStateManager {
    constructor(gm) {
        this.gm = gm;
        this.state = LOADER_STATE;
    }

    changeStateTo(state) {
        this.state = state;
    }

    changeSceneForCurrentState(scene) {
        let target = '';
        switch (this.state) {
            case LOADER_STATE:
                target = MENU_SCENE;
                break;
            case MENU_STATE:
                target = MENU_SCENE;
                break;
            case PLAY_STATE:
                target = PLAY_SCENE;
                this.gm.analyticsManager.addEvent({ event: EVENT_GAME_STARTED });
                break;
            case END_STATE:
                target = END_SCENE;
                this.gm.analyticsManager.addEvent({ event: EVENT_GAME_ENDED });
                break;
            case SETTINGS_STATE:
                target = SETTINGS_SCENE;
                break;
            case PALLETE_SELECTION_STATE:
                target = PALLETE_SELECTION_SCENE;
                break;
            case DRAWING_SELECTION_STATE:
                target = DRAWING_SELECTION_SCENE;
                break
            case DIFFICULTY_STATE:
                target = DIFFICULTY_SCENE;
                break;
            default:
                target = MENU_SCENE;
                break;
        }

        scene.transition({
            target: target,
            duration: 100
        });
    }
}

export const EVENT_GAME_STARTED = 'game_started';
export const EVENT_GAME_ENDED = 'game_ended';
export const EVENT_QUESTION_STARTED = 'question_started';
export const EVENT_QUESTION_ENDED = 'question_ended';
export const EVENT_QUESTION_ANSWERED_CORRECT = 'question_answered_correct';
export const EVENT_QUESTION_ANSWERED_INCORRECT = 'question_answered_incorrect';
export const EVENT_ACTION_PLAY = 'play';
export const EVENT_ACTION_RESTART = 'restart';
export const EVENT_ACTION_MENU = 'menu';
export const EVENT_ACTION_SFX_OFF = 'sfx_off';
export const EVENT_ACTION_SFX_ON = 'sfx_on';
export const EVENT_ACTION_MUSIC_OFF = 'music_off';
export const EVENT_ACTION_MUSIC_ON = 'music_on';
export const EVENT_ANSWER_SELECTED = 'answer_selected';
export const EVENT_ANSWER_DROPPED = 'answer_dropped';
export const EVENT_ANSWERS_CLEANED = 'answers_cleaned';
export const SCREEN_MENU = 'menu';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

const gameNameToPrefixMap = {
    'boofus-quiz': 'bq',
    'color-by-numbers-with-taterz': 'cb',
    'dinosoar': 'ds',
    'eggscellent': 'ec',
    'fast-food': 'ff',
    'fractions-game': 'fg',
    'taterz-quiz': 'tq',
    'miss-math-time-machine': 'mm',
    'numbermans-pizza-van': 'np',
    'rainbow-machine': 'rm',
    'space-race': 'sr',
    'waffles-ice-cream-bonanza': 'wi',
    'baby-beards-map-match': 'bb'
};

export class AnalyticsManager {
    constructor(gm, gameId = '', gameInfo) {
        this.gm = gm;
        this.session = new AnalyticsGameSession(gameId, `${gameNameToPrefixMap[gameInfo.FOLDER_NAME.toLowerCase()]}-${gameId}`);
        if (localStorage.getItem('analytics')) {
            var session = localStorage.getItem('analytics');
            this.sendAnalytics(session);
        }
    }

    initSession() {
        localStorage.removeItem('analytics');
        this.session?.initSession();
    }

    saveLocally() {
        localStorage.setItem('analytics', JSON.stringify(this.session));
    }

    sendAnalytics(data) {
        const _this = this;
        // Read the activeSubAccount cookie using document.cookie
        const cookies = document.cookie.split(';').reduce((acc, cookie) => {
            const [name, value] = cookie.trim().split('=');
            acc[name] = decodeURIComponent(value);
            return acc;
        }, {});
        let activeSubAccount = cookies['activeSubAccount'];
        if (activeSubAccount) {
            activeSubAccount = JSON.parse(activeSubAccount);
        } else {
            // do not send analytics if there is no activeSubAccount
            return;
        }

        // Add the cookie data to the analytics payload
        const analyticsPayload = {
            ...data,
            subAccountId: activeSubAccount.id,
        };

        this.gm.netManager.sendAnalyticsToEndPoint(
            JSON.stringify(analyticsPayload),
            function (resp) {
                // analyse the return data
                if (resp.error) {
                    console.error('ERROR: sendAnalytics:', resp.error);
                } else {
                    // after successful sent, flush the session
                    _this.initSession();
                }
            },
        );
    }

    addEvent(event) {
        if (!event) {
            console.error('ERROR: addEvent: event is null');
            return;
        }
        event.timestamp = new Date().toISOString();
        console.log('ADD EVENT: ', event);
        this.session.addEvent(event);
        switch (event.event) {
            case EVENT_GAME_STARTED:
                this.initSession();
                this.session.startTime = event.timestamp;
                break;
            case EVENT_GAME_ENDED:
                this.session.endTime = event.timestamp;
                this.sendAnalytics(this.session);
                break;
        }
    }
}

export class AnalyticsGameSession {
    constructor(gameId = '', gameName = '') {
        this.gameId = gameId;
        this.gameName = gameName;
        this.initSession();
    }

    initSession() {
        this.events = [];
        this.startTime = null;
        this.endTime = null;
    }

    addEvent(event) {
        this.events.push(event);
    }
}

export class AnalyticsGameEvent {
    constructor(eventType, data = null) {
        this.eventType = eventType;
        this.startTime = new Date();
        this.data = data;
    }
}

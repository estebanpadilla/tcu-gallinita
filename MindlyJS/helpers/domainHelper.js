import { p } from '../libs/html.js';

export class DomainHelper {
    constructor(gm = null) {
        this.gm = gm;
    }

    check(isDevelopment, iframeDomain = '') {
        return true;
        if (isDevelopment) {
            if (document.domain === 'localhost') {
                return true
            } else {
                this.showDomainError();
                return false;
            }
        } else {
            if (document.referrer === 'https://www.mindlygames.com/' || document.domain === iframeDomain) {
                const queryString = window.location.search;
                const urlParams = new URLSearchParams(queryString);
                this.questionnaireKey = urlParams.get('questionnaireKey');
                return true
            } else {
                this.showDomainError();
                return false;
            }
        }
    }

    showDomainError() {
        var gameContainer = document.getElementById('gameManager_gameContainer');
        gameContainer.classList.add('domain_error');
        p({ innerHTML: ' This game is not ', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' allow to run on ', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' this domain ', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' Please visit <a href="https://www.mindlygames.com/">www.mindlygames.com</a> for more information about how to resolve this problem. ', className: 'error_text_small' }, gameContainer);
    }

    showError(error) {
        var gameContainer = document.getElementById('gameManager_gameContainer');
        gameContainer.classList.add('domain_error');
        p({ innerHTML: '⚠️', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' We are sorry! ', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' This game is not ', className: 'error_text' }, gameContainer);
        p({ innerHTML: ' available at this moment. ', className: 'error_text' }, gameContainer);
        p({ innerHTML: 'Error:' + error, className: 'error_text_medium' }, gameContainer);
        p({ innerHTML: ' Please visit <a href="https://www.mindlygames.com/">www.mindlygames.com</a> for more information about how to resolve this problem. ', className: 'error_text_small' }, gameContainer);
    }
}
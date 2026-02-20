export class NetManager {
    constructor(gm, dm) {
        this.gm = gm;
        this.dm = dm;
        this.url = 'https://tcu-cms-default-rtdb.firebaseio.com/';
        if (this.gm.IS_DEBUG_BUILD) {
            this.url = 'https://tcu-cms-default-rtdb.firebaseio.com/'
        }
    }

    loadInitialData(callback) {
        fetch('../data/data.json')
            .then((response) => response.json())
            .then((data) => callback(data))
            .catch((error) => {
                console.error(error);
            });
    }

    downloadQuestionnaireByKey(key, callback) {
        // let request = new XMLHttpRequest();
        const url = this.url + 'questionnairies/' + key + '.json';
        // request.open('GET', url);
        // request.onreadystatechange = (e) => {
        //     if (e.target.readyState === 4) {
        //         var data = JSON.parse(e.target.responseText);

        //         console.log(data);

        //         // if (data.error !== undefined) {
        //         callback(data);
        //         // } else {

        //         // }
        //     }
        // }
        // request.send();


        // grecaptcha.enterprise.ready(async () => {
        // let url = 'https://recaptchaenterprise.googleapis.com/v1/projects/mindlycmsdev/assessments?key=6Lfm_SQpAAAAAH7ZJINk4cjBPX9h7labDA2IpMcu';

        // const token = await grecaptcha.enterprise.execute('6Lfm_SQpAAAAAH7ZJINk4cjBPX9h7labDA2IpMcu', { action: 'LOGIN' });
        // console.log(token);

        // let body = {
        //     "event": {
        //         "token": token,
        //         "expectedAction": "USER_ACTION",
        //         "siteKey": "6Lfm_SQpAAAAAH7ZJINk4cjBPX9h7labDA2IpMcu",
        //     }
        // }

        //"Content-Type": "application/json;charset=UTF-8",
        // let params = {
        //     method: "POST",
        //     headers: {
        //         'X-Firebase-AppCheck': token
        //     }
        // };

        fetch(url).then(response => {
            response.json().then(data => {
                if (data.error) {
                    console.error('ERROR: downloadQuestionnaireByKey:', data.error)
                } else {
                    // console.warn('GOOD: downloadQuestionnaireByKey');
                    callback(data);
                }
            }).catch(error => {
                console.error('JSON ERROR: downloadQuestionnaireByKey:', error);
            })
        }).catch(error => {
            console.error('ERROR: downloadQuestionnaireByKey:', error);
        })
        // });
    }

    loadMapData(callback, key) {
        var url = this.url + 'maps/' + key + '.json';

        let request = new XMLHttpRequest();
        request.open('GET', this.url + 'maps/' + key + '.json');
        request.onreadystatechange = (e) => {
            if (e.target.readyState === 4) {
                var data = e.target.responseText;
                var map = JSON.parse(data);
                callback(map);
            }
        }
        request.send();
    }

    loadPoolData(callback, key) {
        var url = this.url + 'pools/' + key + '.json';

        let request = new XMLHttpRequest();
        request.open('GET', url);
        request.onreadystatechange = (e) => {
            if (e.target.readyState === 4) {
                var data = e.target.responseText;
                var pool = JSON.parse(data);
                pool.questions.forEach(question => {
                    question.isSelected = false;
                });
                callback(pool);
            }
        }
        request.send();
    }

    getAnalyticsEndPoint() {
        if (this.gm.IS_DEBUG_BUILD) {
            return '/api/analytics';
        } else {
            return '/api/analytics';
        }
    }

    sendAnalyticsToEndPoint(data, callback = null) {
        const endPoint = this.getAnalyticsEndPoint();
        const request = new XMLHttpRequest();
        request.open('POST', endPoint);
        request.setRequestHeader('Content-Type', 'application/json');
        request.onreadystatechange = (e) => {
            if (e.target.readyState === 4) {
                const resp = e.target.responseText;
                console.log('response: ', resp);
                if (callback !== null) {
                    callback(resp);
                }
            }
        }
        request.send(data);
    }
}

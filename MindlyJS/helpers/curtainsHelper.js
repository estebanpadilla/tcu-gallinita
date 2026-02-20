export class CurtainsHelper {
    constructor(scene) {
        this.scene = scene;
    }

    openCurtains(openCurtainsComplete, topPosition = -320, bottomPosition = 640) {
        var easeForOpeningCurtains = 'Quint.easeIn';
        var duration = 1000;
        var delay = 500;

        this.scene.tweens.add({
            delay: delay,
            targets: this.scene.curtainA,
            y: topPosition,
            ease: easeForOpeningCurtains,
            duration: duration,
            onComplete: openCurtainsComplete.bind(this.scene)
        });

        this.scene.tweens.add({
            delay: delay,
            targets: this.scene.curtainB,
            y: bottomPosition,
            ease: easeForOpeningCurtains,
            duration: duration,
        });
    }

    closeCurtains(closeCurtainsComplete, bottomPosition = 320) {
        var easeForClosingCurtains = 'Quint.easeIn';
        var duration = 750;
        var delay = 500;

        this.scene.tweens.add({
            delay: delay,
            targets: this.scene.curtainA,
            y: 0,
            ease: easeForClosingCurtains,
            duration: duration,
            onComplete: closeCurtainsComplete.bind(this.scene)
        });

        this.scene.tweens.add({
            delay: delay,
            targets: this.scene.curtainB,
            y: bottomPosition,
            ease: easeForClosingCurtains,
            duration: duration,
        });
    }
}
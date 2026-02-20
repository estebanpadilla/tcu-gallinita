export class SoundManager {
    constructor(gm) {
        this.gm = gm;
        this.isSoundOn = true;
        this.isMusicOn = true;
        this.musicVolume = 25;
        this.sfxVolume = 25;
        this.music = null;
        this.sfxs = {};

        if (localStorage.getItem('isSoundOn')) {
            var value = localStorage.getItem('isSoundOn')
            this.isSoundOn = (value === 'true');
        }

        if (localStorage.getItem('isMusicOn')) {
            var value = localStorage.getItem('isMusicOn')
            this.isMusicOn = (value === 'true');
        }

        if (localStorage.getItem('musicVolume')) {
            this.musicVolume = Number(localStorage.getItem('musicVolume'));
        } else {
            localStorage.setItem('musicVolume', this.musicVolume);
        }

        if (localStorage.getItem('sfxVolume')) {
            this.sfxVolume = Number(localStorage.getItem('sfxVolume'));
        } else {
            localStorage.setItem('sfxVolume', this.sfxVolume);
        }
    }

    isMusicSet() {
        return this.music ? true : false;
    }

    setMusic(music) {
        this.music = music;
    }

    increaseMusicVolume() {
        if (this.musicVolume >= 0 && this.musicVolume < 100) {
            this.musicVolume += 25;
            this.isMusicOn = true;
        }

        if (this.musicVolume > 100) {
            this.musicVolume = 100;
        }

        localStorage.setItem('isMusicOn', this.isMusicOn);
        localStorage.setItem('musicVolume', this.musicVolume);
        this.updateMusicVolume();
    }

    decreaseMusicVolume() {
        if (this.musicVolume > 0 && this.musicVolume <= 100) {
            this.musicVolume -= 25;
        }

        if (this.musicVolume < 0) {
            this.musicVolume = 0;
        }

        localStorage.setItem('musicVolume', this.musicVolume);

        if (this.musicVolume === 0) {
            this.isMusicOn = false;
            localStorage.setItem('isMusicOn', this.isMusicOn);
        }

        this.updateMusicVolume();
    }

    increaseSFXVolume() {
        if (this.sfxVolume >= 0 && this.sfxVolume < 100) {
            this.sfxVolume += 25;
            this.isSoundOn = true;
        }

        if (this.sfxVolume > 100) {
            this.sfxVolume = 100;
        }

        localStorage.setItem('isSoundOn', this.isSoundOn);
        localStorage.setItem('sfxVolume', this.sfxVolume);
        this.updateSFXsVolume();
    }

    decreaseSFXVolume() {
        if (this.sfxVolume > 0 && this.sfxVolume <= 100) {
            this.sfxVolume -= 25;
        }

        if (this.sfxVolume < 0) {
            this.sfxVolume = 0;
        }

        localStorage.setItem('sfxVolume', this.sfxVolume);

        if (this.sfxVolume === 0) {
            this.isSoundOn = false;
            localStorage.setItem('isSoundOn', this.isSoundOn);
        }

        this.updateSFXsVolume();
    }

    toogleMusic() {
        this.isMusicOn = !this.isMusicOn;
        localStorage.setItem('isMusicOn', this.isMusicOn);

        this.isMusicOn ? this.musicVolume = 100 : this.musicVolume = 0;
        localStorage.setItem('musicVolume', this.musicVolume);

        this.updateMusicVolume();
    }

    toogleSound() {
        this.isSoundOn = !this.isSoundOn;
        localStorage.setItem('isSoundOn', this.isSoundOn);

        this.isSoundOn ? this.sfxVolume = 100 : this.sfxVolume = 0;
        localStorage.setItem('sfxVolume', this.sfxVolume);
    }

    getMusicVolumen() {
        return this.musicVolume;
    }

    getSFXVolumen() {
        return this.sfxVolume;
    }

    playSFX(key) {
        if (!this.isSoundOn) return;
        if (this.sfxs[key]) {
            if (this.sfxs[key].loop && this.sfxs[key].isPlaying) return;
            this.sfxs[key].play();
        } else {
            console.error('Error', `SFX does not exist: ${key}`);
        }
    }

    stopSFX(key) {
        if (this.sfxs[key]) {
            this.sfxs[key].stop();
        } else {
            console.error('Error', `SFX does not exist: ${key}`);
        }
    }

    addSFX(key, sfx) {
        if (!this.sfxs[key]) {
            this.sfxs[key] = sfx;
        }
    }

    updateMusicVolume() {
        this.music.setVolume(this.musicVolume / 100);
    }

    updateSFXsVolume() {
        for (const key in this.sfxs) {
            this.sfxs[key].setVolume(this.sfxVolume / 100);;
        }
    }

    updateMusicState() {
        if (this.isMusicOn) {
            if (!this.music.isPlaying) {
                this.music.play();
            }
        } else {
            this.music.stop();
        }
    }
}
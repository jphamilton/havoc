import { clearBackground } from '../2d';
import { setCrtTime } from '../presenter';

export class HavocScene {

    private time: number = 0;

    clearBackground() {
        clearBackground();
    }

    update(_delta: number) {
        this.time += 0.5;
        setCrtTime(this.time);
    }

    destroy() {
    }
}

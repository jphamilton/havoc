/// <reference types="./havoc" />
import { loop, Bus, Key } from '@/utilities';
import { init2d } from './2d';
import { GameScene } from './scenes/game/gameScene';
import { AttractScene } from './scenes/attract/attractScene';

class Havoc implements UpdateRender {

    private state: UpdateRender;

    constructor() {
        this.init();
    }

    private onAttractModeEnd = () => {
        this.state.destroy?.();
        this.state = new GameScene();
    };

    init() {
        this.state = new AttractScene();
        Bus.subscribe(Bus.Messages.AttractModeEnd, this.onAttractModeEnd);
    }

    update(dt: number) {
        this.state.update(dt);
    }

    render(dt?: number) {
        this.state.render(dt);
        Key.reset();
    }

}

async function main() {
    init2d();
    await document.fonts.ready;

    const havoc = new Havoc();
    loop(havoc);
}

main().catch((err) => {
    console.error('Failed to start HAVOC', err);
});

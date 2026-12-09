import { ctx2d, SCREEN_WIDTH, SCREEN_HEIGHT } from '../../2d';
import { present } from '../../presenter';
import { scene3d } from './3d';
import { Title3d } from './title3d';
import { Camera2D } from '../game/camera2d';
import { StarField } from '../../starfield';
import { randomf, Bus, HavocScene, Key, Text, Timers, Vector2 } from '@/utilities';
import { fx1, fx2, rumble } from '../../sounds';

let scene: HavocScene;
let score: Text;
let title3d: Title3d;
let insertCoin: Text;
let timers: Timers;
let camera2d: Camera2D;

let worldWidth: number;
let worldHeight: number;
let starField: StarField;
let starVector: Vector2;

const changeStarVector = () => {
    const angle = randomf(0, Math.PI * 2);
    starVector = new Vector2(Math.cos(angle), Math.sin(angle)).scale(30, 30);
}

export class AttractScene implements UpdateRender {

    constructor() {
        this.init();
    }

    private init() {
        worldWidth = SCREEN_WIDTH * 4;
        worldHeight = SCREEN_HEIGHT * 4;

        scene = new HavocScene();

        title3d = new Title3d();

        insertCoin = new Text('I N S E R T  C O I N', 64);
        this.layout(SCREEN_WIDTH, SCREEN_HEIGHT);

        score = new Text('000000', 48);
        score.x = 80;
        score.y = 10;

        timers = new Timers();

        timers.add({ seconds: .5 }, () => {
            insertCoin.visible = !insertCoin.visible;
        });

        timers.add({ seconds: 10 }, () => {
            changeStarVector();
        });

        timers.add({ delay: 2, seconds: 20 }, () => {
            rumble.play();
        });

        timers.add({ delay: 6, seconds: 10 }, () => {
            fx1.play();
        });

        timers.add({ delay: 8, seconds: 10 }, () => {
            fx2.play();
        });

        starField = new StarField(worldWidth, worldHeight);
        changeStarVector();

        camera2d = new Camera2D(worldWidth / 2, worldHeight / 2, SCREEN_WIDTH, SCREEN_HEIGHT, worldWidth, worldHeight);

        Bus.subscribe(Bus.Messages.Resize, this.onResize);
    }

    private onResize = (width: number, height: number) => {
        camera2d.resize(width, height);
        this.layout(width, height);
        scene.clearBackground();
    };

    private layout(width: number, height: number) {
        insertCoin.x = Math.max(0, (width / 2) - (insertCoin.width / 2));
        insertCoin.y = Math.min((height / 4) * 3.5, height - 70);
    }

    destroy() {
        Bus.unsubscribe(Bus.Messages.Resize, this.onResize);

        title3d.destroy();

        scene.destroy();

        while (scene3d.children.length > 0) {
            scene3d.remove(scene3d.children[0]);
        }
    }

    update(dt: number) {
        timers.update(dt);

        scene.update(dt);

        title3d.update(dt);

        starField.move(starVector.x, starVector.y);

        if (Key.any()) {
            Bus.send(Bus.Messages.AttractModeEnd);
        }
    }

    render(_dt?: number) {
        scene.clearBackground();

        const visible = camera2d.translateToScreen([...starField.all]);
        visible.forEach(obj => obj.draw?.(ctx2d));

        score.draw(ctx2d);
        insertCoin.draw(ctx2d);

        present(true);
    }
}

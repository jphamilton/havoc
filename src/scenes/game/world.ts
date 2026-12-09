import { ctx2d, SCREEN_WIDTH, SCREEN_HEIGHT } from '../../2d';
import { present } from '../../presenter';
import { lerp, Bus, HavocScene, Text } from '@/utilities';
import { Camera2D } from './camera2d';
import { Asteroids } from './asteroids';
import { StarField } from '../../starfield';
import { Ship } from './ship';
import { ShipBullet } from './shipbullet';
import { HUD } from './hud';

let scene: HavocScene;
let camera: Camera2D;
let asteroids: Asteroids;
let ship: Ship;
let shipBullets: ShipBullet[] = [];
let score: Text;
let starField: StarField;
let hud: HUD;
let width: number;
let height: number;

export class World implements UpdateRender, Rect {

    constructor() {
        width = SCREEN_WIDTH * 4;
        height = SCREEN_HEIGHT * 4;

        scene = new HavocScene();

        ship = new Ship(width / 2, height / 2, width, height);

        starField = new StarField(width, height);

        asteroids = new Asteroids(width, height);

        score = new Text('000000', 48);
        score.x = 80;
        score.y = 10;

        hud = new HUD(ctx2d, width, height);

        camera = new Camera2D(ship.world.x, ship.world.y, SCREEN_WIDTH, SCREEN_HEIGHT, width, height);

        Bus.subscribe(Bus.Messages.ShipBulletFired, this.onShipBulletFired);
        Bus.subscribe(Bus.Messages.ShipBulletExpired, this.onShipBulletExpired);
        Bus.subscribe(Bus.Messages.Resize, this.onResize);
    }

    private onShipBulletFired = (bullet: ShipBullet) => {
        shipBullets.push(bullet);
    };

    private onShipBulletExpired = (bullet: ShipBullet) => {
        shipBullets = shipBullets.filter(x => x !== bullet);
    };

    private onResize = (_width: number, _height: number) => {
        camera.resize(_width, _height);
        hud.resize();
    };

    destroy() {
        Bus.unsubscribe(Bus.Messages.ShipBulletFired, this.onShipBulletFired);
        Bus.unsubscribe(Bus.Messages.ShipBulletExpired, this.onShipBulletExpired);
        Bus.unsubscribe(Bus.Messages.Resize, this.onResize);
        scene.destroy();
        shipBullets = [];
    }

    get top() {
        return 0;
    }

    get left() {
        return 0;
    }

    get right() {
        return width;
    }

    get bottom() {
        return height;
    }

    update(dt: number) {
        scene.update(dt);

        ship.update(dt);
        shipBullets.forEach(bullet => bullet.update(dt));
        asteroids.update(dt);

        if (ship.world.x > width) {
            ship.world.x -= width;
            camera.x -= width;
        }

        if (ship.world.x < 0) {
            ship.world.x += width;
            camera.x += width;
        }

        if (ship.world.y > height) {
            ship.world.y -= height;
            camera.y -= height;
        }

        if (ship.world.y < 0) {
            ship.world.y += height;
            camera.y += height;
        }

        const delta = camera.follow(ship.world.x, ship.world.y, lerp);

        starField.move(delta.x, delta.y);
    }

    render(_dt?: number) {
        scene.clearBackground();
        hud.update();
        hud.track(ship, 0x00FFFF, .5);

        const all = [ship, ...shipBullets, ...starField.all, ...asteroids.all];
        const visible = camera.translateToScreen(all);

        visible.forEach(obj => obj.draw?.(ctx2d));

        asteroids.all.forEach(a => hud.track(a, 0x00FFFF, .3));
        score.draw(ctx2d);

        present(false);
    }
}

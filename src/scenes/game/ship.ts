import { Bus, HavocObject, Key, SHIP_POINTS, Vector2, strokePath } from '@/utilities';
import { ShipBullet } from './shipbullet';

const ACCELERATION: number = 0.1;
const BULLET_SPEED: number = 750;
const BULLET_TIME: number = .1;
const FRICTION: number = 0.005;
const ROTATION: number = 5;
const MAX_ACCELERATION: number = 1500;
const VELOCITY = 150;
const SHIP_SIZE = 32;

export class Ship extends HavocObject {

    thrusting: boolean;
    private trails: WarpTrail[] = [];
    private trailTime: number = 0;
    private bulletTime: number = 0;

    constructor(x: number, y: number, worldWidth: number, worldHeight: number) {
        super(x, y, worldWidth, worldHeight, 1);

        this.radius = SHIP_SIZE;
        this.rotation = 4.71239;
        this.velocity = new Vector2(Math.cos(this.rotation), Math.sin(this.rotation));
    }

    update(dt: number) {
        this.world.x += this.velocity.x * dt;
        this.world.y += this.velocity.y * dt;

        if (Key.isPressed(Key.LEFT)) {
            this.rotation -= 0.5 * dt;
        }

        if (Key.isDown(Key.LEFT)) {
            this.rotation -= ROTATION * dt;
        }

        if (Key.isPressed(Key.RIGHT)) {
            this.rotation += 0.5 * dt;
        }

        if (Key.isDown(Key.RIGHT)) {
            this.rotation += ROTATION * dt;
        }

        if (Key.isDown(Key.UP)) {
            this.thrusting = true;
            this.thrust();
        } else {
            this.thrusting = false;
        }

        if (Key.isPressed(Key.DOWN)) {
            this.velocity = this.velocity.normalize();
        }

        if (Key.isPressed(Key.FIRE)) {
            this.fire();
        }

        if (this.bulletTime >= 0) {
            this.bulletTime -= dt;
        }

        if (this.trailTime > 0) {
            this.trailTime -= dt;
        }

        const hasTrails = this.thrusting && (Math.abs(this.velocity.x) > 300 || Math.abs(this.velocity.y) > 300);

        if (hasTrails && this.trailTime <= 0) {
            this.trails.push(new WarpTrail(this));
            this.trailTime = 0.15;
        }

        if (this.trails.length) {
            this.trails.forEach(trail => trail.update(dt));
            this.trails = this.trails.filter(trail => trail.alpha > 0);
        }

        if (!this.thrusting) {
            this.velocity.x -= this.velocity.x * FRICTION;
            this.velocity.y -= this.velocity.y * FRICTION;
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        this.trails.forEach(trail => trail.draw(ctx));

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(0, 255, 255, ${this.alpha})`;
        ctx.lineWidth = 1.5;
        strokePath(ctx, SHIP_POINTS);
        ctx.restore();
    }

    private rotate(point: Point, angle: number) {
        const x1 = point.x - this.world.x;
        const y1 = point.y - this.world.y;

        const x2 = x1 * Math.cos(angle) - y1 * Math.sin(angle);
        const y2 = x1 * Math.sin(angle) + y1 * Math.cos(angle);

        return {
            x: x2 + this.world.x,
            y: y2 + this.world.y
        }
    }

    private fire() {
        if (this.bulletTime <= 0) {

            this.bulletTime = BULLET_TIME;

            const direction = new Vector2(Math.cos(this.rotation), Math.sin(this.rotation));

            const t = SHIP_SIZE;
            const right = this.rotate({ x: this.world.x + t, y: this.world.y + t }, this.rotation);
            const left = this.rotate({ x: this.world.x + t, y: this.world.y - t }, this.rotation);

            const rightBullet = new ShipBullet(right.x, right.y, this.worldWidth, this.worldHeight, 1);
            rightBullet.rotation = this.rotation;
            rightBullet.velocity = direction;

            const leftBullet = new ShipBullet(left.x, left.y, this.worldWidth, this.worldHeight, 1);
            leftBullet.rotation = this.rotation;
            leftBullet.velocity = direction;

            const speed = this.velocity.magnitude + BULLET_SPEED;
            leftBullet.velocity = leftBullet.velocity.scale(speed, speed);
            rightBullet.velocity = rightBullet.velocity.scale(speed, speed);

            let v = this.velocity.add(leftBullet.velocity);

            v.x /= 2;
            v.y /= 2;

            leftBullet.velocity.x += v.x;
            leftBullet.velocity.y += v.y;

            rightBullet.velocity.x += v.x;
            rightBullet.velocity.y += v.y;

            const kba = (this.rotation + Math.PI) % (Math.PI * 2);
            const kbv = new Vector2(Math.cos(kba), Math.sin(kba)).scale(5, 5);

            this.world.x += kbv.x;
            this.world.y += kbv.y;

            Bus.send(Bus.Messages.ShipBulletFired, leftBullet);
            Bus.send(Bus.Messages.ShipBulletFired, rightBullet);

        }
    }

    private thrust() {
        const v = this.velocity.accelerate(this.rotation, VELOCITY, ACCELERATION, MAX_ACCELERATION);
        this.velocity = v;
    }

}

class WarpTrail {

    x: number;
    y: number;
    rotation: number;
    alpha: number;

    constructor(ship: Ship) {
        this.x = ship.x;
        this.y = ship.y;
        this.rotation = ship.rotation;
        this.alpha = 0.4;
    }

    update(_dt: number) {
        this.alpha -= 0.01;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(0, 255, 255, ${this.alpha})`;
        ctx.lineWidth = 1.5;
        strokePath(ctx, SHIP_POINTS);
        ctx.restore();
    }
}

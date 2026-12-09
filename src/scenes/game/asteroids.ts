import { ASTEROID_POINTS, random, randomf, HavocObject, Vector2, strokePath } from '@/utilities';

class Asteroid extends HavocObject {

    private rot: number;

    constructor(x: number, y: number, worldWidth: number, worldHeight: number) {
        super(x, y, worldWidth, worldHeight, 0.4);

        this.radius = 64;
        this.rot = random(1, 10) % 2 === 0 ? -.01 : .01;
        this.rotation = randomf(0, Math.PI * 2);
        this.velocity = new Vector2(Math.cos(this.rotation), Math.sin(this.rotation)).scale(200, 200);
    }

    update(dt: number) {
        this.move(dt);
        this.rotation += this.rot;
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(0, 255, 255, ${this.alpha})`;
        ctx.lineWidth = 1;
        strokePath(ctx, ASTEROID_POINTS);
        ctx.restore();
    }
}

export class Asteroids {

    all: Asteroid[] = [];

    constructor(worldWidth: number, worldHeight: number) {
        for (let i = 0; i < 10; i++) {
            const x = random(0, worldWidth);
            const y = random(0, worldHeight);
            this.all.push(new Asteroid(x, y, worldWidth, worldHeight));
        }
    }

    update(dt: number) {
        this.all.forEach(a => {
            a.update(dt);
        });
    }
}

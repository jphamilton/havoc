import { Bus, HavocObject } from '@/utilities';

export class ShipBullet extends HavocObject {

    private life: number;

    constructor(x: number, y: number, worldWidth: number, worldHeight: number, lifeInSeconds: number) {
        super(x, y, worldWidth, worldHeight, 1);
        this.life = lifeInSeconds;
        this.radius = 32;
    }

    update(dt: number) {
        this.move(dt);

        this.life -= dt;

        if (this.life <= 0) {
            Bus.send(Bus.Messages.ShipBulletExpired, this);
        }
    }

    draw(ctx: CanvasRenderingContext2D) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = `rgba(0, 255, 255, ${this.alpha})`;
        ctx.fillRect(-32, -1, 64, 2);
        ctx.restore();
    }
}

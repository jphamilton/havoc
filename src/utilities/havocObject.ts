import { wrap, Vector2 } from '@/utilities';

export class HavocObject implements Object2D {

    world: Point;
    velocity: Vector2;
    rotation: number = 0;
    alpha: number = 1;
    radius: number = 0;
    x: number = 0;
    y: number = 0;
    visible: boolean = true;

    protected worldWidth: number;
    protected worldHeight: number;

    constructor(x: number, y: number, worldWidth: number, worldHeight: number, alpha: number = 1) {
        this.worldWidth = worldWidth;
        this.worldHeight = worldHeight;
        this.alpha = alpha;
        this.world = { x, y };
        this.velocity = new Vector2(0, 0);
    }

    move(dt: number) {
        this.world.x += this.velocity.x * dt;
        this.world.y += this.velocity.y * dt;
        wrap(this.worldWidth, this.worldHeight, this);
    }

    draw(_ctx: CanvasRenderingContext2D) {
    }
}

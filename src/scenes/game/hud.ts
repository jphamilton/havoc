import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../2d';

const MapWidth: number = 150;
const MapHeight: number = 150;
const Margin: number = 10;

function rgba(color: number, alpha: number) {
    const r = (color >> 16) & 255;
    const g = (color >> 8) & 255;
    const b = color & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export class HUD {

    private x: number;
    private y: number;
    private mapScaleX: number;
    private mapScaleY: number;

    constructor(private ctx: CanvasRenderingContext2D, worldWidth: number, worldHeight: number) {
        this.x = SCREEN_WIDTH - MapWidth - Margin;
        this.y = SCREEN_HEIGHT - MapHeight - Margin;

        this.mapScaleX = MapWidth / worldWidth;
        this.mapScaleY = MapHeight / worldHeight;
    }

    resize() {
        this.x = SCREEN_WIDTH - MapWidth - Margin;
        this.y = SCREEN_HEIGHT - MapHeight - Margin;
    }

    update() {
        this.ctx.strokeStyle = 'rgba(0, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(this.x, this.y, MapWidth, MapHeight);
    }

    track(obj: Object2D, color: number, alpha: number = 1) {
        const mx = obj.world.x * this.mapScaleX;
        const my = obj.world.y * this.mapScaleY;

        this.ctx.strokeStyle = rgba(color, alpha);
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(this.x + mx, this.y + my, 2, 2);
    }
}

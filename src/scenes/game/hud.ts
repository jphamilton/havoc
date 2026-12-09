import * as PIXI from 'pixi.js';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../2d';

const MapWidth: number = 150;
const MapHeight: number = 150;
const Margin: number = 10;

export class HUD {

    private x: number;
    private y: number;
    private mapScaleX: number;
    private mapScaleY: number;
    
    constructor(private graphics: PIXI.Graphics, worldWidth: number, worldHeight: number) {
        this.x  = SCREEN_WIDTH - MapWidth - Margin;
        this.y = SCREEN_HEIGHT - MapHeight - Margin;
        
        this.mapScaleX = MapWidth / worldWidth;
        this.mapScaleY = MapHeight / worldHeight;
    }

    resize() {
        this.x = SCREEN_WIDTH - MapWidth - Margin;
        this.y = SCREEN_HEIGHT - MapHeight - Margin;
    }

    update() {
        this.graphics.rect(this.x, this.y, 150, 150).stroke({ width: 1, color: 0x00FFFF, alpha: .1 });
    }

    track(obj: Object2D, color: number, alpha: number = 1) {
        const mx = obj.world.x * this.mapScaleX;
        const my = obj.world.y * this.mapScaleY;

        this.graphics.rect(this.x + mx, this.y + my, 2, 2).stroke({ width: 1, color, alpha });
    }
}

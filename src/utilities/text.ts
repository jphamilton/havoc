import { ctx2d } from '../2d';

export class Text {

    x: number = 0;
    y: number = 0;
    visible: boolean = true;

    constructor(private text: string, private fontSize: number) {
    }

    get width(): number {
        ctx2d.font = this.font;
        return ctx2d.measureText(this.text).width;
    }

    draw(ctx: CanvasRenderingContext2D) {
        if (!this.visible) {
            return;
        }

        ctx.font = this.font;
        ctx.fillStyle = 'rgba(0, 255, 255, 0.1)';
        ctx.textBaseline = 'top';
        ctx.fillText(this.text, this.x, this.y);
        ctx.fillText(this.text, this.x + 2, this.y + 2);
    }

    destroy() {
    }

    private get font() {
        return `bold ${this.fontSize}px hyperspace`;
    }
}

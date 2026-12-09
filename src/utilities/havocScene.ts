import * as PIXI from 'pixi.js';
import { Shader } from '@/utilities/shaders/0x0D';

function fill(graphics: PIXI.Graphics) {
    graphics.clear();
    graphics.rect(0, 0, window.innerWidth, window.innerHeight).fill({ color: 0x001111, alpha: 0.4 });
}

export class HavocScene extends PIXI.Container {

    private time: number = 0;
    private filter: PIXI.Filter;
    public graphics: PIXI.Graphics;

    constructor() {
        super();
    
        this.filter = new PIXI.Filter({
            glProgram: PIXI.GlProgram.from({
                vertex: Shader.vertex,
                fragment: Shader.fragment,
            }),
            resources: {
                timeUniforms: {
                    time: { value: 0, type: 'f32' },
                },
            },
        });
        this.filters = [this.filter];
    
        let graphics = new PIXI.Graphics();
        fill(graphics);
        this.addChild(graphics);
        this.graphics = graphics;
    }

    clearBackground() {
        fill(this.graphics)
    }

    update(delta: number) {
        
        this.time++;
        
        if (this.time > 100) {
            this.time = 0;
        }

        this.filter.resources.timeUniforms.uniforms.time = this.time * 0.5;
    }
}

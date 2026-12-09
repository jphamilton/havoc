import * as PIXI from 'pixi.js';
import { Bus, HavocSprite } from '@/utilities';
import { GAME_ASSETS } from '../../assets';

export class ShipBullet extends HavocSprite {
    
    private life: number;

    constructor(x: number, y: number, worldWidth: number, worldHeight: number, lifeInSeconds: number) {
        super(x, y, worldWidth, worldHeight, PIXI.Texture.from(GAME_ASSETS.bullet));
        this.life = lifeInSeconds;
        this.anchor.set(.5, .5);
    }
    
    update(dt: number) {
        this.move(dt);

        this.life -= dt;

        if (this.life <= 0) {
            Bus.send(Bus.Messages.ShipBulletExpired, this);
        }
    }
}
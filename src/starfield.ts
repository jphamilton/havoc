import { random, random_array, wrap, HavocObject, STAR_TILES, drawStarTile } from '@/utilities';

let farLayer: Object2D[];
let midLayer: Object2D[];
let nearLayer: Object2D[];
let stars: Star[];
let width: number;
let height: number;

function moveLayer(layer: Object2D[], x: number, y: number, factor: number) {
    layer.forEach(o => {
        o.world.x += x * factor;
        o.world.y += y * factor;
    });

    wrap(width, height, ...layer);
}

class Star extends HavocObject {

    private tile: number[][];

    constructor(x: number, y: number, worldWidth: number, worldHeight: number, alpha: number, tile: number[][]) {
        super(x, y, worldWidth, worldHeight, alpha);
        this.tile = tile;
        this.radius = 2;
    }

    draw(ctx: CanvasRenderingContext2D) {
        drawStarTile(ctx, this.tile, this.x, this.y, this.alpha);
    }
}

function createStar(alphas: number[]): Star {
    const x = random(0, width);
    const y = random(0, height);
    const alpha = random_array(alphas);
    const tile = random_array(STAR_TILES);
    const star = new Star(x, y, width, height, alpha, tile);

    stars.push(star);

    if (star.alpha <= .3) {
        farLayer.push(star);
    } else if (star.alpha <= .7) {
        midLayer.push(star);
    } else {
        nearLayer.push(star);
    }

    return star;
}

export class StarField {

    constructor(worldWidth: number, worldHeight: number) {
        farLayer = [];
        midLayer = [];
        nearLayer = [];
        stars = [];
        width = worldWidth;
        height = worldHeight;

        this.init();
    }

    private init() {
        const alphas = [.1, .2, .3, .4, .5, .6, .7, .8, .9, 1];

        for (let i = 0; i < 200; i++) {
            createStar(alphas);
        }
    }

    get all() {
        return stars;
    }

    move(x: number, y: number) {
        moveLayer(farLayer, x, y, 0.5);
        moveLayer(midLayer, x, y, 0.2);
        moveLayer(nearLayer, x, y, 0.1);
    }

}

import 'pixi.js/unsafe-eval';
import * as PIXI from 'pixi.js';
import { Bus } from './utilities/bus';

let canvas2d: PIXI.WebGLRenderer;

let SCREEN_HEIGHT = window.innerHeight;
let SCREEN_WIDTH = window.innerWidth;

async function init2d() {
    canvas2d = new PIXI.WebGLRenderer();

    await canvas2d.init({
        antialias: true,
        autoDensity: true,
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT,
    });

    document.body.appendChild(canvas2d.canvas as HTMLCanvasElement);

    window.addEventListener('resize', onResize);
}

function onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (width === SCREEN_WIDTH && height === SCREEN_HEIGHT) {
        return;
    }

    SCREEN_WIDTH = width;
    SCREEN_HEIGHT = height;

    canvas2d.resize(width, height);
    Bus.send(Bus.Messages.Resize, width, height);
}

export { canvas2d, SCREEN_WIDTH, SCREEN_HEIGHT, init2d };

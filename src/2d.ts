import 'pixi.js/unsafe-eval';
import * as PIXI from 'pixi.js';

let canvas2d: PIXI.WebGLRenderer;

let SCREEN_HEIGHT = window.innerHeight;
let SCREEN_WIDTH = window.innerWidth;
const ratio = SCREEN_WIDTH / SCREEN_HEIGHT;

console.log(ratio);

async function init2d() {
    canvas2d = new PIXI.WebGLRenderer();

    await canvas2d.init({
        antialias: true,
        autoDensity: true,
        width: window.innerWidth,
        height: window.innerHeight,
    });

    document.body.appendChild(canvas2d.canvas as HTMLCanvasElement);

    onResize();

    window.addEventListener('resize', onResize);
}

function onResize() {
    let w: number;
    let h: number;

    if (window.innerWidth / window.innerHeight >= ratio) {
        w = window.innerHeight * ratio;
        h = window.innerHeight;
    } else {
        w = window.innerWidth;
        h = window.innerWidth / ratio;
    }

    const canvas = canvas2d.canvas as HTMLCanvasElement;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
}

export { canvas2d, SCREEN_WIDTH, SCREEN_HEIGHT, init2d };

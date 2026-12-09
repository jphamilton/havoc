import { Bus } from './utilities/bus';
import { initPresenter, resizePresenter } from './presenter';

let canvas2d: HTMLCanvasElement;
let ctx2d: CanvasRenderingContext2D;

let SCREEN_HEIGHT = window.innerHeight;
let SCREEN_WIDTH = window.innerWidth;

function init2d() {
    canvas2d = document.createElement('canvas');
    canvas2d.width = SCREEN_WIDTH;
    canvas2d.height = SCREEN_HEIGHT;

    ctx2d = canvas2d.getContext('2d', { alpha: false });
    ctx2d.lineJoin = 'round';
    ctx2d.lineCap = 'round';

    initPresenter(canvas2d, SCREEN_WIDTH, SCREEN_HEIGHT);
    window.addEventListener('resize', onResize);
}

function clearBackground() {
    ctx2d.fillStyle = '#000000';
    ctx2d.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    ctx2d.fillStyle = 'rgba(0, 17, 17, 0.4)';
    ctx2d.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
}

function onResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;

    if (width === SCREEN_WIDTH && height === SCREEN_HEIGHT) {
        return;
    }

    SCREEN_WIDTH = width;
    SCREEN_HEIGHT = height;

    canvas2d.width = width;
    canvas2d.height = height;
    ctx2d.lineJoin = 'round';
    ctx2d.lineCap = 'round';

    resizePresenter(width, height);
    Bus.send(Bus.Messages.Resize, width, height);
}

export { canvas2d, ctx2d, SCREEN_WIDTH, SCREEN_HEIGHT, init2d, clearBackground };

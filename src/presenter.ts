import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { TexturePass } from 'three/addons/postprocessing/TexturePass.js';
import { scene3d, camera3d, resize3d } from './scenes/attract/3d';
import { Shader } from '@/utilities/shaders/0x0D';

let renderer: THREE.WebGLRenderer;
let composer: EffectComposer;
let canvas2d: HTMLCanvasElement;
let canvasTexture: THREE.CanvasTexture;
let texturePass: TexturePass;
let titlePass: RenderPass;
let crtPass: ShaderPass;

function createCanvasTexture(canvas: HTMLCanvasElement) {
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.NoColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
}

function initPresenter(canvas: HTMLCanvasElement, width: number, height: number) {
    canvas2d = canvas;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 1);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    document.body.appendChild(renderer.domElement);

    canvasTexture = createCanvasTexture(canvas);

    composer = new EffectComposer(renderer);

    texturePass = new TexturePass(canvasTexture);
    texturePass.clear = true;
    composer.addPass(texturePass);

    titlePass = new RenderPass(scene3d, camera3d);
    titlePass.clear = false;
    composer.addPass(titlePass);

    crtPass = new ShaderPass(Shader);
    crtPass.material.toneMapped = false;
    composer.addPass(crtPass);
}

function resizePresenter(width: number, height: number) {
    renderer.setSize(width, height);
    composer.setSize(width, height);

    canvasTexture.dispose();
    canvasTexture = createCanvasTexture(canvas2d);
    texturePass.map = canvasTexture;

    resize3d(width, height);
}

function setCrtTime(time: number) {
    crtPass.uniforms.time.value = time;
}

function present(includeTitle: boolean) {
    canvasTexture.needsUpdate = true;
    titlePass.enabled = includeTitle;
    composer.render();
}

export { initPresenter, resizePresenter, setCrtTime, present };

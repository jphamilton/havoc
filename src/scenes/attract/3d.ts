import * as THREE from 'three';

let scene3d: THREE.Scene;
let camera3d: THREE.PerspectiveCamera;

function init() {
    scene3d = new THREE.Scene();

    camera3d = new THREE.PerspectiveCamera(20, window.innerWidth / window.innerHeight, 1, 1000);
    camera3d.position.set(0, 3.5, 5);
    camera3d.lookAt(scene3d.position);
}

function resize3d(width: number, height: number) {
    camera3d.aspect = width / Math.max(height, 1);
    camera3d.updateProjectionMatrix();
    camera3d.lookAt(scene3d.position);
}

init();

export { scene3d, camera3d, resize3d };

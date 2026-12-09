import * as PIXI from 'pixi.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { SCREEN_WIDTH, SCREEN_HEIGHT } from '../../2d';
import { scene3d, canvas3d } from './3d';

const MAX_ROTATION = Math.PI * 2;

let title: THREE.Mesh;
let material: THREE.MeshStandardMaterial;
let edgeGeometry: THREE.EdgesGeometry;
let titlePivot: THREE.Group;
let lineMaterial: THREE.LineBasicMaterial;
let wireframe: THREE.LineSegments;
let light: THREE.HemisphereLight;

let texture3d: PIXI.Texture;
let titleSprite3d: PIXI.Sprite;

let axis: number = 0;
let dir: number = 1;

export class Title3d implements UpdateOnly {

    private destroyed = false;

    constructor(scene: PIXI.Container) {
        this.init();

        texture3d = PIXI.Texture.from(canvas3d.domElement);
        titleSprite3d = new PIXI.Sprite(texture3d);
        titleSprite3d.anchor.set(0.5);
        scene.addChild(titleSprite3d);
        this.syncSize(SCREEN_WIDTH, SCREEN_HEIGHT);
    }

    private init(): void {
        const loader = new GLTFLoader();
        loader.load('./assets/havoc.glb', (gltf) => {
            if (this.destroyed) {
                return;
            }

            const mesh = gltf.scene;

            material = new THREE.MeshStandardMaterial( {
                color: 0x00FFFF,
                transparent: true,
                opacity: 0.4
            });

            mesh.traverse(node => {
                
                if (node instanceof THREE.Mesh) {

                    title = node;
                    title.material = material;
                    
                    // render as "wireframe"
                    edgeGeometry = new THREE.EdgesGeometry(title.geometry, 10); 
                    lineMaterial = new THREE.LineBasicMaterial( { color: 0x00FFFF, linewidth: 2 } );
                    wireframe = new THREE.LineSegments( edgeGeometry, lineMaterial );
                    title.add(wireframe);
                    
                    const titleBox = new THREE.Box3().setFromObject(title);
                    titleBox.getCenter(title.position);
                    title.position.multiplyScalar(-1);

                    titlePivot = new THREE.Group();
                    scene3d.add(titlePivot);
                    titlePivot.add(title);

                    light = new THREE.HemisphereLight(0x774152, 0x001111);
                    scene3d.add(light);
                }
            });
        });
    }

    update(dt: number) {
        if (!titlePivot) {
            return;
        }

        let inc: number = 0.03 * dir;

        if (axis === 0) {
            
            titlePivot.rotation.x += inc;
            
            if (titlePivot.rotation.x > MAX_ROTATION || titlePivot.rotation.x < -MAX_ROTATION) {
                titlePivot.rotation.x = 0;
                axis = 2;
            }

            
        } else if (axis === 2) {

            titlePivot.rotation.z += inc;
            
            if (titlePivot.rotation.z > MAX_ROTATION || titlePivot.rotation.z < -MAX_ROTATION) {
                titlePivot.rotation.z = 0;
                axis = 0;
                dir *= -1;
            }

        }
    }

    render(dt: number) {
        if (this.destroyed || !texture3d) {
            return;
        }

        const canvas = canvas3d.domElement;
        if (texture3d.source.pixelWidth === canvas.width && texture3d.source.pixelHeight === canvas.height) {
            texture3d.source.update();
        }
    }

    resize(width: number, height: number) {
        this.syncSize(width, height);
    }

    private syncSize(width: number, height: number) {
        if (this.destroyed || !titleSprite3d || !texture3d) {
            return;
        }

        const canvas = canvas3d.domElement;
        const source = texture3d.source;

        if (source.pixelWidth !== canvas.width || source.pixelHeight !== canvas.height) {
            const next = PIXI.Texture.from({
                resource: canvas,
                width: canvas.width,
                height: canvas.height,
            }, true);
            titleSprite3d.texture = next;
            texture3d.destroy(true);
            texture3d = next;
        } else {
            source.update();
        }

        titleSprite3d.x = width / 2;
        titleSprite3d.y = height / 2;
        titleSprite3d.width = width;
        titleSprite3d.height = height;
    }

    destroy() {
        this.destroyed = true;

        while(scene3d.children.length > 0){
            scene3d.remove(scene3d.children[0]); 
        }

        material?.dispose();
        edgeGeometry?.dispose();
        lineMaterial?.dispose();
        light?.dispose();
    }
}
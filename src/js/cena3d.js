// Luz e carregamento do herói em 3D: mesma iluminação das artes estáticas, para a troca ser invisível.
import { WebGLRenderer, ACESFilmicToneMapping, Scene, PMREMGenerator, DirectionalLight, AnimationMixer, PerspectiveCamera } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
export async function montar(url, corRim) {
  const r = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const s = new Scene(); s.environment = new PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; s.environmentIntensity = .32;
  const luz = (c, i, x, y, z) => { const d = new DirectionalLight(c, i); d.position.set(x, y, z); s.add(d); };
  luz(0xffd9a8, 2.6, 2, 2.6, 3.2); luz(corRim, 7, -3, 2, -2.4); luz(0xff8a2a, 6, 3.2, 1.6, -2.2); luz(0xffffff, .5, -2, .5, 3);
  const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url); s.add(g.scene);
  const mixer = new AnimationMixer(g.scene); mixer.clipAction(g.animations[0]).play();
  return { r, s, modelo: g.scene, mixer, cam: new PerspectiveCamera(20, .6, .1, 50) };
}

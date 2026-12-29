/**
 * Sam's two cats, the shelf's easter egg. One pops up behind the turntable, the other walks
 * out from behind the shelf, across the front and around the far corner.
 * Fur colors come from the --c-cat-* tokens. This file is the models and how they move;
 * shelf-scene.ts decides when they show up.
 */
import {
  CapsuleGeometry,
  CatmullRomCurve3,
  ConeGeometry,
  Group,
  MathUtils,
  Mesh,
  MeshStandardMaterial,
  Object3D,
  SphereGeometry,
  Vector3,
} from 'three';

export type Coat = { fur: string; light: string; eyes: string; ear: string; dark: string; nose: string; glint: string };

const ball = new SphereGeometry(1, 32, 24);
const material = (color: string, roughness = 0.85) => new MeshStandardMaterial({ color, roughness });

const put = (parent: Object3D, mesh: Mesh, p: [number, number, number], s?: [number, number, number]) => {
  mesh.position.set(...p);
  if (s) mesh.scale.set(...s);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};

/** Head faces +z, centered on its own origin, about 1.2 wide. */
function makeHead(coat: Coat) {
  const g = new Group();
  const fur = material(coat.fur);
  const light = material(coat.light);
  const dark = material(coat.dark, 0.3);
  const glint = material(coat.glint, 0.3);
  const iris = material(coat.eyes, 0.25);
  put(g, new Mesh(ball, fur), [0, 0, 0], [0.6, 0.51, 0.5]);
  const ears = [-1, 1].map((side) => {
    const ear = new Group();
    ear.position.set(side * 0.34, 0.36, -0.02);
    ear.rotation.z = -side * 0.3;
    const cone = new ConeGeometry(0.22, 0.42, 24);
    put(ear, new Mesh(cone, fur), [0, 0.13, 0], [1, 1, 0.55]);
    put(ear, new Mesh(cone, material(coat.ear)), [0, 0.11, 0.055], [0.62, 0.72, 0.4]);
    g.add(ear);
    return ear;
  });
  for (const side of [-1, 1]) put(g, new Mesh(ball, light), [side * 0.11, -0.17, 0.43], [0.16, 0.12, 0.11]);
  put(g, new Mesh(ball, light), [0, -0.26, 0.38], [0.13, 0.09, 0.11]);
  put(g, new Mesh(ball, material(coat.nose, 0.5)), [0, -0.09, 0.525], [0.055, 0.04, 0.035]);
  const eyes = [-1, 1].map((side) => {
    const eye = new Group();
    eye.position.set(side * 0.235, 0.06, 0.42);
    eye.rotation.y = side * 0.42;
    put(eye, new Mesh(ball, iris), [0, 0, 0], [0.115, 0.125, 0.05]);
    put(eye, new Mesh(ball, dark), [0, 0, 0.03], [0.062, 0.1, 0.03]);
    put(eye, new Mesh(ball, glint), [0.03, 0.045, 0.056], [0.02, 0.02, 0.01]);
    g.add(eye);
    return eye;
  });
  /** Two quick blinks every few seconds, and an ear flick now and then. */
  const idle = (t: number) => {
    const b = t % 3.7;
    const lid = b < 0.14 || (b > 0.3 && b < 0.42) ? 0.08 : 1;
    eyes.forEach((e) => (e.scale.y = lid));
    const f = t % 5.3;
    ears[1].rotation.x = f > 2 && f < 2.35 ? Math.sin((f - 2) * 36) * 0.22 : 0;
  };
  return { g, idle };
}

/** The one behind the shelf: a head, two paws over the edge, and enough body to look whole from above. */
export function makePeeker(coat: Coat) {
  const g = new Group();
  const head = makeHead(coat);
  head.g.position.set(0, 0.62, 0);
  head.g.scale.setScalar(1.12);
  g.add(head.g);
  const fur = material(coat.fur);
  put(g, new Mesh(ball, fur), [0, -0.75, -0.25], [0.62, 1.15, 0.55]);
  for (const side of [-1, 1]) {
    const paw = put(g, new Mesh(new CapsuleGeometry(0.14, 0.24, 8, 16), fur), [side * 0.52, 0.08, 0.36]);
    paw.rotation.x = Math.PI / 2;
    put(g, new Mesh(ball, material(coat.light)), [side * 0.52, 0.07, 0.54], [0.15, 0.12, 0.13]);
  }
  /** `watch` is 0 looking at you, 1 following the record. */
  const pose = (t: number, watch: number) => {
    head.idle(t);
    head.g.rotation.x = MathUtils.lerp(0.12, 0.42 + Math.cos(t * 3.5) * 0.05, watch);
    head.g.rotation.y = MathUtils.lerp(Math.sin(t * 0.9) * 0.14 - 0.12, Math.sin(t * 3.5) * 0.16, watch);
    head.g.rotation.z = Math.sin(t * 1.3) * 0.05;
  };
  return { g, pose };
}

/** The walking one. Faces +z, feet on y = 0, about 2 tall. */
export function makeWalker(coat: Coat) {
  const g = new Group();
  const fur = material(coat.fur);
  const light = material(coat.light);
  const body = new Group();
  g.add(body);
  const trunk = put(body, new Mesh(new CapsuleGeometry(0.43, 1.0, 12, 28), fur), [0, 1.08, -0.1], [0.92, 1, 1]);
  trunk.rotation.x = Math.PI / 2;
  put(body, new Mesh(ball, fur), [0, 1.02, -0.68], [0.44, 0.5, 0.48]); // hips
  put(body, new Mesh(ball, light), [0, 1.0, 0.68], [0.29, 0.38, 0.26]); // bib
  const neck = put(body, new Mesh(new CapsuleGeometry(0.29, 0.3, 8, 20), fur), [0, 1.36, 0.68]);
  neck.rotation.x = 0.7;
  const head = makeHead(coat);
  head.g.position.set(0, 1.66, 0.98);
  body.add(head.g);

  const legs = [
    [-0.24, 0.55, 0],
    [0.24, 0.55, Math.PI],
    [-0.25, -0.75, Math.PI * 1.5],
    [0.25, -0.75, Math.PI * 0.5],
  ].map(([x, z, phase]) => {
    const hip = new Group();
    hip.position.set(x, 0.92, z);
    put(hip, new Mesh(new CapsuleGeometry(0.15, 0.56, 8, 16), fur), [0, -0.38, 0]);
    put(hip, new Mesh(ball, light), [0, -0.8, 0.07], [0.165, 0.12, 0.21]);
    g.add(hip);
    return { hip, phase };
  });

  // Tail: short links, each bending a little more than the last.
  const tail: Group[] = [];
  let parent: Object3D = body;
  for (let i = 0; i < 9; i++) {
    const link = new Group();
    link.position.set(0, i ? 0.2 : 1.24, i ? 0 : -1.06);
    put(link, new Mesh(new CapsuleGeometry(0.115 - i * 0.004, 0.2, 6, 14), i > 7 ? light : fur), [0, 0.1, 0]);
    parent.add(link);
    parent = link;
    tail.push(link);
  }

  /** `stride` is distance walked, `gait` 0 standing to 1 walking, `look` turns the head toward the viewer. */
  const pose = (t: number, stride: number, gait: number, look: number) => {
    const step = stride * 3.1;
    head.idle(t);
    legs.forEach(({ hip, phase }) => {
      hip.rotation.x = -Math.sin(step + phase) * 0.46 * gait;
      hip.position.y = 0.92 + Math.max(0, Math.cos(step + phase)) * 0.1 * gait;
    });
    body.position.y = Math.sin(step * 2) * 0.025 * gait;
    body.rotation.z = Math.sin(step) * 0.025 * gait;
    head.g.rotation.y = look;
    head.g.rotation.x = Math.sin(step * 2) * 0.03 * gait + 0.04;
    tail.forEach((link, i) => {
      link.rotation.x = i === 0 ? -0.85 : i < 5 ? 0.13 : -0.2;
      link.rotation.z = Math.sin(t * 2.4 - i * 0.5) * 0.09;
    });
  };
  return { g, pose };
}

/** Out from behind the left end, across the front, around the right corner and gone. */
export function walkPath(halfWidth: number, front: number) {
  const x = halfWidth + 0.72;
  const z = front + 1.35;
  return new CatmullRomCurve3(
    [
      [-halfWidth + 1.4, -front - 1.1],
      [-x + 0.35, -front - 0.75],
      [-x, -0.2],
      [-x + 0.45, z - 0.55],
      [-halfWidth + 1.6, z],
      [0, z + 0.1],
      [halfWidth - 1.6, z],
      [x - 0.45, z - 0.55],
      [x, -0.2],
      [x - 0.35, -front - 0.75],
      [halfWidth - 1.4, -front - 1.1],
    ].map(([px, pz]) => new Vector3(px, 0, pz)),
    false,
    'centripetal',
  );
}

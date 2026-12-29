/**
 * The 3D shelf on the About page: a turntable and the current record on top, books and the
 * other records below. Loaded on demand by Shelf.astro, which owns the state, the captions
 * and the real buttons. This file only draws, and reports where each object is on screen
 * so the buttons can sit on top of them.
 *
 * Units are loose: a record sleeve is 2.6 wide. Colors come from tokens.css.
 */
import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  CylinderGeometry,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { makePeeker, makeWalker, walkPath, type Coat } from './shelf-cats';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export type Book = { title: string; author: string; tone: string; h: number };
export type Album = { title: string; artist: string; tone: string };
export type Box = { x: number; y: number; w: number; h: number; z: number }; // fractions of the stage; higher z is nearer

export interface ShelfOptions {
  canvas: HTMLCanvasElement;
  books: readonly Book[];
  albums: readonly Album[];
  book: number;
  album: number;
  playing: boolean;
  reduced: boolean;
  /** Called whenever objects move on screen. Keys: "book-0", "album-1", "deck", "plant",
   *  and "cat-0", "cat-1" while a cat is out. */
  onLayout: (boxes: Record<string, Box>) => void;
}

const smooth = MathUtils.smoothstep;
const lerp = MathUtils.lerp;

// The unit
const BOARD = 0.2;
const DEPTH = 3.2;
const FRONT = DEPTH / 2;
const LEGS = 0.3;
const BOOK_BAY = 5.5;
const RECORD_BAY = 4;
const INNER_H = 3.7;
const WIDTH = BOOK_BAY + RECORD_BAY + 3 * BOARD;
const LEFT = -WIDTH / 2;
const FLOOR = LEGS + BOARD; // the surface books stand on
const TOP = FLOOR + INNER_H + BOARD; // the surface the turntable stands on
const RECORD_BAY_X = LEFT + 2 * BOARD + BOOK_BAY + RECORD_BAY / 2;

// The things on it
const SLEEVE = 2.6;
const BOOK_D = 2.15;
const BOOK_W = [0.72, 0.8, 0.74, 0.84];
const DISC_R = 1.25;
const REST = 0;
const ARM_ON = -0.42;

type Pose = { x: number; y: number; z: number; rx: number; ry: number; rz: number };

const setPose = (o: Object3D, p: Pose) => {
  o.position.set(p.x, p.y, p.z);
  o.rotation.set(p.rx, p.ry, p.rz);
};
const getPose = (o: Object3D): Pose => ({
  x: o.position.x,
  y: o.position.y,
  z: o.position.z,
  rx: o.rotation.x,
  ry: o.rotation.y,
  rz: o.rotation.z,
});

export async function createShelf(opts: ShelfOptions) {
  const { canvas, books, albums, reduced, onLayout } = opts;
  await Promise.all([
    document.fonts.load('600 40px "Inter Variable"'),
    document.fonts.load('500 40px "Inter Variable"'),
  ]).catch(() => {});

  const css = getComputedStyle(document.documentElement);
  const token = (name: string) => css.getPropertyValue(name).trim();
  const tone = (t: string) => token(`--c-tone-${t}`);
  const PAPER = token('--c-paper');
  const WOOD = token('--c-wood');
  const GRAIN = token('--c-wood-grain');
  const VINYL = token('--c-vinyl');
  const GROOVE = token('--c-vinyl-groove');
  const METAL = token('--c-line-strong');
  const DARK = token('--c-ink');

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.62;
  pmrem.dispose();

  const key = new DirectionalLight(0xffffff, 1.75);
  key.position.set(-6, 13, 11);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.radius = 5;
  key.shadow.normalBias = 0.03;
  Object.assign(key.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40 });
  scene.add(key);

  /* Textures, drawn here so there are no image files to load */

  const texture = (w: number, h: number, draw: (c: CanvasRenderingContext2D) => void) => {
    const el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    draw(el.getContext('2d')!);
    const t = new CanvasTexture(el);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  const font = (size: number, weight = 600) => `${weight} ${size}px "Inter Variable", system-ui, sans-serif`;
  const wrap = (c: CanvasRenderingContext2D, text: string, max: number) => {
    const lines: string[] = [];
    let line = '';
    for (const word of text.split(' ')) {
      const next = line ? `${line} ${word}` : word;
      if (line && c.measureText(next).width > max) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
    return lines;
  };

  // A fixed random sequence, so the grain is the same on every visit.
  let seed = 7;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const woodMap = texture(1024, 256, (c) => {
    c.fillStyle = WOOD;
    c.fillRect(0, 0, 1024, 256);
    c.strokeStyle = GRAIN;
    for (let i = 0; i < 90; i++) {
      c.globalAlpha = 0.05 + rand() * 0.16;
      c.lineWidth = 0.6 + rand() * 1.8;
      const y = rand() * 256;
      const bend = (rand() - 0.5) * 14;
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(340, y + bend, 680, y - bend, 1024, y + bend / 2);
      c.stroke();
    }
  });
  const wood = new MeshStandardMaterial({ map: woodMap, roughness: 0.62 });
  const mat = (color: string, roughness = 0.6, metalness = 0) => new MeshStandardMaterial({ color, roughness, metalness });

  const add = (parent: Object3D, mesh: Mesh, x = 0, y = 0, z = 0) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const rounded = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 3, r);

  /* The unit */

  const unit = new Group();
  scene.add(unit);
  const board = (w: number, h: number, d: number, x: number, y: number, z = 0) => {
    const m = add(unit, new Mesh(rounded(Math.max(w, h), Math.min(w, h), d, 0.035), wood), x, y, z);
    if (h > w) m.rotation.z = Math.PI / 2; // keeps the grain running along the board
    return m;
  };
  const wallH = INNER_H + 0.04;
  const midY = FLOOR + INNER_H / 2;
  board(WIDTH, BOARD, DEPTH, 0, LEGS + BOARD / 2);
  board(WIDTH + 0.12, BOARD, DEPTH + 0.1, 0, TOP - BOARD / 2);
  board(BOARD, wallH, DEPTH, LEFT + BOARD / 2, midY);
  board(BOARD, wallH, DEPTH, LEFT + BOARD * 1.5 + BOOK_BAY, midY);
  board(BOARD, wallH, DEPTH, -LEFT - BOARD / 2, midY);
  add(unit, new Mesh(new BoxGeometry(WIDTH - 0.1, INNER_H + 0.1, 0.06), wood), 0, midY, -FRONT + 0.05);
  const legMat = mat(DARK, 0.5);
  for (const x of [LEFT + 0.6, -LEFT - 0.6])
    for (const z of [-FRONT + 0.4, FRONT - 0.4]) add(unit, new Mesh(new CylinderGeometry(0.11, 0.08, LEGS, 20), legMat), x, LEGS / 2, z);

  // One soft patch of shade on the floor. A real cast shadow has edges that read as a shape.
  const shadeTex = texture(512, 256, (c) => {
    // Only the blurred shadow lands on the canvas (Safari has no canvas blur filter).
    c.shadowColor = DARK;
    c.shadowBlur = 40;
    c.shadowOffsetX = 1000;
    c.globalAlpha = 0.34;
    c.fillRect(66 - 1000, 74, 380, 108);
  });
  const ground = new Mesh(
    new PlaneGeometry(WIDTH * 1.28, DEPTH * 1.75),
    new MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0, 0.05);
  scene.add(ground);

  /* Books */

  const paperMat = mat(PAPER, 0.95);
  const tallest = Math.max(...books.map((b) => b.h));
  const drawMotif = (c: CanvasRenderingContext2D, i: number, w: number, h: number) => {
    // One plain shape per cover. Not the real cover art.
    c.save();
    c.translate(w / 2, h * 0.64);
    c.strokeStyle = PAPER;
    c.fillStyle = PAPER;
    c.lineWidth = 7;
    if (i % 4 === 0) {
      c.beginPath();
      c.arc(-46, 0, 74, 0, Math.PI * 2);
      c.stroke();
      c.beginPath();
      c.arc(46, 0, 74, 0, Math.PI * 2);
      c.fill();
    } else if (i % 4 === 1) {
      for (let r = 26; r <= 116; r += 30) {
        c.beginPath();
        c.arc(0, 0, r, 0.5, Math.PI * 2 - 0.1);
        c.stroke();
      }
    } else if (i % 4 === 2) {
      c.beginPath();
      c.arc(0, -34, 58, 0, Math.PI * 2);
      c.fill();
      for (let k = 0; k < 3; k++) {
        c.beginPath();
        for (let x = -130; x <= 130; x += 4) c.lineTo(x, 54 + k * 28 + Math.sin(x / 26 + k) * 9);
        c.stroke();
      }
    } else {
      for (let y = -1; y <= 1; y++)
        for (let x = -1; x <= 1; x++) {
          c.beginPath();
          c.roundRect(x * 76 - 29, y * 76 - 29, 58, 58, 12);
          if (x === 0 && y === 0) c.fill();
          else c.stroke();
        }
    }
    c.restore();
  };

  const bookX: number[] = [];
  let cursor = LEFT + BOARD + 0.14;
  const bookMeshes = books.map((b, i) => {
    const w = BOOK_W[i % BOOK_W.length];
    const h = 3.2 * (b.h / tallest);
    bookX.push(cursor + w / 2);
    cursor += w + 0.03;

    const g = new Group();
    const color = tone(b.tone);
    const cloth = mat(color, 0.72);
    const t = 0.055;
    // Spine faces +z, front cover faces +x, like a book on a shelf.
    add(g, new Mesh(rounded(t, h, BOOK_D, 0.02), cloth), w / 2 - t / 2);
    add(g, new Mesh(rounded(t, h, BOOK_D, 0.02), cloth), -w / 2 + t / 2);
    add(g, new Mesh(rounded(w, h, 0.12, 0.045), cloth), 0, 0, BOOK_D / 2 - 0.03);
    add(g, new Mesh(new BoxGeometry(w - 2 * t, h - 0.14, BOOK_D - 0.12), paperMat), 0, 0, -0.01);

    const px = 150;
    const spineTex = texture(Math.round(w * px), Math.round(h * px), (c) => {
      const { width: cw, height: ch } = c.canvas;
      c.fillStyle = color;
      c.fillRect(0, 0, cw, ch);
      c.fillStyle = PAPER;
      c.globalAlpha = 0.6;
      c.fillRect(0, 22, cw, 3);
      c.fillRect(0, ch - 25, cw, 3);
      c.globalAlpha = 1;
      c.translate(cw / 2, ch / 2);
      c.rotate(Math.PI / 2); // reads top to bottom
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.font = font(38);
      let lines = wrap(c, b.title, ch - 90);
      let size = 38;
      if (lines.length > 1) {
        size = 33;
        c.font = font(size);
        lines = wrap(c, b.title, ch * 0.66);
      }
      lines.forEach((l, k) => c.fillText(l, 0, (k - (lines.length - 1) / 2) * size * 1.12 + 2));
    });
    const spine = new Mesh(new PlaneGeometry(w - 0.1, h - 0.06), new MeshStandardMaterial({ map: spineTex, roughness: 0.72 }));
    spine.position.z = BOOK_D / 2 + 0.032;
    spine.receiveShadow = true;
    g.add(spine);

    const coverTex = texture(Math.round(BOOK_D * 200), Math.round(h * 200), (c) => {
      const { width: cw, height: ch } = c.canvas;
      c.fillStyle = color;
      c.fillRect(0, 0, cw, ch);
      c.fillStyle = PAPER;
      c.textBaseline = 'top';
      c.font = font(50);
      wrap(c, b.title, cw - 72).forEach((l, k) => c.fillText(l, 38, 42 + k * 56));
      drawMotif(c, i, cw, ch);
      c.font = font(26, 500);
      c.fillText(b.author, 38, ch - 62);
    });
    const cover = new Mesh(new PlaneGeometry(BOOK_D - 0.08, h - 0.06), new MeshStandardMaterial({ map: coverTex, roughness: 0.72 }));
    cover.rotation.y = Math.PI / 2;
    cover.position.x = w / 2 + 0.004;
    cover.receiveShadow = true;
    g.add(cover);

    unit.add(g);
    return { g, w, h };
  });

  const rowEnd = cursor;
  const bayEnd = LEFT + BOARD + BOOK_BAY;
  const shelfPose = (i: number): Pose => ({
    x: bookX[i],
    y: FLOOR + bookMeshes[i].h / 2,
    z: FRONT - 0.3 - BOOK_D / 2,
    rx: 0,
    ry: 0,
    rz: 0,
  });
  // The picked book stands face out in the open end of the bay.
  const displayPose = (i: number): Pose => ({
    x: (rowEnd + bayEnd) / 2 + 0.02,
    y: FLOOR + bookMeshes[i].h / 2 + 0.02,
    z: FRONT - 0.95,
    rx: -0.09,
    ry: -Math.PI / 2 + 0.16,
    rz: 0,
  });

  /* Records */

  const drawSleeve = (c: CanvasRenderingContext2D, a: Album, i: number) => {
    const s = c.canvas.width;
    c.fillStyle = tone(a.tone);
    c.fillRect(0, 0, s, s);
    c.fillStyle = PAPER;
    c.strokeStyle = PAPER;
    if (i % 3 === 0) {
      c.lineWidth = 20;
      for (let r = 60; r <= 260; r += 50) {
        c.beginPath();
        c.arc(s, s, r + 60, Math.PI, Math.PI * 1.5);
        c.stroke();
      }
    } else if (i % 3 === 1) {
      c.beginPath();
      c.arc(s * 0.68, s * 0.6, 88, 0, Math.PI * 2);
      c.fill();
      for (let k = 0; k < 4; k++) c.fillRect(0, s * 0.72 + k * 38, s, 12 + k * 5);
    } else {
      for (let k = 0; k < 5; k++) {
        c.beginPath();
        c.arc(70 + k * 94, s * 0.72, 40, 0, Math.PI * 2);
        c.fill();
        c.fillRect(70 + k * 94 - 5, s * 0.72, 10, s);
      }
    }
    c.textBaseline = 'top';
    c.font = font(46);
    const lines = wrap(c, a.title, s - 76);
    lines.forEach((l, k) => c.fillText(l, 36, 34 + k * 52));
    c.font = font(25, 500);
    c.fillText(a.artist, 37, 44 + lines.length * 52);
  };
  const sleeves = albums.map((a, i) => {
    const g = new Group();
    add(g, new Mesh(rounded(SLEEVE, SLEEVE, 0.07, 0.02), mat(tone(a.tone), 0.7)));
    const front = new Mesh(
      new PlaneGeometry(SLEEVE - 0.04, SLEEVE - 0.04),
      new MeshStandardMaterial({ map: texture(512, 512, (c) => drawSleeve(c, a, i)), roughness: 0.6 }),
    );
    front.position.z = 0.037;
    front.receiveShadow = true;
    g.add(front);
    unit.add(g);
    return g;
  });
  const STAND_X = LEFT + WIDTH * 0.76;
  const standPose: Pose = { x: STAND_X, y: TOP + 0.12 + SLEEVE / 2, z: -0.1, rx: -0.16, ry: -0.08, rz: 0 };
  const stand = add(unit, new Mesh(rounded(1.7, 0.2, 0.6, 0.04), wood), STAND_X, TOP + 0.1, 0.16);
  stand.rotation.y = -0.08;
  const slotPose = (slot: number): Pose => ({
    x: RECORD_BAY_X + (slot ? 0.52 : -0.52),
    y: FLOOR + SLEEVE / 2,
    z: slot ? 0.35 : 0.95,
    rx: -0.14,
    ry: 0,
    rz: 0,
  });

  /* Turntable */

  const deck = new Group();
  const DECK = { w: 4.5, h: 0.42, d: 2.95 };
  deck.position.set(LEFT + 0.55 + DECK.w / 2, TOP + 0.1, 0);
  unit.add(deck);
  add(deck, new Mesh(rounded(DECK.w, DECK.h, DECK.d, 0.09), mat(PAPER, 0.45)), 0, DECK.h / 2);
  for (const x of [-1.9, 1.9]) for (const z of [-1.1, 1.1]) add(deck, new Mesh(new CylinderGeometry(0.16, 0.16, 0.12, 20), legMat), x, -0.04, z);
  const platterX = -0.62;
  const metal = mat(METAL, 0.28, 0.85);
  add(deck, new Mesh(new CylinderGeometry(DISC_R + 0.06, DISC_R + 0.06, 0.12, 72), metal), platterX, DECK.h + 0.06);

  const LABEL_R = 0.46;
  const discTex = texture(1024, 1024, (c) => {
    c.fillStyle = VINYL;
    c.fillRect(0, 0, 1024, 1024);
    c.strokeStyle = GROOVE;
    for (let r = 205; r < 500; r += 5) {
      c.globalAlpha = r % 75 < 8 ? 0 : 0.35 + rand() * 0.5;
      c.lineWidth = 1.4;
      c.beginPath();
      c.arc(512, 512, r, 0, Math.PI * 2);
      c.stroke();
    }
  });
  const flat = (radius: number, material: MeshStandardMaterial | MeshBasicMaterial, y: number, parent: Object3D, down = false) => {
    const m = new Mesh(new CircleGeometry(radius, 72), material);
    m.rotation.x = down ? Math.PI / 2 : -Math.PI / 2;
    m.position.y = y;
    parent.add(m);
    return m;
  };
  const labelTex = albums.map((a) =>
    texture(256, 256, (c) => {
      c.fillStyle = tone(a.tone);
      c.fillRect(0, 0, 256, 256);
      c.fillStyle = PAPER;
      c.textAlign = 'center';
      // Off center text, so you can see it turn.
      c.font = font(25);
      wrap(c, a.title, 170).forEach((l, k) => c.fillText(l, 128, 58 + k * 27));
      c.globalAlpha = 0.7;
      c.fillRect(78, 186, 100, 4);
      c.fillRect(94, 200, 68, 4);
    }),
  );
  const discY = DECK.h + 0.15;
  const disc = new Group();
  disc.position.set(platterX, discY, 0);
  deck.add(disc);
  add(disc, new Mesh(new CylinderGeometry(DISC_R, DISC_R, 0.045, 96), mat(VINYL, 0.35)));
  const discMat = new MeshStandardMaterial({ map: discTex, roughness: 0.38 });
  const labelMat = new MeshStandardMaterial({ map: labelTex[opts.album], roughness: 0.7 });
  for (const down of [false, true]) {
    const s = down ? -1 : 1;
    flat(DISC_R - 0.01, discMat, s * 0.024, disc, down).receiveShadow = true;
    flat(LABEL_R, labelMat, s * 0.027, disc, down).receiveShadow = true;
  }
  // The light on the vinyl stays put while the record turns under it.
  const sheenTex = texture(512, 512, (c) => {
    const g = c.createConicGradient(0.5, 256, 256);
    const stops: [number, number][] = [[0, 0], [0.07, 0.34], [0.14, 0], [0.5, 0], [0.57, 0.26], [0.64, 0], [1, 0]];
    stops.forEach(([at, a]) => g.addColorStop(at, `rgb(255 255 255 / ${a})`));
    c.fillStyle = g;
    c.beginPath();
    c.arc(256, 256, 252, 0, Math.PI * 2);
    c.arc(256, 256, 98, 0, Math.PI * 2, true);
    c.fill();
  });
  const sheenMat = new MeshBasicMaterial({ map: sheenTex, transparent: true, depthWrite: false });
  const sheen = flat(DISC_R, sheenMat, discY + 0.032, deck);
  sheen.position.x = platterX;
  add(deck, new Mesh(new CylinderGeometry(0.035, 0.035, 0.16, 16), metal), platterX, discY + 0.05);

  const armY = DECK.h + 0.34;
  const armX = 1.45;
  const armZ = -0.95;
  add(deck, new Mesh(new CylinderGeometry(0.27, 0.3, 0.12, 36), metal), armX, DECK.h + 0.06, armZ);
  add(deck, new Mesh(new CylinderGeometry(0.1, 0.1, 0.32, 24), metal), armX, DECK.h + 0.2, armZ);
  const arm = new Group();
  arm.position.set(armX, armY, armZ);
  deck.add(arm);
  const tube = add(arm, new Mesh(new CylinderGeometry(0.038, 0.038, 2.25, 16), metal), 0, 0, 0.8);
  tube.rotation.x = Math.PI / 2;
  const weight = add(arm, new Mesh(new CylinderGeometry(0.13, 0.13, 0.26, 24), legMat), 0, 0, -0.38);
  weight.rotation.x = Math.PI / 2;
  add(arm, new Mesh(rounded(0.17, 0.11, 0.36, 0.03), legMat), 0, -0.05, 1.98);
  add(deck, new Mesh(new CylinderGeometry(0.15, 0.15, 0.09, 28), metal), 1.85, DECK.h + 0.04, 1.08);

  /* Succulent */

  const plant = new Group();
  plant.position.set(-LEFT - 0.62, TOP, 0.55);
  unit.add(plant);
  add(plant, new Mesh(new CylinderGeometry(0.36, 0.27, 0.52, 40), mat(token('--c-pot'), 0.8)), 0, 0.26);
  add(plant, new Mesh(new CylinderGeometry(0.32, 0.32, 0.04, 40), mat(DARK, 1)), 0, 0.51);
  const leaves = new Group();
  leaves.position.y = 0.5;
  plant.add(leaves);
  const leafGeo = new SphereGeometry(1, 20, 14);
  const leafMats = [token('--c-leaf'), token('--c-leaf-2')].map((c) => mat(c, 0.55));
  const LEAVES = 26;
  for (let k = 0; k < LEAVES; k++) {
    // Golden angle spiral: outer leaves lie flat, inner ones stand up.
    const f = k / (LEAVES - 1);
    const spoke = new Group();
    spoke.rotation.y = k * 2.39996;
    const leaf = add(spoke, new Mesh(leafGeo, leafMats[k % 2]), 0, lerp(0.1, 0.3, f), lerp(0.36, 0.05, f));
    const size = lerp(1, 0.55, f);
    leaf.scale.set(0.125 * size, 0.055 * size, 0.24 * size);
    leaf.rotation.x = lerp(-0.35, -1.35, f);
    leaves.add(spoke);
  }

  /* Cats: hidden until something brings them out */

  const coat = (n: number): Coat => ({
    fur: token(`--c-cat-${n}`),
    light: token(`--c-cat-${n}-light`),
    ear: token(`--c-cat-${n}-ear`),
    nose: token(`--c-cat-${n}-nose`),
    eyes: token('--c-cat-eyes'),
    dark: DARK,
    glint: PAPER,
  });
  const peeker = makePeeker(coat(1));
  const PEEK_SPOTS = [LEFT + 0.55 + DECK.w / 2 + platterX + 0.5, 0.62]; // behind the turntable, or beside the record
  const peek = { amount: 0, spot: 0, until: 0, musicFrom: 0, duckUntil: 0, watch: 0 };
  peeker.g.visible = false;
  scene.add(peeker.g);

  const walker = makeWalker(coat(2));
  const path = walkPath(-LEFT, FRONT);
  const PATH_LEN = path.getLength();
  const walk = { on: false, dist: 0, gait: 1, stopUntil: 0, look: 0 };
  walker.g.visible = false;
  const catShade = new Mesh(new PlaneGeometry(1.7, 3.1), new MeshBasicMaterial({ map: shadeTex, transparent: true, depthWrite: false }));
  catShade.rotation.x = -Math.PI / 2;
  catShade.position.y = 0.01;
  walker.g.add(catShade);
  scene.add(walker.g);

  /* State */

  let book = opts.book;
  let album = opts.album;
  let playing = opts.playing;
  let hovered = '';
  const slotOf = new Map<number, number>();
  albums.forEach((_, i) => i !== album && slotOf.set(i, slotOf.size));

  const bookPose = (i: number) => (i === book ? displayPose(i) : shelfPose(i));
  const sleevePose = (i: number) => (i === album ? standPose : slotPose(slotOf.get(i)!));
  bookMeshes.forEach((b, i) => setPose(b.g, bookPose(i)));
  sleeves.forEach((s, i) => setPose(s, sleevePose(i)));
  arm.rotation.y = playing ? ARM_ON : REST;

  /* Camera: circles the shelf a little as you drag or move the mouse */

  const camera = new PerspectiveCamera(20.5, 1, 1, 80);
  const target = new Vector3(0, 3.42, 0);
  const BASE_YAW = -0.16;
  const BASE_PITCH = 0.36;
  const view = { yaw: BASE_YAW, pitch: BASE_PITCH };
  const want = { yaw: BASE_YAW, pitch: BASE_PITCH };
  const drag = { yaw: 0, pitch: 0 };
  const lean = { yaw: 0, pitch: 0 };
  const aim = () => {
    want.yaw = BASE_YAW + drag.yaw + lean.yaw;
    want.pitch = BASE_PITCH + drag.pitch + lean.pitch;
    wake();
  };
  const placeCamera = () => {
    // Steps back a little as it turns, so the near corner stays in frame.
    const d = 25.6 + Math.abs(view.yaw - BASE_YAW) * 7;
    camera.position.set(
      target.x + Math.sin(view.yaw) * Math.cos(view.pitch) * d,
      target.y + Math.sin(view.pitch) * d,
      target.z + Math.cos(view.yaw) * Math.cos(view.pitch) * d,
    );
    camera.lookAt(target);
    camera.updateMatrixWorld();
  };

  /* Where each object is on screen */

  const v = new Vector3();
  const full = { w: 1, h: 1, left: 0, top: 0, stageW: 1, stageH: 1 };
  const boxOf = (o: Object3D, w: number, h: number, d: number, cy = 0): Box => {
    let x0 = 9, y0 = 9, x1 = -9, y1 = -9;
    o.updateWorldMatrix(true, false);
    for (let k = 0; k < 8; k++) {
      v.set(((k & 1) - 0.5) * w, ((k >> 1) & 1) * h - h / 2 + cy, (((k >> 2) & 1) - 0.5) * d);
      v.applyMatrix4(o.matrixWorld).project(camera);
      // From the canvas, which is bigger than the stage, to the stage.
      const x = (((v.x + 1) / 2) * full.w - full.left) / full.stageW;
      const y = (((1 - v.y) / 2) * full.h - full.top) / full.stageH;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
    v.setFromMatrixPosition(o.matrixWorld);
    return { x: x0, y: y0, w: x1 - x0, h: y1 - y0, z: Math.round((60 - v.distanceTo(camera.position)) * 10) };
  };
  const layout = () => {
    const boxes: Record<string, Box> = { deck: boxOf(deck, DECK.w, DECK.h + 0.3, DECK.d, 0.3) };
    bookMeshes.forEach((b, i) => {
      // On the shelf only the spine counts, or each book would cover its neighbor.
      const o = b.g;
      const spineOnly = i !== book;
      if (spineOnly) {
        const p = new Object3D();
        p.position.copy(o.position);
        p.rotation.copy(o.rotation);
        p.translateZ(BOOK_D / 2);
        p.updateMatrixWorld();
        boxes[`book-${i}`] = boxOf(p, b.w, b.h, 0.02);
      } else boxes[`book-${i}`] = boxOf(o, b.w, b.h, BOOK_D);
    });
    sleeves.forEach((s, i) => (boxes[`album-${i}`] = boxOf(s, SLEEVE, SLEEVE, 0.07)));
    boxes.plant = boxOf(plant, 0.95, 1.05, 0.95, 0.5);
    if (peeker.g.visible && peek.amount > 0.5) boxes['cat-0'] = boxOf(peeker.g, 1.4, 1.3, 0.8, 0.65);
    if (walker.g.visible) boxes['cat-1'] = boxOf(walker.g, 0.9, 2.1, 2.6, 1.05);
    onLayout(boxes);
  };

  /* Animation: draws only while something moves and the shelf is on screen */

  type Tween = { start: number; dur: number; step: (t: number) => void };
  const tweens = new Map<string, Tween>();
  const tween = (id: string, dur: number, step: (t: number) => void, delay = 0) => {
    if (reduced) {
      tweens.delete(id);
      step(1);
    } else tweens.set(id, { start: performance.now() + delay, dur, step });
    wake();
  };

  let frame = 0;
  let last = 0;
  let visible = true;
  let spin = 0;
  const draw = () => {
    placeCamera();
    renderer.render(scene, camera);
    layout();
  };
  /** Brings a cat out for a while. */
  const showPeeker = (ms: number, spot = 0) => {
    const now = performance.now();
    if (peek.amount < 0.02) peek.spot = spot;
    peek.until = Math.max(peek.until, now + ms);
    if (reduced) window.setTimeout(wake, ms + 50);
    wake();
  };
  const startWalk = () => {
    if (walk.on || reduced) return;
    Object.assign(walk, { on: true, dist: 0, gait: 1, stopUntil: 0, look: 0 });
    wake();
  };
  const moveCats = (now: number, dt: number) => {
    const t = now / 1000;
    const music = playing && now >= peek.musicFrom;
    const out = now >= peek.duckUntil && (music || now < peek.until);
    const goal = out ? 1 : 0;
    peek.amount = reduced ? goal : lerp(peek.amount, goal, 1 - Math.exp(-dt * (out ? 5.5 : 9)));
    if (!out && peek.amount < 0.01) peek.amount = 0;
    peek.watch = lerp(peek.watch, music && peek.spot === 0 && t % 9 < 6 ? 1 : 0, reduced ? 1 : 1 - Math.exp(-dt * 4));
    peeker.g.visible = peek.amount > 0;
    if (peeker.g.visible) {
      peeker.g.position.set(PEEK_SPOTS[peek.spot], lerp(TOP - 1.75, TOP + (peek.spot ? 0.06 : 0.42), peek.amount), -FRONT - 0.52);
      peeker.pose(reduced ? 1 : t, reduced ? 0 : peek.watch);
    }
    if (walk.on) {
      const stopped = now < walk.stopUntil || hovered === 'cat-1'; // holds still so you can read the name
      walk.gait = lerp(walk.gait, stopped ? 0 : 1, 1 - Math.exp(-dt * 7));
      walk.dist += dt * 2.7 * walk.gait;
      const u = Math.min(1, walk.dist / PATH_LEN);
      const at = path.getPointAt(u);
      const dir = path.getTangentAt(u);
      const heading = Math.atan2(dir.x, dir.z);
      walker.g.position.copy(at);
      walker.g.rotation.y = heading;
      // Glances at you on the way past, and holds the look when you click.
      const toViewer = MathUtils.euclideanModulo(view.yaw - heading + Math.PI, Math.PI * 2) - Math.PI;
      const glance = stopped || (u > 0.42 && u < 0.6) ? MathUtils.clamp(toViewer, -1.25, 1.25) : 0;
      walk.look = lerp(walk.look, glance, 1 - Math.exp(-dt * 5));
      walker.pose(t, walk.dist, walk.gait, walk.look);
      if (u === 1) walk.on = false;
    }
    walker.g.visible = walk.on;
    return !reduced && (walk.on || peek.amount > 0 || out || (playing && !music));
  };

  const tick = (now: number) => {
    frame = 0;
    const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
    last = now;
    for (const [id, t] of [...tweens]) {
      const p = MathUtils.clamp((now - t.start) / t.dur, 0, 1);
      if (now >= t.start) t.step(p);
      if (p === 1) tweens.delete(id);
    }
    // 33 rpm, easing up to speed and back down like the real thing.
    const speed = playing && !reduced ? 1 : 0;
    spin = Math.abs(speed - spin) < 0.005 ? speed : lerp(spin, speed, 1 - Math.exp(-dt * 4));
    disc.rotation.y -= spin * dt * ((33.3 / 60) * Math.PI * 2);
    const follow = reduced ? 1 : 1 - Math.exp(-dt * 7);
    view.yaw = lerp(view.yaw, want.yaw, follow);
    view.pitch = lerp(view.pitch, want.pitch, follow);
    const settling = Math.abs(view.yaw - want.yaw) + Math.abs(view.pitch - want.pitch) > 0.0005;
    const cats = moveCats(now, dt);
    draw();
    if (cats || tweens.size || spin || speed || settling) wake();
    else last = 0;
  };
  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(tick);
  }

  /** Slide out past the front edge, move across (lifted a little, so two never collide), slide back in. */
  const travel = (id: string, o: Object3D, to: Pose, out: number, lift: number, dur: number, delay = 0) => {
    let from: Pose | null = null;
    tween(
      id,
      dur,
      (t) => {
        from ??= getPose(o);
        const across = smooth(t, 0.27, 0.73);
        const depth = smooth(t, 0.1, 0.9);
        const bump = smooth(t, 0, 0.3) * (1 - smooth(t, 0.7, 1));
        const up = smooth(t, 0.14, 0.38) * (1 - smooth(t, 0.62, 0.88));
        setPose(o, {
          x: lerp(from.x, to.x, across),
          y: lerp(from.y, to.y, across) + bump * 0.06 + up * lift,
          z: lerp(from.z, to.z, depth) + bump * out,
          rx: lerp(from.rx, to.rx, across),
          ry: lerp(from.ry, to.ry, across),
          rz: lerp(from.rz, to.rz, across),
        });
      },
      delay,
    );
  };

  const nudge = (name: string, on: boolean) => {
    const [kind, n] = name.split('-');
    const i = Number(n);
    if ((kind !== 'book' && kind !== 'album') || reduced) return;
    const o = kind === 'book' ? bookMeshes[i].g : sleeves[i];
    const id = name;
    if (tweens.has(id) && tweens.get(id)!.dur > 400) return; // busy travelling
    const base = kind === 'book' ? bookPose(i) : sleevePose(i);
    const picked = kind === 'book' ? i === book : i === album;
    const to = { ...base };
    if (on && !picked) {
      if (kind === 'book') {
        to.z += 0.38;
      } else {
        to.y += 0.22;
        to.z += 0.12;
      }
    }
    const from = getPose(o);
    tween(id, 260, (t) => {
      const e = 1 - (1 - t) ** 3;
      setPose(o, {
        x: lerp(from.x, to.x, e),
        y: lerp(from.y, to.y, e),
        z: lerp(from.z, to.z, e),
        rx: lerp(from.rx, to.rx, e),
        ry: lerp(from.ry, to.ry, e),
        rz: lerp(from.rz, to.rz, e),
      });
    });
  };

  const resize = () => {
    // The canvas runs past the stage, so a cat rounding a corner isn't cut off. The view
    // offset keeps the shelf itself framed to the stage.
    const { clientWidth: w, clientHeight: h, offsetLeft, offsetTop } = canvas;
    const { clientWidth: stageW, clientHeight: stageH } = canvas.parentElement!;
    if (!w || !h || !stageW || !stageH) return;
    Object.assign(full, { w, h, left: -offsetLeft, top: -offsetTop, stageW, stageH });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = stageW / stageH;
    camera.setViewOffset(stageW, stageH, offsetLeft, offsetTop, w, h);
    draw();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  let picks = 0;
  /** The first pick, then every fifth after that, sends Elli around once the books have settled. */
  const countPick = () => {
    picks += 1;
    if (picks % 5 === 1) window.setTimeout(startWalk, 1300);
  };
  const wiggle = () =>
    tween('plant', 700, (t) => {
      leaves.rotation.z = Math.sin(t * Math.PI * 5) * 0.16 * (1 - t);
      leaves.rotation.x = Math.sin(t * Math.PI * 4) * 0.08 * (1 - t);
    });
  // Leave the page still for 5 seconds with the shelf in view and Elli walks by. The next
  // quiet spell gets a peek from Lilly. Then they leave you alone to read.
  const IDLE = 5000;
  let idleTimer = 0;
  let idleTurns = 0;
  const waitForIdle = () => {
    window.clearTimeout(idleTimer);
    if (!visible || reduced || idleTurns > 1) return;
    idleTimer = window.setTimeout(() => {
      if (walk.on || peek.amount > 0.02) return waitForIdle();
      if (idleTurns++ === 0) startWalk();
      else showPeeker(3000);
      waitForIdle();
    }, IDLE);
  };
  for (const type of ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchmove'])
    window.addEventListener(type, waitForIdle, { passive: true });

  return {
    pickBook(i: number) {
      if (i === book) return;
      countPick();
      const old = book;
      book = i;
      travel(`book-${old}`, bookMeshes[old].g, shelfPose(old), 2.4, 0, 1000);
      travel(`book-${i}`, bookMeshes[i].g, displayPose(i), 4.6, 1.5, 1100, reduced ? 0 : 140);
    },
    pickAlbum(i: number) {
      if (i === album) return;
      countPick();
      const old = album;
      slotOf.set(old, slotOf.get(i)!);
      slotOf.delete(i);
      album = i;
      travel(`album-${old}`, sleeves[old], sleevePose(old), 2.1, 0, 1000);
      travel(`album-${i}`, sleeves[i], standPose, 3, 0, 1050, reduced ? 0 : 100);
      // The record lifts and flips over to the new one.
      const lift = disc.position.y - discY;
      const turned = disc.rotation.x % (Math.PI * 2);
      let swapped = false;
      tween('disc', 950, (t) => {
        const up = smooth(t, 0, 0.35) * (1 - smooth(t, 0.65, 1));
        disc.position.y = discY + Math.max(up * 1.75, lift * (1 - smooth(t, 0, 0.6)));
        disc.rotation.x = t === 1 ? 0 : lerp(turned, Math.PI * 2, smooth(t, 0.2, 0.8));
        sheenMat.opacity = 1 - smooth(t, 0, 0.1) * (1 - smooth(t, 0.92, 1));
        if (!swapped && t >= 0.35) {
          labelMat.map = labelTex[i];
          swapped = true;
        }
      });
      if (playing) {
        // Lift the arm out of the way, then set it back down.
        const a0 = arm.rotation.y;
        tween('arm', 1500, (t) => {
          arm.rotation.y = lerp(lerp(a0, REST, smooth(t, 0, 0.18)), playing ? ARM_ON : REST, smooth(t, 0.7, 1));
        });
      }
    },
    setPlaying(on: boolean) {
      if (on === playing) return;
      playing = on;
      if (on) {
        // The music brings a cat out.
        peek.musicFrom = performance.now() + 2200;
        if (peek.amount < 0.02) peek.spot = 0;
        if (reduced) window.setTimeout(wake, 2300);
      }
      const a0 = arm.rotation.y;
      const flip = tweens.get('disc');
      // Mid record change: that move already ends in the right place, or wait for the disc to land.
      if (!(flip && tweens.has('arm'))) {
        const wait = flip ? Math.max(0, flip.start + flip.dur - performance.now()) : 0;
        tween('arm', 700, (t) => (arm.rotation.y = lerp(a0, playing ? ARM_ON : REST, smooth(t, 0, 1))), wait);
      }
      wake();
    },
    /** Clicking the plant shakes a cat out from behind the shelf. */
    pokePlant() {
      wiggle();
      if (walk.on || reduced || peek.amount > 0.02) showPeeker(3500, 1);
      else startWalk();
    },
    pokeCat(n: number) {
      const now = performance.now();
      if (n === 1) walk.stopUntil = now + 1800;
      else {
        // Ducks, then comes back up in the other spot.
        peek.duckUntil = now + 750;
        window.setTimeout(() => {
          if (peek.amount < 0.1) peek.spot = 1 - peek.spot;
        }, 700);
        showPeeker(4000);
      }
      wake();
    },
    hover(name: string) {
      if (hovered === name) return;
      if (name === 'plant') wiggle();
      if (hovered) nudge(hovered, false);
      hovered = name;
      if (name) nudge(name, true);
    },
    /** Mouse position over the shelf, -1 to 1. */
    lean(x: number, y: number) {
      if (reduced) return;
      lean.yaw = x * 0.1;
      lean.pitch = y * 0.04;
      aim();
    },
    /** Drag distance as a fraction of the shelf's width. */
    dragBy(x: number, y: number) {
      drag.yaw = MathUtils.clamp(drag.yaw - x * 1.5, -0.55, 0.75);
      drag.pitch = MathUtils.clamp(drag.pitch + y * 0.9, -0.2, 0.3);
      aim();
    },
    setVisible(on: boolean) {
      visible = on;
      waitForIdle();
      if (on) wake();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
        last = 0;
      }
    },
  };
}

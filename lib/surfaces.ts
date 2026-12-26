import { naca6412 } from "./airfoil";

type Point = [x: number, y: number, z: number];
type Surface = {
  at: (ring: number, v: number) => Point;
  yaw: number;
  pitch: number;
  scale: number;
  /** 1 hides whatever lies behind a ring, 0 leaves the surface see-through. */
  solid: number;
};

// Every shape is RINGS closed loops of POINTS points, so any one can be blended into any other.
// RINGS divides by 3 for the wing elements; POINTS divides by 3 and 4 so corners land on points.
const RINGS = 60;
const POINTS = 72;
const CAMERA = 5;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function airfoil(v: number, inverted = false): [x: number, y: number] {
  const upper = v < 0.5;
  const x = (1 + Math.cos(2 * Math.PI * v)) / 2;
  const { camber, thickness } = naca6412(x);
  const y = camber + (upper ? thickness : -thickness);
  return [x, inverted ? -y : y];
}

function polygon(corners: [number, number][], v: number): [number, number] {
  const position = v * corners.length;
  const index = Math.floor(position) % corners.length;
  const [from, to] = [corners[index], corners[(index + 1) % corners.length]];
  return [mix(from[0], to[0], position % 1), mix(from[1], to[1], position % 1)];
}

const wing: Surface = {
  at(ring, v) {
    const span = (2 * ring) / (RINGS - 1) - 1;
    const out = Math.abs(span);
    const chord = 1.15 * (1 - 0.8 * out);
    const [x, y] = airfoil(v);
    return [span * 1.75, y * chord * 1.3 + out * 0.14, 0.75 - out * 0.95 - x * chord];
  },
  yaw: -0.42,
  pitch: 0.62,
  scale: 1,
  solid: 1,
};

const halfBase = 1.7 * Math.tan((13 * Math.PI) / 180);
const strut: Surface = {
  at(ring, v) {
    const [x, y] = polygon([[-0.85, 0], [0.85, halfBase], [0.85, -halfBase]], v);
    return [x, y, (2 * ring) / (RINGS - 1) - 1];
  },
  yaw: 0.42,
  pitch: 0.28,
  scale: 0.84,
  solid: 1,
};

function nozzleRadius(u: number) {
  if (u < 0.28) return 0.44;
  if (u < 0.48) return mix(0.44, 0.18, (1 - Math.cos((Math.PI * (u - 0.28)) / 0.2)) / 2);
  const p = (u - 0.48) / 0.52;
  return 0.18 + 0.62 * Math.sin(1.4 * p ** 1.25) / Math.sin(1.4);
}
const nozzle: Surface = {
  at(ring, v) {
    const u = ring / (RINGS - 1);
    const radius = nozzleRadius(u);
    return [mix(-1.25, 1.15, u), radius * Math.sin(2 * Math.PI * v), radius * Math.cos(2 * Math.PI * v)];
  },
  yaw: -0.55,
  pitch: 0.25,
  scale: 0.8,
  solid: 0,
};

const elements = [
  { x: -1, y: -0.38, chord: 1.05, pitch: 0.09 },
  { x: 0.02, y: -0.24, chord: 0.58, pitch: 0.38 },
  { x: 0.54, y: 0.02, chord: 0.42, pitch: 0.66 },
];
const frontWing: Surface = {
  at(ring, v) {
    const { x, y, chord, pitch } = elements[ring % 3];
    const span = (2 * Math.floor(ring / 3)) / (RINGS / 3 - 1) - 1;
    const [t, height] = airfoil(v, true);
    return [
      x + chord * (t * Math.cos(pitch) - height * Math.sin(pitch)),
      y + chord * (t * Math.sin(pitch) + height * Math.cos(pitch)),
      span * 1.25,
    ];
  },
  yaw: 0.72,
  pitch: 0.42,
  scale: 0.72,
  solid: 1,
};

const MANUALS = 7;
const manuals: Surface = {
  at(ring, v) {
    const manual = Math.floor((ring * MANUALS) / RINGS);
    const [x, z] = polygon([[-0.62, -0.86], [0.62, -0.86], [0.62, 0.86], [-0.62, 0.86]], v);
    const turn = 0.16 * Math.sin(manual * 2.3);
    return [
      x * Math.cos(turn) - z * Math.sin(turn),
      -0.78 + ring * 0.016 + manual * 0.1,
      x * Math.sin(turn) + z * Math.cos(turn),
    ];
  },
  yaw: 0.62,
  pitch: 0.5,
  scale: 0.8,
  solid: 1,
};

const surfaces = [wing, strut, nozzle, frontWing, manuals];
const STAGES = surfaces.length;

/** Projected rings, far to near, for a position between 0 and STAGES - 1. Coordinates are object units, y down. */
export function project(position: number, turnX = 0, turnY = 0) {
  const index = Math.min(Math.max(Math.floor(position), 0), STAGES - 2);
  const t = Math.min(Math.max(position - index, 0), 1);
  const from = surfaces[index];
  const to = surfaces[index + 1];

  const yaw = mix(from.yaw, to.yaw, t) + turnX;
  const pitch = mix(from.pitch, to.pitch, t) + turnY;
  const scale = mix(from.scale, to.scale, t);
  const [sinYaw, cosYaw, sinPitch, cosPitch] = [Math.sin(yaw), Math.cos(yaw), Math.sin(pitch), Math.cos(pitch)];

  const rings = Array.from({ length: RINGS }, (_, ring) => {
    let depth = 0;
    const points = Array.from({ length: POINTS }, (_, i) => {
      const a = from.at(ring, i / POINTS);
      const b = to.at(ring, i / POINTS);
      const [x, y, z] = [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];
      const turnedZ = z * cosYaw - x * sinYaw;
      const viewZ = turnedZ * cosPitch + y * sinPitch;
      const perspective = (scale * CAMERA) / (CAMERA - viewZ);
      depth += viewZ / POINTS;
      return [
        (x * cosYaw + z * sinYaw) * perspective,
        -(y * cosPitch - turnedZ * sinPitch) * perspective,
      ] as const;
    });
    return { depth, points };
  }).sort((a, b) => a.depth - b.depth);

  return {
    rings,
    solid: mix(from.solid, to.solid, t),
  };
}

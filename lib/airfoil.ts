/** NACA 6412 section at chord fraction t, as fractions of the chord. */
export function naca6412(t: number) {
  return {
    thickness:
      0.6 * (0.2969 * Math.sqrt(t) - 0.126 * t - 0.3516 * t ** 2 + 0.2843 * t ** 3 - 0.1036 * t ** 4),
    camber: t < 0.4 ? (0.06 / 0.16) * (0.8 * t - t ** 2) : (0.06 / 0.36) * (0.2 + 0.8 * t - t ** 2),
  };
}

export type WingElement = { x: number; y: number; chord: number; pitch: number };

/** SVG path of an inverted section, leading edge at (x, y), trailing edge pitched up. */
export function invertedSection({ x, y, chord, pitch }: WingElement) {
  const angle = (pitch * Math.PI) / 180;
  const stations = Array.from({ length: 31 }, (_, i) => (1 - Math.cos((i * Math.PI) / 30)) / 2);
  const surface = (side: 1 | -1) =>
    stations.map((t) => {
      const { camber, thickness } = naca6412(t);
      const px = t * chord;
      const py = (camber + side * thickness) * chord;
      return `${(x + px * Math.cos(angle) + py * Math.sin(angle)).toFixed(1)} ${(y - px * Math.sin(angle) + py * Math.cos(angle)).toFixed(1)}`;
    });
  return `M${[...surface(1), ...surface(-1).reverse()].join("L")}Z`;
}

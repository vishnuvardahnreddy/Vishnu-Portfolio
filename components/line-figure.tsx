"use client";

import { useEffect, useRef } from "react";
import { project } from "@/lib/surfaces";

/** Positions of the shapes in lib/surfaces. */
const SHAPES = { wing: 0, strut: 1, nozzle: 2, "front-wing": 3, manuals: 4 } as const;
export type Shape = keyof typeof SHAPES;

// These two are drawn small, where all sixty rings would blur into a grey patch.
const SPARSE = new Set<Shape>(["strut", "manuals"]);
const DRAW_MS = 1100;
const MORPH_MS = 3400;

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

function restingBounds(position: number) {
  const points = project(position).rings.flatMap((ring) => ring.points);
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  return { x: (left + right) / 2, y: (top + bottom) / 2, width: right - left, height: bottom - top };
}

function animate(canvas: HTMLCanvasElement, shape: Shape, morphFrom: Shape | undefined, fill: number) {
  const context = canvas.getContext("2d");
  if (!context) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const end = SHAPES[shape];
  const start = morphFrom && !still ? SHAPES[morphFrom] : end;
  const bounds = Array.from({ length: Math.abs(start - end) + 1 }, (_, i) =>
    restingBounds(Math.min(start, end) + i),
  );
  const turn = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };
  let width = 0;
  let height = 0;
  let request = 0;
  let startedAt = 0;
  let visible = false;

  const draw = (position: number, drawn: number) => {
    const { rings, solid } = project(position, turn.x, turn.y);
    const offset = position - Math.min(start, end);
    const index = Math.min(Math.floor(offset), Math.max(bounds.length - 2, 0));
    const [a, b] = [bounds[index], bounds[index + 1] ?? bounds[index]];
    const t = offset - index;
    const scale =
      fill * Math.min(width / mix(a.width, b.width, t), height / mix(a.height, b.height, t));
    const x0 = width / 2 - mix(a.x, b.x, t) * scale;
    const y0 = height / 2 - mix(a.y, b.y, t) * scale;
    const { color, backgroundColor } = getComputedStyle(canvas);

    context.clearRect(0, 0, width, height);
    context.strokeStyle = color;
    context.fillStyle = backgroundColor;
    context.lineWidth = 0.9;
    context.lineJoin = "round";
    rings.slice(0, Math.ceil(rings.length * drawn)).forEach(({ points }, order) => {
      if (SPARSE.has(shape) && order % 2 === 0) return;
      context.beginPath();
      for (const [x, y] of points) context.lineTo(x0 + x * scale, y0 + y * scale);
      context.closePath();
      context.globalAlpha = solid;
      context.fill();
      context.globalAlpha = 0.3 + (0.6 * order) / rings.length;
      context.stroke();
    });
  };

  const frame = (now: number) => {
    startedAt ||= now;
    const age = still ? Infinity : now - startedAt;
    const drawn = Math.min(age / DRAW_MS, 1);
    const morphed = Math.min(Math.max(age - DRAW_MS, 0) / MORPH_MS, 1);

    // Scrolling the figure from the bottom to the top of the window turns it by about 40 degrees.
    const { top } = canvas.getBoundingClientRect();
    const passed = (top + height / 2) / window.innerHeight - 0.5;
    const targetX = still ? 0 : pointer.x - passed * 0.7;
    const targetY = still ? 0 : pointer.y;
    turn.x += (targetX - turn.x) * 0.09;
    turn.y += (targetY - turn.y) * 0.09;

    draw(mix(start, end, ease(morphed)), ease(drawn));
    const unsettled = Math.abs(targetX - turn.x) + Math.abs(targetY - turn.y) > 0.002;
    request =
      visible && (drawn < 1 || (start !== end && morphed < 1) || unsettled)
        ? requestAnimationFrame(frame)
        : 0;
  };
  const wake = () => {
    if (visible && !request) request = requestAnimationFrame(frame);
  };

  const resize = new ResizeObserver(() => {
    const ratio = Math.min(window.devicePixelRatio, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);
    wake();
  });
  const sight = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      wake();
    },
    { threshold: 0.15 },
  );
  const follow = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    const { left, top } = canvas.getBoundingClientRect();
    // Strongest on the figure itself, fading out one figure-width away.
    const x = (event.clientX - left) / width - 0.5;
    const y = (event.clientY - top) / height - 0.5;
    const near = Math.max(0, 1 - Math.max(Math.abs(x), Math.abs(y)) / 1.5);
    pointer.x = x * near * 1.5;
    pointer.y = y * near * 0.8;
    wake();
  };

  resize.observe(canvas);
  sight.observe(canvas);
  window.addEventListener("scroll", wake, { passive: true });
  window.addEventListener("pointermove", follow);
  return () => {
    cancelAnimationFrame(request);
    resize.disconnect();
    sight.disconnect();
    window.removeEventListener("scroll", wake);
    window.removeEventListener("pointermove", follow);
  };
}

/** Decorative line drawing. Draws in once, then moves only with scrolling and the mouse. */
export function LineFigure({
  shape,
  morphFrom,
  fill,
  className,
}: {
  shape: Shape;
  morphFrom?: Shape;
  /** Share of the canvas the resting shape may take up. */
  fill: number;
  className: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) return animate(canvas.current, shape, morphFrom, fill);
  }, [shape, morphFrom, fill]);
  return <canvas ref={canvas} aria-hidden="true" className={className} />;
}

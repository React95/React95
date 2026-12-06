import type { ScreensaverId } from './presets';
import { createMaze } from './classic-3d';
import { createPipes } from './maze-and-pipes-pipe-growth';
import {
  createFlyingObjects,
  createFlowerBox,
  createText3D,
} from './solid-savers';
import {
  createFlyingWindows,
  createLeonardo,
  createPlusTheme,
  createScience,
} from './classic-media';
import type { ScreenSaverAssets } from './classic-media';

type Point = [x: number, y: number];
type MovingPoint = { position: Point; velocity: Point };
type Effect = {
  interval: number;
  step: () => void;
  paint: () => void;
  dispose?: () => void;
};

// COLORREF uses red in the low byte, which is also the first byte in ImageData.
const black = 0xff000000;
const white = 0xffffffff;
const rgb = (red: number, green: number, blue: number) =>
  black | (blue << 16) | (green << 8) | red;
const midpoint = ([x, y]: Point, [nextX, nextY]: Point): Point => [
  (x + nextX) / 2,
  (y + nextY) / 2,
];
const pixelMidpoint = (a: Point, b: Point): Point => {
  const [x, y] = midpoint(a, b);
  return [Math.floor(x), Math.floor(y)];
};

function randomGenerator(
  seed: number,
  multiplier = 214013,
  increment = 2531011,
) {
  let state = seed;
  return () => (state = (Math.imul(state, multiplier) + increment) >>> 0);
}

function raster(context: CanvasRenderingContext2D) {
  const { width, height } = context.canvas;
  const image = context.createImageData(width, height);
  const pixels = new Uint32Array(image.data.buffer);
  pixels.fill(black);

  function line(from: Point, to: Point, color: number) {
    let [x, y] = from;
    const [endX, endY] = to;
    const dx = Math.abs(endX - x);
    const dy = Math.abs(endY - y);
    const sx = Math.sign(endX - x);
    const sy = Math.sign(endY - y);
    const horizontal = dx > dy;
    const length = horizontal ? dx : dy;
    const minor = horizontal ? dy : dx;
    const tieForward = horizontal ? sy < 0 : sx < 0;
    let distance = length - Number(!tieForward);
    // GDI resolves half-pixel ties by direction and omits the endpoint.
    for (let offset = 0; offset < length; offset++) {
      if (x >= 0 && x < width && y >= 0 && y < height)
        pixels[y * width + x] = color;
      if (horizontal) x += sx;
      else y += sy;
      distance += 2 * minor;
      if (distance >= 2 * length) {
        distance -= 2 * length;
        if (horizontal) y += sy;
        else x += sx;
      }
    }
  }

  return {
    polygon(points: Point[], color: number) {
      for (let index = 0; index < points.length; index++) {
        line(points[index], points[(index + 1) % points.length], color);
      }
    },
    square(x: number, y: number, size: number, color: number) {
      for (let row = Math.max(0, y); row < Math.min(height, y + size); row++) {
        const left = Math.max(0, x);
        const right = Math.min(width, x + size);
        if (left < right)
          pixels.fill(color, row * width + left, row * width + right);
      }
    },
    paint: () => context.putImageData(image, 0, 0),
  };
}

function advance(
  points: MovingPoint[],
  width: number,
  height: number,
  speed: () => number,
  farEdge: number,
) {
  const limits = [width, height];
  for (const { position, velocity } of points) {
    for (let axis = 0; axis < 2; axis++) {
      const limit = limits[axis];
      position[axis] += velocity[axis];
      if (position[axis] >= limit) {
        position[axis] = 2 * limit - position[axis] - farEdge;
        velocity[axis] = -speed();
      }
      if (position[axis] < 0) {
        position[axis] = -position[axis];
        velocity[axis] = speed();
      }
      position[axis] = Math.min(limit - 1, position[axis]);
    }
  }
}

function mixColor(from: number, to: number, step: number) {
  const channel = (shift: number) => {
    const start = (from >>> shift) & 255;
    const delta = ((to >>> shift) & 255) - start;
    return start + Math.trunc((Math.trunc((delta * 10) / 255) * step) / 10);
  };
  return rgb(channel(0), channel(8), channel(16));
}

function mystify(context: CanvasRenderingContext2D, seed: number): Effect {
  const { width, height } = context.canvas;
  const canvas = raster(context);
  const next = randomGenerator(seed);
  const random = () => next() >>> 16;
  const velocity = () => {
    const speed = (random() % 24) + 1;
    return speed > 12 ? 12 - speed : speed;
  };
  const randomColor = () => {
    const green = random() % 256;
    const blue = random() % 256;
    return rgb(random() % 256, green, blue);
  };
  const sets = Array.from({ length: 2 }, () => ({
    points: Array.from(
      { length: 4 },
      (): MovingPoint => ({
        position: [random() % width, random() % height],
        velocity: [velocity(), velocity()],
      }),
    ),
    trail: [] as Point[][],
    previousColor: black,
    nextColor: randomColor(),
    colorStep: 255,
  }));
  return {
    interval: 10,
    step() {
      const colors = sets.map(set => {
        if (set.colorStep === 255) {
          set.previousColor = set.nextColor;
          set.nextColor = randomColor();
          set.colorStep = 0;
        } else {
          set.colorStep++;
        }
        return mixColor(set.previousColor, set.nextColor, set.colorStep);
      });
      sets.forEach((set, index) => {
        const oldest = set.trail.length === 5 && set.trail.shift();
        if (oldest) canvas.polygon(oldest, black);
        advance(set.points, width, height, () => (random() % 12) + 1, 2);
        const points = set.points.map(({ position }): Point => [...position]);
        canvas.polygon(points, colors[index]);
        set.trail.push(points);
      });
    },
    paint: canvas.paint,
  };
}

const subpixel = 16;
const toSubpixel = ([x, y]: Point): Point => [x * subpixel, y * subpixel];
const toPixel = (position: number) => Math.round(position / subpixel);
const subdivide = (a: Point, b: Point): Point => {
  const [x, y] = midpoint(a, b);
  return [Math.ceil(x), Math.ceil(y)];
};

// Use a pixel of error on the dominant axis and keep four fractional bits
// through subdivision so short segments land on the same pixel grid.
function flatten(
  points: Point[],
  a: Point,
  b: Point,
  c: Point,
  d: Point,
  depth = 0,
) {
  const major = Math.abs(d[0] - a[0]) >= Math.abs(d[1] - a[1]) ? 0 : 1;
  const minor = 1 - major;
  const length = toPixel(d[major] - a[major]);
  const slope = length ? Math.trunc((d[minor] - a[minor]) / length) : 0;
  const minimum = Math.min(a[major], d[major]);
  const maximum = Math.max(a[major], d[major]);
  const straight = [b, c].every(point => {
    if (point[major] < minimum || point[major] > maximum) return false;
    const projected = toPixel(point[major] - a[major]) * slope;
    return !length || Math.abs(point[minor] - a[minor] - projected) <= subpixel;
  });
  if (depth >= 8 || straight) {
    points.push([toPixel(d[0]), toPixel(d[1])]);
    return;
  }
  const ab = subdivide(a, b);
  const bc = subdivide(b, c);
  const cd = subdivide(c, d);
  const left = subdivide(ab, bc);
  const right = subdivide(bc, cd);
  const center = subdivide(left, right);
  flatten(points, a, ab, left, center, depth + 1);
  flatten(points, center, right, cd, d, depth + 1);
}

const bezierStops = [
  0x0000ff, 0x000080, 0x008000, 0x008080, 0x800000, 0x800080, 0x808000,
  0x808080, 0xc0c0c0, 0x0000ff,
];

function beziers(context: CanvasRenderingContext2D, seed: number): Effect {
  const { width, height } = context.canvas;
  const canvas = raster(context);
  const random = randomGenerator(seed, 69069, 1);
  const speed = () => (random() % 10) + 2;
  const initialPoints: MovingPoint[] = [];
  for (let index = 0; index < 10; index++) {
    const first: Point = [random() % width, random() % height];
    const second: Point = [random() % width, random() % height];
    const signedSpeed = (mask: number) => speed() * (random() & mask ? 1 : -1);
    initialPoints.push(
      { position: first, velocity: [signedSpeed(16), signedSpeed(16)] },
      { position: second, velocity: [signedSpeed(17), signedSpeed(16)] },
    );
  }
  const points = initialPoints.slice(0, 8);
  const palette = Array.from({ length: 216 }, (_, index) => {
    const stop = Math.floor(index / 24);
    const mix = (shift: number) => {
      const from = (bezierStops[stop] >>> shift) & 255;
      const to = (bezierStops[stop + 1] >>> shift) & 255;
      return from + Math.trunc(((to - from) * (index % 24)) / 24);
    };
    return rgb(mix(0), mix(8), mix(16));
  });
  const trail: Point[][] = [];
  let tick = 0;
  return {
    interval: 10,
    step() {
      const oldest = trail.length === 30 && trail.shift();
      if (oldest) canvas.polygon(oldest, black);
      advance(points, width, height, speed, 1);

      const start = pixelMidpoint(points[0].position, points[1].position);
      const vertices: Point[] = [start];
      let end = start;
      for (let index = 0; index < points.length; index += 2) {
        const control1 = points[index + 1].position;
        const control2 = points[(index + 2) % points.length].position;
        const next = pixelMidpoint(
          control2,
          points[(index + 3) % points.length].position,
        );
        flatten(
          vertices,
          toSubpixel(end),
          toSubpixel(control1),
          toSubpixel(control2),
          toSubpixel(next),
        );
        end = next;
      }
      const color = palette[(216 - (Math.floor(tick++ / 100) % 216)) % 216];
      canvas.polygon(vertices, color);
      trail.push(vertices);
    },
    paint: canvas.paint,
  };
}

const starDepth = 2560;

function starfield(context: CanvasRenderingContext2D, seed: number): Effect {
  const { width, height } = context.canvas;
  const canvas = raster(context);
  const next = randomGenerator(seed);
  const center: Point = [width >> 1, height >> 1];
  const spawn = () => ({
    x: ((next() >>> 16) % width) - center[0],
    y: ((next() >>> 16) % height) - center[1],
    depth: starDepth,
  });
  const stars = Array.from({ length: 25 }, spawn);
  const project = ({ x, y, depth }: (typeof stars)[number]): Point => [
    Math.trunc((x * starDepth) / depth) + center[0],
    Math.trunc((y * starDepth) / depth) + center[1],
  ];
  let speed = 0;
  return {
    interval: 50,
    step() {
      for (let index = 0; index < stars.length; index++) {
        let star = stars[index];
        const size = () => 1 + Math.trunc((starDepth - star.depth) / 640);
        const [oldX, oldY] = project(star);
        canvas.square(oldX, oldY, size(), black);
        speed = Math.min(60, speed + 1);
        star.depth -= speed;
        if (star.depth <= 0) star = stars[index] = spawn();
        let [x, y] = project(star);
        if (x < 0 || x > width || y < 0 || y > height) {
          star = stars[index] = spawn();
          [x, y] = project(star);
        }
        canvas.square(x, y, size(), white);
      }
    },
    paint: canvas.paint,
  };
}

function marquee(context: CanvasRenderingContext2D, text: string): Effect {
  const { width, height } = context.canvas;
  const label = text || 'Windows NT 5.0';
  context.font = '13px Tahoma, Arial, sans-serif';
  context.textBaseline = 'alphabetic';
  const textWidth = Math.ceil(context.measureText(label).width);
  const baseline = (height >> 1) + 5;
  let x = width;
  let thirdPixels = 0;
  return {
    interval: 10,
    step() {
      thirdPixels += 10;
      x = x < -textWidth ? width : x - 1 - Math.floor(thirdPixels / 3);
      thirdPixels %= 3;
    },
    paint() {
      context.fillStyle = '#000000';
      context.fillRect(0, 0, width, height);
      context.fillStyle = '#ff00ff';
      context.fillText(label, x, baseline);
    },
  };
}

export function createEffect(
  preset: ScreensaverId,
  context: CanvasRenderingContext2D,
  text: string,
  seed: number,
  assets: ScreenSaverAssets = { images: {} },
): Effect {
  switch (preset) {
    case 'beziers':
      return beziers(context, seed);
    case 'mystify':
      return mystify(context, seed);
    case 'starfield':
      return starfield(context, seed);
    case 'marquee':
      return marquee(context, text);
    case 'pipes-3d':
      return createPipes(context, seed);
    case 'maze-3d':
      return createMaze(context, seed, assets.images);
    case 'flying-windows':
      return createFlyingWindows(context, seed, assets);
    case 'text-3d':
      return createText3D(context, seed, text);
    case 'flying-objects-3d':
      return createFlyingObjects(context, seed);
    case 'flower-box-3d':
      return createFlowerBox(context, seed);
    case 'dangerous-creatures':
    case 'inside-your-computer':
    case 'nature':
      return createPlusTheme(context, preset, seed, assets);
    case 'leonardo-da-vinci':
      return createLeonardo(context, assets);
    case 'science':
      return createScience(context, assets);
    case 'blank':
      return {
        interval: 0,
        step() {},
        paint() {
          context.fillStyle = '#000000';
          context.fillRect(0, 0, context.canvas.width, context.canvas.height);
        },
      };
  }
}

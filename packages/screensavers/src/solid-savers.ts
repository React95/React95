import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhongMaterial,
  Path,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  Shape,
  Vector2,
  WebGLRenderer,
} from 'three';

type SolidSaver = {
  interval: number;
  step(): void;
  paint(): void;
  dispose?(): void;
};

const interval = 1000 / 60;
const cameraDistance = 7;
const viewHeight = 5;
const fov = (360 / Math.PI) * Math.atan(viewHeight / (2 * cameraDistance));

function randomSource(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 214013) + 2531011) >>> 0;
    return ((state >>> 16) & 0x7fff) / 0x8000;
  };
}

function bounce(position: number, radius: number) {
  const span = 2 * radius;
  const offset = ((position % (2 * span)) + 2 * span) % (2 * span);
  return (offset <= span ? offset : 2 * span - offset) - radius;
}

function createSolidSaver(
  context: CanvasRenderingContext2D,
  seed: number,
  speed: [number, number],
  margin: [number, number],
  model: (body: Group) => (seconds: number) => void,
): SolidSaver {
  const destination = context.canvas;
  const surface = destination.ownerDocument.createElement('canvas');
  const gl = surface.getContext('webgl2', { alpha: false, antialias: false });
  const paintBlack = () => {
    context.save();
    context.resetTransform();
    context.fillStyle = '#000';
    context.fillRect(0, 0, destination.width, destination.height);
    context.restore();
  };
  if (!gl) throw new Error('WebGL 2 is unavailable');

  const renderer = new WebGLRenderer({ canvas: surface, context: gl });
  renderer.setClearColor(0x000000);
  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.1, 25);
  camera.position.z = cameraDistance;
  scene.add(new AmbientLight(0xffffff, 0.12));
  const key = new DirectionalLight(0xffffff, 1.8);
  key.position.set(-2, 3, 5);
  scene.add(key);
  const fill = new DirectionalLight(0xffffff, 0.27);
  fill.position.set(1, -3, 2);
  scene.add(fill);

  const body = new Group();
  scene.add(body);
  const animate = model(body);
  const random = randomSource(seed);
  const phaseX = random() * 4;
  const phaseY = random() * 4;
  const velocityX = speed[0] * (random() < 0.5 ? -1 : 1);
  const velocityY = speed[1] * (random() < 0.5 ? -1 : 1);
  let frame = 0;
  let disposed = false;

  return {
    interval,
    step() {
      frame++;
    },
    paint() {
      const { width, height } = destination;
      if (disposed || !width || !height) return;
      if (gl.isContextLost()) {
        paintBlack();
        return;
      }
      if (surface.width !== width || surface.height !== height) {
        renderer.setSize(width, height, false);
      }
      const aspect = width / height;
      // Size objects against the short axis so portrait previews preserve their shape.
      const scale = Math.min(1, aspect);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      const rangeX = Math.max(
        0.01,
        (viewHeight * aspect) / 2 - margin[0] * scale,
      );
      const rangeY = Math.max(0.01, viewHeight / 2 - margin[1] * scale);
      const seconds = (frame * interval) / 1000;
      body.scale.setScalar(scale);
      body.position.set(
        bounce(phaseX * rangeX + velocityX * seconds * scale, rangeX),
        bounce(phaseY * rangeY + velocityY * seconds * scale, rangeY),
        0,
      );
      animate(seconds);
      renderer.render(scene, camera);
      context.save();
      context.resetTransform();
      context.drawImage(surface, 0, 0);
      context.restore();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      body.traverse(object => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        for (const material of materials) material.dispose();
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

function simplifyContour(points: Vector2[]) {
  // Remove straight runs first, then smooth sub-pixel stair steps in the
  // thresholded font mask while retaining corners and counters.
  const corners = points.filter((point, index) => {
    const before = points[(index + points.length - 1) % points.length];
    const after = points[(index + 1) % points.length];
    return before.x !== after.x && before.y !== after.y;
  });
  const end = corners.length;
  const simplify = (left: number, right: number, output: Vector2[]) => {
    const a = corners[left];
    const b = corners[right % end];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const lengthSq = dx * dx + dy * dy;
    let furthest = left;
    let error = 0.64;
    for (let i = left + 1; i < right; i++) {
      const x = corners[i].x - a.x;
      const y = corners[i].y - a.y;
      const t = lengthSq
        ? Math.max(0, Math.min(1, (x * dx + y * dy) / lengthSq))
        : 0;
      const distance = (x - t * dx) ** 2 + (y - t * dy) ** 2;
      if (distance > error) {
        furthest = i;
        error = distance;
      }
    }
    if (furthest === left) output.push(a);
    else {
      simplify(left, furthest, output);
      simplify(furthest, right, output);
    }
  };
  const output: Vector2[] = [];
  const mid = Math.floor(end / 2);
  simplify(0, mid, output);
  simplify(mid, end, output);
  return output.length >= 3 ? output : corners;
}

type Edge = { from: number; to: number; direction: number };

function traceGlyphs(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
) {
  const { data } = context.getImageData(0, 0, width, height);
  const stride = width + 1;
  const outgoing = new Map<number, Edge[]>();
  const filled = (x: number, y: number) =>
    x >= 0 &&
    x < width &&
    y >= 0 &&
    y < height &&
    data[(y * width + x) * 4 + 3] >= 128;
  const add = (from: number, to: number, direction: number) => {
    const edge = { from, to, direction };
    const edges = outgoing.get(from);
    if (edges) edges.push(edge);
    else outgoing.set(from, [edge]);
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!filled(x, y)) continue;
      const corner = y * stride + x;
      if (!filled(x, y - 1)) add(corner, corner + 1, 0);
      if (!filled(x + 1, y)) add(corner + 1, corner + stride + 1, 1);
      if (!filled(x, y + 1)) add(corner + stride + 1, corner + stride, 2);
      if (!filled(x - 1, y)) add(corner + stride, corner, 3);
    }
  }

  const points: Vector2[][] = [];
  while (outgoing.size) {
    const first = outgoing.values().next();
    if (first.done) break;
    const start = first.value[0];
    let edge: Edge | undefined = start;
    const contour: Vector2[] = [];
    while (edge) {
      const { from, to, direction }: Edge = edge;
      const edges = outgoing.get(from);
      if (!edges) break;
      edges.splice(edges.indexOf(edge), 1);
      if (!edges.length) outgoing.delete(from);
      contour.push(new Vector2(from % stride, -Math.floor(from / stride)));
      if (to === start.from) break;
      const next = outgoing.get(to);
      // Keep ink on the right when two outlines meet at a single pixel corner.
      edge = [1, 0, 3]
        .map(turn => (direction + turn) % 4)
        .map(wanted => next?.find(candidate => candidate.direction === wanted))
        .find(candidate => candidate !== undefined);
    }
    if (contour.length >= 4) points.push(simplifyContour(contour));
  }
  return points;
}

function area(points: Vector2[]) {
  return (
    points.reduce(
      (sum, point, index) =>
        sum + point.cross(points[(index + 1) % points.length]),
      0,
    ) / 2
  );
}

function contains(points: Vector2[], { x, y }: Vector2) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[i];
    const b = points[j];
    if (
      a.y > y !== b.y > y &&
      x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x
    ) {
      inside = !inside;
    }
  }
  return inside;
}

function textGeometry(document: Document, value: string) {
  const mask = document.createElement('canvas');
  const context = mask.getContext('2d', { willReadFrequently: true });
  if (!context) return new BufferGeometry();
  const font = '96px Arial, sans-serif';
  context.font = font;
  const metrics = context.measureText(value);
  const left = Math.ceil(metrics.actualBoundingBoxLeft) + 2;
  const ascent = Math.ceil(metrics.actualBoundingBoxAscent) + 2;
  const width = Math.min(
    2048,
    Math.max(4, left + Math.ceil(metrics.actualBoundingBoxRight) + 2),
  );
  const height = Math.max(
    4,
    ascent + Math.ceil(metrics.actualBoundingBoxDescent) + 2,
  );
  mask.width = width;
  mask.height = height;
  context.font = font;
  context.fillText(value, left, ascent, width - Math.max(0, left) - 2);
  const outlines = traceGlyphs(context, width, height);
  const groups = outlines.map(points => ({ points, area: area(points) }));
  const solids = groups
    .filter(group => group.area < 0)
    .map(group => ({ ...group, shape: new Shape(group.points) }))
    .sort((a, b) => b.area - a.area);
  for (const hole of groups.filter(group => group.area > 0)) {
    const solid = solids.find(({ points }) => contains(points, hole.points[0]));
    solid?.shape.holes.push(new Path(hole.points));
  }
  if (!solids.length) return new BufferGeometry();
  const scale = Math.min(1.75 / width, 0.48 / height);
  const geometry = new ExtrudeGeometry(
    solids.map(solid => solid.shape),
    {
      depth: 0.25 / scale,
      bevelEnabled: false,
    },
  );
  geometry.center();
  geometry.scale(scale, scale, scale);
  return geometry;
}

export function createText3D(
  context: CanvasRenderingContext2D,
  seed: number,
  text: string,
): SolidSaver {
  const value = text.trim() || 'OpenGL';
  return createSolidSaver(context, seed, [1.32, 1.12], [1.02, 1.02], body => {
    const geometry = textGeometry(context.canvas.ownerDocument, value);
    const material = new MeshPhongMaterial({
      color: 0xe36c19,
      specular: 0x555555,
      shininess: 25,
    });
    const lettering = new Mesh(geometry, material);
    body.add(lettering);
    const colors = [
      0xe8c31a, 0xff6c1a, 0xc81c10, 0xffdddd, 0xe5edfe, 0x9fe0db,
    ].map(color => new Color(color));
    const colorPhase = randomSource(seed ^ 0x539d)() * colors.length;
    return seconds => {
      lettering.rotation.set(
        seconds * 1.36 + 0.28,
        seconds * 2.09 - 0.65,
        seconds * 0.86,
      );
      const cycle = (colorPhase + seconds * 0.83) % colors.length;
      const index = Math.floor(cycle);
      material.color
        .copy(colors[index])
        .lerp(colors[(index + 1) % colors.length], cycle - index);
    };
  });
}

export function createFlowerBox(
  context: CanvasRenderingContext2D,
  seed: number,
): SolidSaver {
  return createSolidSaver(context, seed, [0.94, 0.66], [1.15, 1.15], body => {
    // Build six indexed patches so adjacent faces can carry separate colors.
    const faces = [
      [0x1000ff, 0, 0],
      [0x00d900, 0, Math.PI],
      [0xf40000, 0, Math.PI / 2],
      [0xefef00, 0, -Math.PI / 2],
      [0x00efef, -Math.PI / 2, 0],
      [0xec00ef, Math.PI / 2, 0],
    ].map(([color, pitch, yaw]) => {
      const geometry = new PlaneGeometry(2, 2, 20, 20);
      geometry.translate(0, 0, 1);
      const face = new Mesh(
        geometry,
        new MeshPhongMaterial({
          color,
          side: DoubleSide,
          specular: 0x888888,
          shininess: 33,
        }),
      );
      face.rotation.set(pitch, yaw, 0);
      face.scale.setScalar(0.66);
      body.add(face);
      const positions = geometry.getAttribute('position');
      const cube = new Float32Array(positions.array);
      const towardSphere = Array.from(
        { length: positions.count },
        (_, i) =>
          1 / Math.hypot(cube[i * 3], cube[i * 3 + 1], cube[i * 3 + 2]) - 1,
      );
      face.frustumCulled = false;
      return { geometry, cube, positions, towardSphere };
    });
    return seconds => {
      body.rotation.set(
        0.35 + seconds * 1.06,
        0.54 + seconds * 1.48,
        seconds * 0.74,
      );
      // Interpolate radially through cube and sphere, then continue past the
      // sphere so the patches round into lobes and fold into a pointed bloom.
      const bloom = 2.25 + 2.75 * Math.cos(seconds * 2.1 + 1.85);
      for (const { geometry, cube, positions, towardSphere } of faces) {
        for (let i = 0; i < positions.count; i++) {
          const factor = 1 + bloom * towardSphere[i];
          positions.setXYZ(
            i,
            cube[i * 3] * factor,
            cube[i * 3 + 1] * factor,
            cube[i * 3 + 2] * factor,
          );
        }
        positions.needsUpdate = true;
        geometry.computeVertexNormals();
      }
    };
  });
}

type FlagPatch = {
  geometry: BufferGeometry;
  coordinates: Float32Array;
  restingY: number;
  depth: number;
};

function flagPatch(
  body: Group,
  material: MeshPhongMaterial,
  bounds: [left: number, right: number, bottom: number, top: number],
  segments: number,
  depth = 0,
): FlagPatch {
  const [left, right, bottom, top] = bounds;
  const geometry = new PlaneGeometry(right - left, top - bottom, segments, 1);
  geometry.translate((right + left) / 2, (top + bottom) / 2, 0);
  const face = new Mesh(geometry, material.clone());
  face.frustumCulled = false;
  body.add(face);
  return {
    geometry,
    coordinates: new Float32Array(geometry.getAttribute('position').array),
    restingY: (top + bottom) / 2,
    depth,
  };
}

export function createFlyingObjects(
  context: CanvasRenderingContext2D,
  seed: number,
): SolidSaver {
  return createSolidSaver(context, seed, [0.98, 1.46], [1.07, 0.95], body => {
    const pane = (color: number) =>
      new MeshPhongMaterial({
        color,
        side: DoubleSide,
        shininess: 12,
        specular: 0x454545,
        flatShading: true,
      });
    const graphite = pane(0x424242);
    const red = pane(0xa04318);
    const green = pane(0x427b40);
    const blue = pane(0x2d5595);
    const yellow = pane(0xc0a425);
    const patches = [
      flagPatch(body, graphite, [0, 0.86, -0.52, 0.52], 10),
      flagPatch(body, red, [0.09, 0.39, 0.053, 0.38], 5, 0.01),
      flagPatch(body, green, [0.47, 0.77, 0.053, 0.38], 5, 0.01),
      flagPatch(body, blue, [0.09, 0.39, -0.38, -0.053], 5, 0.01),
      flagPatch(body, yellow, [0.47, 0.77, -0.38, -0.053], 5, 0.01),
    ];
    for (let column = 0; column < 6; column++) {
      const right = -0.035 - column * 0.139;
      const width = 0.105 - column * 0.014;
      for (let row = 0; row < 7; row++) {
        const y = (3 - row) * 0.15;
        const height = (row === 0 || row === 6 ? 0.07 : 0.106) - column * 0.01;
        const material =
          row === 1 || row === 2
            ? red
            : row === 4 || row === 5
            ? blue
            : graphite;
        patches.push(
          flagPatch(
            body,
            material,
            [right - width, right, y - height / 2, y + height / 2],
            2,
          ),
        );
      }
    }
    for (const material of [graphite, red, green, blue, yellow])
      material.dispose();

    return seconds => {
      const wave = seconds * 6.4;
      body.rotation.set(
        0.14 * Math.sin(wave * 0.62),
        0.52 * Math.sin(wave * 0.53 + 0.28),
        0.09 * Math.cos(wave * 0.73),
      );
      for (const { geometry, coordinates, restingY, depth } of patches) {
        const positions = geometry.getAttribute('position') as BufferAttribute;
        for (let i = 0; i < positions.count; i++) {
          const x = coordinates[i * 3];
          const y = coordinates[i * 3 + 1];
          const phase = wave + x * 5.1;
          const drift = Math.max(0, -x) * 0.07;
          positions.setXYZ(
            i,
            x,
            y + Math.sin(phase) * 0.125 + Math.sign(restingY) * drift,
            Math.cos(phase) * 0.18 + depth,
          );
        }
        positions.needsUpdate = true;
        geometry.computeVertexNormals();
      }
    };
  });
}

import {
  Color,
  DodecahedronGeometry,
  DoubleSide,
  Float32BufferAttribute,
  Fog,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  Mesh,
  MeshBasicMaterial,
  NearestFilter,
  Object3D,
  OctahedronGeometry,
  PerspectiveCamera,
  PlaneGeometry,
  RepeatWrapping,
  SRGBColorSpace,
  TetrahedronGeometry,
  Texture,
  Vector3,
} from 'three';
import {
  createSaverSurface,
  resizeMazeCamera,
  saverRandom,
} from './maze-and-pipes-renderer';

type Images = Readonly<Record<string, CanvasImageSource>>;
type Effect = {
  interval: number;
  step: () => void;
  paint: () => void;
  dispose: () => void;
};
type Cell = { x: number; z: number; walls: boolean[] };
type RouteStep = { cell: Cell; direction: number };

function display(context: CanvasRenderingContext2D, angle: number, far = 100) {
  const { width, height } = context.canvas;
  const surface = createSaverSurface(context);
  if (!surface.available) throw new Error('WebGL 2 is unavailable');
  const camera = new PerspectiveCamera(angle, width / height, 0.045, far);
  const resources = new Set<{ dispose(): void }>();
  const retain = <T extends { dispose(): void }>(resource: T): T => {
    resources.add(resource);
    return resource;
  };
  function effect(interval: number, step: () => void): Effect {
    return {
      interval,
      step,
      paint() {
        surface.paint(camera, aspect => resizeMazeCamera(camera, aspect));
      },
      dispose() {
        for (const resource of resources) resource.dispose();
        surface.dispose();
      },
    };
  }
  return { scene: surface.scene, camera, retain, effect };
}

function loadTexture(image: CanvasImageSource) {
  const texture = new Texture(image);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = NearestFilter;
  texture.minFilter = NearestFilter;
  // ImageBitmap ignores the WebGL unpack flip flag. Use the same UVs for all image sources.
  texture.flipY = false;
  texture.repeat.y = -1;
  texture.offset.y = 1;
  texture.needsUpdate = true;
  return texture;
}

const directions = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
] as const;

export function createMaze(
  context: CanvasRenderingContext2D,
  seed: number,
  images: Images,
) {
  const { scene, camera, retain, effect } = display(context, 65, 26);
  scene.fog = new Fog(0x000000, 5, 15);
  const random = saverRandom(seed);
  const columns = 15;
  const rows = 15;
  const height = 1.485;
  const interval = 20;
  const materials = (name: string, transparent = false, opacity = 1) =>
    retain(
      new MeshBasicMaterial({
        map: retain(loadTexture(images[name])),
        side: DoubleSide,
        transparent,
        opacity,
        alphaTest: transparent ? 0.1 : 0,
        depthWrite: opacity === 1,
      }),
    );
  const wall = retain(new PlaneGeometry(1, height));
  const corridors = new Group();
  const walls = retain(
    new InstancedMesh(wall, materials('maze-wall'), rows * columns * 4),
  );
  walls.frustumCulled = false;
  corridors.add(walls);
  const picture = new Mesh(wall, materials('maze-globe'));
  corridors.add(picture);
  scene.add(corridors);

  const horizontal = retain(new PlaneGeometry(columns, rows));
  const storey = (name: string, level: number) => {
    const texture = retain(loadTexture(images[name]));
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.repeat.set(columns, -rows);
    const plane = new Mesh(
      horizontal,
      retain(new MeshBasicMaterial({ map: texture, side: DoubleSide })),
    );
    plane.position.set((columns - 1) / 2, level, (rows - 1) / 2);
    plane.rotation.x = -Math.PI / 2;
    scene.add(plane);
    return plane;
  };
  storey('maze-floor', 0);
  const ceiling = storey('maze-ceiling', height);

  function sign(name: string, width: number, signHeight: number, opacity = 1) {
    const mesh = new Mesh(
      retain(new PlaneGeometry(width, signHeight)),
      materials(name, true, opacity),
    );
    scene.add(mesh);
    return mesh;
  }
  const start = sign('maze-start', 0.86, 0.215);
  const exit = sign('maze-exit', 0.55, 0.55, 0.86);
  const logo = sign('maze-opengl', 0.9, 0.45);
  const rat = sign('maze-rat', 0.74, 0.37);
  const stoneMaterial = retain(new MeshBasicMaterial({ vertexColors: true }));
  const shades = [0x9b9b9b, 0xd7d7d7, 0x6a6a6a, 0xb5b5b5, 0x878787].map(
    rgb => new Color(rgb),
  );
  const stones = [
    new TetrahedronGeometry(0.25),
    new OctahedronGeometry(0.24),
    new IcosahedronGeometry(0.24),
    new DodecahedronGeometry(0.23),
  ].map(geometry => {
    retain(geometry);
    const positions = geometry.getAttribute('position');
    const colors = new Float32Array(positions.count * 3);
    for (let index = 0; index < positions.count; index++)
      shades[Math.floor(index / 3) % shades.length].toArray(colors, index * 3);
    geometry.setAttribute('color', new Float32BufferAttribute(colors, 3));
    const stone = new Mesh(geometry, stoneMaterial);
    scene.add(stone);
    return stone;
  });

  const north = new Vector3(0, 0, -1);
  const matrix = new Object3D();
  let route: RouteStep[];
  let stoneCells: Cell[];
  let stage: 'enter' | 'walk' | 'leave';
  let passage: number;
  let stageTime: number;
  let travelTime: number;
  let flipTime: number;
  let roll: number;
  let yaw: number;
  let ratTime: number;
  let elapsed = 0;
  const place = (object: Object3D, cell: Cell, y = height / 2) =>
    object.position.set(cell.x, y, cell.z);

  function reset() {
    const grid: Cell[][] = Array.from({ length: rows }, (_, z) =>
      Array.from({ length: columns }, (_, x) => ({
        x,
        z,
        walls: [true, true, true, true],
      })),
    );
    const neighbor = (cell: Cell, side: number) =>
      grid[cell.z + directions[side][1]]?.[cell.x + directions[side][0]];
    const origin = grid[rows >> 1][0];
    const stack = [origin];
    const visited = new Set(stack);
    while (stack.length) {
      const current = stack[stack.length - 1];
      const choices = directions
        .map((_, side) => side)
        .filter(side => {
          const next = neighbor(current, side);
          return next && !visited.has(next);
        });
      if (!choices.length) {
        stack.pop();
        continue;
      }
      const side = choices[Math.floor(random() * choices.length)];
      const next = neighbor(current, side);
      current.walls[side] = next.walls[(side + 2) % 4] = false;
      visited.add(next);
      stack.push(next);
    }

    route = [];
    let cell = origin;
    let direction = cell.walls.indexOf(false);
    for (let index = 0; index < 70; index++) {
      const side = [1, 0, 3, 2]
        .map(turn => (direction + turn) % 4)
        .find(option => !cell.walls[option]);
      if (side === undefined) throw new Error('Maze cell has no passages');
      route.push({ cell, direction: side });
      cell = neighbor(cell, side);
      direction = side;
    }

    // Keep the exit off any cells the camera has already crossed.
    while (
      route
        .slice(0, -1)
        .some(step => step.cell === route[route.length - 1].cell)
    )
      route.pop();
    const destination = route[route.length - 1].cell;
    const distinctCells = [
      ...new Set(route.slice(2, -1).map(step => step.cell)),
    ];
    stoneCells = stones.map((stone, index) => {
      const cell =
        distinctCells[Math.floor(((index + 1) * distinctCells.length) / 5)];
      stone.visible = true;
      place(stone, cell);
      return cell;
    });
    const pictureIndex = route.findIndex(
      (step, index) =>
        index >= 2 && step.cell.walls[route[index - 1].direction],
    );
    const pictureCell = pictureIndex < 0 ? origin : route[pictureIndex].cell;
    const pictureSide =
      pictureIndex < 0 ? 3 : route[pictureIndex - 1].direction;

    let instances = 0;
    for (const row of grid) {
      for (const cell of row) {
        cell.walls.forEach((closed, side) => {
          if (!closed) return;
          const [dx, dz] = directions[side];
          matrix.position.set(cell.x + dx / 2, height / 2, cell.z + dz / 2);
          matrix.rotation.y = (side * Math.PI) / 2;
          if (cell === pictureCell && side === pictureSide) {
            picture.position.copy(matrix.position);
            picture.rotation.copy(matrix.rotation);
          }
          const other = neighbor(cell, side);
          const pictured =
            (cell === pictureCell && side === pictureSide) ||
            (other === pictureCell && (side + 2) % 4 === pictureSide);
          if (pictured || (side >= 2 && other)) return;
          matrix.updateMatrix();
          walls.setMatrixAt(instances++, matrix.matrix);
        });
      }
    }
    walls.count = instances;
    walls.instanceMatrix.needsUpdate = true;
    place(start, route[1].cell);
    start.visible = true;
    place(exit, destination);
    place(logo, distinctCells[Math.floor(distinctCells.length * 0.46)]);
    ratTime = Math.min(4, route.length - 2);
    stage = 'enter';
    stageTime = passage = travelTime = flipTime = roll = 0;
    yaw = (-route[0].direction * Math.PI) / 2;
    place(camera, origin);
    camera.rotation.set(0, yaw, 0, 'YXZ');
    corridors.position.y = -height;
    ceiling.visible = false;
  }
  reset();

  return effect(interval, () => {
    elapsed += interval;
    const time = elapsed / 1000;
    stones.forEach((stone, index) => {
      stone.rotation.set(time * 1.7 + index, time * 1.2, time * 0.6);
      stone.position.y = height / 2 + Math.sin(time * 2 + index) * 0.06;
    });
    logo.position.y = height / 2 + Math.sin(time * 2) * 0.11;
    exit.position.y = height / 2 + Math.sin(time * 2.3) * 0.08;

    const ratStep = Math.floor(ratTime);
    const ratFrom = route[ratStep].cell;
    const ratTo = route[ratStep - 1].cell;
    const ratMove = ratTime - ratStep;
    place(rat, ratFrom, 0.21);
    rat.position.x += (ratTo.x - ratFrom.x) * ratMove;
    rat.position.z += (ratTo.z - ratFrom.z) * ratMove;
    if (stage === 'walk') ratTime -= 0.027;
    if (ratTime < 1) ratTime = route.length - 2;
    for (const object of [start, exit, logo, rat]) object.rotation.y = yaw;
    camera.getWorldDirection(north);
    rat.scale.x =
      north.x * (ratTo.z - ratFrom.z) < north.z * (ratTo.x - ratFrom.x)
        ? 1
        : -1;

    if (stage !== 'walk') {
      stageTime = Math.min(1, stageTime + interval / 900);
      corridors.position.y =
        -height * (stage === 'enter' ? 1 - stageTime : stageTime);
      ceiling.visible = stage === 'enter' ? stageTime > 0.8 : stageTime < 0.2;
      if (stageTime === 1) {
        if (stage === 'enter') stage = 'walk';
        else reset();
      }
      return;
    }
    if (flipTime > 0) {
      const step = Math.min(interval / 530, flipTime);
      roll += step * Math.PI;
      flipTime -= step;
      camera.rotation.z = roll;
      return;
    }
    const current = route[passage];
    const next = route[passage + 1];
    const desiredYaw = (-current.direction * Math.PI) / 2;
    const delta = Math.atan2(
      Math.sin(desiredYaw - yaw),
      Math.cos(desiredYaw - yaw),
    );
    const turn = Math.PI / 24;
    if (Math.abs(delta) > turn) {
      yaw += Math.sign(delta) * turn;
      camera.rotation.y = yaw;
      return;
    }
    camera.rotation.y = yaw = desiredYaw;
    travelTime = Math.min(1, travelTime + 0.043);
    camera.position.x =
      current.cell.x + (next.cell.x - current.cell.x) * travelTime;
    camera.position.z =
      current.cell.z + (next.cell.z - current.cell.z) * travelTime;
    if (travelTime < 1) return;
    travelTime = 0;
    passage++;
    start.visible = false;
    const stone = stones[stoneCells.indexOf(next.cell)];
    if (stone?.visible) {
      stone.visible = false;
      flipTime = 1;
    }
    if (passage === route.length - 1) {
      stage = 'leave';
      stageTime = 0;
    }
  });
}

import {
  AmbientLight,
  Color,
  Curve,
  CylinderGeometry,
  DirectionalLight,
  InstancedMesh,
  Matrix4,
  MeshPhongMaterial,
  Object3D,
  OrthographicCamera,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import {
  createSaverSurface,
  resizePipesCamera,
  saverRandom,
} from './maze-and-pipes-renderer';
import type { MazeAndPipesEffect } from './maze-and-pipes-renderer';

const directions = [
  new Vector3(1, 0, 0),
  new Vector3(-1, 0, 0),
  new Vector3(0, 1, 0),
  new Vector3(0, -1, 0),
  new Vector3(0, 0, 1),
  new Vector3(0, 0, -1),
];
const palette = [
  0xc52c33, 0x31a54b, 0x354ecc, 0xbba13a, 0x9b3bb9, 0x2dabae, 0xa2a3a8,
  0xb26737,
];
const spacing = 2.45;
const radius = 0.26;
const bend = 0.62;
const gridRadius = 5;
const segmentLimit = 200;
const stepsPerSegment = 3;
const up = new Vector3(0, 1, 0);

class Elbow extends Curve<Vector3> {
  constructor() {
    super();
  }

  override getPoint(t: number, target = new Vector3()) {
    const angle = (t * Math.PI) / 2;
    return target.set(
      bend * (Math.sin(angle) - 1),
      bend * (1 - Math.cos(angle)),
      0,
    );
  }
}

function nodeKey(point: Vector3) {
  const size = gridRadius * 2 + 1;
  return (
    ((point.x + gridRadius) * size + point.y + gridRadius) * size +
    point.z +
    gridRadius
  );
}

interface GrowingPipe {
  node: Vector3;
  direction?: Vector3;
  lastCylinder?: number;
  startTrim: number;
  color: Color;
}

export function createPipes(
  context: CanvasRenderingContext2D,
  seed: number,
): MazeAndPipesEffect {
  const surface = createSaverSurface(context);
  const camera = new OrthographicCamera(-15, 15, 15, -15, 0.1, 130);
  const paint = () =>
    surface.paint(camera, aspect => resizePipesCamera(camera, aspect));
  if (!surface.available) throw new Error('WebGL 2 is unavailable');

  const random = saverRandom(seed);
  const scene = surface.scene;
  scene.add(new AmbientLight(0xffffff, 0.55));
  const keyLight = new DirectionalLight(0xffffff, 2.45);
  keyLight.position.set(-5, 7, 11);
  scene.add(keyLight);

  const material = new MeshPhongMaterial({ color: 0xffffff, shininess: 36 });
  const cylinders = new InstancedMesh(
    new CylinderGeometry(radius, radius, 1, 12, 1, true),
    material,
    segmentLimit,
  );
  const elbows = new InstancedMesh(
    new TubeGeometry(new Elbow(), 8, radius, 12, false),
    material,
    segmentLimit,
  );
  const caps = new InstancedMesh(
    new SphereGeometry(radius, 12, 8),
    material,
    segmentLimit + 2,
  );
  const batches = [cylinders, elbows, caps];
  for (const mesh of batches) {
    mesh.count = 0;
    mesh.frustumCulled = false;
    scene.add(mesh);
  }

  const transform = new Object3D();
  const anchor = new Vector3();
  const normal = new Vector3();
  const matrix = new Matrix4();
  const occupied = new Set<number>();
  const nextGridPoint = new Vector3();
  let pipe: GrowingPipe | undefined;
  let currentDirection: Vector3 | undefined;
  let currentCylinder = 0;
  let currentCap = 0;
  let progress = 0;
  let pause = 0;
  let colorIndex = 0;

  function setInstance(mesh: InstancedMesh, index: number, color: Color) {
    mesh.setMatrixAt(index, matrix);
    mesh.setColorAt(index, color);
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  function cylinder(
    index: number,
    node: Vector3,
    direction: Vector3,
    from: number,
    to: number,
    color: Color,
  ) {
    transform.position
      .copy(node)
      .multiplyScalar(spacing)
      .addScaledVector(direction, (from + to) / 2);
    transform.quaternion.setFromUnitVectors(up, direction);
    transform.scale.set(1, to - from, 1);
    matrix.compose(transform.position, transform.quaternion, transform.scale);
    setInstance(cylinders, index, color);
  }

  function cap(
    index: number,
    node: Vector3,
    direction: Vector3,
    distance: number,
    color: Color,
  ) {
    anchor
      .copy(node)
      .multiplyScalar(spacing)
      .addScaledVector(direction, distance);
    matrix.makeTranslation(anchor.x, anchor.y, anchor.z);
    setInstance(caps, index, color);
  }

  function reset() {
    occupied.clear();
    pipe = undefined;
    currentDirection = undefined;
    for (const mesh of batches) mesh.count = 0;
    const yaw = 0.35 + random() * 0.36;
    const pitch = 0.18 + random() * 0.32;
    camera.position.setFromSphericalCoords(45, Math.PI / 2 - pitch, yaw);
    camera.lookAt(0, 0, 0);
  }

  function startPipe() {
    // Choose an unused junction. Finished pipes occupy the same lattice until reset.
    const span = gridRadius * 2 + 1;
    const cell = () => Math.floor(random() * span) - gridRadius;
    for (let attempt = 0; attempt < 64; attempt++) {
      const node = new Vector3(cell(), cell(), cell());
      const key = nodeKey(node);
      if (occupied.has(key)) continue;
      occupied.add(key);
      const color = new Color(palette[colorIndex]);
      colorIndex =
        (colorIndex + 1 + Math.floor(random() * (palette.length - 1))) %
        palette.length;
      return { node, color, startTrim: 0 };
    }
    return undefined;
  }

  function chooseDirection(current: GrowingPipe) {
    const available = directions.filter(direction => {
      nextGridPoint.copy(current.node).add(direction);
      return (
        Math.max(
          Math.abs(nextGridPoint.x),
          Math.abs(nextGridPoint.y),
          Math.abs(nextGridPoint.z),
        ) <= gridRadius && !occupied.has(nodeKey(nextGridPoint))
      );
    });
    if (
      current.direction &&
      available.includes(current.direction) &&
      random() < 0.28
    ) {
      return current.direction;
    }
    return available[Math.floor(random() * available.length)];
  }

  function beginSegment(current: GrowingPipe, direction: Vector3) {
    const { direction: previous, lastCylinder, node, color } = current;
    const turns =
      previous && previous !== direction && lastCylinder !== undefined;
    if (turns) {
      anchor.copy(node).sub(previous);
      cylinder(
        lastCylinder,
        anchor,
        previous,
        current.startTrim,
        spacing - bend,
        color,
      );
      normal.crossVectors(previous, direction);
      matrix.makeBasis(previous, direction, normal);
      matrix.setPosition(anchor.copy(node).multiplyScalar(spacing));
      setInstance(elbows, elbows.count++, color);
    }
    if (lastCylinder === undefined)
      cap(caps.count++, node, direction, 0, color);
    if (previous) caps.count--;
    current.startTrim = turns ? bend : 0;
    currentDirection = direction;
    currentCylinder = cylinders.count++;
    currentCap = caps.count++;
    progress = 0;
  }

  reset();
  colorIndex = Math.floor(random() * palette.length);
  return {
    interval: 16,
    step() {
      if (pause > 0) {
        if (--pause === 0) reset();
        return;
      }
      if (!currentDirection) {
        if (cylinders.count >= segmentLimit) {
          pause = 28;
          return;
        }
        pipe ??= startPipe();
        if (!pipe) {
          pause = 28;
          return;
        }
        const direction = chooseDirection(pipe);
        if (!direction) {
          pipe = undefined;
          return;
        }
        beginSegment(pipe, direction);
      }
      if (!currentDirection || !pipe) return;
      const { node, startTrim, color } = pipe;
      const distance =
        startTrim + (spacing - startTrim) * (++progress / stepsPerSegment);
      cylinder(
        currentCylinder,
        node,
        currentDirection,
        startTrim,
        distance,
        color,
      );
      cap(currentCap, node, currentDirection, distance, color);
      if (progress === stepsPerSegment) {
        node.add(currentDirection);
        occupied.add(nodeKey(node));
        pipe.lastCylinder = currentCylinder;
        pipe.direction = currentDirection;
        currentDirection = undefined;
      }
    },
    paint,
    dispose() {
      for (const mesh of batches) {
        mesh.geometry.dispose();
        mesh.dispose();
      }
      material.dispose();
      surface.dispose();
    },
  };
}

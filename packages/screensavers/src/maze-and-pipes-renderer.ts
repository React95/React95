import { Color, Scene, WebGLRenderer } from 'three';
import type { Camera, OrthographicCamera, PerspectiveCamera } from 'three';

export interface MazeAndPipesEffect {
  interval: number;
  step(): void;
  paint(): void;
  dispose(): void;
}

export function saverRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 0x100000000;
  };
}

export function createSaverSurface(context: CanvasRenderingContext2D) {
  const canvas = context.canvas.ownerDocument.createElement('canvas');
  const scene = new Scene();
  scene.background = new Color(0x000000);
  let renderer: WebGLRenderer | undefined;
  let disposed = false;
  try {
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false });
    if (gl) renderer = new WebGLRenderer({ canvas, context: gl });
  } catch {
    // The host can keep the screensaver active when WebGL is unavailable.
  }

  return {
    scene,
    available: Boolean(renderer),
    paint(
      camera: Camera,
      resize: (aspect: number) => void,
      afterRender?: (context: CanvasRenderingContext2D) => void,
    ) {
      if (disposed) return;
      const { width, height } = context.canvas;
      if (!width || !height) return;
      context.save();
      try {
        context.setTransform(1, 0, 0, 1, 0, 0);
        context.globalAlpha = 1;
        context.globalCompositeOperation = 'source-over';
        if (!renderer) {
          context.fillStyle = '#000';
          context.fillRect(0, 0, width, height);
          return;
        }
        if (canvas.width !== width || canvas.height !== height) {
          renderer.setSize(width, height, false);
          resize(width / height);
        }
        renderer.render(scene, camera);
        context.drawImage(canvas, 0, 0);
        afterRender?.(context);
      } finally {
        context.restore();
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      renderer?.forceContextLoss();
      renderer?.dispose();
      scene.clear();
    },
  };
}

export function resizeMazeCamera(camera: PerspectiveCamera, aspect: number) {
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
}

export function resizePipesCamera(camera: OrthographicCamera, aspect: number) {
  camera.left = -15 * Math.max(1, aspect);
  camera.right = -camera.left;
  camera.top = 15 * Math.max(1, 1 / aspect);
  camera.bottom = -camera.top;
  camera.updateProjectionMatrix();
}

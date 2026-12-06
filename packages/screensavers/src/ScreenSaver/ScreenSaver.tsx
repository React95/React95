import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';

import type { ScreenSaverAssets } from '../classic-media';
import { createEffect } from '../effects';
import { loadScreenSaverMedia } from '../media';
import { requiresScreensaverMedia } from '../presets';
import type { ScreensaverId } from '../presets';
import { createSciencePreview } from '../science-backdrop';
import { createWebGPU } from '../webgpu';

export interface ScreenSaverProps {
  preset: ScreensaverId;
  text?: string;
  assets?: ScreenSaverAssets;
  onError?: (error: unknown) => void;
  renderer?: 'auto' | 'canvas';
  className?: string;
  style?: CSSProperties;
  label?: string;
}

const canvasStyle: CSSProperties = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
};

export function ScreenSaver({
  preset,
  text,
  assets,
  onError,
  renderer = 'auto',
  className,
  style,
  label,
}: ScreenSaverProps) {
  const stage = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLCanvasElement>(null);
  const output = useRef<HTMLCanvasElement>(null);
  const reportError = useRef(onError);
  reportError.current = onError;
  useEffect(() => {
    const surface = stage.current;
    const canvas = source.current;
    const gpuCanvas = output.current;
    const context = canvas?.getContext('2d', { alpha: false });
    if (!surface || !canvas || !gpuCanvas || !context) return;
    let effect: ReturnType<typeof createEffect> | undefined;
    let activeAssets = assets;
    const needsMedia = !assets && requiresScreensaverMedia(preset);
    let presenter: Awaited<ReturnType<typeof createWebGPU>>;
    const lifetime = new AbortController();
    let frame = 0;
    let nextStep = 0;
    const seed = Math.floor(performance.timeOrigin + performance.now());
    const fallback = () => {
      presenter?.close();
      presenter = undefined;
      gpuCanvas.hidden = true;
      surface.dataset.renderer = 'canvas';
    };
    const paint = () => {
      effect?.paint();
      if (presenter) {
        try {
          presenter.draw(canvas);
          gpuCanvas.hidden = false;
          surface.dataset.renderer = 'webgpu';
        } catch {
          fallback();
        }
      }
    };
    const resize = () => {
      if (needsMedia && !activeAssets) return;
      const { width, height } = surface.getBoundingClientRect();
      if (!width || !height) {
        effect?.dispose?.();
        effect = undefined;
        return;
      }
      const scale = Math.min(
        window.devicePixelRatio || 1,
        2,
        1920 / width,
        1080 / height,
      );
      const pixelWidth = Math.max(1, Math.round(width * scale));
      const pixelHeight = Math.max(1, Math.round(height * scale));
      if (
        effect &&
        canvas.width === pixelWidth &&
        canvas.height === pixelHeight
      )
        return;
      effect?.dispose?.();
      effect = undefined;
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      try {
        effect = createEffect(
          preset,
          context,
          text ?? (preset === 'marquee' ? 'Windows NT 5.0' : ''),
          seed,
          activeAssets,
        );
        nextStep = performance.now() + effect.interval;
        paint();
      } catch (error) {
        effect?.dispose?.();
        effect = undefined;
        reportError.current?.(error);
      }
    };
    const tick = (time: number) => {
      if (effect && time >= nextStep) {
        const due = Math.floor((time - nextStep) / effect.interval) + 1;
        // A foreground browser can run several short timer steps in one frame.
        // Skip missed steps after a suspended or hidden tab resumes.
        for (let step = 0; step < Math.min(due, 5); step++) effect.step();
        nextStep += due * effect.interval;
        paint();
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    fallback();
    if (needsMedia) {
      void loadScreenSaverMedia(preset).then(
        media => {
          if (lifetime.signal.aborted) return;
          activeAssets = media;
          resize();
        },
        error => {
          if (!lifetime.signal.aborted) reportError.current?.(error);
        },
      );
    } else {
      try {
        if (preset === 'science' && !activeAssets?.desktop) {
          activeAssets = createSciencePreview();
        }
        resize();
      } catch (error) {
        reportError.current?.(error);
      }
    }
    if (preset !== 'blank') frame = requestAnimationFrame(tick);
    if (renderer === 'auto' && preset !== 'blank') {
      const { signal } = lifetime;
      const onGpuError = () => {
        if (!signal.aborted) fallback();
      };
      void createWebGPU(gpuCanvas, signal, onGpuError)
        .then(next => {
          if (signal.aborted) {
            next?.close();
            return;
          }
          presenter = next;
        })
        .catch(onGpuError);
    }
    return () => {
      lifetime.abort();
      observer.disconnect();
      cancelAnimationFrame(frame);
      effect?.dispose?.();
      fallback();
    };
  }, [preset, renderer, text, assets]);

  return (
    <div
      ref={stage}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={className}
      data-screensaver={preset}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#000',
        ...style,
      }}
    >
      <canvas ref={source} aria-hidden="true" style={canvasStyle} />
      <canvas ref={output} aria-hidden="true" style={canvasStyle} hidden />
    </div>
  );
}

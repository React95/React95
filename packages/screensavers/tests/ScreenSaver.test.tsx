import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ScreenSaver } from '../src';

describe('ScreenSaver', () => {
  const fillRect = vi.fn();

  beforeEach(() => {
    fillRect.mockClear();
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(
      new DOMRect(0, 0, 320, 240),
    );
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      function (this: HTMLCanvasElement) {
        return {
          canvas: this,
          fillRect,
        } as unknown as CanvasRenderingContext2D;
      },
    );
  });

  afterEach(() => vi.restoreAllMocks());

  it('paints the blank preset and exposes its accessible label', () => {
    render(
      <ScreenSaver preset="blank" label="Screen saver" renderer="canvas" />,
    );

    expect(screen.getByRole('img', { name: 'Screen saver' })).toBeTruthy();
    expect(fillRect).toHaveBeenCalledWith(
      0,
      0,
      320 * window.devicePixelRatio,
      240 * window.devicePixelRatio,
    );
  });

  it('reports an unavailable WebGL context', () => {
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
      function (this: HTMLCanvasElement, type: string) {
        return type === '2d'
          ? ({ canvas: this, fillRect } as unknown as CanvasRenderingContext2D)
          : null;
      },
    );
    const onError = vi.fn();
    render(
      <ScreenSaver preset="text-3d" renderer="canvas" onError={onError} />,
    );

    expect(onError).toHaveBeenCalledWith(
      expect.objectContaining({
        message: 'WebGL 2 is unavailable',
      }),
    );
  });
});

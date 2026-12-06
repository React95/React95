import type { ScreenSaverAssets } from './classic-media';

export function createSciencePreview(): ScreenSaverAssets {
  const desktop = document.createElement('canvas');
  desktop.width = 640;
  desktop.height = 360;
  const context = desktop.getContext('2d');
  if (!context) throw new Error('Canvas 2D is unavailable');

  context.fillStyle = '#008080';
  context.fillRect(0, 0, desktop.width, desktop.height);
  context.strokeStyle = '#80c0c0';
  context.beginPath();
  for (let x = 20; x < desktop.width; x += 20) {
    context.moveTo(x, 0);
    context.lineTo(x, desktop.height);
  }
  for (let y = 20; y < desktop.height; y += 20) {
    context.moveTo(0, y);
    context.lineTo(desktop.width, y);
  }
  context.stroke();
  const swatches = ['#fcdf3b', '#c94243', '#363472', '#f7e9bc'];
  swatches.forEach((color, index) => {
    context.fillStyle = color;
    context.fillRect(80 + index * 120, 120, 100, 120);
  });
  return { images: {}, desktop };
}

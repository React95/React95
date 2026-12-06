export const screensaverPresets = [
  { id: 'blank', name: 'Blank' },
  { id: 'beziers', name: 'Beziers' },
  { id: 'marquee', name: 'Marquee' },
  { id: 'mystify', name: 'Mystify' },
  { id: 'starfield', name: 'Starfield' },
  { id: 'pipes-3d', name: '3D Pipes' },
  { id: 'maze-3d', name: '3D Maze', media: true },
  { id: 'flying-windows', name: 'Flying Windows', media: true },
  { id: 'text-3d', name: '3D Text' },
  { id: 'flying-objects-3d', name: '3D Flying Objects' },
  { id: 'flower-box-3d', name: '3D Flower Box' },
  { id: 'dangerous-creatures', name: 'Dangerous Creatures', media: true },
  { id: 'inside-your-computer', name: 'Inside Your Computer', media: true },
  { id: 'leonardo-da-vinci', name: 'Leonardo da Vinci', media: true },
  { id: 'science', name: 'Science' },
  { id: 'nature', name: 'Nature', media: true },
] as const;

export type ScreensaverId = (typeof screensaverPresets)[number]['id'];

export function requiresScreensaverMedia(preset: ScreensaverId) {
  return screensaverPresets.some(
    entry => entry.id === preset && 'media' in entry,
  );
}

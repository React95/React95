import type { ScreenSaverAssets } from './classic-media';
import type { ScreensaverId } from './presets';

export type ScreenSaverMedia = {
  images: Record<string, string>;
  animations?: ScreenSaverAssets['animations'];
};

const presets = import.meta.glob<ScreenSaverMedia>('./media/*/index.ts', {
  import: 'default',
});

export async function loadScreenSaverMedia(
  preset: ScreensaverId,
): Promise<ScreenSaverAssets> {
  const { images, animations } = await presets[`./media/${preset}/index.ts`]();
  const files = await Promise.all(
    Object.entries(images).map(async ([file, src]) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return [file.slice(2, -4), image] as const;
    }),
  );
  return { images: Object.fromEntries(files), animations };
}

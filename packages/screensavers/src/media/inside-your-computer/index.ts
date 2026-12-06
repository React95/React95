import type { ScreenSaverMedia } from '../../media';

import manifest from './manifest.json';

const media: ScreenSaverMedia = {
  images: import.meta.glob<string>('./*.png', {
    eager: true,
    import: 'default',
  }),
  animations: manifest.animations as unknown as ScreenSaverMedia['animations'],
};

export default media;

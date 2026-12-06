import type { ScreenSaverMedia } from '../../media';

const media: ScreenSaverMedia = {
  images: import.meta.glob<string>('./*.png', {
    eager: true,
    import: 'default',
  }),
};

export default media;

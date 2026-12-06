export type SpriteAnimation = {
  image: string;
  width: number;
  height: number;
  frames: number;
  motions: {
    delay: number;
    frames: [dx: number, dy: number, sprite: number, sound: number][];
  }[];
};

export type ScreenSaverAssets = {
  images: Readonly<Record<string, CanvasImageSource>>;
  animations?: Readonly<Record<string, SpriteAnimation>>;
  desktop?: HTMLCanvasElement;
};

type Theme = 'dangerous-creatures' | 'inside-your-computer' | 'nature';

function randomSource(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 214013) + 2531011) >>> 0;
    return state >>> 16;
  };
}

const classicColors = [
  '#000000',
  '#800000',
  '#008000',
  '#808000',
  '#000080',
  '#800080',
  '#008080',
  '#c0c0c0',
  '#c0dcc0',
  '#a6caf0',
  '#808080',
  '#ff0000',
  '#00ff00',
  '#ffff00',
  '#0000ff',
  '#ff00ff',
];

export function createFlyingWindows(
  context: CanvasRenderingContext2D,
  seed: number,
  assets: ScreenSaverAssets,
) {
  const { width, height } = context.canvas;
  const flag = assets.images['windows-flag'];
  const tinted = classicColors.map(color => {
    const image = context.canvas.ownerDocument.createElement('canvas');
    image.width = 132;
    image.height = 96;
    const ctx = image.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D is unavailable');
    ctx.drawImage(flag, 0, 0, image.width, image.height);
    ctx.globalCompositeOperation = 'source-in';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, image.width, image.height);
    return image;
  });
  const near = 2560;
  const centerX = width >> 1;
  const centerY = height >> 1;
  const random = randomSource(seed);
  const spawn = () => ({
    x: (random() % width) - centerX,
    y: (random() % width) - centerY,
    depth: near,
    color: 1 + (random() % 14),
  });
  const flags = Array.from({ length: 25 }, spawn);
  let speed = 0;
  const projected = ({ x, y, depth }: (typeof flags)[number]) => ({
    x: centerX + Math.trunc((x * near) / depth),
    y: centerY + Math.trunc((y * near) / depth),
  });
  return {
    interval: 50,
    step() {
      speed = Math.min(200, speed + 1);
      flags.forEach((flag, index) => {
        flag.depth -= speed;
        if (flag.depth > 0) {
          const point = projected(flag);
          if (
            point.x >= 0 &&
            point.x <= width &&
            point.y >= 0 &&
            point.y <= height
          )
            return;
        }
        flags[index] = spawn();
      });
    },
    paint() {
      context.fillStyle = '#000000';
      context.fillRect(0, 0, width, height);
      context.imageSmoothingEnabled = false;
      flags.forEach(flag => {
        const { x, y } = projected(flag);
        const fontHeight = Math.max(
          2,
          2 * Math.floor((Math.floor((near - flag.depth) / 20) + 1) / 2),
        );
        const flagHeight = Math.ceil(fontHeight * 0.73);
        const flagWidth = Math.ceil(flagHeight * (132 / 96));
        context.drawImage(
          tinted[flag.color],
          x - (flagWidth >> 1),
          y - flagHeight,
          flagWidth,
          flagHeight,
        );
      });
    },
  };
}

const themes = {
  'dangerous-creatures': {
    moving: [8202, 8203, 8204, 8205, 8206, 8207, 8208],
    count: 4,
    background: 0,
  },
  'inside-your-computer': {
    moving: [8202, 8203, 8204, 8205, 8206, 8207, 8208],
    count: 4,
    background: 8200,
  },
  nature: { moving: [8200, 8203, 8204, 8205], count: 4, background: 0 },
};

type Actor = {
  animation: SpriteAnimation;
  motion: SpriteAnimation['motions'][number];
  frame: number;
  wait: number;
  x: number;
  y: number;
};

export function createPlusTheme(
  context: CanvasRenderingContext2D,
  theme: Theme,
  seed: number,
  assets: ScreenSaverAssets,
) {
  const { width, height } = context.canvas;
  const profile = themes[theme];
  const random = randomSource(seed);
  const fraction = () => random() / 65536;
  const { animations } = assets;
  if (!animations) throw new Error('Sprite animation data is required');
  const scale = Math.min(1, width / 640, height / 480);
  const xExtent = width / scale,
    yExtent = height / scale;
  const background = context.canvas.ownerDocument.createElement('canvas');
  background.width = width;
  background.height = height;
  const staticCanvas = background.getContext('2d');
  if (!staticCanvas) throw new Error('Canvas 2D is unavailable');
  staticCanvas.fillStyle = '#000';
  staticCanvas.fillRect(0, 0, width, height);
  staticCanvas.scale(scale, scale);
  staticCanvas.imageSmoothingEnabled = false;
  if (profile.background) {
    const tile = animations[profile.background];
    for (let y = 0; y < yExtent; y += tile.height) {
      for (let x = 0; x < xExtent; x += tile.width)
        staticCanvas.drawImage(assets.images[tile.image], x, y);
    }
  }
  if (theme === 'nature') {
    const leaves = [animations[8201], animations[8202]];
    for (let i = 0; i < (xExtent * yExtent) / 3400; i++) {
      const leaf = leaves[fraction() < 0.18 ? 0 : 1];
      staticCanvas.drawImage(
        assets.images[leaf.image],
        fraction() * (xExtent + leaf.width) - leaf.width,
        fraction() * (yExtent + leaf.height) - leaf.height,
      );
    }
  }

  const spawn = (index: number, first: boolean): Actor => {
    const animation =
      animations[profile.moving[random() % profile.moving.length]];
    const motion = animation.motions[random() % animation.motions.length];
    const leftToRight =
      motion.frames.reduce((distance, [dx]) => distance + dx, 0) >= 0;
    return {
      animation,
      motion,
      frame: 0,
      wait: first
        ? 90 * index +
          fraction() * (theme === 'inside-your-computer' ? 1350 : 350)
        : motion.delay,
      x:
        theme === 'nature' && first
          ? fraction() * xExtent
          : leftToRight
          ? -animation.width
          : xExtent,
      y: fraction() * Math.max(1, yExtent - animation.height),
    };
  };
  const actors = Array.from({ length: profile.count }, (_, index) =>
    spawn(index, true),
  );

  return {
    interval: 20,
    step() {
      actors.forEach((actor, index) => {
        actor.wait -= 20;
        if (actor.wait > 0) return;
        const { motion, animation } = actor;
        const [dx, dy] = motion.frames[actor.frame];
        actor.x += dx;
        actor.y += dy;
        actor.frame = (actor.frame + 1) % motion.frames.length;
        actor.wait += motion.delay;
        if (
          actor.x > xExtent + 1 ||
          actor.x < -animation.width - 1 ||
          actor.y < -animation.height ||
          actor.y > yExtent
        ) {
          actors[index] = spawn(index, false);
        }
      });
    },
    paint() {
      context.drawImage(background, 0, 0);
      context.imageSmoothingEnabled = false;
      actors.forEach(({ animation, motion, frame, x, y }) => {
        const { image, width, height, frames } = animation;
        const cel = motion.frames[frame][2];
        if (cel >= frames) return;
        context.drawImage(
          assets.images[image],
          cel * width,
          0,
          width,
          height,
          Math.round(x * scale),
          Math.round(y * scale),
          Math.round(width * scale),
          Math.round(height * scale),
        );
      });
    },
  };
}

export function createLeonardo(
  context: CanvasRenderingContext2D,
  assets: ScreenSaverAssets,
) {
  const { width, height } = context.canvas;
  const scale = Math.min(1, width / 640, height / 480);
  const right = Math.floor(width / scale);
  const bottom = Math.floor(height / scale);
  const { animations: sprites } = assets;
  if (!sprites) throw new Error('Sprite animation data is required');
  const [background, tankPage, wings, tankSequence, detail, tank, machine] = [
    8201, 8202, 8203, 8204, 8205, 8206, 8207,
  ].map(id => sprites[id]);
  const interval = 55;
  const travel = (distance: number, speed: number) =>
    Math.ceil(distance / speed);
  const tankX = 34;
  const tankY = Math.floor(bottom / 2) - 153;
  const tankArrival = travel(tankSequence.width + tankX, 2);
  const tankMorph = tankArrival + 40;
  const tankLaunch = tankMorph + 175;
  const tankMotion = tank.motions[1].frames;
  const tankOffset = 79;
  const tankOffscreen = tankLaunch + travel(right - tankX - tankOffset, 2);
  const pageLeaves = tankOffscreen + 40;
  const machineX = right - 395;
  const machineY = 119;
  const machineArrival = travel(machine.height + machineY, 3);
  const machineLeaves = machineArrival + 365;
  const wingsX = right - 418;
  const wingsY = bottom - 272;
  const wingsArrival = travel(bottom - wingsY, 2);
  const wingsLeaves = wingsArrival + 320;
  const between = 24;
  const tankLength = pageLeaves + travel(bottom - tankY, 3) + between;
  const machineLength =
    machineLeaves + travel(machine.width + machineX, 3) + between;
  const wingsLength = wingsLeaves + travel(right - wingsX, 2) + between;
  let tick = 0;

  function draw(sprite: SpriteAnimation, x: number, y: number, cel = 0) {
    const { width, height, image } = sprite;
    context.drawImage(
      assets.images[image],
      cel * width,
      0,
      width,
      height,
      Math.round(x * scale),
      Math.round(y * scale),
      Math.round(width * scale),
      Math.round(height * scale),
    );
  }

  function paintTank(time: number) {
    if (time < tankArrival) {
      draw(tankSequence, 2 * time - tankSequence.width, tankY);
    } else if (time < tankLaunch) {
      const cel = Math.max(0, Math.min(6, Math.floor((time - tankMorph) / 4)));
      draw(tankSequence, tankX, tankY, cel);
    } else {
      const movement = time - tankLaunch;
      const leaving = Math.max(0, time - pageLeaves);
      draw(movement < 95 ? tankPage : background, tankX, tankY + leaving * 3);
      if (time < tankOffscreen) {
        const wobble = tankMotion
          .slice(0, movement % tankMotion.length)
          .reduce((offset, [, dy]) => offset + dy, 0);
        draw(tank, tankX + tankOffset + movement * 2, tankY + 47 + wobble);
      }
    }
  }

  function paintMachine(time: number) {
    if (time < machineArrival) {
      draw(machine, machineX, time * 3 - machine.height);
    } else {
      const leaving = Math.max(0, time - machineLeaves);
      draw(machine, machineX - 3 * leaving, machineY);
    }
  }

  function paintWings(time: number) {
    if (time < wingsArrival) {
      draw(wings, wingsX, bottom - time * 2);
    } else if (time < wingsLeaves) {
      const motion = wings.motions[2];
      const animationTime = time - wingsArrival;
      const wingFrame = Math.floor((animationTime * interval) / motion.delay);
      const flap = animationTime > 50 && animationTime < 134;
      const cel = flap ? motion.frames[wingFrame % motion.frames.length][2] : 0;
      draw(wings, wingsX, wingsY, cel);
      if (animationTime >= 188 && animationTime < 216) {
        draw(
          detail,
          wingsX - detail.width,
          wingsY + 20,
          Math.floor((animationTime - 188) / 4),
        );
      }
    } else {
      draw(wings, wingsX + (time - wingsLeaves) * 2, wingsY);
    }
  }

  return {
    interval,
    step() {
      tick = (tick + 1) % (tankLength + machineLength + wingsLength);
    },
    paint() {
      context.fillStyle = '#000000';
      context.fillRect(0, 0, width, height);
      context.imageSmoothingEnabled = false;
      if (tick < tankLength) paintTank(tick);
      else if (tick < tankLength + machineLength)
        paintMachine(tick - tankLength);
      else paintWings(tick - tankLength - machineLength);
    },
  };
}

export function createScience(
  context: CanvasRenderingContext2D,
  assets: ScreenSaverAssets,
) {
  const { width, height } = context.canvas;
  if (!assets.desktop)
    throw new Error('Science requires an image of the desktop');
  context.drawImage(assets.desktop, 0, 0, width, height);
  const base = context.getImageData(0, 0, width, height);
  const radius = Math.max(1, Math.min(90, (Math.min(width, height) >> 1) - 1));
  const size = radius * 2;
  const patch = context.createImageData(size, size);
  const mapping = new Int32Array(size * size);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const dx = (col - radius) / radius,
        dy = (row - radius) / radius;
      const distance = dx * dx + dy * dy;
      const index = row * size + col;
      if (distance >= 1) {
        mapping[index] = row * width + col;
      } else {
        const factor = 1 - 0.57 * Math.sqrt(1 - distance);
        const sourceX = radius + Math.trunc(factor * (col - radius));
        const sourceY = radius + Math.trunc(factor * (row - radius));
        mapping[index] = sourceY * width + sourceX;
      }
    }
  }
  const desktop = new Uint32Array(base.data.buffer);
  const pixels = new Uint32Array(patch.data.buffer);
  let x = Math.max(0, Math.floor(width / 3 - radius));
  let y = Math.max(0, Math.floor(height / 3 - radius));
  let vx = 3,
    vy = 2;
  return {
    interval: 30,
    step() {
      if (x + vx < 0 || x + vx + size > width) vx = -vx;
      if (y + vy < 0 || y + vy + size > height) vy = -vy;
      x = Math.max(0, Math.min(width - size, x + vx));
      y = Math.max(0, Math.min(height - size, y + vy));
    },
    paint() {
      const offset = y * width + x;
      for (let index = 0; index < mapping.length; index++)
        pixels[index] = desktop[offset + mapping[index]];
      context.putImageData(base, 0, 0);
      context.putImageData(patch, x, y);
    },
  };
}

# React95 Screen Savers

Browser implementations of sixteen classic Windows screen saver effects. The canvas fits its container. The 3D scenes use WebGL 2, and the component can present the resulting frames with WebGPU.

```sh
npm install @dekimdev/screensavers
```

```tsx
import { ScreenSaver } from '@dekimdev/screensavers';

<ScreenSaver preset="marquee" text="React95" label="Screen saver" />;
```

Give the container a width and height. Mount the component when the saver starts and unmount it when it ends. The application controls idle detection, keyboard and pointer input, and session security.

The `screensaverPresets` export provides the IDs and labels. Import it from `@dekimdev/screensavers/presets` to build a picker before loading the renderer. Pass `renderer="canvas"` to select Canvas 2D directly.

All sixteen presets work with the installed package alone. Image-based presets load their bundled media on demand. The optional `assets` prop overrides the bundled images and sprite tracks. Science uses a built-in backdrop by default and accepts a canvas showing your workspace as `assets.desktop`. Handle unavailable browser graphics contexts using the `onError` callback.

<details>
<summary>30-second previews of all 16 screen savers</summary>

| Screen saver                                                                        | Screen saver                                                                     |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **Blank**<br>![Blank](./gif/blank.gif)                                              | **Beziers**<br>![Beziers](./gif/beziers.gif)                                     |
| **Marquee**<br>![Marquee](./gif/marquee.gif)                                        | **Mystify**<br>![Mystify](./gif/mystify.gif)                                     |
| **Starfield**<br>![Starfield](./gif/starfield.gif)                                  | **3D Pipes**<br>![3D Pipes](./gif/pipes-3d.gif)                                  |
| **3D Maze**<br>![3D Maze](./gif/maze-3d.gif)                                        | **Flying Windows**<br>![Flying Windows](./gif/flying-windows.gif)                |
| **3D Text**<br>![3D Text](./gif/text-3d.gif)                                        | **3D Flying Objects**<br>![3D Flying Objects](./gif/flying-objects-3d.gif)       |
| **3D Flower Box**<br>![3D Flower Box](./gif/flower-box-3d.gif)                      | **Dangerous Creatures**<br>![Dangerous Creatures](./gif/dangerous-creatures.gif) |
| **Inside Your Computer**<br>![Inside Your Computer](./gif/inside-your-computer.gif) | **Leonardo da Vinci**<br>![Leonardo da Vinci](./gif/leonardo-da-vinci.gif)       |
| **Science**<br>![Science](./gif/science.gif)                                        | **Nature**<br>![Nature](./gif/nature.gif)                                        |

</details>

## Local development

Run `yarn workspace @react95/screensavers build` from the repository root to generate the ESM, CommonJS, and TypeScript outputs in `dist`. Run `yarn workspace @react95/screensavers test` for component tests or `yarn dev` to open the stories in Storybook.

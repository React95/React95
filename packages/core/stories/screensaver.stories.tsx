import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  Controls,
  Description,
  Primary,
  Title,
} from '@storybook/addon-docs/blocks';
import { useState } from 'react';

import icon from '../../screensavers/png/icon.png';
import { ScreenSaver, screensaverPresets } from '../../screensavers/src';
import type { ScreenSaverProps } from '../../screensavers/src';
import { Frame } from '../components/Frame/Frame';
import { TitleBar } from '../components/TitleBar/TitleBar';

const Preview = ({ onError, ...props }: ScreenSaverProps) => {
  const { preset } = props;
  const [error, setError] = useState(false);
  const title = screensaverPresets.find(item => item.id === preset)?.name;

  return (
    <Frame
      bgColor="$material"
      boxShadow="$out"
      padding="$2"
      w="min(646px, 100%)"
    >
      <TitleBar
        title={title ?? 'Screen Saver'}
        icon={<img src={icon} width={16} height={16} alt="" />}
      />
      {error ? (
        <p role="status">The screen saver could not start.</p>
      ) : (
        <Frame boxShadow="$in" padding="$2" style={{ aspectRatio: '16 / 9' }}>
          <ScreenSaver
            {...props}
            onError={reason => {
              setError(true);
              onError?.(reason);
            }}
          />
        </Frame>
      )}
    </Frame>
  );
};

const meta = {
  title: 'Screen Saver',
  component: ScreenSaver,
  tags: ['autodocs'],
  args: { label: 'Screen saver', renderer: 'canvas' },
  argTypes: {
    preset: {
      control: {
        type: 'select',
        labels: Object.fromEntries(
          screensaverPresets.map(({ id, name }) => [id, name]),
        ),
      },
      options: screensaverPresets.map(({ id }) => id),
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Choose a preset in the table to change the preview. The preview uses the same bundled media as the published package.',
      },
      page: () => (
        <>
          <Title />
          <Description />
          <Primary />
          <Controls />
        </>
      ),
    },
  },
  render: args => <Preview key={`${args.preset}:${args.renderer}`} {...args} />,
} satisfies Meta<typeof ScreenSaver>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Starfield: Story = {
  args: { preset: 'starfield' },
};

export const Marquee: Story = {
  args: { preset: 'marquee', text: 'React95' },
};

export const Blank: Story = {
  args: { preset: 'blank' },
};

export const Beziers: Story = {
  args: { preset: 'beziers' },
};

export const Mystify: Story = {
  args: { preset: 'mystify' },
};

export const Pipes3D: Story = {
  name: '3D Pipes',
  args: { preset: 'pipes-3d' },
};

export const Maze3D: Story = {
  name: '3D Maze',
  args: { preset: 'maze-3d' },
};

export const FlyingWindows: Story = {
  args: { preset: 'flying-windows' },
};

export const Text3D: Story = {
  name: '3D Text',
  args: { preset: 'text-3d', text: 'React95' },
};

export const FlyingObjects3D: Story = {
  name: '3D Flying Objects',
  args: { preset: 'flying-objects-3d' },
};

export const FlowerBox3D: Story = {
  name: '3D Flower Box',
  args: { preset: 'flower-box-3d' },
};

export const DangerousCreatures: Story = {
  args: { preset: 'dangerous-creatures' },
};

export const InsideYourComputer: Story = {
  args: { preset: 'inside-your-computer' },
};

export const LeonardoDaVinci: Story = {
  name: 'Leonardo da Vinci',
  args: { preset: 'leonardo-da-vinci' },
};

export const Science: Story = {
  args: { preset: 'science' },
};

export const Nature: Story = {
  args: { preset: 'nature' },
};

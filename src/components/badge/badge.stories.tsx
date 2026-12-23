import preview from '../../../.storybook/preview';
import { expect } from 'storybook/test';
import { Badge } from './badge';

const tones = ['neutral', 'accent', 'success', 'warning', 'danger'] as const;

const meta = preview.meta({
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Beta' },
  argTypes: {
    tone: { control: 'inline-radio', options: tones },
  },
});

export const Neutral = meta.story({
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Beta')).toBeVisible();
  },
});

export const Tones = meta.story({
  render: (args) => (
    <div className="flex gap-2">
      {tones.map((tone) => (
        <Badge key={tone} {...args} tone={tone}>
          {tone}
        </Badge>
      ))}
    </div>
  ),
});

export const Outline = meta.story({
  render: (args) => (
    <div className="flex gap-2">
      {tones.map((tone) => (
        <Badge key={tone} {...args} tone={tone} outline>
          {tone}
        </Badge>
      ))}
    </div>
  ),
});

export const WithDot = meta.story({
  args: { tone: 'success', dot: true, children: 'Online' },
  play: async ({ canvas, canvasElement }) => {
    // The dot is decorative and must not change the accessible text.
    await expect(canvas.getByText('Online')).toBeVisible();
    await expect(canvasElement.querySelector('[aria-hidden]')).not.toBeNull();
  },
});

export const DarkTheme = meta.story({
  globals: { theme: 'dark' },
  render: (args) => (
    <div className="flex gap-2">
      {tones.map((tone) => (
        <Badge key={tone} {...args} tone={tone} dot>
          {tone}
        </Badge>
      ))}
    </div>
  ),
});

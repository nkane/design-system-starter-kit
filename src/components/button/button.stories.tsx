import preview from '../../../.storybook/preview';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { expect, fn } from 'storybook/test';
import { Button } from './button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { children: 'Save changes', onClick: fn() },
  argTypes: {
    variant: { control: 'inline-radio', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    leadingIcon: { control: false },
    trailingIcon: { control: false },
  },
});

export const Primary = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Save changes' });
    await expect(button).toHaveAttribute('type', 'button');
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const Secondary = meta.story({ args: { variant: 'secondary', children: 'Cancel' } });

export const Ghost = meta.story({ args: { variant: 'ghost', children: 'Skip for now' } });

export const Danger = meta.story({
  args: { variant: 'danger', children: 'Delete project', leadingIcon: <Trash2 className="size-4" /> },
});

export const Sizes = meta.story({
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="md">Medium</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
});

export const WithIcons = meta.story({
  args: {
    children: 'Continue',
    leadingIcon: <Plus className="size-4" />,
    trailingIcon: <ArrowRight className="size-4" />,
  },
  play: async ({ canvas }) => {
    // Icons are decorative: the accessible name is just the label.
    await expect(canvas.getByRole('button', { name: 'Continue' })).toBeVisible();
  },
});

export const Loading = meta.story({
  args: { loading: true, children: 'Saving' },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button', { name: 'Saving' });
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const Disabled = meta.story({
  args: { disabled: true },
  play: async ({ canvas, userEvent, args }) => {
    const button = canvas.getByRole('button');
    await expect(button).toBeDisabled();
    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
});

export const KeyboardFocus = meta.story({
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.tab();
    const button = canvas.getByRole('button');
    await expect(button).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
});

export const SubmitsForm = meta.story({
  args: { type: 'submit', children: 'Submit' },
  render: (args) => {
    const onSubmit = args.onClick;
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(e as never);
        }}
      >
        <Button {...args} onClick={undefined} />
      </form>
    );
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
});

export const DarkTheme = meta.story({
  globals: { theme: 'dark' },
  render: (args) => (
    <div className="flex gap-3">
      <Button {...args} variant="primary">Primary</Button>
      <Button {...args} variant="secondary">Secondary</Button>
      <Button {...args} variant="ghost">Ghost</Button>
      <Button {...args} variant="danger">Danger</Button>
    </div>
  ),
});

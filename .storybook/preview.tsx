import { definePreview } from '@storybook/react-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import '@fontsource-variable/inter';
import '../src/index.css';

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    theme: {
      description: 'Color theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [
    function ThemeDecorator(Story, { globals }) {
      const theme = globals.theme === 'dark' ? 'dark' : 'light';
      document.documentElement.dataset.theme = theme;
      return (
        <div data-theme={theme} className="bg-surface p-6 text-fg">
          <Story />
        </div>
      );
    },
  ],
  parameters: {
    // Accessibility violations fail the story's test, not just warn.
    a11y: { test: 'error' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
});

import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import type { Preview } from '@storybook/react';
import React from 'react';

const preview: Preview = {
    parameters: {
        actions: { argTypesRegex: '^on[A-Z].*' },
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    decorators: [
        Story => (
            <Theme
                accentColor="ruby"
                panelBackground="solid"
                radius="large"
            >
                <Story />
            </Theme>
        ),
    ],
};

export default preview;

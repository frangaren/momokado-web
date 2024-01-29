import '@momokado/index.css';
import { Theme } from '@radix-ui/themes';
import '@radix-ui/themes/styles.css';
import type { Preview } from '@storybook/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';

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
                <BrowserRouter>
                    <Story />
                </BrowserRouter>
            </Theme>
        ),
    ],
};

export default preview;

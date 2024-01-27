import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Box } from '@radix-ui/themes';
import { Meta, StoryObj } from '@storybook/react';
import React from 'react';

const meta = {
    title: 'Common/App Container',
    component: AppContainer,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof AppContainer>;

export default meta;
type Story = StoryObj<typeof meta>;

function DecorativeBox(): React.ReactNode {
    return (
        <Box
            width="100%"
            height="9"
            style={{
                backgroundColor: 'var(--accent-9)',
                borderRadius: 'max(var(--radius-2), var(--radius-full))',
            }}
        />
    );
}

export const Default: Story = {
    args: {},
    render: props => (
        <AppContainer {...props}>
            <DecorativeBox />
        </AppContainer>
    ),
};

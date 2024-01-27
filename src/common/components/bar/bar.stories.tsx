import { Bar } from '@momokado/common/components/bar/bar';
import { Box } from '@radix-ui/themes';
import { Meta, StoryObj } from '@storybook/react';
import React from 'react';

const meta = {
    title: 'Common/Bar',
    component: Bar,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Bar>;

export default meta;
type Story = StoryObj<typeof meta>;

function DecorativeBox(): React.ReactNode {
    return (
        <Box
            width="9"
            height="9"
            style={{
                backgroundColor: 'var(--accent-9)',
                borderRadius: 'max(var(--radius-2), var(--radius-full))',
            }}
        />
    );
}

export const Default: Story = {
    args: {
        gap: '2',
    },
    render: props => (
        <Bar {...props}>
            <Bar.Start>
                <DecorativeBox />
            </Bar.Start>
            <Bar.Center>
                <DecorativeBox />
                <DecorativeBox />
                <DecorativeBox />
            </Bar.Center>
            <Bar.End>
                <DecorativeBox />
            </Bar.End>
        </Bar>
    ),
};

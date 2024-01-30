import { AddCardCard } from '@momokado/library/components/add-card-card/add-card-card';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Add Card Card',
    component: AddCardCard,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof AddCardCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {},
    },
};

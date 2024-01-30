import { AddDeckDeck } from '@momokado/library/components/add-deck-deck/add-deck-deck';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Add deck deck',
    component: AddDeckDeck,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof AddDeckDeck>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

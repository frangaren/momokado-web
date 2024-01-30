import { SelectDecksView } from '@momokado/library/views/select-decks/select-decks.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Select decks',
    component: SelectDecksView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SelectDecksView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            2: true,
        },
        decks: [
            {
                id: 1,
                name: 'Deck 1',
                cards: [],
            },
            {
                id: 2,
                name: 'Deck 2',
                cards: [],
            },
            {
                id: 3,
                name: 'Deck 3',
                cards: [],
            },
        ],
    },
};

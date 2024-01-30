import { CardType } from '@momokado/library/models/card-type';
import { DeckDetailView } from '@momokado/library/views/deck-detail/deck-detail.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Deck detail',
    component: DeckDetailView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof DeckDetailView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            id: 1,
            name: 'Deck 1',
            cards: [
                {
                    type: CardType.KANJI,
                    content: {
                        id: 1,
                        kanji: '日',
                        readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                        meanings: ['day', 'sun'],
                    },
                },
            ],
        },
    },
};

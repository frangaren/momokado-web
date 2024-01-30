import { Deck } from '@momokado/library/components/deck/deck';
import { CardType } from '@momokado/library/models/card-type';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Deck',
    component: Deck,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Deck>;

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
                {
                    type: CardType.WORD,
                    content: {
                        id: 0,
                        word: '日曜日',
                        reading: 'ニチヨウビ',
                        meanings: ['Sunday'],
                    },
                },
            ],
        },
    },
};

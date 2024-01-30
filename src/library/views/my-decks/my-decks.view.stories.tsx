import { CardType } from '@momokado/library/models/card-type';
import { MyDecksView } from '@momokado/library/views/my-decks/my-decks.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/My decks',
    component: MyDecksView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof MyDecksView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: [
            {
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
            {
                id: 2,
                name: 'Deck 2',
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
            {
                id: 3,
                name: 'Deck 3',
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
            {
                id: 4,
                name: 'Deck 4',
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
            {
                id: 5,
                name: 'Deck 5',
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
        ],
    },
};

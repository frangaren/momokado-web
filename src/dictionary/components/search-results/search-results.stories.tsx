import { SearchResults } from '@momokado/dictionary/components/search-results/search-results';
import { SearchMode } from '@momokado/dictionary/models/search-mode';
import { PartOfSpeech } from '@momokado/dictionary/models/search-result';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Search/Search results',
    component: SearchResults,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SearchResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            mode: SearchMode.JAPANESE,
            parts: [
                {
                    token: '日曜日',
                    partOfSpeech: PartOfSpeech.NOUN,
                    words: [
                        {
                            id: 0,
                            word: '日曜日',
                            reading: 'ニチヨウビ',
                            meanings: ['Sunday'],
                        },
                    ],
                    kanji: [
                        {
                            id: 1,
                            kanji: '日',
                            readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                            meanings: ['day', 'sun'],
                        },
                    ],
                },
                {
                    token: 'は',
                    partOfSpeech: PartOfSpeech.PARTICLE,
                    words: [],
                    kanji: [],
                },
                {
                    token: '月曜日',
                    partOfSpeech: PartOfSpeech.NOUN,
                    words: [
                        {
                            id: 1,
                            word: '月曜日',
                            reading: 'ゲツヨウビ',
                            meanings: ['Monday'],
                        },
                    ],
                    kanji: [
                        {
                            id: 0,
                            kanji: '月',
                            readings: ['ツキ', 'ゲツ', 'ガツ'],
                            meanings: ['month', 'moon'],
                        },
                        {
                            id: 1,
                            kanji: '日',
                            readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                            meanings: ['day', 'sun'],
                        },
                    ],
                },
                {
                    token: 'じゃ',
                    partOfSpeech: PartOfSpeech.PARTICLE,
                    words: [],
                    kanji: [],
                },
                {
                    token: 'あり',
                    partOfSpeech: PartOfSpeech.AUXILIARY_VERB,
                    words: [],
                    kanji: [],
                },
                {
                    token: 'ませ',
                    partOfSpeech: PartOfSpeech.AUXILIARY_VERB,
                    words: [],
                    kanji: [],
                },
                {
                    token: 'ん',
                    partOfSpeech: PartOfSpeech.AUXILIARY_VERB,
                    words: [],
                    kanji: [],
                },
                {
                    token: '。',
                    partOfSpeech: PartOfSpeech.SYMBOL,
                    words: [],
                    kanji: [],
                },
            ],
        },
    },
};

export const SinglePart: Story = {
    args: {
        value: {
            mode: SearchMode.ROOMAJI,
            parts: [
                {
                    words: [
                        {
                            id: 0,
                            word: '日曜日',
                            reading: 'ニチヨウビ',
                            meanings: ['Sunday'],
                        },
                    ],
                    kanji: [
                        {
                            id: 1,
                            kanji: '日',
                            readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                            meanings: ['day', 'sun'],
                        },
                    ],
                },
            ],
        },
    },
};

export const Empty: Story = {
    args: {
        value: {
            mode: SearchMode.MEANING,
            parts: [
                {
                    words: [],
                    kanji: [],
                },
            ],
        },
    },
};

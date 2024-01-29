import { SearchResultToken } from '@momokado/dictionary/components/search-results-token/search-results-token';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Search/Search result token',
    component: SearchResultToken,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SearchResultToken>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            kanji: [
                {
                    id: 0,
                    kanji: '日',
                    readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                    meanings: ['day', 'sun'],
                },
                {
                    id: 1,
                    kanji: '火',
                    readings: ['ヒ', 'ビ', 'ホ', 'カ'],
                    meanings: ['fire'],
                },
                {
                    id: 2,
                    kanji: '月',
                    readings: ['ツキ', 'ゲツ', 'ガツ'],
                    meanings: ['month', 'moon'],
                },
                {
                    id: 3,
                    kanji: '水',
                    readings: ['ミズ', 'スイ'],
                    meanings: ['water'],
                },
                {
                    id: 4,
                    kanji: '曜',
                    readings: ['ヨウ'],
                    meanings: ['weekday'],
                },
            ],
            words: [
                {
                    id: 0,
                    word: '日曜日',
                    reading: 'ニチヨウビ',
                    meanings: ['Sunday'],
                },
                {
                    id: 1,
                    word: '月曜日',
                    reading: 'ゲツヨウビ',
                    meanings: ['Monday'],
                },
                {
                    id: 2,
                    word: '火曜日',
                    reading: 'カヨウビ',
                    meanings: ['Tuesday'],
                },
                {
                    id: 3,
                    word: '水曜日',
                    reading: 'スイヨウビ',
                    meanings: ['Wednesday'],
                },
                {
                    id: 4,
                    word: '月末',
                    reading: 'ゲツマツ',
                    meanings: ['end of the month'],
                },
            ],
        },
    },
};

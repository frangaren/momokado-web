import { KanjiList } from '@momokado/dictionary/components/kanji-list/kanji-list';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Search/Kanji list',
    component: KanjiList,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof KanjiList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: [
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
    },
};

export const Empty: Story = {
    args: {
        value: [],
    },
};

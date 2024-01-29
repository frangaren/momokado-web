import { Kanji } from '@momokado/dictionary/components/kanji/kanji';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Kanji',
    component: Kanji,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Kanji>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            id: 1,
            kanji: '日',
            readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
            meanings: ['day', 'sun'],
        },
    },
};

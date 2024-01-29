import { Word } from '@momokado/dictionary/components/word/word';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Word',
    component: Word,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Word>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            id: 0,
            word: '日曜日',
            reading: 'ニチヨウビ',
            meanings: ['Sunday', 'Something else'],
        },
    },
};

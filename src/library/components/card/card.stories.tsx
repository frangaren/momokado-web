import { Card } from '@momokado/library/components/card/card';
import { CardType } from '@momokado/library/models/card-type';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Library/Card',
    component: Card,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        value: {
            type: CardType.KANJI,
            content: {
                id: 1,
                kanji: '日',
                readings: ['ヒ', 'ビ', 'カ', 'ニチ', 'ジツ'],
                meanings: ['day', 'sun'],
            },
        },
    },
};

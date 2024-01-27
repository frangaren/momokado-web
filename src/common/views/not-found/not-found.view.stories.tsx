import { NotFoundView } from '@momokado/common/views/not-found/not-found.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Not found',
    component: NotFoundView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof NotFoundView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        url: 'http://momokado.com/non-existent-page',
    },
};

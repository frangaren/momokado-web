import { RecoveryView } from '@momokado/auth/views/recovery/recovery.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Recovery',
    component: RecoveryView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof RecoveryView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

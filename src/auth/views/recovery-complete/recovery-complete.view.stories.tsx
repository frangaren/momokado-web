import { RecoveryCompleteView } from '@momokado/auth/views/recovery-complete/recovery-complete.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Recovery complete',
    component: RecoveryCompleteView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof RecoveryCompleteView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

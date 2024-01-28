import { RecoveryChangePasswordView } from '@momokado/auth/views/recovery-change-password/recovery-change-password.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Recovery change password',
    component: RecoveryChangePasswordView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof RecoveryChangePasswordView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

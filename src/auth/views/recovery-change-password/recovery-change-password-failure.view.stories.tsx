import { RecoveryChangePasswordFailureView } from '@momokado/auth/views/recovery-change-password/recovery-change-password-failure.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Recovery change password failure',
    component: RecoveryChangePasswordFailureView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof RecoveryChangePasswordFailureView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

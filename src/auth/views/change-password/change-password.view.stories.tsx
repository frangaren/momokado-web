import { ChangeEmailView } from '@momokado/auth/views/change-email/change-email.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Change password',
    component: ChangeEmailView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof ChangeEmailView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        initialEmail: 'someone@momokado.com',
    },
};

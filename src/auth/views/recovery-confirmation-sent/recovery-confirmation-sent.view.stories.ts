import { RecoveryConfirmationSentView } from '@momokado/auth/views/recovery-confirmation-sent/recovery-confirmation-sent.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Recovery confirmation sent',
    component: RecoveryConfirmationSentView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof RecoveryConfirmationSentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

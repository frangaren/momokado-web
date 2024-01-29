import { VerificationSentView } from '@momokado/auth/views/verification-sent/verification-sent.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Verification sent',
    component: VerificationSentView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof VerificationSentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

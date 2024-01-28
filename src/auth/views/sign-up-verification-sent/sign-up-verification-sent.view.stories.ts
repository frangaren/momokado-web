import { SignUpVerificationSentView } from '@momokado/auth/views/sign-up-verification-sent/sign-up-verification-sent.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign up verification sent',
    component: SignUpVerificationSentView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignUpVerificationSentView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

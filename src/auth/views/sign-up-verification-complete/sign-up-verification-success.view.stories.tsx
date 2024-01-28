import { SignUpVerificationSuccessView } from '@momokado/auth/views/sign-up-verification-complete/sign-up-verification-success.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign up verification success',
    component: SignUpVerificationSuccessView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignUpVerificationSuccessView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

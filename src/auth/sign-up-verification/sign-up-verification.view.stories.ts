import { SignUpVerificationView } from '@momokado/auth/sign-up-verification/sign-up-verification.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign up verification',
    component: SignUpVerificationView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignUpVerificationView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

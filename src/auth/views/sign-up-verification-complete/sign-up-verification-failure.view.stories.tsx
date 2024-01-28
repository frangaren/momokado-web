import { SignUpVerificationFailureView } from '@momokado/auth/views/sign-up-verification-complete/sign-up-verification-failure.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Sign up verification failure',
    component: SignUpVerificationFailureView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SignUpVerificationFailureView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

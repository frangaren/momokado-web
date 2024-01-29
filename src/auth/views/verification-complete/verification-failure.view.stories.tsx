import { VerificationFailureView } from '@momokado/auth/views/verification-complete/verification-failure.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Verification failure',
    component: VerificationFailureView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof VerificationFailureView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

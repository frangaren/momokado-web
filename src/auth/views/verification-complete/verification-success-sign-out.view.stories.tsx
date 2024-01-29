import { VerificationSuccessSignedOutView } from '@momokado/auth/views/verification-complete/verification-success-signed-out.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Verification success (signed out)',
    component: VerificationSuccessSignedOutView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof VerificationSuccessSignedOutView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        email: 'someone@momokado.com',
    },
};

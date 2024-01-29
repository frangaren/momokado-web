import { VerificationSuccessSignedInView } from '@momokado/auth/views/verification-complete/verification-success-signed-in.view';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Auth/Verification success (signed in)',
    component: VerificationSuccessSignedInView,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof VerificationSuccessSignedInView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

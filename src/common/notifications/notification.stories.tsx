import { Notification } from '@momokado/common/notifications/notification';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Common/Notification',
    component: Notification,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof Notification>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        visible: false,
    },
};

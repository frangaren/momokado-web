import { NoResults } from '@momokado/dictionary/components/no-results/no-results';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Search/No results',
    component: NoResults,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof NoResults>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

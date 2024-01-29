import { SearchBar } from '@momokado/dictionary/components/search-bar/search-bar';
import { Meta, StoryObj } from '@storybook/react';

const meta = {
    title: 'Dictionary/Search/Search bar',
    component: SearchBar,
    parameters: {},
    tags: ['autodocs'],
    argTypes: {},
} satisfies Meta<typeof SearchBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {},
};

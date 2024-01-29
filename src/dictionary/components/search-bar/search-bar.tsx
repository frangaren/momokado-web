import { MagnifyingGlassIcon } from '@radix-ui/react-icons';
import { Button, Flex, TextField } from '@radix-ui/themes';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * The props for the search bar.
 */
export interface SearchBarProps {
    /**
     * The initial query.
     */
    initialQuery?: string;

    /**
     * Is the primary action?
     */
    primary?: boolean;
}

/**
 * The search bar.
 */
export function SearchBar({ initialQuery = '', primary = false }: SearchBarProps): React.ReactNode {
    const navigate = useNavigate();
    const [query, setQuery] = React.useState(initialQuery);

    useEffect(() => {
        setQuery(initialQuery);
    }, [initialQuery]);

    return (
        <Flex
            direction="row"
            gap="2"
            asChild
        >
            <form
                onSubmit={event => {
                    navigate(`/?q=${encodeURIComponent(query)}`);
                    event.preventDefault();
                }}
            >
                <TextField.Root style={{ flex: 1 }}>
                    <TextField.Input
                        placeholder="Search in the dictionary..."
                        value={query}
                        onChange={event => {
                            setQuery((event.target as HTMLInputElement).value);
                        }}
                    />
                </TextField.Root>
                <Button
                    variant={primary ? 'solid' : 'soft'}
                    type="submit"
                >
                    <MagnifyingGlassIcon
                        height="16"
                        width="16"
                    />
                    Search
                </Button>
            </form>
        </Flex>
    );
}

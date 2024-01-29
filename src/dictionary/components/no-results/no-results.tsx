import noResults from '@momokado/assets/no-results.svg';
import { Flex, Text } from '@radix-ui/themes';

/**
 * No results props.
 */
export interface NoResultsProps {}

/**
 * No results component.
 */
export function NoResults(_props: NoResultsProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            justify="center"
            align="center"
            gap="2"
        >
            <img
                width="128px"
                src={noResults}
                alt="question mark in a cloud"
            />
            <Text
                color="gray"
                size="5"
                weight="medium"
            >
                No results found
            </Text>
        </Flex>
    );
}

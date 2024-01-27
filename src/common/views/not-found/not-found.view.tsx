import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { HomeIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import { Link } from 'react-router-dom';

/**
 * The props for the not found view.
 */
export interface NotFoundViewProps {
    /**
     * The URL of the page.
     */
    url: string;
}

/**
 * The not found view.
 */
export function NotFoundView({ url: page }: NotFoundViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading
                    size="9"
                    align="center"
                >
                    四百四
                </Heading>
                <Text align="center">
                    Could not find the page <Text color="ruby">{page}</Text>. Maybe it does not exist anymore or it
                    might have never existed. Someone will look into this. Meanwhile, you can go back home.
                </Text>
                <Bar direction="row">
                    <Bar.Center>
                        <Button asChild>
                            <Link to="/">
                                <HomeIcon />
                                Go back home
                            </Link>
                        </Button>
                    </Bar.Center>
                </Bar>
            </Flex>
        </AppContainer>
    );
}

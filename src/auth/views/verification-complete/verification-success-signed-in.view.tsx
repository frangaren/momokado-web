import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { HomeIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the verification success signed in view.
 */
export interface VerificationSuccessSignedInViewProps {}

/**
 * The sign up verification success signed in view.
 */
export function VerificationSuccessSignedInView(_props: VerificationSuccessSignedInViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>Done!</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    You successfully reached the end of the verification proccess. That means you are all set up to
                    learn amazing things with Momokado. When you are ready, press the button below to go to the home
                    page!
                </Text>
                <Bar direction="row">
                    <Bar.Center>
                        <Button asChild>
                            <Link to="/">
                                <HomeIcon />
                                Go to home
                            </Link>
                        </Button>
                    </Bar.Center>
                </Bar>
            </Flex>
        </AppContainer>
    );
}

import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { RocketIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the verification success signed out view.
 */
export interface VerificationSuccessSignedOutViewProps {
    /**
     * The verified email.
     */
    email: string;
}

/**
 * The sign up verification success signed out view.
 */
export function VerificationSuccessSignedOutView({ email }: VerificationSuccessSignedOutViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>いらっしゃいませ！</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    That means welcome! You successfully reached the end of the proccess. That means you are all set up
                    to learn amazing things with Momokado. When you are ready, press the button below to go to the sign
                    in page!
                </Text>
                <Bar direction="row">
                    <Bar.Center>
                        <Button asChild>
                            <Link
                                to="/sign-in"
                                state={{ email: email }}
                            >
                                <RocketIcon />
                                Start learning
                            </Link>
                        </Button>
                    </Bar.Center>
                </Bar>
            </Flex>
        </AppContainer>
    );
}

import { AppContainer } from '@momokado/common/components/app-container/app-container';
import { Bar } from '@momokado/common/components/bar/bar';
import { TopBar } from '@momokado/common/components/top-bar/top-bar';
import { RocketIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The props for the sign up verification success view.
 */
export interface SignUpVerificationSuccessViewProps {
    /**
     * The verified email.
     */
    email: string;
}

/**
 * The sign up verification success view.
 */
export function SignUpVerificationSuccessView({ email }: SignUpVerificationSuccessViewProps): React.ReactNode {
    return (
        <AppContainer>
            <TopBar />
            <Flex
                direction="column"
                gap="5"
            >
                <Heading>いらっしゃいませ！</Heading>
                <Text style={{ textAlign: 'justify' }}>
                    That means welcome! You successfully reached the end of the sign up proccess, and that means your
                    learning journey is going to start real soon. Indeed, as soon as you press the button below and sign
                    in!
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

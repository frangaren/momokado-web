import homeArrow from '@momokado/assets/home-arrow.svg';
import homeCards from '@momokado/assets/home-cards.svg';
import homeChip from '@momokado/assets/home-chip.svg';
import { Button, Flex, Link, Text } from '@radix-ui/themes';
import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

/**
 * The Onboarding props.
 */
export interface OnboardingProps {
    /**
     * Is the user signed in?
     */
    signedIn?: boolean;

    /**
     * Is the user signed out?
     */
    signedOut?: boolean;
}

/**
 * The onboarding component.
 */
export function Onboarding({ signedIn = false, signedOut = false }: OnboardingProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="6"
            align="center"
        >
            <Flex
                direction="row"
                justify="center"
                align="start"
                gap="3"
                mt="-4"
            >
                <img
                    src={homeArrow}
                    alt="arrow pointing the search bar"
                />
                <Text
                    color="gray"
                    size="2"
                    style={{ maxWidth: '300px' }}
                    mt="4"
                >
                    You can search words and kanji using either its meaning, their dictionary form or their phonetic
                    transcription. Try searching{' '}
                    <Link
                        color="ruby"
                        style={{ wordBreak: 'keep-all' }}
                        asChild
                    >
                        <RouterLink to="/search?q=peach">peach</RouterLink>
                    </Link>
                    ,{' '}
                    <Link
                        color="ruby"
                        style={{ wordBreak: 'keep-all' }}
                        asChild
                    >
                        <RouterLink to="/search?q=%E3%82%82%E3%82%82">もも</RouterLink>
                    </Link>{' '}
                    or{' '}
                    <Link
                        color="ruby"
                        asChild
                    >
                        <RouterLink to="/search?q=%E6%A1%83">桃</RouterLink>
                    </Link>
                    .
                </Text>
            </Flex>
            <Flex
                direction="row"
                justify="center"
                align="center"
                gap="3"
            >
                <img
                    src={homeCards}
                    alt="some cards with kanji on them"
                />
                <Text
                    color="gray"
                    size="2"
                    style={{ maxWidth: '300px' }}
                >
                    Also, you can{' '}
                    {signedOut && (
                        <Link
                            color="ruby"
                            asChild
                        >
                            <RouterLink to="/sign-up">sign up</RouterLink>
                        </Link>
                    )}
                    {signedIn && (
                        <Link
                            color="ruby"
                            asChild
                        >
                            <RouterLink to="/my-decks">go to your deck page</RouterLink>
                        </Link>
                    )}{' '}
                    to save words and kanji in collections called decks. Mimic the lessons on your study book, classify
                    them by topics, save them by manga... Everything is possible!
                </Text>
            </Flex>
            <Flex
                direction="row"
                justify="center"
                align="center"
                gap="3"
            >
                <img
                    src={homeChip}
                    alt="a chip with Momokado icon in it"
                />
                <Text
                    color="gray"
                    size="2"
                    style={{ maxWidth: '300px' }}
                >
                    Furthermore, you can take advantage of our AI-powered spaced repetition studying algorithm. Improve
                    your Japanese with less effort in less time.
                </Text>
            </Flex>
            {signedOut && (
                <Flex
                    align="center"
                    justify="center"
                >
                    <Button
                        size="4"
                        asChild
                    >
                        <RouterLink to="/sign-up">Sign up for free</RouterLink>
                    </Button>
                </Flex>
            )}
        </Flex>
    );
}

import studyFinished from '@momokado/assets/study-finished.svg';
import { Bar } from '@momokado/common/components/bar/bar';
import { HomeIcon } from '@radix-ui/react-icons';
import { Button, Flex, Heading, Text } from '@radix-ui/themes';
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * The study finished view props.
 */
export interface StudyFinishedViewProps {}

/**
 * The study finished view.
 */
export function StudyFinishedView({}: StudyFinishedViewProps): React.ReactNode {
    return (
        <Flex
            direction="column"
            gap="5"
        >
            <Heading>Congratulations!</Heading>
            <img
                width="128px"
                src={studyFinished}
                alt="a trophy with stars coming out of it"
                style={{ margin: '0 auto' }}
            />
            <Text style={{ textAlign: 'justify' }}>
                You have reviewed all the pending cards for now! Check again later for more reviews.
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
    );
}

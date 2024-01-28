import { Bar } from '@momokado/common/components/bar/bar';
import { Logo } from '@momokado/common/components/logo/logo';
import { Button, Flex } from '@radix-ui/themes';
import { Link } from 'react-router-dom';

/**
 * The props for the top bar.
 */
export interface TopBarProps {
    /**
     * Should show the sign in button?
     */
    withSignIn?: boolean;

    /**
     * Should show the sign out button?
     */
    withSignUp?: boolean;

    /**
     * Should show the sign out button?
     */
    withSignOut?: boolean;

    /**
     * Should hide the logo?
     */
    withoutLogo?: boolean;
}

/**
 * The top bar of the application.
 */
export function TopBar({
    withSignIn = false,
    withSignOut = false,
    withSignUp = false,
    withoutLogo = false,
}: TopBarProps): React.ReactNode {
    return (
        <Bar
            direction={{
                initial: 'column',
                sm: 'row',
            }}
            gap={{
                initial: '5',
                sm: '2',
            }}
            my="9"
        >
            {!withoutLogo && <Logo />}
            <Bar.End>
                <Flex
                    direction="row"
                    gap="2"
                >
                    {withSignIn && (
                        <Button
                            variant="soft"
                            asChild
                        >
                            <Link to="/sign-in">Sign In</Link>
                        </Button>
                    )}
                    {withSignUp && (
                        <Button asChild>
                            <Link to="/sign-up">Sign Up</Link>
                        </Button>
                    )}
                    {withSignOut && <Button variant="soft">Sign Out</Button>}
                </Flex>
            </Bar.End>
        </Bar>
    );
}

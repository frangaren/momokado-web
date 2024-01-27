import { Bar } from '@momokado/common/components/bar/bar';
import { Logo } from '@momokado/common/components/logo/logo';

/**
 * The props for the top bar.
 */
export interface TopBarProps {}

/**
 * The top bar of the application.
 */
export function TopBar(_props: TopBarProps): React.ReactNode {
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
            <Logo />
        </Bar>
    );
}
/*
<Bar.End>
    <Flex
        direction="row"
        gap="2"
    >
        <Button variant="soft">Sign In</Button>
        <Button>Sign Up</Button>
    </Flex>
</Bar.End>
*/

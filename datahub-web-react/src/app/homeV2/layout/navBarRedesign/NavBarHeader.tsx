import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

import { useNavBarContext } from '@app/homeV2/layout/navBarRedesign/NavBarContext';
import NavBarToggler from '@app/homeV2/layout/navBarRedesign/NavBarToggler';
import { useShowHomePageRedesign } from '@app/homeV3/context/hooks/useShowHomePageRedesign';
import { useIsHomePage } from '@app/sharedV2/useIsHomePage';
import analytics, { EventType } from '@src/app/analytics';

const Container = styled.div`
    display: flex;
    width: 100%;
    height: 40px;
    min-height: 40px;
    align-items: center;
    gap: 8px;
    margin-left: -3px;
`;

const Logotype = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 24px;
    max-height: 24px;
    max-width: 42px;
    border-radius: 4px;
    position: relative;
    object-fit: contain;

    & svg,
    img {
        max-height: 24px;
        max-width: 42px;
        min-width: 42px;
        object-fit: contain;
    }
`;

const StyledLink = styled(Link)`
    display: flex;
    height: 40px;
    align-items: center;
    max-width: calc(100% - 40px);
    width: 100%;
    gap: 8px;
`;

const Wordmark = styled.span`
    font-size: 18px;
    font-weight: 400;
    line-height: 1;
    letter-spacing: -0.2px;
    white-space: nowrap;
    color: ${(props) => props.theme.colors.text};

    b {
        font-weight: 700;
    }
`;

type Props = {
    logotype?: React.ReactElement;
};

// NX1 product wordmark (brand name, not translated copy).
const WORDMARK_PREFIX = 'Data';
const WORDMARK_EMPHASIS = 'Catalog';

export default function NavBarHeader({ logotype }: Props) {
    const { toggle, isCollapsed } = useNavBarContext();
    const showHomepageRedesign = useShowHomePageRedesign();
    const isHomePage = useIsHomePage();

    function handleLogoClick() {
        if (isHomePage && showHomepageRedesign) {
            toggle();
        }
        analytics.event({ type: EventType.NavBarItemClick, label: 'Home' });
    }

    return (
        <Container>
            <StyledLink to="/" onClick={handleLogoClick} data-testid="nav-bar-home-logo">
                <Logotype data-testid="datahub-logo-svg">{logotype}</Logotype>
                {!isCollapsed && (
                    <Wordmark>
                        {WORDMARK_PREFIX}
                        <b>{WORDMARK_EMPHASIS}</b>
                    </Wordmark>
                )}
            </StyledLink>
            {!isCollapsed && <NavBarToggler />}
        </Container>
    );
}

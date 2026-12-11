import { DATAHUB_GITHUB_URL } from '@app/sharedV2/constants';
import light from '@conf/theme/colorThemes/light';
import { Theme } from '@conf/theme/types';

const themeV2: Theme = {
    id: 'themeV2',
    colors: light,
    styles: {
        'primary-color': '#295BF6',
        'primary-color-dark': '#1A4BE0',
        'primary-color-light': '#EEF3FF',
        'layout-header-color': '#434343',
        'body-background': '#FBFAF8',
        'border-color-base': '#E4DED5',
        'homepage-background-upper-fade': '#FFFFFF',
        'homepage-background-lower-fade': '#FFFFFF',
        'homepage-text-color': '#434343',
        'box-shadow': '0px 0px 30px 0px rgb(239 239 239)',
        'box-shadow-hover': '0px 1px 0px 0.5px rgb(239 239 239)',
        'box-shadow-navbar-redesign': '0 0 6px 0px rgba(93, 102, 139, 0.20)',
        'border-radius-navbar-redesign': '12px',
        'highlight-color': '#EEF3FF',
        'highlight-border-color': '#295BF680',
    },
    assets: {
        logoUrl: 'assets/logo.png',
    },
    content: {
        title: 'Nx1 DataCatalog',
        search: {
            searchbarMessage: 'Find tables, dashboards, people, and more',
        },
        menu: {
            items: [
                {
                    label: 'DataHub Project',
                    path: 'https://docs.datahub.com',
                    shouldOpenInNewTab: true,
                    description: 'Explore DataHub Project website',
                },
                {
                    label: 'DataHub GitHub',
                    path: DATAHUB_GITHUB_URL,
                    shouldOpenInNewTab: true,
                    description: '★ Star us on GitHub',
                    isGithubStarPrompt: true,
                },
            ],
        },
    },
};

export default themeV2;

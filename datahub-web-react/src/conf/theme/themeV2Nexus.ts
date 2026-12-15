import nexus from '@conf/theme/colorThemes/nexus';
import themeV2 from '@conf/theme/themeV2';
import { Theme } from '@conf/theme/types';

const themeV2Nexus: Theme = {
    ...themeV2,
    id: 'themeV2Nexus',
    colors: nexus,
    styles: {
        ...themeV2.styles,
        'primary-color': '#295BF6',
        'primary-color-dark': '#1A4BE0',
        'primary-color-light': '#10254C',
        'body-background': '#03112A',
        'border-color-base': '#203D6F',
        'homepage-background-upper-fade': '#05173A',
        'homepage-background-lower-fade': '#03112A',
        'homepage-text-color': '#EAF0FB',
        'box-shadow': '0px 0px 30px 0px rgba(0, 0, 0, 0.4)',
        'box-shadow-hover': '0px 1px 0px 0.5px rgba(0, 0, 0, 0.3)',
        'box-shadow-navbar-redesign': '0 0 6px 0px rgba(0, 0, 0, 0.45)',
        'highlight-color': '#10254C',
        'highlight-border-color': '#295BF680',
        'layout-header-background': '#021940',
        'layout-body-background': '#03112A',
        'component-background': '#10254C',
        'text-color': '#EAF0FB',
        'text-color-secondary': '#B6C2D8',
        'heading-color': '#FFFFFF',
        'background-color-light': '#162D5A',
        'divider-color': '#203D6F',
        'disabled-color': '#5C6D8A',
        'steps-nav-arrow-color': '#8092B3',
    },
};

export default themeV2Nexus;

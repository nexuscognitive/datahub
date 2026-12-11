import { VariantElementsPropsMapping, VariantProps } from '@app/searchV2/autoCompleteV2/types';

const DEFAULT_STYLES: VariantProps = {
    showEntityPopover: true,
    // Use the semantic `text` token (adapts per theme) rather than a fixed
    // gray palette shade, which was invisible on dark/navy themes.
    nameColor: 'text',
    nameColorLevel: 600,
    nameWeight: 'semiBold',
    nameCanBeHovered: true,
    nameFontSize: 'md',
};

export const VARIANT_STYLES: VariantElementsPropsMapping = new Map([
    ['default', DEFAULT_STYLES],
    [
        'searchBar',
        {
            ...DEFAULT_STYLES,
            showEntityPopover: false,
            nameCanBeHovered: false,
            nameWeight: 'normal',
        },
    ],
    [
        'select',
        {
            ...DEFAULT_STYLES,
            nameCanBeHovered: false,
        },
    ],
]);

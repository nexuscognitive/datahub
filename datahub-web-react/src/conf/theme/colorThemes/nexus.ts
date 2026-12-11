import darkTheme from '@conf/theme/colorThemes/dark';
import ColorTheme from '@conf/theme/colorThemes/types';

// Nexus theme — deep navy blue with the Nexus brand blues, ported from the
// portal's `.nexus` palette (constants/globals.css). Derived from the dark
// theme so the categorical chart/tag/glossary colors stay consistent; only the
// surfaces, borders, text and brand accents are overridden to navy/blue.

// Brand blues — NX1 brand blue is #295BF6 (from the Nexus One logo).
const blueTextLight = '#7FB0FF';
const blueIcon = '#5B8DF8';
const blueAccent = '#4A7CF7';
const bluePrimary = '#295BF6';
const blueDeep = '#1A4BE0';

// Navy surface ramp (portal --background / --card / --secondary / --border …).
const navyDarkest = '#010D22';
const navyBg = '#03112A';
const navySurface = '#05173A';
const navySidebar = '#021940';
const navyCard = '#10254C';
const navySecondary = '#162D5A';
const navyInput = '#193057';
const navyBorder = '#203D6F';
const navyBorderStrong = '#2A4A82';

// Navy-tinted text (portal --foreground / --text-secondary / --text-tertiary).
const textPrimary = '#EAF0FB';
const textSecondary = '#B6C2D8';
const textTertiary = '#8092B3';
const textPlaceholder = '#5C6D8A';

const nexusTheme: ColorTheme = {
    ...darkTheme,

    // Base surfaces
    bg: navyBg,
    bgSurface: navySurface,
    bgSurfaceNewNav: navySidebar,
    bgSurfaceDarker: navyDarkest,
    bgSurfaceBrand: navyCard,
    bgSurfaceBrandHover: navySecondary,
    buttonSurfaceBrandHover: blueDeep,
    bgHover: navyCard,

    // Text
    text: textPrimary,
    textSecondary,
    textTertiary,
    textBrand: blueTextLight,
    hyperlinks: blueTextLight,
    textPlaceholder,

    // Icons
    icon: textTertiary,
    iconBrand: blueIcon,

    // Brand fills / buttons
    buttonFillBrand: bluePrimary,
    buttonFillFocus: blueAccent,
    buttonSurfaceBrandFocus: navySecondary,
    buttonSurfaceSecondaryHover: navySecondary,

    // Borders
    border: navyBorder,
    borderBrand: blueAccent,
    borderBrandFocused: blueTextLight,
    borderBrandInverse: navyCard,

    // Interactive: hover
    textHover: blueTextLight,
    iconHover: blueTextLight,
    borderHover: navyBorderStrong,
    // Interactive: active / pressed
    bgActive: navySecondary,
    textActive: blueTextLight,
    borderActive: blueAccent,
    // Interactive: selected
    bgSelected: navyCard,
    bgSelectedSubtle: 'rgba(23, 107, 248, 0.10)',
    textSelected: blueTextLight,
    iconSelected: blueIcon,
    borderSelected: blueAccent,
    // Interactive: focus
    borderFocused: navyBorderStrong,

    // Inputs / forms
    bgInput: navySurface,
    bgInputDisabled: navyCard,
    borderInput: navyInput,
    borderInputFocus: blueAccent,

    // Avatars
    avatarBorderBrand: blueAccent,

    // Tooltip / code / skeleton
    bgTooltip: navyCard,
    bgCode: navyCard,
    bgCodeBlock: navyCard,
    bgSkeleton: navyCard,
    bgSkeletonShimmer: navySecondary,

    // Brand gradients (NX1 blue)
    brandGradient: 'radial-gradient(115.48% 144.44% at 50% -44.44%, #4A7CF7 38.97%, #295BF6 100%)',
    brandGradientSelected: 'linear-gradient(180deg, #4A7CF7 20%, #295BF6 80%)',

    // Brand-tinted charts
    chartsBrandHigh: bluePrimary,
    chartsBrandMedium: blueAccent,
    chartsBrandLow: blueTextLight,
    chartsBrandBase: navyBorderStrong,

    // Brand tags
    tagsBrandBg: navyCard,
    tagsBrandBorder: navyBorderStrong,
    tagsBrandText: blueTextLight,

    colorPickerDefault: bluePrimary,
};

export default nexusTheme;

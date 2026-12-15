import { useCallback } from 'react';

import { saveUserThemeId, useCustomThemeId } from '@app/useSetAppTheme';
import themes from '@conf/theme/themes';
import { useCustomTheme } from '@src/customThemeContext';

export type ThemeOption = {
    id: keyof typeof themes;
    label: string;
};

// The user-selectable themes, mirroring the portal's Light / Dark / Nexus set.
export const THEME_OPTIONS: ThemeOption[] = [
    { id: 'themeV2', label: 'Light' },
    { id: 'themeV2Dark', label: 'Dark' },
    { id: 'themeV2Nexus', label: 'Nexus' },
];

export function useThemeToggle() {
    const { updateTheme } = useCustomTheme();
    const currentThemeId = useCustomThemeId();

    const setTheme = useCallback(
        (themeId: keyof typeof themes) => {
            const nextTheme = themes[themeId];
            if (!nextTheme) return;
            // Apply immediately for instant feedback, and persist so the choice
            // survives reloads and overrides the server default (see useCustomThemeId).
            updateTheme(nextTheme);
            saveUserThemeId(themeId);
        },
        [updateTheme],
    );

    return { currentThemeId, setTheme, options: THEME_OPTIONS };
}

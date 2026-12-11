import { createGlobalStyle } from 'styled-components';

/**
 * antd v4 renders drawers/modals/popovers into a portal with a hardcoded white
 * `@component-background`, which is not theme-aware. Scoped styled-component
 * overrides don't reliably reach the portal, so override the elevated surfaces
 * globally using the active theme's tokens (dark on dark themes, white on light).
 */
const GlobalAntdOverrides = createGlobalStyle`
    /* Base text color for the app — components with color: inherit (e.g. alchemy
       Heading/Text) fall back to this instead of the browser-default black. */
    body {
        color: ${(props) => props.theme.colors.text};
    }

    .ant-drawer-content,
    .ant-drawer-wrapper-body,
    .ant-drawer-body,
    .ant-drawer-header,
    .ant-modal-content,
    .ant-modal-header,
    .ant-modal-body,
    .ant-modal-footer {
        background-color: ${(props) => props.theme.colors.bg} !important;
        border-color: ${(props) => props.theme.colors.border};
    }

    .ant-drawer-title,
    .ant-modal-title,
    .ant-drawer-close,
    .ant-modal-close {
        color: ${(props) => props.theme.colors.text} !important;
    }

    .ant-popover-inner,
    .ant-popover-inner-content,
    .ant-popover-title,
    .ant-dropdown-menu {
        background-color: ${(props) => props.theme.colors.bgSurface} !important;
        color: ${(props) => props.theme.colors.text};
    }
    .ant-popover-arrow-content::before {
        background: ${(props) => props.theme.colors.bgSurface} !important;
    }

    /* antd Table surfaces — the wrapper/container/placeholder default to white and
       are not covered by per-table cell styling, leaving white bands on dark themes. */
    .ant-table,
    .ant-table-container,
    .ant-table-content,
    .ant-table-body,
    .ant-table-header {
        background-color: ${(props) => props.theme.colors.bg} !important;
    }
    .ant-table-tbody > tr > td,
    .ant-table-tbody > tr.ant-table-expanded-row > td,
    .ant-table-expanded-row-fixed {
        background-color: ${(props) => props.theme.colors.bg} !important;
        color: ${(props) => props.theme.colors.text};
        border-color: ${(props) => props.theme.colors.border} !important;
    }
    .ant-table-thead > tr > th {
        background-color: ${(props) => props.theme.colors.bgSurface} !important;
        color: ${(props) => props.theme.colors.text} !important;
        border-color: ${(props) => props.theme.colors.border} !important;
    }
    .ant-table-tbody > tr.ant-table-row:hover > td {
        background-color: ${(props) => props.theme.colors.bgHover} !important;
    }
    .ant-table-placeholder,
    .ant-table-placeholder > td,
    .ant-table-placeholder:hover > td {
        background-color: ${(props) => props.theme.colors.bg} !important;
    }
    .ant-empty-description {
        color: ${(props) => props.theme.colors.textSecondary};
    }

    /* antd Typography defaults to a static near-black (@text-color), invisible on
       dark themes. Theme the base color; antd's type modifiers (secondary/danger/
       success — higher specificity) keep their own colors. */
    body .ant-typography {
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-typography.ant-typography-secondary {
        color: ${(props) => props.theme.colors.textSecondary};
    }

    /* Common inline antd surfaces that default to white/black. Uses a body-prefixed
       selector so it beats antd's defaults but still loses to component-scoped
       styled overrides (which use &&&). No !important, to avoid clobbering
       intentional states. */
    body .ant-card,
    body .ant-card-head,
    body .ant-card-body,
    body .ant-list,
    body .ant-list-item,
    body .ant-list-header,
    body .ant-collapse,
    body .ant-collapse-content,
    body .ant-collapse-item,
    body .ant-tabs-content-holder,
    body .ant-tabs-tabpane,
    body .ant-descriptions-view,
    body .ant-tree,
    body .ant-tree-node-content-wrapper {
        background-color: ${(props) => props.theme.colors.bg};
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-collapse-header,
    body .ant-card-head,
    body .ant-list-header,
    body .ant-descriptions-item-label {
        background-color: ${(props) => props.theme.colors.bgSurface};
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-card,
    body .ant-card-head,
    body .ant-list,
    body .ant-list-item,
    body .ant-collapse,
    body .ant-collapse-item,
    body .ant-collapse-content,
    body .ant-descriptions-bordered .ant-descriptions-item-label,
    body .ant-descriptions-bordered .ant-descriptions-item-content {
        border-color: ${(props) => props.theme.colors.border};
    }
    body .ant-input,
    body .ant-input-affix-wrapper,
    body .ant-input-number,
    body .ant-input-number-input,
    body .ant-picker,
    body .ant-select-selector {
        background-color: ${(props) => props.theme.colors.bgInput};
        color: ${(props) => props.theme.colors.text};
        border-color: ${(props) => props.theme.colors.borderInput};
    }
    body .ant-select-dropdown .ant-select-item,
    body .ant-menu,
    body .ant-menu-sub,
    body .ant-segmented,
    body .ant-tooltip-inner {
        background-color: ${(props) => props.theme.colors.bgSurface};
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-select-item-option-selected {
        background-color: ${(props) => props.theme.colors.bgSelectedSubtle};
    }
    body .ant-divider {
        border-color: ${(props) => props.theme.colors.border};
    }

    /* Pagination boxes default to white on dark. */
    body .ant-pagination-item,
    body .ant-pagination-item-link,
    body .ant-pagination-prev .ant-pagination-item-link,
    body .ant-pagination-next .ant-pagination-item-link {
        background-color: ${(props) => props.theme.colors.bgSurface};
        border-color: ${(props) => props.theme.colors.border};
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-pagination-item a {
        color: ${(props) => props.theme.colors.text};
    }
    body .ant-pagination-item-active {
        background-color: ${(props) => props.theme.colors.bgSelected};
        border-color: ${(props) => props.theme.colors.borderBrand};
    }
    body .ant-pagination-item-active a {
        color: ${(props) => props.theme.colors.textBrand};
    }
    body .ant-pagination-jump-prev .ant-pagination-item-ellipsis,
    body .ant-pagination-jump-next .ant-pagination-item-ellipsis {
        color: ${(props) => props.theme.colors.textSecondary};
    }
`;

export default GlobalAntdOverrides;

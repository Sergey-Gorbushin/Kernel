// Ported from the "For_claude.fig" Dropdown frame's panel shadow.
export const shadows = {
  dropdown: '0px 3px 6px -4px rgba(0,0,0,0.12), 0px 6px 16px 0px rgba(0,0,0,0.08), 0px 9px 28px 8px rgba(0,0,0,0.05)',
  // Shadow scale from boost-style-kit/boost-style-kit.md, lowest plane to highest.
  messageBubble: '0 0 4px rgba(0,0,0,0.05), 0 1px 0 rgba(0,0,0,0.04)', // chat message bubble
  statCard: '0 2px 6px rgba(0,0,0,0.08)', // statistic card
  panel: 'inset 0 0 0 1px rgb(240, 240, 240), 0 0 24px rgba(0,0,0,0.05)', // work-area panel: grey-2 hairline + soft glow
  floating: '0 8px 25px rgba(0,0,0,0.05)', // floating header, input bar, right bar
  menu: '0 0 24px rgba(0,0,0,0.12)', // tooltips and menus
  drawer: '0 0 64px rgba(0,0,0,0.25)', // drawer, the highest plane
};

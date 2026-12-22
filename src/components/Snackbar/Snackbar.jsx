import React from 'react';
import { colors, palette } from '../../styles/tokens';
import { FONT_FAMILY } from '../../tokens/typography';
import { shadows } from '../../tokens/elevation';
import { controlSizes } from '../../tokens/sizing';

// Layout: Figma "Mantis Design System", node 5730:13308.
const CLOSE_PATH =
  'M12.4714 4.4714C12.7318 4.21105 12.7318 3.78894 12.4714 3.52859C12.2111 3.26824 11.789 3.26824 11.5286 3.52859L8.00001 7.05719L4.47141 3.52859C4.21107 3.26824 3.78896 3.26824 3.52861 3.52859C3.26826 3.78894 3.26826 4.21105 3.52861 4.4714L7.0572 8L3.52861 11.5286C3.26826 11.7889 3.26826 12.2111 3.52861 12.4714C3.78896 12.7318 4.21107 12.7318 4.47141 12.4714L8.00001 8.94281L11.5286 12.4714C11.789 12.7318 12.2111 12.7318 12.4714 12.4714C12.7318 12.2111 12.7318 11.7889 12.4714 11.5286L8.94282 8L12.4714 4.4714Z';
const SPINNER_PATH =
  'M6.38366 0.843045C7.82973 0.516324 9.33864 0.636339 10.7118 1.18289L10.9848 1.29791L11.0456 1.32872C11.3387 1.49674 11.4629 1.86285 11.3225 2.17811C11.182 2.49344 10.8266 2.64578 10.5056 2.54009L10.4418 2.51579L10.2187 2.4216C9.09525 1.97444 7.86064 1.87651 6.6775 2.14383C5.41553 2.429 4.27938 3.11432 3.43878 4.09782C2.59819 5.08132 2.09817 6.31032 2.013 7.60129C1.92787 8.89233 2.26236 10.1765 2.96656 11.2619C3.67075 12.3473 4.70694 13.1759 5.92055 13.6243C7.13423 14.0727 8.46061 14.117 9.70137 13.7502C10.9421 13.3833 12.0309 12.625 12.8055 11.5887C13.5801 10.5525 13.9991 9.29384 14 8.00016V7.38688C14 7.01869 14.2985 6.72022 14.6666 6.72022C15.0348 6.72022 15.3333 7.01869 15.3333 7.38688V8.0006C15.3324 9.58192 14.8205 11.1208 13.8737 12.3873C12.9268 13.6538 11.5958 14.5804 10.0794 15.0288C8.56297 15.4772 6.94209 15.4231 5.45875 14.8752C3.97537 14.3271 2.70878 13.3142 1.84807 11.9876C0.987368 10.661 0.578655 9.09156 0.682704 7.51362C0.786781 5.93572 1.3979 4.43358 2.42533 3.2315C3.45274 2.02945 4.84124 1.19157 6.38366 0.843045Z';

const CONTROL = controlSizes.default;

// body-14-22-regular
const textStyle = {
  fontFamily: FONT_FAMILY,
  fontSize: 14,
  lineHeight: '22px',
  fontWeight: 400,
};

const buttonReset = { border: 0, background: 'transparent', padding: 0, margin: 0, cursor: 'pointer', flex: 'none' };

const Glyph = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" style={{ display: 'block', flex: 'none' }}>
    <path d={d} />
  </svg>
);

// Hover + keyboard-focus state shared by the text actions and the close button.
function useInteractive() {
  const [hovered, setHovered] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  return {
    hovered,
    focused,
    handlers: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      onFocus: (e) => setFocused(e.target.matches(':focus-visible')),
      onBlur: () => setFocused(false),
    },
  };
}

const focusRing = (focused) => (focused ? { outline: `2px solid ${colors.focusBlue}`, outlineOffset: -2 } : { outline: 'none' });

function Action({ label, onClick }) {
  const { hovered, focused, handlers } = useInteractive();
  return (
    <div style={{ flex: 'none', padding: '0 12px' }}>
      <button
        type="button"
        onClick={onClick}
        {...handlers}
        style={{
          ...buttonReset,
          ...textStyle,
          display: 'block',
          height: CONTROL.height,
          borderRadius: CONTROL.radius,
          whiteSpace: 'nowrap',
          color: hovered ? palette.blue[4] : palette.blue[5],
          ...focusRing(focused),
        }}
      >
        {label}
      </button>
    </div>
  );
}

function CloseButton({ label, onClick }) {
  const { hovered, focused, handlers } = useInteractive();
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      {...handlers}
      style={{
        ...buttonReset,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: CONTROL.height,
        height: CONTROL.height,
        borderRadius: 4,
        color: hovered ? colors.white : palette.grey[4],
        ...focusRing(focused),
      }}
    >
      <Glyph d={CLOSE_PATH} />
    </button>
  );
}

/**
 * Dark snackbar: a short message with an optional icon, up to two text
 * actions and a close button. Ported from the Figma "Mantis Design System"
 * snackbar variants (node 5730:13308).
 *
 * `actionLayout="right"` puts the action and close button to the right of the
 * text; `"down"` puts up to two actions under the text (no icon, no close).
 * Positioning, auto-dismiss timers and queueing are up to the consumer.
 *
 * @example
 * <Snackbar text="Файл сохранён" primaryAction="Отменить" onClose={...} />
 */
export function Snackbar({
  text = 'Snackbar Text',
  actionLayout = 'right',
  showIcon = true,
  icon,
  showActions = true,
  primaryAction = 'Action',
  secondaryAction,
  showClose = true,
  closeLabel = 'Закрыть',
  onPrimaryAction,
  onSecondaryAction,
  onClose,
  style,
}) {
  const down = actionLayout === 'down';
  const primary = showActions && primaryAction ? <Action label={primaryAction} onClick={onPrimaryAction} /> : null;
  const secondary = showActions && secondaryAction ? <Action label={secondaryAction} onClick={onSecondaryAction} /> : null;

  return (
    <div
      role="status"
      style={{
        display: 'flex',
        flexDirection: down ? 'column' : 'row',
        alignItems: down ? 'stretch' : 'center',
        boxSizing: 'border-box',
        width: '100%',
        padding: 4,
        borderRadius: 8,
        background: colors.surfaceNotificationDark,
        boxShadow: shadows.dropdown,
        color: colors.white,
        ...style,
      }}
    >
      <div
        style={{
          flex: down ? 'none' : 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          gap: down ? 12 : 8,
          boxSizing: 'border-box',
          minHeight: CONTROL.height,
          padding: '8px 12px',
        }}
      >
        {!down && showIcon ? icon ?? <Glyph d={SPINNER_PATH} /> : null}
        <div style={{ ...textStyle, flex: 1, minWidth: 0 }}>{text}</div>
      </div>
      {down ? (
        primary || secondary ? (
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            {primary}
            {secondary}
          </div>
        ) : null
      ) : (
        <>
          {primary}
          {showClose ? <CloseButton label={closeLabel} onClick={onClose} /> : null}
        </>
      )}
    </div>
  );
}
export default Snackbar;

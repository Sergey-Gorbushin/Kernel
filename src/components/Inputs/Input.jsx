import React from 'react';
import { colors } from '../../styles/tokens';
import { FONT_FAMILY } from '../../tokens/typography';
import { controlSizes } from '../../tokens/sizing';
import { SearchIcon, ClearIcon, EyeIcon } from '../shared/icons';

/**
 * Text input — sizes mirror Button (height + corner radius per size name).
 * Optional label above the field. Optional leading icon (hidden by default;
 * sm = 12px, all other sizes = 16px, defaults to a search glyph). Optional
 * trailing text suffix. `clearable` (default true) shows a trailing clear
 * (×) button once the field has text. `type="password"` automatically adds
 * a show/hide toggle. `autoComplete` defaults to `off` (`new-password` for
 * `type="password"`, suppressing the browser's password-manager autofill);
 * pass an explicit value via props to override it. `error` and `disabled`
 * states supported.
 *
 * `slider` ({ min = 0, max = 100, step = 1 }) adds a range slider on the
 * bottom edge of the field (track + white thumb, centered on the border and
 * not clipped). It is two-way bound to the numeric value in the field: dragging
 * writes the number into the input, typing moves the thumb. Works for all
 * sizes (8px inset from the sides, thumb 18px, track 4px).
 *
 * @example
 * <Input label="Search" showIcon caption="Optional hint" />
 */
export function Input({
  size = 'default',
  placeholder = 'Placeholder',
  showIcon = false,
  icon,
  label,
  suffix,
  caption,
  counter,
  error = false,
  disabled = false,
  clearable = true,
  style,
  onFocus,
  onBlur,
  onChange,
  value,
  defaultValue,
  type,
  slider,
  ...rest
}) {
  const s = controlSizes[size] || controlSizes.default;
  const [focused, setFocused] = React.useState(false);
  const [revealed, setRevealed] = React.useState(false);
  const isPassword = type === 'password';
  const isControlled = value !== undefined;
  const [innerValue, setInnerValue] = React.useState(defaultValue || '');
  const currentValue = isControlled ? value : innerValue;
  const inputRef = React.useRef(null);
  const rightRef = React.useRef(null);
  const [rightWidth, setRightWidth] = React.useState(0);
  const sidePad = parseInt(s.padding.split(' ')[1], 10);
  const showClear = !disabled && clearable && String(currentValue || '').length > 0;
  const hasRight = !disabled && (!!suffix || showClear || isPassword);

  React.useLayoutEffect(() => {
    if (rightRef.current) setRightWidth(rightRef.current.offsetWidth);
  }, [suffix, showClear, isPassword, currentValue]);

  const handleClear = () => {
    if (!isControlled) setInnerValue('');
    if (inputRef.current) {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
      inputRef.current.focus();
    }
  };

  const boxShadow = error
    ? `inset 0 0 0 1px ${colors.borderInputError}${focused ? `, 0 0 0 2px ${colors.ringInputFocus}` : ''}`
    : focused
    ? `inset 0 0 0 1px ${colors.borderInputFocus}, 0 0 0 2px ${colors.ringInputFocus}`
    : `inset 0 0 0 1px ${colors.border}`;

  const sliderCfg = slider ? { min: 0, max: 100, step: 1, ...(slider === true ? {} : slider) } : null;
  const trackRef = React.useRef(null);
  const emitValue = (v) => {
    if (!inputRef.current) return;
    if (!isControlled) setInnerValue(String(v));
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(inputRef.current, String(v));
    inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
  };
  const numeric = parseFloat(String(currentValue).replace(',', '.'));
  const ratio = sliderCfg && isFinite(numeric)
    ? Math.min(1, Math.max(0, (numeric - sliderCfg.min) / (sliderCfg.max - sliderCfg.min)))
    : 0;
  const dragTo = (clientX) => {
    const r = trackRef.current.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
    const raw = sliderCfg.min + t * (sliderCfg.max - sliderCfg.min);
    const stepped = Math.round(raw / sliderCfg.step) * sliderCfg.step;
    const dec = (String(sliderCfg.step).split('.')[1] || '').length;
    emitValue(Number(Math.min(sliderCfg.max, Math.max(sliderCfg.min, stepped)).toFixed(dec)));
  };
  const onSliderDown = (e) => {
    if (disabled) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragTo(e.clientX);
  };
  const onSliderMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) dragTo(e.clientX);
  };
  const [thumbHot, setThumbHot] = React.useState(false);
  const THUMB = 18;
  const sliderEl = sliderCfg && (
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: s.height, pointerEvents: 'none' }}>
      <div
        ref={trackRef}
        onPointerDown={onSliderDown}
        onPointerMove={onSliderMove}
        onPointerEnter={() => setThumbHot(true)}
        onPointerLeave={(e) => { if (!e.currentTarget.hasPointerCapture(e.pointerId)) setThumbHot(false); }}
        onPointerUp={() => setThumbHot(false)}
        style={{
          position: 'absolute', left: 8, right: 8, bottom: -9, height: THUMB,
          pointerEvents: disabled ? 'none' : 'auto', cursor: 'pointer', touchAction: 'none',
        }}
      >
        <div style={{ position: 'absolute', left: 0, right: 0, top: 7, height: 4, borderRadius: 2, backgroundColor: disabled ? colors.border : colors.textPrimary }} />
        <div
          style={{
            position: 'absolute', top: 0, width: THUMB, height: THUMB, borderRadius: '50%',
            left: `calc((100% - ${THUMB}px) * ${ratio})`,
            boxSizing: 'border-box', backgroundColor: colors.white,
            border: `1px solid ${colors.border}`, boxShadow: thumbHot && !disabled
              ? '0 0 0 4px rgba(0, 0, 0, 0.15), 0 2px 8px 0 rgba(0, 0, 0, 0.15)'
              : '0 2px 8px 0 rgba(0, 0, 0, 0.15)',
            transition: 'box-shadow 120ms ease-out',
          }}
        />
      </div>
    </div>
  );

  const fieldEl = (
    <div style={{ position: 'relative', width: '100%', height: s.height, lineHeight: 0 }}>
      {showIcon && (
        <span
          style={{
            position: 'absolute',
            left: sidePad,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            color: disabled ? colors.textPlaceholder : colors.iconInput,
            pointerEvents: 'none',
          }}
        >
          {icon || <SearchIcon size={s.iconSize} />}
        </span>
      )}
      <input
        autoComplete={isPassword ? 'new-password' : 'off'}
        {...rest}
        ref={inputRef}
        type={isPassword ? (revealed ? 'text' : 'password') : type}
        value={currentValue}
        placeholder={placeholder}
        disabled={disabled}
        onFocus={(e) => { setFocused(true); onFocus && onFocus(e); }}
        onBlur={(e) => { setFocused(false); onBlur && onBlur(e); }}
        onChange={(e) => { if (!isControlled) setInnerValue(e.target.value); onChange && onChange(e); }}
        style={{
          display: 'block',
          height: s.height,
          minHeight: s.height,
          maxHeight: s.height,
          margin: 0,
          borderRadius: s.radius,
          padding: s.padding,
          paddingLeft: showIcon ? sidePad + s.iconSize + s.iconGap : sidePad,
          paddingRight: hasRight ? sidePad + rightWidth + s.iconGap : sidePad,
          width: '100%',
          boxSizing: 'border-box',
          backgroundColor: disabled ? colors.pageBg : colors.white,
          border: 'none',
          boxShadow,
          outline: 'none',
          color: disabled ? colors.textPlaceholder : colors.textBody,
          cursor: disabled ? 'not-allowed' : 'text',
          fontFamily: FONT_FAMILY,
          fontWeight: 400,
          fontSize: s.fontSize,
          lineHeight: `${s.lineHeight}px`,
          ...style,
        }}
      />
      {sliderEl}
      {hasRight && (
        <div ref={rightRef} style={{ position: 'absolute', right: sidePad, top: '50%', transform: 'translateY(-50%)', display: 'flex', alignItems: 'center', gap: s.iconGap }}>
          {suffix && (
            <span style={{ fontFamily: FONT_FAMILY, fontWeight: 400, fontSize: s.fontSize, lineHeight: `${s.lineHeight}px`, color: colors.textPlaceholder, whiteSpace: 'nowrap' }}>
              {suffix}
            </span>
          )}
          {showClear && (
            <span onClick={handleClear} style={{ display: 'flex', color: colors.iconInput, cursor: 'pointer' }}>
              <ClearIcon size={s.iconSize} />
            </span>
          )}
          {isPassword && (
            <span onClick={() => setRevealed((r) => !r)} style={{ display: 'flex', color: colors.iconInput, cursor: 'pointer' }}>
              <EyeIcon size={s.iconSize} off={revealed} />
            </span>
          )}
        </div>
      )}
    </div>
  );

  const labelStyle = {
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    fontSize: size === 'sm' ? 12 : 14,
    lineHeight: size === 'sm' ? '20px' : '22px',
    color: disabled ? colors.textPlaceholder : colors.textBody,
  };
  const footerStyle = { fontFamily: FONT_FAMILY, fontWeight: 400, fontSize: 12, lineHeight: '20px', color: error ? colors.textError : colors.textCaption };

  if (!label && !caption && !counter) return fieldEl;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: '100%' }}>
      {label && <span style={labelStyle}>{label}</span>}
      {fieldEl}
      {(caption || counter) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
          <span style={footerStyle}>{caption}</span>
          {counter && <span style={{ ...footerStyle, flexShrink: 0 }}>{counter}</span>}
        </div>
      )}
    </div>
  );
}

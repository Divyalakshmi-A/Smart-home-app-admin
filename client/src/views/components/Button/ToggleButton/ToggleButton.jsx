import PropTypes from 'prop-types';
import './ToggleButton.scss';

/**
 * ToggleButton component
 *
 * @param {boolean} checked   – controlled on/off state
 * @param {function} onChange – handler(newChecked:boolean)
 * @param {boolean} disabled  – whether switch is disabled
 * @param {string} label      – optional text label
 */
export default function ToggleButton({
  checked = false,
  onChange,
  disabled = false,
  label
}) {
  return (
    <label className={`toggle-switch ${disabled ? 'disabled' : ''}`}>
      <input
        type='checkbox'
        checked={checked}
        onChange={e => !disabled && onChange (e.target.checked)}
        disabled={disabled}
      />
      <span className='slider' />
      {label && <span className='toggle-label'>{label}</span>}
    </label>
  );
}

ToggleButton.propTypes = {
  'checked':PropTypes.bool,
  'onChange':PropTypes.func.isRequired,
  'disabled':PropTypes.bool,
  'label':PropTypes.string
};

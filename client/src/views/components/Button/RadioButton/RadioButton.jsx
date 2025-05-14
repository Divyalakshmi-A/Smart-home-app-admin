import PropTypes from 'prop-types';
import './RadioButton.scss';

/**
 * RadioButton component
 *
 * A styled, reusable radio button using native behavior and SCSS styling.
 *
 * @component
 * @param {'Default'} size - Size variant (default only)
 * @param {string} label - Text displayed beside the radio
 * @param {string} name - Group name to group radio buttons
 * @param {boolean} disabled - Whether the radio button is disabled
 *
 * @returns {JSX.Element}
 */
const RadioButton = ({size = 'Default', label, name, disabled = false}) => {
  const stateClass = disabled ? 'disabled' : 'enabled';

  return (
    <label className={`radio-button radio-${size} radio-${stateClass}`}>
      <input type='radio' name={name} disabled={disabled} />
      <span className='custom-circle' />
      <span className='radio-label'>{label}</span>
    </label>
  );
};

RadioButton.propTypes = {
  'size':PropTypes.oneOf (['Default']),
  'label':PropTypes.string.isRequired,
  'name':PropTypes.string.isRequired,
  'disabled':PropTypes.bool
};

export default RadioButton;
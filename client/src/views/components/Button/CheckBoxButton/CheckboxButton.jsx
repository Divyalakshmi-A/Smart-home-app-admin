import PropTypes from 'prop-types';
import './CheckboxButton.scss';

/**
 * CheckboxButton component
 * 
 * A reusable, styled checkbox component with no state control from React.
 * When clicked, it toggles using native browser behavior.
 *
 * @component
 * @param {'Default'} size - Size variant
 * @param {string} label - Label text beside the checkbox
 * @param {boolean} disabled - Whether checkbox is disabled
 *
 * @returns {JSX.Element}
 */
const CheckboxButton = ({size = 'Default', label, disabled = false}) => {
  
  // Determine class based on disabled state
  const stateClass = disabled ? 'disabled' : 'enabled';

  return (
    <label className={`checkbox-button checkbox-${size} checkbox-${stateClass}`}>
      {/* Hidden native checkbox input */}
      <input
        type='checkbox'
        disabled={disabled}
      />

      {/* Custom styled checkbox box */}
      <span className='custom-box' />

      {/* Label text */}
      <span className='checkbox-label'>{label}</span>
    </label>
  );
};

// Define prop types for validation
CheckboxButton.propTypes = {
  'size':PropTypes.oneOf (['Default']),
  'label':PropTypes.string.isRequired,
  'disabled':PropTypes.bool
};

export default CheckboxButton;
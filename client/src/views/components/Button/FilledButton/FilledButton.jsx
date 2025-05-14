import PropTypes from 'prop-types';

import './FilledButton.scss';

/**
 * FilledButton component
 * 
 * A reusable, styled button component that supports different sizes, icon positions,
 * dynamic styling (width, height, fontSize), disabled state, and icon display.
 * 
 * @component
 * @param {Object} props
 * @param {'Small'|'Medium'|'Large'|'Default'} props.size - Button size variant
 * @param {string} props.label - Button text label
 * @param {function} [props.onClick] - Click event handler
 * @param {boolean} [props.state=true] - If false, disables the button
 * @param {JSX.Element} [props.icon] - Optional icon to display
 * @param {'left'|'right'} [props.iconPosition='left'] - Icon position relative to label
 * @param {string} [props.width] - Custom width (used if size is 'Default')
 * @param {string} [props.height] - Custom height (used if size is 'Default')
 * @param {string} [props.fontSize] - Custom font size (used if size is 'Default')
 * 
 * @returns {JSX.Element} A styled button with optional icon and custom styles
 */
const FilledButton = ({
  size,
  label,
  onClick,
  state = true,
  icon,
  iconPosition = 'left',
  width,
  height,
  fontSize
}) => {
  // Check if the button is using custom styling (Default size)
  const isDefault = size === 'Default';

  // Determine if the button is disabled
  const isDisabled = !state;

  // Generate dynamic class name based on size and state
  const className = `filledButton--${size}--${isDisabled ? 'disabled' : 'enabled'}`;

  // Apply inline custom styles only for the 'Default' size variant
  const customStyle = isDefault
    ? {
      ...(width && {width}),
      ...(height && {height}),
      ...(fontSize && {fontSize})
    }
    : undefined;

  return (
    <div className='filled-button'>
      <button
        type='button'
        className={className}
        style={customStyle}
        onClick={onClick}
        disabled={isDisabled}
      >
        {/* Show icon on the left (if provided) */}
        {icon && iconPosition === 'left' && <span className='__icon'>{icon}</span>}

        {/* Label text */}
        <span className='__label'>{label}</span>

        {/* Show icon on the right (if provided) */}
        {icon && iconPosition === 'right' && <span className='__icon'>{icon}</span>}
      </button>
    </div>
  );
};

// Prop validation
FilledButton.propTypes = {
  'size':PropTypes.oneOf (['Small', 'Medium', 'Large', 'Default']).isRequired,
  'label':PropTypes.string.isRequired,
  'onClick':PropTypes.func,
  'state':PropTypes.bool,
  'icon':PropTypes.element,
  'iconPosition':PropTypes.oneOf (['left', 'right']),
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string
};

export default FilledButton;
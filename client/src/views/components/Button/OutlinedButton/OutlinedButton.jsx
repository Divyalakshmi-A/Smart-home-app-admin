import PropTypes from 'prop-types';
import './OutlinedButton.scss';

/**
 * OutlinedButton component
 * 
 * A reusable, styled outlined button supporting size variants, icon placement,
 * dynamic inline styles (width, height, fontSize), and disabled state.
 * 
 * @component
 * @param {Object} props
 * @param {'Small'|'Medium'|'Large'|'Default'} props.size - Button size variant
 * @param {string} props.label - Button text label
 * @param {function} [props.onClick] - Click event handler
 * @param {boolean} [props.state=true] - If false, disables the button
 * @param {JSX.Element} [props.icon] - Optional icon element
 * @param {'left'|'right'} [props.iconPosition='left'] - Icon position relative to the label
 * @param {string} [props.width] - Custom width (for 'Default' size)
 * @param {string} [props.height] - Custom height (for 'Default' size)
 * @param {string} [props.fontSize] - Custom font size (for 'Default' size)
 * 
 * @returns {JSX.Element} A customizable outlined button
 */
const OutlinedButton = ({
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
  const isDefault = size === 'Default';
  const isDisabled = !state;

  // Dynamic class naming convention based on props
  const className = `outlinedButton--${size}--${isDisabled ? 'disabled' : 'enabled'}`;

  const customStyle = isDefault
    ? {
      ...(width && {width}),
      ...(height && {height}),
      ...(fontSize && {fontSize})
    }
    : undefined;

  return (
    <div className='outlined-button'>
      <button
        type='button'
        className={className}
        style={customStyle}
        onClick={onClick}
        disabled={isDisabled}
      >
        {icon && iconPosition === 'left' && <span className='__icon'>{icon}</span>}
        <span className='__label'>{label}</span>
        {icon && iconPosition === 'right' && <span className='__icon'>{icon}</span>}
      </button>
    </div>
  );
};

OutlinedButton.propTypes = {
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

export default OutlinedButton;
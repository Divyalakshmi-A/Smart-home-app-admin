import PropTypes from 'prop-types';
import './Button.scss';

/**
 * Multi-purpose Button component:
 * - Default, Checkbox, Radio, Toggle types
 * - Small, Medium, Large, Default sizes
 * - Filled/Outlined styles
 * - Enabled/Disabled state
 * - Optional icons (left/right)
 */
const Button = ({
  type = 'default',
  size = 'Default',
  label,
  width,
  height,
  fontSize,
  icon,
  iconPosition = 'left',
  onClick,
  isEnabled = true,
  isFilledButton = true,
  name,
  checked,
  onChange,
  options = []
}) => {
  PropTypes.checkPropTypes (Button.propTypes, {
    type, size, label, width, height, fontSize, icon, iconPosition,
    onClick, isEnabled, isFilledButton, name, checked, onChange, options
  }, 'prop', 'Button');

  const commonStyle = {
    width,
    height,
    fontSize
  };

  const handleToggleChange = (e) => {
    if (isEnabled) e.checked=true;
    else e.checked=false;
  };

  if (type === 'checkbox') {
    return (
      <label className={`checkbox-wrapper ${isEnabled ? 'enabled' : 'disabled'}`} style={commonStyle}>
        <input
          type='checkbox'
          checked={checked}
          disabled={!isEnabled}
          onChange={onChange}
        />
        <span className='custom-box' />
        <span className='checkbox-label'>{label}</span>
      </label>
    );
  }

  // Dynamic radio group rendering
  if (type === 'radio' && options.length) {
    return (
      <div className={`radio-group-wrapper ${isEnabled ? 'enabled' : 'disabled'}`} style={commonStyle}>
        {options.map ((option, index) => (
          <label key={index} className='radio-wrapper'>
            <input
              type='radio'
              name={name}
              value={option}
              disabled={!isEnabled}
              onChange={() => onChange ?.(option)}
            />
            <span className='custom-circle' />
            <span className='radio-label'>{option}</span>
          </label>
        ))}
      </div>
    );
  }

  if (type === 'toggle') {
    return (
      <label className={`toggle-wrapper ${isEnabled ? '' : 'disabled'}`} style={commonStyle}>
        <input
          type='checkbox'
          checked={checked}
          onChange={handleToggleChange}
          disabled={!isEnabled}
        />
        <span className='slider' />
        <span className='toggle-label'>{label}</span>
      </label>
    );
  }


  return (
    <div className='button-component-main-container'>
      <button
        className={`button-component ${size} ${isEnabled ? 'enabled' : 'disabled'} ${isFilledButton ? 'filled' : 'outlined'}`}
        onClick={isEnabled ? onClick : undefined}
        disabled={!isEnabled}
        style={commonStyle}
      >
        {icon && iconPosition === 'left' && <span className='__icon'>{icon}</span>}
        <span className='__label'>{label}</span>
        {icon && iconPosition === 'right' && <span className='__icon'>{icon}</span>}
      </button>
    </div>
  );
};

Button.propTypes = {
  'type':PropTypes.oneOf (['default', 'checkbox', 'radio', 'toggle']),
  'size':PropTypes.oneOf (['Small', 'Medium', 'Large', 'Default']),
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string,
  'label':PropTypes.string,
  'icon':PropTypes.element,
  'iconPosition':PropTypes.oneOf (['left', 'right']),
  'onClick':PropTypes.func,
  'isEnabled':PropTypes.bool,
  'isFilledButton':PropTypes.bool,
  'name':PropTypes.string,
  'checked':PropTypes.oneOfType ([PropTypes.bool, PropTypes.string]),
  'onChange':PropTypes.func,
  'options':PropTypes.arrayOf (PropTypes.string)
};

export default Button;

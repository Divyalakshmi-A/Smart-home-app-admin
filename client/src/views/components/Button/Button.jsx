import PropTypes from 'prop-types';

import './Button.scss';

/**
 * Multi-purpose Button component supporting various types, sizes.
 *
 * @component
 * @param {Object} props - Component props
 * @param {'default'|'checkbox'|'radio'|'toggle'} [props.type='default'] - The button variant/type to render
 * @param {'Small'|'Medium'|'Large'|'Default'} [props.size='Default'] -  The size of the button. Use 'Small', 'Medium', or 'Large' for predefined sizes, or leave as 'Default' to apply a custom or default size.
 * @param {string} props.label                          - The text label displayed inside the button
 * @param {string} [props.width]                        - Custom width (CSS string)
 * @param {string} [props.height]                       - Custom height (CSS string)
 * @param {string} [props.fontSize]                     - Custom font size (CSS string)
 * @param {React.ReactElement} [props.icon]             - Optional icon element
 * @param {'left'|'right'} [props.iconPosition='left']  - Position of the icon relative to the label
 * @param {Function} [props.onClick]                    - Click event handler
 * @param {boolean} [props.isEnabled=true]              - Whether the button/input is enabled
 * @param {boolean} [props.isFilledButton=true]         - Whether the button uses filled styling vs outlined
 * @param {string} [props.name]                         - Name attribute for radio inputs
 * @param {boolean|string} [props.checked]              - Checked state for checkbox/radio/toggle
 * @param {Function} [props.onChange]                   - Change event handler for inputs
 * @param {string[]} [props.options=[]]                 - Options array for dynamic radio group
 * @param {string} [fontColor] - Font/text color for the button. Applicable to both filled and outlined default buttons.
 * @param {string} [outlineColor] - Border color for outlined buttons. Only used when `isFilledButton` is false.
 * @param {string} [backgroundColor] - Background color for filled default buttons. Only used when `isFilledButton` is true.
 * 
 * @returns {JSX.Element|null} The rendered Button component or null if hidden.
 * 
 * @example
 * Default Filled Button:
 * <Button
 *   type="default"                        // Default button type
 *   label="Submit"                        // Button label text
 *   onClick={() => console.log('Clicked')} // Click handler
 *   isEnabled={true}                      // Button enabled state
 *   isFilledButton={true}                 // Use filled style
 *   fontColor="#ffffff"                   // Text color
 *   backgroundColor="#007bff"             // Filled button background
 *   outlineColor="#007bff"                // Border color for outline (used if not filled)
 * />
 * 
 * Toggle Switch:
 * <Button
 *   type="toggle"                         // Toggle input type
 *   label="Enable Notifications"         
 *   checked={false}                       // Toggle checked state
 *   onChange={(e) => console.log(e.target.checked)} // Change handler
 *   isEnabled={true}                      // Toggle enabled state
 * />
 * 
 * Radio Buttons:
 * <Button
 *   type="radio"                          // Radio button type
 *   name="gender"                         // Radio group name
 *   options={['Male', 'Female']}          // Radio options
 *   onChange={(value) => console.log('Selected:', value)} // Option select handler
 *   isEnabled={true}                      // Enabled state
 * />
 * 
 * Checkbox:
 * <Button
 *   type="checkbox"                       // Checkbox input type
 *   label="Accept Terms"                  // Checkbox label
 *   checked={true}                        // Checkbox checked state
 *   onChange={(e) => console.log(e.target.checked)} // Change handler
 *   isEnabled={true}                      // Checkbox enabled state
 * />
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
  options = [],
  fontColor,          
  outlineColor,        
  backgroundColor     
}) => {
  // PropTypes runtime validation
  PropTypes.checkPropTypes (Button.propTypes, {
    type, size, label, width, height, fontSize, icon, iconPosition,
    onClick, isEnabled, isFilledButton, name, checked, onChange, options
  }, 'prop', 'Button');

  // Common inline styles
  const commonStyle = {
    width,
    height,
    fontSize,
    ...(type === 'default' && {
      'color':fontColor,
      'backgroundColor':isFilledButton ? backgroundColor : 'transparent',
      'border':!isFilledButton && outlineColor ? `2px solid ${outlineColor}` : undefined
    }),
    ...(isEnabled === false && !isFilledButton && {
      'color':fontColor,
      'backgroundColor':'transparent',
      'border':outlineColor ? `2px solid ${outlineColor}` : undefined,
      'opacity':0.5,
      'cursor':'not-allowed'
    })
  };

  // Render a checkbox input when the type is 'checkbox' 
  if (type === 'checkbox') {
    return (
      <label
        className={`checkbox-wrapper ${isEnabled ? 'enabled' : 'disabled'}`}
        style={commonStyle}
      >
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

  // Render a styled checkbox input when the type is 'radio' 
  if (type === 'radio' && options.length) {
    return (
      <div
        className={`radio-group-wrapper ${isEnabled ? 'enabled' : 'disabled'}`}
        style={commonStyle}
      >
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

  // Render a styled checkbox input when the type is 'toggle'
  if (type === 'toggle') {
    return (
      <label
        className={`toggle-wrapper ${isEnabled ? '' : 'disabled'}`}
        style={commonStyle}
      >
        <input
          type='checkbox'
          checked={checked}
          onChange={onChange}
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
        className={`button-component ${size} ${isEnabled ? 'enabled' : 'disabled'} ${
          isFilledButton ? 'filled' : 'outlined'
        }`}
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

// PropTypes definitions
Button.propTypes = {
  'type':PropTypes.oneOf (['default', 'checkbox', 'radio', 'toggle']),
  'size':PropTypes.oneOf (['Small', 'Medium', 'Large', 'Default']),
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string,
  'label':PropTypes.string.isRequired,
  'icon':PropTypes.element,
  'iconPosition':PropTypes.oneOf (['left', 'right']),
  'onClick':PropTypes.func,
  'isEnabled':PropTypes.bool,
  'isFilledButton':PropTypes.bool,
  'name':PropTypes.string,
  'checked':PropTypes.oneOfType ([PropTypes.bool, PropTypes.string]),
  'onChange':PropTypes.func,
  'options':PropTypes.arrayOf (PropTypes.string),
  'fontColor':PropTypes.string,        
  'outlineColor':PropTypes.string,     
  'backgroundColor':PropTypes.string   
};

export default Button;
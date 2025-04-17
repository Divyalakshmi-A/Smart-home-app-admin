import PropTypes from 'prop-types';

import './Button.scss';

/**
 * Button component with :-
 * - Small, Medium, Large and Default size button
 * - Filled and Outlined button
 * - Enabled and Disabled button
 * 
 * @param {Object} props - Props passed to the component
 * @param {String} size - Eg : Small, Medium, Large and Default
 * @param {String} label - Eg : Email Id, Password, Submit, Cancel etc.
 * @param {String} width - Eg : 100px, 200px, 300px etc.
 * @param {String} height - Eg : 100px, 200px, 300px etc.
 * @param {String} fontSize - Eg : 12px, 14px, 16px etc.
 * @param {Function} onClick - Function to be called on button click
 * @param {Boolean} isEnabled - Enabled and Disabled
 * @param {Boolean} isFilledButton - Filled and Outlined
 * @returns {Component} - Button
 */
const Button = (props) => {

  // This is used to check the props passed to the component and throw error if any prop is invalid
  PropTypes.checkPropTypes (Button.propTypes, props, 'prop', 'Button');

  return (
    <div className='button-component-main-container'>

      {/* Button */}
      <button
        className={`button-component ${props.size} ${props.isEnabled ? 'enabled' : 'disabled'} ${props.isFilledButton ? 'filled' : 'outlined'}`}
        onClick={props.isEnabled ? props.onClick : undefined}
        disabled={!props.isEnabled}
      >{props.label}
      </button>
    </div>
  );
};

// PropTypes for the Button component
Button.propTypes = {
  'size':PropTypes.oneOf (['Small', 'Medium', 'Large', 'Default']).isRequired,
  'width':PropTypes.string,
  'height':PropTypes.string,
  'fontSize':PropTypes.string,
  'label':PropTypes.string.isRequired,
  'onClick':PropTypes.func,
  'isEnabled':PropTypes.bool.isRequired,
  'isFilledButton':PropTypes.bool.isRequired
};

export default Button;
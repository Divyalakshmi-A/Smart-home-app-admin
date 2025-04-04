import './Button.css';
import PropTypes from 'prop-types';

/**
 * Button component with :-
 * - Small, Medium, Large and Default size button
 * - Filled and Outlined button
 * - Enabled and Disabled button
 * 
 * @param {Object} props 
 * @param {String} size
 * @param {String} label
 * @param {String} width
 * @param {String} height
 * @param {String} fontSize
 * @param {Function} onClick
 * @param {Boolean} isEnabled
 * @param {Boolean} isFilledButton
 * @returns 
 */
const Button = (props) => {

  // This is used to check the props passed to the component and throw error if any prop is invalid
  PropTypes.checkPropTypes (Button.propTypes, props, 'prop', 'Button');

  return (
    <div className='button-component-main-container'>
      <button
        className={`button-component ${props.size} ${props.isEnabled ? 'enabled' : 'disabled'} ${props.isFilledButton ? 'filled' : 'outlined'}`}
        onClick={props.isEnabled ? props.onClick : undefined}
        disabled={!props.isEnabled}
      >{props.label}</button>
    </div>
  );
};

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
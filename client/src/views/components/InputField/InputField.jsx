import PropTypes from 'prop-types';
import './InputField.css';
import {FaEye, FaEyeSlash} from 'react-icons/fa';
import {useState} from 'react';

/**
 * Input Field component with :-
 * - Regex check for the value entered in the input field
 * - Text, Password and Description type input field
 * - Password visibility toggle for password type input field
 * - Error message for invalid input value
 * - Focus and Blur effect for the input field
 * 
 * @param {Object} props
 * @param {String} placeholder
 * @param {String} type
 * @param {String} width
 * @param {String} min
 * @param {String} max
 * @param {Boolean} isRequired
 * @param {Boolean} isEnabled
 * @param {RegExp} regex
 * @returns {Component}
 */
const InputField = (props) => {

  const [showPassword, setShowPassword] = useState (false);
  const [value, setValue] = useState ('');
  const [displayError, setDisplayError] = useState (false);
  const [isFocused, setIsFocused] = useState (false);

  // This is used to check the props passed to the component and throw error if any prop is invalid
  PropTypes.checkPropTypes (InputField.propTypes, props, 'prop', 'InputField');

  // Regex check for the value entered in the input field
  const valueRegexCheck = (data) => {
    const regex = props?.regex;
    return regex.test (data);
  };

  // Handler for the input field value change
  const onChangedHandler = (e) => {
    const data = e.target.value;
    setValue (data);

    if(data !== '') {
      if(!valueRegexCheck (data)) {
        setDisplayError (true);
      } else {
        setDisplayError (false);
      }
    }else {
      setDisplayError (false);
    }
    props.getData (data);
  };

  return (
    <div className='inputField-component-main-container'>
      <div className={`inputFieldDiv ${isFocused ? 'focused' : 'notFocused'}`} style={{'width':props.width}}>
        <input
          placeholder={props.placeholder}
          type={props.type === 'password' ? showPassword ? 'text' : 'password' : props.type}
          onChange={onChangedHandler}
          className={`inputField ${displayError ? 'red' : 'default'}`}
          maxLength={props?.maxLength}
          minLength={props?.minLength}
          required={props?.isRequired}
          disabled={props?.isEnabled}
          onBlur={() => setIsFocused (false)}
          onFocus={() => setIsFocused (true)}
          value={value}
        ></input>
        {
          props.type === 'password'
            ? <div className='passwordIcon' onClick={() => setShowPassword (!showPassword)}>
              {
                showPassword
                  ? <FaEye className='eyeIcon' /> 
                  : <FaEyeSlash className='eyeIcon' />
              }
            </div>
            : null
        }
      </div>
      {
        displayError 
          ? <text className='inputFieldError'>Invalid value</text>
          : null
      }
    </div>
  );
};

InputField.propTypes = {
  'placeholder':PropTypes.string.isRequired,
  'type':PropTypes.oneOf (['text', 'password', 'description']).isRequired,
  'isRequired':PropTypes.bool,
  'isEnabled':PropTypes.bool,
  'regex':PropTypes.instanceOf (RegExp),
  'width':PropTypes.string,
  'min':PropTypes.string,
  'max':PropTypes.string,
  'getData':PropTypes.func
};

export default InputField;
import {useState} from 'react';

import PropTypes from 'prop-types';
import {FaEye, FaEyeSlash} from 'react-icons/fa';

import './InputField.scss';

/**
 * Input Field component with :-
 * - Regex check for the value entered in the input field
 * - Text, Password and Description type input field
 * - Password visibility toggle for password type input field
 * - Error message for invalid input value
 * - Focus and Blur effect for the input field
 * 
 * @param {Object} props - Props passed to the component
 * @param {String} placeholder - Eg: 'Enter your name'
 * @param {String} type - Eg: 'text', 'password', 'description'
 * @param {String} width - Eg: '100px', '200px', '300px' etc.
 * @param {String} min - Eg: '1', '2', '3' etc.
 * @param {String} max - Eg: '1', '2', '3' etc.
 * @param {Boolean} isRequired - Eg: true, false
 * @param {Boolean} isEnabled - Eg: true, false
 * @param {RegExp} regex - Regex for the value entered in the input field
 * @param {String} errMsg - Regex error message
 * @returns {Component} - InputField
 */
const InputField = (props) => {

  const [showPassword, setShowPassword] = useState (false);
  const [value, setValue] = useState ('');
  const [isFocused, setIsFocused] = useState (false);
  const [displayError, setDisplayError] = useState (false);

  // This is used to check the props passed to the component and throw error if any prop is invalid
  PropTypes.checkPropTypes (InputField.propTypes, props, 'prop', 'InputField');

  // Regex check for the value entered in the input field
  const valueRegexCheck = (data) => {
    const regex = props?.regex;
    return regex.test (data);
  };

  // Handler for the input field value change
  const onChangedHandler = (e) => {
    if (displayError) setDisplayError (false);
    const data = e.target.value;
    setValue (data);

    if(!data) {
      setDisplayError (false);
    }
    
    const isValid = valueRegexCheck (data);
    if(!isValid) {
      setDisplayError (true);
    } else {
      setDisplayError (false);
    }
    props.getData (data, isValid);
  };

  return (
    <div className='inputField-component-main-container'>
      <div className={`inputFieldDiv ${isFocused ? 'focused' : 'notFocused'}`} style={{'width':props.width}}>

        {/* Input */}
        <input
          placeholder={props.placeholder}
          type={props.type === 'password' ? showPassword ? 'text' : 'password' : props.type}
          onChange={onChangedHandler}
          className={`inputField ${displayError ? 'red' : 'default'}`}
          maxLength={props?.maxLength}
          minLength={props?.minLength}
          required={props?.isRequired}
          disabled={!props?.isEnabled}
          onBlur={() => setIsFocused (false)}
          onFocus={() => setIsFocused (true)}
          value={value}
        ></input>
        {/* Suffix Icon */}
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
      {/* Error Text */}
      {
        displayError 
          ? <text className='inputFieldError'>{props?.errMsg ? props?.errMsg : 'Invalid value'}</text>
          : null
      }
    </div>
  );
};

// PropTypes for the InputField component
InputField.propTypes = {
  'placeholder':PropTypes.string.isRequired,
  'type':PropTypes.oneOf (['text', 'password', 'description']).isRequired,
  'isRequired':PropTypes.bool,
  'isEnabled':PropTypes.bool,
  'regex':PropTypes.instanceOf (RegExp),
  'width':PropTypes.string,
  'min':PropTypes.string,
  'max':PropTypes.string,
  'getData':PropTypes.func,
  'errMsg':PropTypes.string
};

export default InputField;
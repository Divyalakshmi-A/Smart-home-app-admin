import {useState} from 'react';

import axios from 'axios';
import {FaEye, FaEyeSlash} from 'react-icons/fa';
import {useNavigate} from 'react-router-dom';

import loginImage from '../../../assets/logos/SumatoConnectLightThemeLogo.png';
import './login.css';

const LoginPage = () => {

  const [emailId, setEmailId] = useState ('');
  const [password, setPassword] = useState ('');
  const [isFocused, setIsFocused] = useState (false);
  const [showPassword, setShowPassword] = useState (false);
  const [showEmailError, setShowEmailError] = useState (false);
  const [showPasswordError, setShowPasswordError] = useState (false);

  // Initialize the Navigation Component
  const navigate = useNavigate ();

  // Email id regex validation handler
  const isEmailValid = (emailValue) => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test (emailValue);
  };

  // Password regex validation handler
  const isPasswordValid = (passwordValue) => {
    const passwordRegex = /^\S{8,16}$/;
    return passwordRegex.test (passwordValue);
  };

  // Email value handler
  const validateEmailID = (e) => {

    // Retrieve the email address and update the useState
    const value = e.target.value;
    setEmailId  (value);

    /**
     * Email Error Text visible scenario :
     * - If regex validation fails
     * Email Error Text invisible scenario :
     * - No error from regex validation
     * - No value from the Text field
     */
    if(value !== ''){
      if(!isEmailValid (value)) {
        setShowEmailError (true);
      }else{
        setShowEmailError (false);
      }
    }else{
      setShowEmailError (false);
    }
  };

  // password value handler
  const validatePassword = (e) => {

    // Retrieve the password and update the useState
    const value = e.target.value;
    setPassword  (value);

    /**
     * password Error Text visible scenario :
     * - If regex validation fails
     * password Error Text invisible scenario :
     * - No error from regex validation
     * - No value from the Text field
     */
    if(value !== ''){
      if(!isPasswordValid (value)) {
        setShowPasswordError (true);
      }else{
        setShowPasswordError (false);
      }
    }else{
      setShowPasswordError (false);
    }
  };

  // Login button handler
  const loginButtonHandler = async () => {

    // Both email and password value are required
    if(emailId !== '' && password !== ''){

      // Setting up body and header Object
      const body = {
        'email_Id':emailId,
        'password':password
      };
      const header = {
        'Content-Type':'application/json'
      };
  
      try {

        // Making API request
        await axios.post (
          'http://localhost:3002/api/admin/login',
          body,
          header
        ).then ((value) => {

          // Store the token in local storage and navigate to home page
          localStorage.setItem ('token', value.data.token);
          navigate ('/home');
        }).catch ((err) => {

          // Show error message if login fails
          alert (`Error : ${err.response.data.error}`);
        });
      } catch (error) {

        // Show error message if unsuccessful API request
        alert (`UnExpected Error : ${error}`);
      }
    }else{

      // Show error message if email or password is not provided
      alert ('Please fill email id and password');
    }
  };

  return (
    <div className='loginMainContainer'>
      <img className='loginImage' src={loginImage} alt='Summato Connect'></img>
      <h1 className='loginTitle'>Sign in</h1>
      <input
        className='loginEmailTextField'
        type='email' 
        placeholder='Email Id' 
        value={emailId} 
        onChange={validateEmailID}
      ></input>
      {
        showEmailError
          ? <div className='emailErrorTextDiv'><text className='emailErrorText'>Please enter valid email id</text></div>
          : null
      }
      <div className={`loginPasswordDiv${isFocused ? '-border-active' : ''}`}>
        <input 
          className='loginPasswordTextField' 
          type={showPassword ? 'password' : 'text'}
          placeholder='Password' 
          value={password} 
          onChange={validatePassword}
          onFocus={() => setIsFocused (true)}
          onBlur={() => setIsFocused (false)}
        ></input>
        {
          showPassword 
            ? <FaEyeSlash onClick={() => setShowPassword (false)} className='loginPassEyeCloseIcon' />
            : <FaEye onClick={() => setShowPassword (true)} className='loginPassEyeOpenIcon' />
        }
      </div>
      {
        showPasswordError
          ? <div className='passwordErrorTextDiv'><text className='passwordErrorText'>Please enter valid password</text></div>
          : null
      }
      <div className='forgetPasswordDiv'>
        <text className='forgetPassword'>Forget Password ?</text>
      </div>
      <button className='loginButton' onClick={loginButtonHandler}>login</button>
    </div>
  );
};

export default LoginPage;
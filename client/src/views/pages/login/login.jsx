import {useState} from 'react';

import {useNavigate} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';

import loginService from '../../../services/login/login-service';

import Button from '../../components/Button/Button';
import InputField from '../../components/InputField/InputField';
import regex from '../../../utilities/regex.js';

import loginImage from '../../../assets/logos/SumatoConnectLightThemeLogo.png';

import './login.scss';

/**
 * Login page for admin users.
 * Renders a form that allows administrators to log into the application.
 * 
 * @returns {JSX.Element} of rendered login page component
 */
const LoginPage = () => {

  const [emailId, setEmailId] = useState ('');
  const [password, setPassword] = useState ('');

  // Initialize the Navigation Component
  const navigate = useNavigate ();

  // Login button handler
  const loginButtonHandler = async () => {
    await loginService (emailId, password, navigate);
  };

  return (
    <div className='loginMainContainer'>
      <img className='loginImage' src={loginImage} alt='Sumato Connect'></img>
      <h1 className='loginTitle'>Sign in</h1>
      <InputField
        placeholder='email id'
        regex={regex.emailId.pattern}
        errMsg={regex.emailId.message}
        type='text'
        isRequired={true}
        width='300px'
        getData={(data) => setEmailId (data)}
      />
      <InputField 
        placeholder='password'
        regex={regex.password.pattern}
        errMsg={regex.password.message}
        type='password'
        isRequired={true}
        width='300px'
        getData={(data) => setPassword (data)}
      />
      <div className='forgetPasswordDiv'>
        <text className='forgetPassword'>Forget Password ?</text>
      </div>
      <div className='loginButtonDiv'>
        <Button onClick={loginButtonHandler} isEnabled={true} size='Small' isFilledButton={true} label='Login'/>
      </div>
      <ToastContainer />
    </div>
  );
};

export default LoginPage;
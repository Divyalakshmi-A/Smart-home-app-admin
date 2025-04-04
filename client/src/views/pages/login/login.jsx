import {useState} from 'react';

import {useNavigate} from 'react-router-dom';
import {ToastContainer} from 'react-toastify';

import loginService from '../../../services/login/login-service';

import Button from '../../components/Button/Button';
import InputField from '../../components/InputField/InputField';

import loginImage from '../../../assets/logos/SumatoConnectLightThemeLogo.png';

import './login.scss';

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
        regex={/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/}
        type='text'
        isRequired={true}
        width='300px'
        getData={(data) => setEmailId (data)}
      />
      <InputField 
        placeholder='password'
        regex={/^\S{8,16}$/}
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
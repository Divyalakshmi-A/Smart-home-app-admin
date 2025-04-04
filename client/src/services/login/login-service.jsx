import axios from 'axios';
import Toast from '../../views/components/Toast/Toast';

const loginService = async (emailId, password, navigate) => {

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
      const backendUrl = import.meta.env.VITE_BACKEND_ENDPOINT;
  
      // Making API request
      await axios.post (
        `${backendUrl}/admin/login`,
        body,
        header
      ).then ((value) => {
        Toast (value.data.message, 'Success');
        localStorage.setItem ('token', value.data.token);
        setInterval (() => {
          navigate ('/home');
        }, 2500);
      }).catch ((err) => {
        Toast (err.response.data.error, 'Error');
      });
    } catch (error) {
      Toast (error.message, 'Error');
    }
  }else{
    Toast ('Email ID and Password are required', 'Warning');
  }
};

export default loginService;
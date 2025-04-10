import axios from 'axios';

import Toast from '../../views/components/Toast/Toast';

/**
 * Api service to handle login functionality
 * 
 * @param {String} emailId 
 * @param {String} password 
 * @param {Function} navigate 
 */
const loginService = async (emailId, password, navigate) => {

  // console.log (emailId, password);

  // Both email and password value are required
  if(!emailId && !password){
    Toast ('Email ID and Password are required', 'Warning');
    return;
  }

  // Setting up body and header Object
  const body = {
    'email_Id':emailId,
    'password':password
  };
  const header = {
    'Content-Type':'application/json'
  };
  
  try {

    // Accessing URL from env file
    const handymanSrvURL = import.meta.env.VITE_HANDYMAN_SRV_URL;

    // Making API request
    axios.post (
      `${handymanSrvURL}/api/admin/login`,
      body,
      header
    ).then ((value) => {
      Toast (value.data.message, 'Success');

      // Storing token in local storage
      localStorage.setItem ('token', value.data.token);

      // Creating a time delay of 2.5 seconds before navigating to home page
      // This is to give time to the user to read the success message from toast
      setInterval (() => {
        navigate ('/');
      }, 2500);
    }).catch ((err) => {
      Toast (err.response.data.error, 'Error');
    });
  } catch (error) {
    Toast (error.message, 'Error');
  }
};

export default loginService;
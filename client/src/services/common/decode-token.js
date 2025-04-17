import axios from 'axios';
import Toast from '../../views/components/Toast/Toast';

/**
 * Get the token from local storage and calling decode token to validate the token.
 * 
 * @returns {Object} res props => message, isValid and role
 */
const decodeToken = async () => {
  try {
    
    // Accessing token from local storage
    const token = localStorage.getItem ('token');
    if (!token) Toast ('Unauthorized Access', 'Error');

    // Creating header Object
    const header = {
      'Content-Type':'application/json',
      'Authorization':`Bearer ${token}`
    };

    // Accessing URL from env file
    const handymanSrvURL = import.meta.env.VITE_HANDYMAN_SRV_URL;
    
    // Calling decode token method to validate the token
    const decodeData = await axios.post (
      `${handymanSrvURL}/api/decode-token`,
      {},
      {
        'headers':header
      }
    );

    return decodeData.data;
  } catch (error) {
    Toast ('Access denied', 'Error');
    throw error;
  }
};

export default decodeToken;
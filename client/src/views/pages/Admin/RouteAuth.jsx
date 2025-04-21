import {useEffect, useState} from 'react';
import decodeToken from '../../../services/common/decode-token';
import {Navigate} from 'react-router-dom';

/**
 * Method to check of the route(page) is accessible for the user permission
 * Level based on the role in the token  
 * - Calling decode token to validate the token
 * - Token is Valid and role is what is being requested then allow nav.
 * - Token is not valid nav to login.
 * - Also have Loading screen when these condition is checked.
 * 
 * @param {String} allowRole
 * @param {JSX.Element} children 
 * @returns {JSX.Element}
 */
const RouteAuth = ({allowRole, children}) => {

  const [isAllowed, setIsAllowed] = useState (true);
  const [isLoading, setIsLoading] = useState (false);

  useEffect (() => {

    // To Check if the token is valid or not and trigger nav and loading
    const validateToken = async () => {

      // Start loading
      setIsLoading (true);
      try {

        // Calling decode token to validate token
        const response = await decodeToken ();
  
        if(response.isValid && response.role === allowRole) {
          setIsAllowed (true);
          setIsLoading (false);
        } else {
          setIsAllowed (false);
          setIsLoading (false);
        }
      } catch (error) {
        setIsAllowed (false);
        setIsLoading (false);
        throw error;
      }
    };

    validateToken ();
  }, [allowRole]);

  if (isLoading) return <div><h1>Loading...</h1></div>;
  if (isAllowed) return children;
  else return <Navigate to='/login' replace />;  
};

export default RouteAuth;
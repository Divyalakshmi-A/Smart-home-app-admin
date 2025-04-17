import {Component, useEffect, useRef, useState} from 'react';

import {useNavigate} from 'react-router-dom';
import {FaUser, FaSignOutAlt} from 'react-icons/fa';
import {FaGear} from 'react-icons/fa6';

import logo from '../../../assets/logos/SumatoConnectDarkThemeLogo.png';

import './Header.scss';

/**
 * Header component that displays the logo and user profile icon.
 * It allows the user to navigate to the home page and shows a dropdown menu with settings and logout options.
 * 
 * @returns {Component} Header component 
 */
const Header = () => {

  const [showProfileOption, setShowProfileOption] = useState (false);

  // Initialize a useRef hook
  const dropdownRef = useRef ();

  // Initialize the useNavigate hook
  const navigate = useNavigate ();

  // Function to handle the click event outside of the profile div
  const handleOutsideClick = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains (event.target)) {
      setShowProfileOption (false);
    }
  };

  // Function to handle the logout action
  // It removes the token from local storage and navigates to the login page
  const handleLogout = () => {
    const token = localStorage.getItem ('token');
    if (token) {
      localStorage.removeItem ('token');
      navigate ('/login');
    } else {
      navigate ('/login');
    }
  };

  useEffect (() => {

    // Adding a global click event listener to handle clicks outside the dropdown
    document.addEventListener ('mousedown', handleOutsideClick);
    return () => {

      // Removing the event listener when the dropdown unmounts/closes
      document.removeEventListener ('mousedown', handleOutsideClick);
    };
  }, []);

  return (
    <div className='headerMainContainer'>

      {/* Application Logo */}
      <div className='headerLogoDiv' onClick={() => navigate ('/')}>
        <img src={logo} alt='Sumato Connect' className='headerLogo' />
      </div>

      {/* Application Title */}
      <div>
        <text className='headerMiddleText'>Admin Portal</text>
      </div>

      {/* Profile Icon */}
      <div ref={dropdownRef} className='profileIconWrapper'>
        <div className='headerUserIconDiv' onClick={() => setShowProfileOption (!showProfileOption)}>
          <FaUser className='headerUserIcon'/>
        </div>
        {
          showProfileOption && (
            <div className='headerProfileOptionContainer'>
              <div className='profileSettingDiv'>
                <FaGear className='profileOptionIcon'/>
                <text className='profileOptionText'>Setting</text>
              </div>
              <div className='profileLogoutDiv' onClick={handleLogout}>
                <FaSignOutAlt className='profileOptionIcon'/>
                <text className='profileOptionText'>Logout</text>
              </div>
            </div>
          )
        }
      </div>
    </div>
  );
};

export default Header;
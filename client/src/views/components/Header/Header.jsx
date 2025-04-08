import {useState} from 'react';

import {useNavigate} from 'react-router-dom';
import {FaUser, FaSignOutAlt, FaGasPump} from 'react-icons/fa';

import logo from '../../../assets/logos/SumatoConnectDarkThemeLogo.png';

import './Header.scss';

const Header = () => {

  const [showProfileOption, setShowProfileOption] = useState (false);

  const navigate = useNavigate ();

  return (
    <div className='headerMainContainer'>
      <div className='headerLogoDiv' onClick={() => navigate ('/')}>
        <img src={logo} alt='Sumato Connect' className='headerLogo' />
      </div>
      <div className='profileIconWrapper'>
        <div className='headerUserIconDiv' onClick={() => setShowProfileOption (!showProfileOption)}>
          <FaUser className='headerUserIcon'/>
        </div>
        {
          showProfileOption && (
            <div className='headerProfileOptionContainer'>
              <div className='profileSettingDiv'>
                <FaGasPump className='profileOptionIcon'/>
                <text className='profileOptionText'>Setting</text>
              </div>
              <div className='profileLogoutDiv'>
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
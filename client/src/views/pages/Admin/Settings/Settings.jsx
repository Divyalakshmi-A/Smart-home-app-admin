import {useNavigate} from 'react-router-dom';
import {HiMiniWrenchScrewdriver} from 'react-icons/hi2';
import {TbCurrencyDollar} from 'react-icons/tb';
import './Settings.scss';
const Settings = () => {

  const navigate = useNavigate ();

  const goToServiceConfig = () => {
    navigate ('/settings/service-config');
  };

  return (
    <>
      <h1 className='settings-title'>Settings</h1>
      <div className='settings-container'>
        <div className='settings-section' onClick={goToServiceConfig}>
          <div className='settings-section__header'>
            <div className='settings-section__icon'>
              <HiMiniWrenchScrewdriver />
            </div>
            <h2 className='settings-section__title'>Service Configuration</h2>
          </div>
          <p className='settings-section__text'>
            Create a new service using the specified settings configuration
          </p>
        </div>

        <div className='settings-section'>
          <div className='settings-section__header'>
            <div className='settings-section__icon'>
              <TbCurrencyDollar />
            </div>
            <h2 className='settings-section__title'>App Configuration</h2>
          </div>
          <p className='settings-section__text'>
            Add an app configuration here
          </p>
        </div>

      </div>
    </>
  );
};

export default Settings;
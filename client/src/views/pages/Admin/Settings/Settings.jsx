import {useNavigate} from 'react-router-dom';
import {HiMiniWrenchScrewdriver} from 'react-icons/hi2';
import {TbCurrencyDollar} from 'react-icons/tb';

import './Settings.scss';

/**
 * Settings component for the admin.
 * Renders a settings page with options for service and app configuration.
 * 
 * @returns {JSX.Element} of rendered settings component
 */
const Settings = () => {
  const navigate = useNavigate ();

  // settingsOptions is used to define the list of setting cards to display on the settings page, including their text, icon, route, and container class.
  const settingsOptions = [
    {
      'id':1,
      'title':'Service Configuration',
      'description':'Create a new service using the specified settings configuration',
      'icon':HiMiniWrenchScrewdriver,
      'navPath':'/settings/service-config'
      // 'containerClass':'settings-main__sub-container-section-one'
    },
    {
      'id':2,
      'title':'App Configuration',
      'description':'Add an app configuration here',
      'icon':TbCurrencyDollar,
      'navPath':'/settings/app-config'
      // 'containerClass':'settings-main__sub-container-section-two'
    }
  ];
 
  // Navigates to the specified path when a settings card is clicked
  const handleNavigation = (path) => {
    if (path) navigate (path);
  };

  return (
    <div className='settings-main'>
      <h1 className='settings-main__header'>Settings</h1>
      <div className='settings-main__sub-container'>
        {settingsOptions.map ((option) => (
          <div
            key={option.id}
            className='settings-main__sub-container__section'
            onClick={() => handleNavigation (option.navPath)}
          >
            <div className ='settings-main__sub-container__section__icon-container'>
              <option.icon className='settings-main__sub-container__section__icon-container__icon' />
              <h2 className='settings-main__sub-container__section__icon-container__title'>{option.title}</h2>
            </div>
            <p className='settings-main__sub-container__section__text'>{option.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
import {useState} from 'react';

import {useNavigate} from 'react-router-dom';
import PropTypes from 'prop-types';
import {FaBars, FaAngleDown, FaAngleUp} from 'react-icons/fa';

import './Sidebar.scss';

/**
 * Sidebar component for displaying a collapsible menu with submenu items.
 * - menuItems : is an array of objects containing the icon, text, and submenu items.
 * - The submenu items are displayed when the menu item is clicked.
 * - The sidebar can be expanded or collapsed by clicking the menu icon.
 * - The selected submenu item is highlighted.
 * 
 * @param {Object} menuItems - Eg: [{'icon':<FaUser />, 'text':'Handyman', 'submenu':[{'text':'Review', 'navPath':'/handyman/review', 'icon':<FaRankingStar />}] }]
 * @param {Element} menuItems.icon - Eg: <FaUser />
 * @param {string} menuItems.text - Eg: 'Handyman'
 * @param {Array} menuItems.submenu - Eg: [{'text':'Review', 'navPath':'/handyman/review', 'icon':<FaRankingStar />}]
 * @param {string} menuItems.submenu.text - Eg: 'Review'
 * @param {string} menuItems.submenu.navPath - Eg: '/handyman/review'
 * @param {Element} menuItems.submenu.icon - Eg: <FaRankingStar />
 * @param {Object} props Props passed to the component
 * @returns {Component} Sidebar component
 */
const Sidebar = (props) => {

  const [expandSidebar, setExpandSidebar] = useState (true);
  const [expandMenuItemIndex, setExpandMenuItemIndex] = useState (null);
  const [selectedSubmenuIndex, setSelectedSubmenuIndex] = useState (null);

  // This is used to check the props passed to the component and throw error if any prop is invalid
  PropTypes.checkPropTypes (Sidebar.propTypes, props, 'prop', 'Sidebar');

  // Initialize the useNavigate hook
  const navigate = useNavigate ();

  // Function to handle submenu item click
  const handleSubmenuItemClick = (navPath, index) => {
    setSelectedSubmenuIndex (index);
    navigate (navPath);
  };

  // Function to handle single item click
  const handleSingleItemClick = (navPath, index) => {
    setExpandMenuItemIndex (null); 
    setSelectedSubmenuIndex (index);
    navigate (navPath);
  };

  return (
    <div className={`sidebarMainContainer ${expandSidebar ? 'Expand' : 'Shrink'}`}>

      {/* Menu Icon and Text */}
      <div className='menuContainer'>
        {
          expandSidebar && (
            <text className='menuText'>Menu</text>
          )
        }
        <FaBars className='menuIcon' onClick={() => setExpandSidebar (!expandSidebar)}/>  
      </div>

      {/* Main Menu Container */}
      <div className='menuItemsContainer'>
        {

          // Mapping the menu items to display them in the sidebar
          props?.menuItems.map ((item, index) => {

            // To get the index of the expanded menu item 
            // By checking if the index is equal to the expanded menu item index
            const isExpanded = expandMenuItemIndex === index;
            const hasSubmenu = Array.isArray (item?.submenu) && item.submenu.length > 0;
            
            return (

              // Main Menu
              <div className='menuAndSubmenuContainer' key={index}>
                <div 
                  className={`menuItemDiv ${expandSidebar ? 'Expand' : 'Shrink'}`}
                  onClick={() => {
                    if(hasSubmenu){
                      setExpandMenuItemIndex (() => isExpanded ? null : index);
                    } else {
                      handleSingleItemClick (item?.navPath, index);
                    }
                  }}
                >

                  {/* Main Menu Prefix Icon, Text & Suffix Icon */}
                  <div className='menuItemIcon'>
                    <item.icon />
                  </div>
                  {
                    expandSidebar && (
                      <div className='menuItemText'>
                        {item?.text}
                      </div>
                    )
                  }
                  {
                    hasSubmenu && (
                      <div className='menuItemAngleIcon'>
                        {
                          isExpanded 
                            ? <FaAngleDown />
                            : <FaAngleUp />
                        }
                      </div>
                    )
                  }
                </div>

                {/* SubMenu Container */}
                {hasSubmenu && (
                  <div className={`submenuContainer ${isExpanded ? 'Expand' : 'Shrink'}`}>
                    {

                      // Mapping the submenu items to display them in the sidebar under the menu item
                      // By checking if the menu item is expanded
                      isExpanded && item?.submenu.map ((submenuItem, subMenuIndex) => {
                        return (

                        // SubMenu
                          <div 
                            className={`submenuItemDiv ${expandSidebar ? 'Expand' : 'Shrink'} ${selectedSubmenuIndex === subMenuIndex ? 'Active' : 'InActive'}`}
                            key={subMenuIndex}
                            onClick={() => handleSubmenuItemClick (submenuItem?.navPath, subMenuIndex)}
                          >
                            {/* SubMenu Icon and Text */}
                            <div className='submenuItemIcon'>
                              <submenuItem.icon className='submenu-icon' />
                            </div>
                            {
                              expandSidebar && (
                                <div 
                                  className='submenuItemText'
                                >
                                  {submenuItem?.text}
                                </div>
                              )
                            }
                          </div>
                        );
                      })
                    }
                  </div>
                )
                }
              </div>
            );
          })
        }
      </div>
    </div>
  );
};

// PropTypes for the Sidebar component
Sidebar.propTypes = {
  'menuItems':PropTypes.arrayOf (PropTypes.shape ({
    'icon':PropTypes.element.isRequired,
    'text':PropTypes.string.isRequired,
    'submenu':PropTypes.arrayOf (PropTypes.shape ({
      'text':PropTypes.string.isRequired,
      'navPath':PropTypes.string.isRequired,
      'icon':PropTypes.element.isRequired
    }))
  }))
};

export default Sidebar;
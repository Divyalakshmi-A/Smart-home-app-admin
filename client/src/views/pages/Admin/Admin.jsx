import {Outlet} from 'react-router-dom';
import {FaUser, FaBook, FaUserCog} from 'react-icons/fa';
import {IoSettingsSharp} from 'react-icons/io5';
import {TbLayoutDashboardFilled} from 'react-icons/tb';
import {BiSolidReport} from 'react-icons/bi';
import {HiDocumentCheck, HiUser} from 'react-icons/hi2';


import Header from '../../components/Header/Header';
import Sidebar from '../../components/Sidebar/Sidebar';

import './Admin.scss';

/**
 * This is the main admin component that renders the header, sidebar, and footer with outlet.
 * 
 * @returns {JSX.Element} Admin component
 */
const Admin = () => {

  // Define the menu items for the sidebar
  const menuItemsList = [
    {
      'icon':TbLayoutDashboardFilled,
      'text':'Dashboard',
      'navPath':'/dashboard'
    },
    {
      'icon':HiDocumentCheck,
      'text':'Approval Request',
      'navPath':'/approval-request'
    },
    {
      'icon':BiSolidReport,
      'text':'Reports',
      'submenu':[
        {
          'text':'Handyman',
          'navPath':'/reports/handyman',
          'icon':FaUserCog
        },
        {
          'text':'Bookings',
          'navPath':'/Reports/bookings',
          'icon':FaBook
        },
        {
          'text':'User',
          'navPath':'/Reports/user',
          'icon':FaUser
        }
      ]
    },
    {
      'icon':IoSettingsSharp,
      'text':'Settings',
      'navPath':'/settings'
    }
  ];

  return (
    <div className='staticMainContainer'>
      <Header />
      <div className='staticBodyContainer'>
        <Sidebar
          menuItems={menuItemsList}
        />
        <div className='staticContentContainer'>
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Admin;
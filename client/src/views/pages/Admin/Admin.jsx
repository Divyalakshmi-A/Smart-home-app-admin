import {Outlet} from 'react-router-dom';
import {FaBook, FaUser, FaEye} from 'react-icons/fa';
import {FaRankingStar} from 'react-icons/fa6';

import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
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
      'icon':FaUser,
      'text':'Handyman',
      'submenu':[
        {
          'text':'Review',
          'navPath':'/handyman/review',
          'icon':FaRankingStar
        },
        {
          'text':'View',
          'navPath':'/handyman/view',
          'icon':FaEye
        }
      ]
    },
    {
      'icon':FaBook,
      'text':'Booking',
      'submenu':[]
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
      <Footer />
    </div>
  );
};

export default Admin;
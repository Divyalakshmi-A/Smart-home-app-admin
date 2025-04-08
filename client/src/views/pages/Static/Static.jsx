import {Outlet} from 'react-router-dom';

import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

import './Static.scss';
import Sidebar from '../../components/Sidebar/Sidebar';

const Static = () => {
  return (
    <div className='staticMainContainer'>
      <Header />
      <div className='staticBodyContainer'>
        <Sidebar />
        <div className='staticContentContainer'>
          <Outlet />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Static;
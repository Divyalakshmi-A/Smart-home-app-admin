import {useState} from 'react';

import {useLocation, useNavigate} from 'react-router-dom';
import {FaBars, FaAngleDown, FaAngleUp, FaUserCog, FaBook} from 'react-icons/fa';
import {FaRankingStar, FaCircleInfo} from 'react-icons/fa6';

import './Sidebar.scss';

const Sidebar = () => {

  const [expandSidebar, setExpandSidebar] = useState (true);
  const [expandHandymanMenu, setExpandHandymanMenu] = useState (false);
  const [expandBookingMenu, setExpandBookingMenu] = useState (false);

  const navigate = useNavigate ();
  const location = useLocation ();
  const isReviewPathActive = location.pathname === '/handyman/review';
  const isViewPathActive = location.pathname === '/handyman/review/view';

  const reviewOnClickHandler = () => {
    navigate ('/handyman/review');
  };

  const viewOnClickHandler = () => {
    navigate ('/handyman/review/view');
  };

  return (
    <div className={`sidebarMainContainer ${expandSidebar ? 'Expand' : 'Shrink'}`}>
      <div className='menuContainer'>
        <FaBars className='menuIcon' onClick={() => setExpandSidebar (!expandSidebar)}/>  
      </div>
      <div className='menuItemContainer'>
        <div className='menuItemHandymanContainer'>
          <div className='handymanTitleContainer' onClick={() => setExpandHandymanMenu (!expandHandymanMenu)}>
            {
              expandSidebar
                ? <span className='handymanText'>Handyman</span>
                : <FaUserCog className='handymanIcon'/>
            }
            {
              expandHandymanMenu
                ? <FaAngleUp className='handymanAngleIcon' />
                : <FaAngleDown className='handymanAngleIcon'/>
            }
          </div>
          {
            expandHandymanMenu && (
              <div className={`subMenuContainer ${expandHandymanMenu ? 'Expand' : 'Shrink'}`}>
                <div className={`subMenuItemReviewContainer ${isReviewPathActive ? 'active' : 'notActive'}`} onClick={reviewOnClickHandler}>
                  {
                    expandSidebar
                      ? <span className='reviewText'>Review</span>
                      : <span className='reviewIconSpan'><FaRankingStar className='reviewIcon'/></span>
                  }
                </div>
                <div className={`subMenuItemViewContainer ${isViewPathActive ? 'active' : 'notActive'}`} onClick={viewOnClickHandler}>
                  {
                    expandSidebar
                      ? <span className='viewText'>View</span>
                      : <span className='viewIconSpan'><FaCircleInfo className='viewIcon' /></span>
                  }
                </div>
              </div>
            )
          }
        </div>
        <div className='menuItemBookingContainer'>
          <div onClick={() => setExpandBookingMenu (!expandBookingMenu)} className='bookingTitleContainer'>
            {
              expandSidebar
                ? <span className='handymanText'>Booking</span>
                : <FaBook className='bookingIcon'/>
            }
            {
              expandBookingMenu
                ? <FaAngleUp className='handymanAngleIcon' />
                : <FaAngleDown className='handymanAngleIcon'/>
            }
          </div>
          {
            expandBookingMenu && (
              <div className={`subMenuContainer ${expandBookingMenu ? 'Expand' : 'Shrink'}`}>
                <div className={`subMenuItemSubMenuContainer ${isReviewPathActive ? 'active' : 'notActive'}`} onClick={reviewOnClickHandler}>
                  {
                    expandSidebar
                      ? <span className='reviewText'>Review</span>
                      : <span className='reviewIconSpan'><FaRankingStar className='reviewIcon'/></span>
                  }
                </div>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
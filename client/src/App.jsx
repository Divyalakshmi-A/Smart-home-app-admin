import {BrowserRouter, Routes, Route, Navigate, Outlet} from 'react-router-dom';

import Admin from './views/pages/Admin/Admin.jsx';
import Login from './views/pages/login/login.jsx';
import Dashboard from './views/pages/Admin/Dashboard/Dashboard.jsx';
import ApprovalRequest from './views/pages/Admin/ApprovalRequest/ApprovalRequest.jsx'; 
import Handyman from './views/pages/Admin/Reports/Handyman/Handyman.jsx';  
import Bookings from './views/pages/Admin/Reports/Bookings/Bookings.jsx';
import User from './views/pages/Admin/Reports/User/User.jsx';
import Settings from './views/pages/Admin/Settings/Settings.jsx';

import RouteAuth from './views/pages/Admin/RouteAuth.jsx';

import './App.css';

const App = () => {

  const SessionRoute = () => {
    const token = localStorage.getItem ('token');
    return token ? <Outlet /> : <Navigate to='/login' replace />;
  };
  
  return (
    <div className='App'>
      <BrowserRouter>
        <Routes>

          {/* Protected Routes */}
          <Route element={<SessionRoute />}>

            {/* Admin Routes */}
            <Route path='/' element={
              <RouteAuth allowRole='Admin'>
                <Admin />
              </RouteAuth>
            }>
              <Route path='/' element={<Dashboard />} />
              <Route path ='/dashboard' element={<Dashboard />} />
              <Route path='/approval-request' element={<ApprovalRequest />} />
              {/* Reports Routes */}
              <Route path='/reports/handyman' element={<Handyman />}/>
              <Route path='/reports/bookings' element={<Bookings />}/>
              <Route path='/reports/user' element={<User />}/>
              <Route path='/settings' element={<Settings />} />
              {/* <Route path='/settings' element={<Settings />} /> */}
            </Route>

          </Route>

          {/* Public Routes */}
          <Route path='/login' element={<Login />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
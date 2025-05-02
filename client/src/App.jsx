import {BrowserRouter, Routes, Route, Navigate, Outlet} from 'react-router-dom';

import Admin from './views/pages/Admin/Admin.jsx';
import Login from './views/pages/login/login.jsx';
import Home from './views/pages/Admin/home/home.jsx';
import Review from './views/pages/Admin/Review/Review.jsx';
import View from './views/pages/Admin/View/View.jsx';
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
              <Route path='/' element={<Home />} />
              <Route path='/handyman/review' element={<Review />}/>
              <Route path='/handyman/view' element={<View />}/>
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